import fs from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import {architecture} from './architecture.mjs'
import {intake,followUp} from './product-intake.mjs'
import {copyReview} from './copy-review.mjs'

const hash=data=>createHash('sha256').update(data).digest('hex')
const check=(ok,msg)=>{if(!ok) throw Error(msg)}
const text=s=>typeof s==='string' && s.trim().length>0
const dir='.considered'
function safe(name,folder=false){
 const s=fs.lstatSync(name)
 check(folder?s.isDirectory():s.isFile()&&s.nlink===1&&s.size<16000000,'Unsafe file or directory')
}
function artifact(name){
 check(typeof name==='string'&&/^[a-zA-Z0-9_-]+\.png$/.test(name),'Expected a PNG basename under evidence/')
 safe('evidence',true)
 const f='evidence/'+name
 safe(f)
 const b=fs.readFileSync(f)
 check(b.length>128&&b.subarray(0,8).toString('hex')==='89504e470d0a1a0a','Invalid capture')
 check(b.toString('ascii',12,16)==='IHDR'&&b.readUInt32BE(16)>0&&b.readUInt32BE(20)>0,'Missing PNG dimensions')
 return {name,digest:hash(b),width:b.readUInt32BE(16),height:b.readUInt32BE(20)}
}
function plan(s){
 check(s.capabilities.browser===undefined||typeof s.capabilities.browser==='boolean','Invalid browser capability')
 check(!s.capabilities.skills||Array.isArray(s.capabilities.skills)&&s.capabilities.skills.every(text),'Expected skill names')
 for(const key of ['realtime','sharedData','seo','payments','auth','richInteraction','serverSecrets','backgroundJobs','native']){
  check(s.requirements[key]===undefined||typeof s.requirements[key]==='boolean','Expected boolean for '+key)
 }
 const d=intake(s.brief)
 const a=architecture({...s.requirements,purpose:s.brief.primaryJourney})
 const questions=[...d.questions,...a.questions.filter(q=>!['purpose','monthlyBudget','peakRequestsPerSecond'].includes(q.key))]
 if(s.requirements.dataSensitivity==='unknown')questions.push({key:'dataSensitivity',question:'Which data may leave the device or be retained?'})
 if(s.requirements.sharedData===true&&s.requirements.auth===undefined)questions.push({key:'auth',question:'Who may read and change shared records?'})
 if(s.requirements.payments===true&&s.requirements.monthlyBudget==null)questions.push({key:'monthlyBudget',question:'Which payment costs have been approved?'})
 const change=s.change&&followUp({...s.change,project:{
  primaryJourney:s.brief.primaryJourney,sourceRevision:s.sourceRevision,
  accepted:s.preferences.filter(p=>p.choice==='keep').map(p=>p.item),
  feedback:s.preferences.filter(p=>p.choice==='avoid').map(p=>({rejection:p.item,evidence:p.reason})),
  references:s.brief.references,designContract:s.brief.visualIdentity,observedIssues:s.observations
 }})
 const jobs=[]
 if(!change&&!s.sourceRevision&&s.brief.kind==='marketing') jobs.push([/editorial|photo|archive/i.test(s.brief.brief)?'design-taste-frontend':'hallmark','Compare subject-led compositions with the same assets'])
 if(s.brief.kind!=='marketing'||s.requirements.richInteraction) jobs.push(['pick-ui-library','Inspect existing primitives and keyboard behavior'])
 if(s.motion)jobs.push(['emil-design-eng','Trace the primary state change and reduced alternative'])
 jobs.push(['impeccable','Critique reading order, repeated copy and incomplete journeys'])
 const specialists=jobs.map(([name,task])=>({name,task,via:s.capabilities.skills?.includes(name)?'host: inspect before use':'Considered fallback'}))
 const preserve=s.preferences.filter(p=>p.choice==='keep').map(p=>p.item)
 const avoid=s.preferences.filter(p=>p.choice==='avoid').map(p=>p.item)
 const pending=questions.length||d.issues.length||d.researchTasks.length
 const phase=pending?'discover':change&&!change.ready?'diagnose':s.defects.length?'repair':change||s.requiresBuild||!s.sourceRevision?'build':!s.capabilities.browser?'browser-unavailable':!s.review?'verify':'review-recorded'
 return {phase,preserve,avoid,questions:questions.slice(0,3),remaining:Math.max(0,questions.length-3),issues:d.issues,research:d.researchTasks,delegated:d.delegatedTasks,architecture:a,specialists,change}
}
function review(s,e){
 check(plan(s).phase==='verify','Complete discovery and record a build with browser access first')
 check(e.sourceRevision===s.sourceRevision,'Stale review')
 const checks=['journey','negative','keyboard','reduced','visual','responsive',...(s.motion?['motion']:[])]
 const failures=[]
 for(const key of checks){
  const v=e.checks?.[key]
  check(text(v?.result)&&typeof v.pass==='boolean','Missing browser check '+key)
  if(!v.pass)failures.push(key+' — '+v.result)
 }
 const copy=copyReview(e.copy)
 failures.push(...copy.issues)
 const frames=['desktop','mobile',...(s.motion?['before','during','after']:[])]
 const files=frames.map(key=>artifact(e.frames?.[key]))
 check(files[0].width>files[1].width,'Desktop and mobile require different viewport captures at the same scale')
 check(!files.some(f=>s.retiredFrames?.includes(f.name)),'Use fresh capture names for this build')
 if(s.motion&&files.slice(2).some(f=>f.width!==files[2].width||f.height!==files[2].height))failures.push('Keep the viewport fixed during motion capture.')
 if(s.motion&&new Set(files.slice(2).map(f=>f.digest)).size<3) failures.push('Motion frames repeat. Inspect the trigger and capture the transition again.')
 // A homepage entrance cannot stand in for changing state in each showcased project.
 const targets=s.brief.motionTargets??[]
 check(Array.isArray(targets)&&targets.length<=32&&targets.every(text)&&new Set(targets).size===targets.length,'Use distinct motion target names')
 if(targets.length){
  check(s.motion,'Enable motion when requesting motion targets')
  const seen=new Set(files.slice(2).map(f=>f.digest))
  for(const name of targets){
   const proof=e.interactions?.find?.(sample=>sample?.name===name)
   check(['click','keyboard','scroll','pointer','touch'].includes(proof?.trigger)&&text(proof?.result),'Missing interaction evidence for '+name)
   const sequence=['before','during','after'].map(k=>artifact(proof.frames?.[k]))
   check(!sequence.some(f=>s.retiredFrames?.includes(f.name)),'Use fresh captures for '+name)
   if(sequence.some(f=>f.width!==sequence[0].width||f.height!==sequence[0].height))failures.push('Viewport changed for '+name)
   for(const file of sequence){
    if(seen.has(file.digest))failures.push('Repeated interaction capture for '+name)
    seen.add(file.digest)
   }
   files.push(...sequence)
  }
 }
 s.review={...e,files,warnings:copy.warnings}
 s.defects=failures
}
function update(old,e){
 const s=structuredClone(old)
 if(!s){
  check(e.type==='start'&&text(e.brief?.brief),'Start with a brief')
  return {brief:e.brief,requirements:e.requirements||{},capabilities:e.capabilities||{},preferences:[],observations:[],motion:e.motion===true,defects:[],corrections:0}
 }
 check(e.base===s.revision,'Stale checkpoint. Read session status.')
 if(s.review&&e.type!=='review'){
  s.retiredFrames=[...new Set([...(s.retiredFrames||[]),...s.review.files.map(f=>f.name)])]
 }
 switch(e.type){
 case 'answer':
  if(s.sourceRevision&&(e.brief||e.requirements||e.motion!==undefined))s.requiresBuild=true
  Object.assign(s,{brief:{...s.brief,...e.brief},requirements:{...s.requirements,...e.requirements},capabilities:{...s.capabilities,...e.capabilities},motion:e.motion??s.motion})
  s.review=null
  break
 case 'preference':
  check(['keep','avoid','forget'].includes(e.choice)&&text(e.item)&&text(e.reason),'Record explicit feedback with a reason')
  s.preferences=s.preferences.filter(p=>p.item!==e.item)
  if(e.choice!=='forget')s.preferences.push({item:e.item,choice:e.choice,reason:e.reason})
  s.review=null
  break
 case 'change':
  check(text(e.followUp)&&s.sourceRevision,'Record the existing source first')
  const repeated=s.change?.followUp===e.followUp
  s.change={followUp:e.followUp,normalizedIntent:e.normalizedIntent,ambiguities:e.ambiguities}
  s.observations=e.observations||[]
  s.review=null
  if(e.correction===true&&!repeated)s.corrections++
  break
 case 'build':
  check(!['discover','diagnose'].includes(plan(s).phase),'Resolve open decisions first')
  check(text(e.sourceRevision)&&e.sourceRevision!==s.sourceRevision&&text(e.summary),'Identify changed source and describe the fix')
  s.requiresBuild=false
  s.lastBuild={summary:e.summary,addresses:s.defects,change:s.change}
  s.sourceRevision=e.sourceRevision
  s.change=null
  s.defects=[]
  s.review=null
  break
 case 'review':review(s,e);break
 default:throw Error('Unknown event')
 }
 return s
}
export function session(action){
 if(action==='start'&&!fs.lstatSync(dir,{throwIfNoEntry:false})) fs.mkdirSync(dir,{mode:0o700})
 safe(dir,true)
 const ids=fs.readdirSync(dir).filter(n=>/^\d+\.json$/.test(n)).map(n=>Number.parseInt(n)).sort((a,b)=>a-b)
 const last=ids.at(-1)||0
 function read(id){
  const f=dir+'/'+id+'.json'
  safe(f)
  const {state,digest}=JSON.parse(fs.readFileSync(f,'utf8'))
  check(state.revision===id&&digest===hash(JSON.stringify(state)),'Damaged checkpoint. Restore an earlier revision.')
  return state
 }
 let s
 if(action==='status')s=read(last)
 else{
  const e=JSON.parse(fs.readFileSync(0,'utf8'))
  check(action===e.type,'Event mismatch')
  if(action==='restore'){
   check(e.base===last&&ids.includes(e.from),'Invalid revision')
   s=read(e.from)
   s.restoredFrom=e.from
  }else s=update(last?read(last):null,e)
  s.revision=last+1
  plan(s)
  const tmp=dir+'/'+randomUUID()+'.tmp'
  fs.writeFileSync(tmp,JSON.stringify({state:s,digest:hash(JSON.stringify(s))}),{mode:0o600,flag:'wx',flush:true})
  try{fs.linkSync(tmp,dir+'/'+s.revision+'.json')}finally{fs.unlinkSync(tmp)}
 }
 const decision=plan(s)
 if(s.review?.files.some(f=>{try{return artifact(f.name).digest!==f.digest}catch{return true}})) decision.phase='evidence-changed'
 return {state:s,decision}
}
