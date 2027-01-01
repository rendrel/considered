# Architecture direction: from needs to system

Design quality begins with the product's real capabilities. No universal frontend/back-end stack. For a new product, read this before implementation or choosing hosting; for an existing system, inspect and preserve the approved architecture unless a concrete constraint requires change.

## Discovery
Ask only consequential unanswered questions, batch them, and continue reversible research while awaiting answers:
- What outcome, audiences and platform(s) matter? Which core use cases require auth, collaboration, payments, files, live updates, offline, background jobs or external integrations?
- What data must persist, who owns it, sensitivity, deletion/export, tenancy, compliance and geographic constraints?
- Launch scale, traffic pattern, acceptable latency/availability and plausible 10x growth? RPO/RTO if valuable data. Never invent traffic estimates or claim theoretical capacity as measured.
- Budget, team/skills, deployment environment, runtime preferences, deadlines, operational capacity and maintenance responsibility.
- Which parts are MVP/demonstration and which need real production backend? Do not simulate a real success or pick a paid provider without approval.

Write an ADR: decision, alternatives, concrete tradeoffs, assumptions, rejected options, smallest viable architecture, explicit triggers to revisit and test plan. Match stack to constraints, not agent habit.

## Frontend
- Content-only, high SEO: static/generated or server-rendered HTML, consider Astro, existing framework, or plain semantic HTML. Avoid a huge hydration layer.
- Rich application: compare React, Vue/Svelte or existing framework; router and state needs, accessibility, server data cache, forms, error boundaries. Choose SSR/SSG/SPA per route based on SEO, freshness, auth and interaction.
- Native features/offline: consider PWA or platform-native, data sync/conflict strategy, device API and store distribution. Mobile layout and keyboard semantics are acceptance criteria.
- Immersive media: separate accessible content from renderer; streaming/optimized assets, lazy hydration, budget on graphics, static fallback.
 
## Backend
- Personal/local-only prototype: local persistence (IndexedDB or SQLite) may suffice; make limitations explicit.
- Stateful CRUD/team/commerce: a modular monolith with well-defined domain boundaries, transactional relational database, migrations with rollback, authorization per action and per tenant. Compare a managed stack with conventional service/container. Don't assume Supabase/Firebase/serverless suitability.
- Burst-driven or infrequent stateless requests: evaluate serverless/edge only with runtime limits and cold starts, relational connection pooling, egress, background work and regional constraints. Provide realistic cost model and avoid provider-specific lock-in unless justified.
- Continuous real-time/multi-user collaboration: WebSockets/SSE/managed pub-sub, durable session state, authorization and reconnection/resumption; define conflict resolution and ordering. Durable queues for long jobs, idempotency, retries, dead-letter handling and observability.
- Multiple domains with genuinely independent throughput or independently deploying ownership teams: consider services/event-driven patterns; microservices add operational, consistency and networking overhead. Defer until demonstrated need; modular seams help later extraction.
- Files/media: object storage, direct scoped uploads, validation, signed URLs, lifecycle and malware screening when relevant. DB stores metadata, not giant binaries by default.
- AI features: provider abstraction only where multiple providers are genuinely required, server-side secrets, quota/token costs, prompt injection defense, user-data minimization, bounded tools, consent and evals. Don't automatically send private data to external models.

## Quality and growth
Define performance SLOs, p95 on representative workloads, cache correctness, DB indexes/query plans, pagination, backpressure, rate limits, failure/timeout behavior and cost per use. Test auth, tenant isolation, concurrency, migrations, backup restoration, security and recovery. Load-test only authorized staging/synthetic systems; separate assumption from measured throughput. No unnecessary Kubernetes or distributed database merely to sound scalable. Measure actual bottleneck, document threshold to scale, and keep a credible migration path.

### Source anchors
[AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html), [Azure architecture styles](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [Matt Pocock architecture skills](https://github.com/mattpocock/skills), [Vercel React performance guidance](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices). Vendor-specific skills are optional after a platform is selected, not independent architecture decision makers.
