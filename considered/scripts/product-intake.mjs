const text=s=>typeof s==='string'&&s.trim().length>=8;
const list=x=>Array.isArray(x)?x:[];
const common=[
 ['audience','Who will use this, and what situation are they in?'],
 ['problem','What real problem or recurring job should the product solve?'],
 ['primaryJourney','What should the user be able to do from start to finish?'],
 ['successCriteria','What would count as a successful outcome that we can test?']
];
const creative=[
 ['referenceDirection','Which reference sites or examples match the desired direction, and what specifically do you like about each?'],
 ['visualIdentity','Which visual identity feels right: colors, typography, mood, brand characteristics? What should we avoid?'],
 ['motionIntent','How alive should it feel, and which interactions or animations matter to the experience?'],
 ['assetsAndProof','What real imagery, data, content or product evidence is available? What would need to be sourced or created?'],
 ['scope','What pages, features and deliverables are in scope? Is this a prototype or a production release?']
];
const product=[
 ['data','What data must enter, change or be retained, and where does it come from?'],
 ['constraints','What are the important limits: users, scale, budget, platform, security, deadlines?'],
 ['existingWorkflow','How does the user currently accomplish this job, and what is painful?']
];
export function intake(d){
 if(!d||typeof d!=='object'||Array.isArray(d))return {ready:false,questions:[{key:'brief',question:'Describe the product or change.'}],issues:['Input must be an object.']};
 const issues=[],questions=[],researchTasks=[],delegatedTasks=[],kind=['marketing','product','existing'].includes(d.kind)?d.kind:'unknown';
 if(!text(d.brief))questions.push({key:'brief',question:'What is the thing you want to make or improve?'});
 if(kind==='unknown')questions.push({key:'kind',question:'Is this a new product, an existing product change, or a marketing site?'});
 const delegated=new Set(list(d.delegatedDecisions).filter(v=>typeof v==='string'));
 const autonomous=d.decisionMode==='creative-freedom';
 const creativeKeys=new Set(['referenceDirection','visualIdentity','motionIntent','assetsAndProof']);
 const inferred=d.inferred||{};
 for(const [key,question] of [...common,...creative,...(kind==='product'||kind==='existing'?product:[])]) {
  if(text(d[key]))continue;
  if(text(inferred[key]?.value)&&text(inferred[key]?.basis)&&inferred[key]?.consequential!==true)continue;
  if(creativeKeys.has(key)&&(autonomous||delegated.has(key))) {delegatedTasks.push({key,task:'Make and document the creative decision: '+question});continue}
  if((key==='existingWorkflow'||key==='referenceDirection')&&d.inspectableContext===true){researchTasks.push({key,task:'Inspect existing project and reference evidence before asking: '+question});continue}
  questions.push({key,question});
 }
 if(kind!=='marketing'&&(!Array.isArray(d.acceptanceTests)||d.acceptanceTests.length<2||d.acceptanceTests.some(t=>!text(t?.action)||!text(t?.expected))))issues.push('Define at least two concrete action/expected-result acceptance tests before production claims.');
 const unknowns=list(d.assumptions).filter(a=>a?.material===true&&!a?.resolved);
 for(const a of unknowns)questions.push({key:a.key||'assumption',question:a.question||'Resolve the stated material assumption before proceeding.'});
 const ready=questions.length===0&&issues.length===0&&researchTasks.length===0;
 return{ready,kind,questions,issues,delegatedTasks,researchTasks,next:ready?'Draft the scoped product/design contract and architecture decision, then implement and verify.':'Answer only unresolved consequential questions; continue discovery or reversible prototypes without inventing missing facts.',note:'Checks recorded information completeness, not market demand or technical viability. A vague brief is not proof that a useful product exists.'}
}
export function followUp(d){
 if(!d||typeof d!=='object'||Array.isArray(d))return {ready:false,questions:['Provide an existing project and user feedback.']};
 const raw=typeof d.followUp==='string'?d.followUp.trim():'',brief=text(d.normalizedIntent)?d.normalizedIntent.trim():raw,existing=d.project||{},questions=[],preserve=list(existing.accepted),feedback=list(existing.feedback),issues=list(existing.observedIssues).filter(x=>text(x?.issue)&&text(x?.evidence)),references=list(existing.references).filter(x=>text(x));
 if(!brief)questions.push('What change should be made?');
 if(!text(existing.primaryJourney))questions.push('Identify the existing product’s main journey before changing it.');
 if(!text(existing.sourceRevision)&&!/^[a-f0-9]{7}$/i.test(existing.sourceRevision))questions.push('Inspect and record the existing source revision or working-tree snapshot.');
 const generic=/^(make it (better|good|nice|more professional|more alive|less ai|less generic)|improve( it)?|fix( it)?|polish( it)?|better|more professional|not good)[.! ]*$/i.test(brief);
 const requested=generic?'diagnose-first':/\b(add|new feature|integrate|connect|support|enable)\b/i.test(brief)?'feature-addition':/\b(bug|broken|not working|error|crash|fails|fix)\b/i.test(brief)?'bug-fix':/\b(remove|delete|drop|hide)\b/i.test(brief)?'scoped-removal':/\b(copy|wording|text|content|language)\b/i.test(brief)?'content-revision':/\b(layout|spacing|align|structure|navigation)\b/i.test(brief)?'layout-and-navigation':/\b(color|palette|theme|font|typeface|typography)\b/i.test(brief)?'targeted-identity':/\b(animation|motion|alive|transition|scroll)\b/i.test(brief)?'motion-and-feedback':/\b(production|scale|backend|security|auth)\b/i.test(brief)?'architecture-and-reliability':'scoped-change';
 const intents=[
  ['feature-addition',/\b(add|new feature|integrate|connect|support|enable)\b/i],
  ['bug-fix',/\b(bug|broken|not working|error|crash|fails|fix)\b/i],
  ['scoped-removal',/\b(remove|delete|drop|hide)\b/i],
  ['content-revision',/\b(copy|wording|text|content|language)\b/i],
  ['layout-and-navigation',/\b(layout|spacing|align|structure|navigation)\b/i],
  ['targeted-identity',/\b(color|palette|theme|font|typeface|typography)\b/i],
  ['motion-and-feedback',/\b(animation|motion|alive|transition|scroll)\b/i],
  ['architecture-and-reliability',/\b(production|scale|backend|security|auth)\b/i]
 ].filter(([_,re])=>re.test(brief)).map(([key])=>key);
 const rejected=feedback.filter(f=>f.status!=='resolved'&&text(f.rejection));
 if(generic&&!issues.length&&!rejected.length)questions.push('No specific evidence or unresolved feedback yet. Inspect the live product and compare its primary journey with the supplied references before selecting changes.');
 if(!references.length&&['diagnose-first','targeted-identity','layout-and-navigation','motion-and-feedback','content-revision'].includes(requested)&&!text(existing.designContract))questions.push('Inspect the existing product design contract or important visual references before selecting the revision.');
 for(const a of list(d.ambiguities))if(a?.material===true&&!a?.resolved)questions.push(a.question||'Clarify the consequential ambiguity before committing to a direction.');
 const scope=[...rejected.map(f=>({issue:f.rejection,evidence:f.evidence||'Needs browser evidence',source:'user feedback'})),...issues.map(i=>({issue:i.issue,evidence:i.evidence,source:'observed defect'}))];
 return{ready:questions.length===0,originalRequest:raw,normalizedIntent:brief,requested,intents:intents.length?intents:[requested],preserve,scope,references,questions,workflow:['Inspect current source, state and primary journey.','Review agreed reference and taste decisions; never reintroduce rejected choices.','Choose the most consequential scoped change, with before/after acceptance criteria.','Implement the smallest coherent change; preserve functionality, data, approved identity and unrelated architecture.','Compare the actual rendered states, exercise the primary journey and update the feedback ledger.'],note:'Advisory workflow: the agent must interpret semantics, verify evidence and ask only when a missing decision materially changes the work. Do not treat a vague follow-up as permission to rebuild.'}
}
