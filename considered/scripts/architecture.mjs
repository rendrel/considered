export function architecture(r={}){
 if(!r||typeof r!=='object'||Array.isArray(r))throw Error('Expected a requirements object');
 const questions=[];
 const ask=(key,question)=>{if(r[key]===undefined||r[key]===null||r[key]==='')questions.push({key,question})};
 ask('purpose','What is the primary outcome or use case?');
 ask('existingStack','Existing approved framework/backend, or new project?');
 ask('sharedData','Will accounts, multi-user data or cross-device sync be needed?');
 ask('seo','Must public content be searchable and fast on first load?');
 ask('realtime','Must multiple users see live updates?');
 ask('dataSensitivity','What data is private, regulated or financially sensitive?');
 ask('peakRequestsPerSecond','Expected peak throughput, or unknown?');
 ask('monthlyBudget','Hosting/API monthly budget, or unknown?');
 const warnings=[],reasons=[],alternatives=[];
 let frontend,backend,storage,workers;
 if(r.existingStack && r.existingStack!=='new' && r.existingStack!=='unknown'){frontend='Preserve '+r.existingStack+' where suitable; assess evidence of actual bottlenecks.';reasons.push('Existing investment and project behavior take precedence.')}
 else if(r.native===true){frontend='Compare native mobile/desktop and PWA against device APIs, offline and store needs.'}
 else if(r.seo===true && r.richInteraction!==true){frontend='Static generation / server-rendered semantic HTML; hydrate only interactive components.'}
 else if(r.richInteraction===true||r.sharedData===true){frontend='Component framework selected by team ecosystem, route-level rendering and task complexity.'}
 else {frontend='Plain semantic HTML/CSS/JS or lightweight static generator; add framework only if behavior earns it.'}
 if(r.sharedData===false && r.realtime!==true && r.payments!==true && r.auth!==true && r.backgroundJobs!==true && r.serverSecrets!==true){backend='Static or local-first; no backend by default.';storage='Local storage/IndexedDB/SQLite as required; no shared-data claim.';reasons.push('No server state currently indicated.')}
 else if(r.sharedData===true||r.auth===true||r.payments===true||r.realtime===true||r.backgroundJobs===true||r.serverSecrets===true){backend='Modular API/service with explicit domain boundaries; compare managed PaaS and conventional deployment.';storage='Transactional relational DB if data is relational; object storage for files; evaluate key-value cache only when measured.';reasons.push('Shared state or private server-side operations need a trustworthy service boundary.');alternatives.push('Serverless/edge for burst workloads if runtime/connection constraints fit.')}
 else{backend='Undecided until state, authentication and persistence requirements are confirmed.';storage='Undecided.'}
 if(r.realtime===true){workers='Durable pub/sub or WebSocket/SSE; define reconnection, ordering and conflict handling.';reasons.push('Realtime requires persistent coordination beyond stateless request handling.')}
 if(r.backgroundJobs===true){workers=(workers?workers+' ':'')+'Durable queue, worker, idempotency, retry and dead-letter.'}
 if(r.dataSensitivity&&r.dataSensitivity!=='none'&&r.dataSensitivity!=='unknown')warnings.push('Require threat model, authorization checks, account/tenant separation, retention, encrypted transport and recovery; consult applicable policy.');
 if(r.payments===true)warnings.push('Use approved hosted payment provider; server-verified idempotent webhooks, never fake checkout.');
 if(r.peakRequestsPerSecond==='unknown'||r.peakRequestsPerSecond==null)warnings.push('No credible throughput estimate; define and test one, do not claim capacity.');
 if(typeof r.peakRequestsPerSecond==='number'&&r.peakRequestsPerSecond>=1000)warnings.push('High declared peak; profile query/IO bottlenecks, caching, connection limits and load in authorized staging; separate services only if measured or operationally necessary.');
 if(r.monthlyBudget==='unknown'||r.monthlyBudget==null)warnings.push('Cost cannot be compared reliably until budget, usage and provider prices are known.');
 return {status:questions.length?'questions-needed':'advisory-draft',questions,frontend,backend,storage,workers:workers||'No extra worker until justified.',reasons,alternatives,warnings,validation:['Define throughput, latency and availability goals','Test primary user journey and error states','Verify authorization, tenant separation and data export','Check migrations, backup/restore, observability and rollback','Verify cost and resource use using representative workload','Write architecture decision with alternatives, assumptions and scaling triggers'],note:'This ruleset provides a preliminary assessment, not an authoritative platform recommendation or a load-test result. Do not provision services automatically.'}
}
