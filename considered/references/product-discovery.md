# Product usefulness and vague follow-ups

The correct response to a vague prompt is not automatically a website. Establish a real user, a real problem, the current workflow, an end-to-end journey, data sources, required persistence, constraints and measurable acceptance tests. For production software, a functional UI fixture with fictional data is not evidence of real utility, security, demand or reliable delivery. Investigate how a target user solves the problem now; identify where a new product saves time, money or effort. Ask only questions whose answers materially affect the outcome. If assumptions remain, state them and work on reversible exploration without claiming production readiness.

Use `node cli.mjs intake product-brief.json` (or installed scripts/cli.mjs). The advisory checker identifies missing fields; it is not a product manager or evidence of demand. A marketing site only needs the public audience, proposition, primary journey and acceptance criteria. Real software also needs data, constraints, current workflow and at least two action/expected-result tests. The architecture check remains separate.

## Vague follow-up prompts

A follow-up normally refers to the existing project, not a fresh design. Load the actual source, latest rendered state, prior choices, DESIGN.md, TASTE.md, reference-review.json and unaddressed feedback. Identify what the user disliked and what they accepted. Do not destroy existing working features or replace a chosen identity merely because they say "better", "more premium", "make it alive" or "less AI".

Use `node cli.mjs follow-up continuation.json` with the actual prior source revision, primary journey, accepted choices, reference URLs, unresolved feedback and evidence-backed issues. The result suggests the scope of work and flags missing context. Then:
- If the request is generic and the context/evidence is sufficient, diagnose and act; avoid unnecessary questions.
- If the critique gives a clear target, make that change, not a whole-site rewrite.
- Ask one focused question only when a choice would significantly alter a user's accepted direction, cost, privacy or architecture.
- Compare before/after using the same user journey and viewport; reproduce the problem, show the fix, and test for regressions.
- Record what was actually accepted, not what you assume the user will like. Remember feedback within the project's scope.

Examples: "make it professional" after generic navigation = inspect references and fix actual navigation, copy and hierarchy, not automatically darken colors. "more alive" after a motion complaint = identify meaningful states with observable transitions and verify them, not add an arbitrary animated logo. "better" when the user approved the palette and layout = preserve both while addressing documented weaknesses.

## Discovery interview, including creative requirements

For an ambiguous new brand, website, SaaS, or substantial feature, do a genuine discovery interview before selecting architecture or art direction. Ask several meaningful questions, grouped into short batches or suggested choices, and show visual directions where taste is hard to express. Ask about business purpose, real user and workflow, pages/features, production scope, references and specific liked/disliked details, visual identity and typography, motion, available content/proof, and material constraints. A user can give vague answers, say "you decide", or choose from options; document those as explicit delegated decisions rather than inventing facts. Do not require the user to be good at prompting.

For informal follow-ups or poor grammar, preserve the raw request, normalize obvious typos and shorthand using actual project context, and distinguish interpretations before acting. `follow-up` accepts an optional agent-written normalizedIntent and explicit ambiguities array (material/resolved/question). It can classify additions, bug fixes, content changes, removals, layout, identity, motion, architecture and open-ended refinement, but semantic inference is the agent's responsibility, not regex. If the user says "put tht thing in side and make it not slow" and there is a single obvious referent, use it; if there are several, ask which specific item and behavior are intended. For big changes ask enough questions to avoid a disappointed user. For obvious reversible changes, do not interrupt merely to confirm spelling or trivial choices.

### Creative delegation and multiple follow-ups
Record `decisionMode: "creative-freedom"` or `delegatedDecisions` when the user explicitly delegates visual choices. Intake returns internal design tasks for reference direction, identity, motion and assets, but does not waive data, security, budget, scope and functional requirements. Use `inspectableContext: true` to research existing code and reference evidence first. A recorded inference needs a basis; consequential ambiguity isn't silently resolved. Follow-up includes an `intents` array for combined requests; retain original words and normalized intent, verify each independently. CLI remains advisory.
