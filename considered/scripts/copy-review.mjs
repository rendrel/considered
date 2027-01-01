const validRoles=new Set(['brand','heading','body','navigation','action','data','status','disclosure','metadata','legal','accessibility']);
const generic=/\b(unlock your potential|seamless experience|redefine the future|elevate your|next-level|where innovation meets|the future of|experience the power of|transform your journey|intelligence suite|booking intelligence)\b/i;
export function copyReview(doc){
 const issues=[],warnings=[],views=new Map();
 if(!doc||!Array.isArray(doc.blocks)||!doc.blocks.length)return{ready:false,issues:['Record actual rendered visible copy blocks.'],warnings};
 for(const b of doc.blocks){
  const text=typeof b.text==='string'?b.text.trim():'',view=b.view||'default';
  if(!text||!validRoles.has(b.role)||!['keep','remove','rewrite'].includes(b.decision)||typeof b.purpose!=='string'||b.purpose.trim().length<8){issues.push('Every block needs actual text, role, specific purpose and decision.');continue;}
  if(b.decision!=='keep'){issues.push('Pending '+b.decision+' in '+view+': '+text);continue}
  const by=views.get(view)||{terms:new Map(),disclosures:0,concepts:new Map()};views.set(view,by);
  const normalized=text.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,' ');
  if(normalized.length>6&&by.terms.has(normalized)&&!['navigation','action','data','accessibility'].includes(b.role))issues.push('Repeated nonfunctional copy in '+view+': '+text);
  by.terms.set(normalized,b.role);
  if(b.role==='disclosure')by.disclosures++;
  if(b.concept&&['body','heading','metadata','disclosure'].includes(b.role)){if(by.concepts.has(b.concept))issues.push('Repeated message in '+view+': '+b.concept);by.concepts.set(b.concept,text)}
  if(b.role==='metadata'&&!b.taskRelevant)issues.push('Decorative metadata without a task-relevant reason: '+text);
  if(generic.test(text))warnings.push('Possible vague marketing phrase; replace unless justified: '+text);
  if(b.role==='brand'&&/\.$/.test(text)&&!b.identityApproved)warnings.push('Unapproved trailing brand period: '+text);
 }
 const demoViews=Array.isArray(doc.demoViews)?doc.demoViews:[];
 for(const v of demoViews){const d=views.get(v);if(!d||d.disclosures===0)issues.push('Missing truthful demo/sample data disclosure in '+v);else if(d.disclosures>1)issues.push('Use one clear disclosure per view, not repetitive demo warnings: '+v)}
 return{ready:issues.length===0,issues,warnings,note:'This is a structural editorial check. Warnings require actual judgment; do not remove meaningful data, navigation, accessibility, credits, status, or required disclosures merely to reduce copy.'}
}
