import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const digest=b=>createHash('sha256').update(b).digest('hex')
const reject=msg=>{throw Error(msg)}
const stat=p=>fs.lstatSync(p,{throwIfNoEntry:false})
function files(dir,prefix='',out={}){
 for(const file of fs.readdirSync(dir).sort()){
  const p=path.join(dir,file),s=stat(p)
  if(s.isDirectory()) files(p,prefix+file+'/',out)
  else if(s.isFile()&&s.nlink===1)out[prefix+file]=fs.readFileSync(p)
  else reject('Unsafe source or destination')
 }
 return out
}
const fingerprint=tree=>digest(JSON.stringify(Object.keys(tree).sort().map(k=>[k,digest(tree[k])])))
// Never sweep a development checkout (including local state or .env) into a skill.
function core(self){
 const paths=JSON.parse(fs.readFileSync(path.join(self,'scripts/package-files.json')))
 const tree=Object.create(null)
 for(const f of paths){
  if(!/^(?:SKILL\.md|agents\/openai\.yaml|references\/[a-z-]+\.md|scripts\/[a-z-]+\.(?:cjs|mjs|json))$/.test(f))reject('Invalid package path')
  if(f.includes('/')&&!stat(path.join(self,f.split('/')[0]))?.isDirectory())reject('Unsafe source directory')
  const p=path.join(self,f),s=stat(p)
  if(!s?.isFile()||s.nlink!==1)reject('Unsafe package file')
  tree[f]=fs.readFileSync(p)
 }
 return tree
}
export function install({self,root,relative,apply,remove,picks,explicit,target}){
 const payload=core(self)
 const reviewed=payload['scripts/reviewed.json']
 if(digest(reviewed)!=='17bc9e833883179306711da7eea7c96281d620c488167d2745333a97654915de')reject('Review checksum mismatch')
 const {name,repo,commit,license,files:bundle}=JSON.parse(reviewed)
 const destination=path.join(root,relative)
 let current=root
 for(const part of relative.split('/')){
  current=path.join(current,part)
  if(stat(current)&&!stat(current).isDirectory())reject('Unsafe destination')
 }
 const blocked=explicit.filter(n=>n!==name)
 if(blocked.length&&apply)reject('Unreviewed specialist refused')
 const requested=['considered',...(explicit.includes(name)?[name]:[])]
 const operations=requested.map(skill=>{
  const dest=path.join(destination,skill)
  if(stat(dest)&&!stat(dest).isDirectory())reject('Unsafe skill path')
  const tree=skill==='considered'?payload:{...bundle,'UPSTREAM.json':JSON.stringify({repo,commit,license})}
  const id=fingerprint(tree)
  tree['.considered-install']=id
  const exists=!!stat(dest)
  const operation=remove?(exists?'remove':'absent'):(exists?'preserve':'install')
  if(remove&&exists&&fingerprint(files(dest))!==fingerprint(tree))reject('Unmanaged or modified skill. Preserving all files.')
  return {skill,dest,tree,id,operation}
 })
 console.log(JSON.stringify({apply,target,destination,network:[],skills:requested,candidates:picks.map(p=>p.name),blocked,
  reviewed:{name,repo,commit,license},operations:operations.map(({tree,...op})=>({...op,files:Object.keys(tree)})),
  note:'Skills are candidates only. Operations list the exact changes. Only a reviewed skill explicitly named with --skills can be added.'},null,2))
 if(!apply)return
 const created=[]
 try{
  for(const {dest,tree,operation} of operations){
   if(operation==='install'){
    fs.mkdirSync(destination,{recursive:true})
    fs.mkdirSync(dest)
    created.push(dest)
    for(const [file,data] of Object.entries(tree)){
     const p=path.join(dest,file)
     fs.mkdirSync(path.dirname(p),{recursive:true})
     fs.writeFileSync(p,data,{flag:'wx'})
    }
   }
  }
 }catch(e){for(const d of created)fs.rmSync(d,{recursive:true,force:true});throw e}
 for(const {dest,operation,tree} of operations)if(operation==='remove'){
  const dirs=new Set([dest])
  for(const f of Object.keys(tree)){
   const file=path.join(dest,f)
   fs.unlinkSync(file)
   for(let d=path.dirname(file);d!==dest;d=path.dirname(d))dirs.add(d)
  }
  for(const d of [...dirs].sort((a,b)=>b.length-a.length))fs.rmdirSync(d)
 }
}
