#!/usr/bin/env node
import {session} from "./session.mjs";
import fs from 'node:fs';
import path from 'node:path';
import {install as applyPlan} from './install.mjs';
import {fileURLToPath} from 'node:url';
import {architecture} from './architecture.mjs';
import {referenceReview} from './reference-review.mjs';
import {intake,followUp} from './product-intake.mjs';
import {copyReview} from './copy-review.mjs';

const here=path.dirname(fileURLToPath(import.meta.url)), self=path.dirname(here);
const catalog=JSON.parse(fs.readFileSync(path.join(here,'catalog.json'),'utf8'));
const [cmd,...args]=process.argv.slice(2);
const flag=(n,defaultVal)=>{let i=args.indexOf(n);return i<0?defaultVal:args[i+1]};
const profiles=new Set(catalog.map(x=>x.profile));
const targetPaths={codex:'.agents/skills',claude:'.claude/skills',antigravity:'.agent/skills',gemini:'.gemini/skills',cursor:'.cursor/skills'};
const fail=msg=>{throw new Error(msg)};
function route(brief){
 const q=brief.toLowerCase(), tags=new Set(['core']);
 const immersive=/\b(3d|three\.js|threejs|webgl|cinematic|shader|particle|generative|immersive|scrolltelling)\b/.test(q);
 const product=/\b(app|dashboard|saas|product|portal|admin|tool|ecommerce|shop|store|settings|checkout|workflow|form|mobile)\b/.test(q);
 const brand=/\b(brand|logo|identity|campaign|marketing|packaging|creative|poster|portfolio)\b/.test(q);
 const motion=/\b(animated?|animations?|transition|motion|scroll|gesture|cinematic|hover)\b/.test(q);
 const continuation=/\b(redesign|improve|fix|refine|existing|polish|audit|better|continue)\b/.test(q);
 const publicSite=/\b(website|site|landing|portfolio|storefront|shopfront)\b/.test(q);
 if(product){tags.add('product');if(/\b(app|dashboard|saas|portal|admin|backend|api|server|workflow|database|payments|checkout)\b/.test(q))tags.add('architecture');if(publicSite&&!continuation)tags.add('web')}else tags.add('web');
 if(brand)tags.add('brand');if(motion||immersive||/\b(fun|playful|joyful|lively|expressive)\b/.test(q))tags.add('motion');if(immersive)tags.add('immersive');
 const artDirector=continuation?null:/\b(editorial|photography|photographic|gallery|archive|quiet luxury)\b/.test(q)?'design-taste-frontend':'hallmark';
 const specialists=catalog.filter(x=>tags.has(x.profile)&&(!['hallmark','design-taste-frontend'].includes(x.name)||x.name===artDirector)&&(x.name!=='vercel-react-best-practices'||/\b(react|next\.js|nextjs)\b/.test(q))).map(({name,role})=>({name,role}));
 return {brief,mode:continuation?'continue':'create',profiles:[...tags],artDirector:tags.has('web')?artDirector:null,specialists,direction:product?'Product usability and an appropriate component system; verify the key journey and error states.':'Original narrative, proof and audience-led art direction.',note:'Heuristic shortlist, not an AI decision. Use one art director, relevant component guidance and independent critique; preserve existing architecture and accepted choices. No paid service or external plugin is added automatically.'};
}
function nearestExistingDir(dir){let cursor=path.resolve(dir),tail=[];while(true){try{fs.lstatSync(cursor);return {cursor,tail}}catch(e){if(e.code!=='ENOENT')throw e;const parent=path.dirname(cursor);if(parent===cursor)throw e;tail.unshift(path.basename(cursor));cursor=parent}}}
function canonicalProjectRoot(dir){const {cursor,tail}=nearestExistingDir(dir);return path.join(fs.realpathSync(cursor),...tail)}
function ensureRealDir(dir){const absolute=path.resolve(dir),{cursor}=nearestExistingDir(absolute);if(fs.realpathSync(cursor)!==cursor)fail('Refusing symlinked destination: '+absolute);fs.mkdirSync(absolute,{recursive:true});if(fs.realpathSync(absolute)!==absolute)fail('Refusing symlinked destination: '+absolute)}
function install(){
 for(let i=0;i<args.length;i++){
  if(args[i]==='--apply') continue
  if(!['--target','--dir','--skills','--prompt','--profile'].includes(args[i])||!args[i+1]||args[i+1].startsWith('--'))fail('Invalid install arguments')
  i++
 }
 if(flag('--dir','').split(/[\\/]/).includes('..'))fail('Traversal refused')

 const target=flag('--target','codex'), root=canonicalProjectRoot(flag('--dir',process.cwd())), chosen=flag('--profile','core').split(','); 
 if(!Object.hasOwn(targetPaths,target))fail('Unsupported target: '+target);
 if(!chosen.every(v=>profiles.has(v)||v==='all'))fail('Unknown profile; choose '+[...profiles].join(', '));
 const prompt=flag('--prompt',''), requested=prompt?route(prompt).profiles:chosen, shortlisted=prompt?new Set(route(prompt).specialists.map(x=>x.name)):null;
 const names=flag('--skills','').split(',').filter(Boolean);
 if(names.some(n=>!catalog.some(x=>x.name===n)))fail('Unknown skill name');
 const picks=catalog.filter(x=>names.length?names.includes(x.name):shortlisted?shortlisted.has(x.name):requested.includes('all')||requested.includes(x.profile));
 applyPlan({self,root,relative:targetPaths[target],apply:args.includes('--apply'),remove:cmd==='uninstall',picks,explicit:names,target})
}
const roles=['background','surface','ink','muted','accent','onAccent','border','focus','danger','success'];
const getColor=(s)=>{if(typeof s!=='string'||!/^#[0-9a-f]{6}$/i.test(s))fail('Invalid color '+s);return s.match(/[\da-f]{2}/gi).map(h=>parseInt(h,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0)};
const contrast=(x,y)=>{let a=getColor(x),b=getColor(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
function validate(t){
 const errors=[],warnings=[];
 if(t.version!==1)errors.push('Unexpected contract version');
 if(!t.project||!t.intent||!t.audience)errors.push('Project, intent, audience required');
 if(/replace/i.test(t.intent||'')||/replace/i.test(t.audience||''))warnings.push('Starter audience and intent have not been filled; not release-ready');
 for(const r of roles){try{getColor(t.colors?.[r])}catch{errors.push('Missing/invalid color '+r)}}
 for(const pair of [['ink','background'],['ink','surface'],['muted','background'],['onAccent','accent']]){try{let c=contrast(t.colors[pair[0]],t.colors[pair[1]]);if(c<4.5)errors.push(pair.join('/')+' contrast '+c.toFixed(2)+' below 4.5')}catch{}}
 for(const r of ['body','display'])if(typeof t.typography?.[r]!=='string'||!t.typography[r].trim()||/[;{}<>]/.test(t.typography[r]))errors.push('Invalid typography '+r);
 if(!Array.isArray(t.spacing)||t.spacing.length<4||t.spacing.some((v,i)=>!Number.isFinite(v)||v<0||(i&&v<=t.spacing[i-1])))errors.push('Spacing must contain 4+ strictly increasing nonnegative numbers');
 if(!t.motion||!Number.isFinite(t.motion.fast)||!Number.isFinite(t.motion.normal)||t.motion.fast<=0||t.motion.normal<t.motion.fast||t.motion.normal>1500)errors.push('Invalid motion duration contract');
 if(t.motion?.reduced!=='static-or-instant')errors.push('Specify static-or-instant reduced motion');
 try{if(contrast(t.colors.focus,t.colors.background)<3)warnings.push('Focus/background contrast below 3; test actual focus ring')}catch{}
 return {errors,warnings};
}
function init(){
 let dir=canonicalProjectRoot(flag('--dir',process.cwd()));ensureRealDir(dir);const contract={version:1,project:path.basename(dir),intent:'Replace this with the actual primary task',audience:'Replace with the intended user',colors:{background:'#ffffff',surface:'#f4f5f6',ink:'#15171c',muted:'#505862',accent:'#173d8d',onAccent:'#ffffff',border:'#c2c7cf',focus:'#173d8d',danger:'#a11d2e',success:'#246c43'},typography:{body:'system-ui, sans-serif',display:'system-ui, sans-serif'},spacing:[4,8,16,24,32,48,72],motion:{fast:120,normal:220,reduced:'static-or-instant'}};
 const files={'design.tokens.json':JSON.stringify(contract,null,2)+'\n','DESIGN.md':'# Project design contract\n\n## Audience and primary job\nDescribe actual user, outcome, and credible proof.\n\n## References observed\nRecord URL, viewport, interaction and transferable insight.\n\n## Directions considered\nCompare distinct concepts and commit to one concept.\n\n## Identity\nName visual device, asset direction, type hierarchy, semantic tokens, responsive choices. The starter tokens are neutral placeholders, not final art direction.\n\n## Motion\nSpecify intent, entrance/exit, reduced motion, interruption and performance.\n\n## Verification\nRecord browser viewports, real user flow, evidence and limitations.\n','TASTE.md':'# Project taste ledger\n\nFor each actual correction: date, context, rejected feature, reason, accepted alternative, evidence, and scope. Do not fabricate feedback or globalize project-specific preferences.\n'};
 for(const [name,data] of Object.entries(files)){const dst=path.join(dir,name);if(!fs.existsSync(dst)){fs.writeFileSync(dst,data,{flag:'wx'});console.log('Created '+dst)}else console.log('Preserved '+dst)}
}
try{
 if(cmd==="session")console.log(JSON.stringify(session(args[0]),null,2)); else if(cmd==="plan"){console.log(JSON.stringify(route(args.join(' ')),null,2))}
 else if(cmd==='install'||cmd==='uninstall')install();
 else if(cmd==='init')init();
 else if(cmd==='copy-review'){const r=copyReview(JSON.parse(fs.readFileSync(args[0],'utf8')));console.log(JSON.stringify(r,null,2));if(!r.ready)process.exitCode=1}
 else if(cmd==='intake'||cmd==='follow-up'){const doc=JSON.parse(fs.readFileSync(args[0],'utf8')),r=cmd==='intake'?intake(doc):followUp(doc);console.log(JSON.stringify(r,null,2));if(!r.ready)process.exitCode=1}
 else if(cmd==='reference-review'){const r=referenceReview(JSON.parse(fs.readFileSync(args[0],'utf8')));console.log(JSON.stringify(r,null,2));if(!r.ready)process.exitCode=1}
 else if(cmd==='architecture'){console.log(JSON.stringify(architecture(JSON.parse(fs.readFileSync(args[0],'utf8'))),null,2))}
 else if(cmd==='validate'||cmd==='css'){const t=JSON.parse(fs.readFileSync(args[0],'utf8')),r=validate(t);if(cmd==='validate'){console.log(JSON.stringify(r,null,2));if(r.errors.length)process.exitCode=1}else{if(r.errors.length)fail(r.errors.join('; '));console.log(':root {\n'+roles.map(r=>'  --color-'+r.replace(/[A-Z]/g,x=>'-'+x.toLowerCase())+': '+t.colors[r]+';').join('\n')+'\n  --font-body: '+t.typography.body+';\n  --font-display: '+t.typography.display+';\n'+t.spacing.map((v,i)=>'  --space-'+i+': '+v+'px;').join('\n')+'\n  --motion-fast: '+t.motion.fast+'ms;\n  --motion-normal: '+t.motion.normal+'ms;\n}');}}
 else {console.log('Considered CLI: session start|answer|preference|build|review|change|status|restore, uninstall [--apply], plan "brief", install --target codex --profile core|web|product|motion|immersive|brand|optional|all [--prompt "brief"] [--dir project] [--apply], init --dir project, architecture requirements.json, reference-review reference-review.json, intake product-brief.json, follow-up continuation.json, copy-review visible-copy.json, validate path/to/design.tokens.json, css path/to/design.tokens.json');if(cmd)process.exitCode=2}
}catch(e){console.error(e.message);process.exitCode=2}
