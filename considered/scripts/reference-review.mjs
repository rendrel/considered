const axes=['composition','typography','imagery','motion','product-proof'];
const meaningful=s=>typeof s==='string'&&s.trim().length>=12;
const isURL=s=>{try{return ['http:','https:'].includes(new URL(s).protocol)}catch{return false}};
export function referenceReview(doc){
 const errors=[],warnings=[];
 if(!doc||typeof doc!=='object'||Array.isArray(doc))return {errors:['Provide a reference review object.'],warnings,ready:false};
 const refs=Array.isArray(doc.references)?doc.references:[], supplied=Array.isArray(doc.userReferences)?doc.userReferences:[];
 const observed=refs.filter(r=>r?.access==='observed'&&isURL(r.url));
 if(!meaningful(doc.brief))errors.push('State the actual design brief.');
 if(observed.length<3)errors.push('Observe at least three relevant live references before clearing this gate. If access is blocked, record the issue and leave the release unverified.');
 for(const url of supplied){if(!isURL(url)||!refs.some(r=>r?.url===url))errors.push('User-supplied reference missing from ledger: '+url)}
 for(const r of refs){
  if(!r||!isURL(r.url)){errors.push('Invalid reference URL.');continue}
  if(r.access==='unavailable'){if(!meaningful(r.reason))errors.push('Describe access issue: '+r.url);warnings.push('Unobserved reference: '+r.url);continue}
  if(r.access!=='observed'){errors.push('Specify observed or unavailable: '+r.url);continue}
  if(!meaningful(r.viewport)||!meaningful(r.observedAt))errors.push('Record viewport and observation date: '+r.url);
  if(!Array.isArray(r.sections)||r.sections.length<3)errors.push('Inspect at least three relevant states or sections: '+r.url);
  else for(const s of r.sections){if(!meaningful(s.name)||!meaningful(s.observation)||!meaningful(s.transfer)||!meaningful(s.evidence))errors.push('Missing section observation, transfer or evidence: '+r.url)}
  if(!meaningful(r.motion)||!meaningful(r.exclusion))errors.push('Record observed motion (or limitation) and what not to imitate: '+r.url)
 }
 const directions=Array.isArray(doc.directions)?doc.directions:[];
 if(directions.length<2||directions.some(d=>!meaningful(d.name)||!meaningful(d.distinction)||!meaningful(d.evidence)))errors.push('Compare at least two distinct rendered compositions with evidence, not just palette options.');
 if(!directions.some(d=>d.name===doc.chosenDirection)||!meaningful(doc.choiceRationale))errors.push('Name selected direction and rationale.');
 for(const axis of axes){const c=(doc.comparisons||[]).find(x=>x.axis===axis);
  if(!c||!meaningful(c.reference)||!meaningful(c.ours)||!meaningful(c.change)||!meaningful(c.evidence))errors.push('Missing specific reference comparison: '+axis);
 }
 const feedback=Array.isArray(doc.feedback)?doc.feedback:[];
 for(const f of feedback){if(!meaningful(f.rejection)||!meaningful(f.response)||!meaningful(f.evidence))errors.push('User feedback needs rejection, response and evidence.');if(f.status!=='resolved')errors.push('Unresolved user feedback: '+(f.rejection||'unspecified'))}
 if(!['iterate','ready'].includes(doc.decision))errors.push('Decision must be iterate or ready.');
 if(doc.decision==='iterate')warnings.push('Explicitly awaiting another design iteration.');
 if(Array.isArray(doc.unresolved)&&doc.unresolved.length)errors.push('Unresolved release limitations: '+doc.unresolved.join('; '));
 if(!meaningful(doc.userJourneyEvidence))errors.push('Record actual browser result of the primary journey.');
 return {errors,warnings,ready:doc.decision==='ready'&&errors.length===0,note:'This checks completeness of reported evidence, not truth or aesthetic quality. Inspect the evidence and user acceptance independently.'}
}
