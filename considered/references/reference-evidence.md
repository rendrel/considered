# Reference evidence and visual quality gate

A supplied reference is a requirement to study, not a URL to list. For substantial new builds, spend time on the live desktop and mobile layouts, navigate key sections, observe actual scroll/hover/interaction behavior, and record why the design works for its own product. If possible capture a still at three distinct sections/states and two motion frames; compare the same states in your own build. Do not mistake a web snippet or thumbnail for a visual inspection.

Create a project-local reference-review.json. Include a brief string, userReferences (URLs), references, directions, chosenDirection, choiceRationale, comparisons, feedback, userJourneyEvidence, decision and unresolved (issues). It records the brief, all user references, every reference's access status and observed states, specific transferable decisions and exclusions, two distinct rendered candidate directions, five concrete side-by-side comparisons, user feedback, and the browser journey evidence. Record real evidence links or local files, not made-up measurements. Set decision to iterate until the review and user feedback are satisfied.

Run `node cli.mjs reference-review reference-review.json` (or the installed skill's scripts/cli.mjs). A nonzero result means the reference gate is incomplete. A passing result is only a completeness check of the recorded evidence, not verification of its truth or an aesthetic score. If inspection is blocked, record the actual issue and keep the gate unverified. The user may choose to proceed with limitations, but never call an unverified design reference-quality.

For client-facing AI sites, require real product demonstrations and an obvious path to use/install; an abstract logo loop is not sufficient. Show concrete outputs, distinctive visuals, representative interactions and an honest setup flow. Reference sources explain the mechanism; their assets and identity must not be copied.


## Record format

- For each observed reference, include url, access ("observed"), viewport, observedAt, motion, exclusion and three or more sections. Each section needs name, observation, transfer and evidence. For unavailable references, set access to "unavailable" and record a reason.
- Provide two or more directions with name, distinction and evidence. Use the selected name in chosenDirection.
- For each comparison axis (composition, typography, imagery, motion and product-proof), document reference, ours, change and evidence.
- Record feedback using rejection, response, evidence and status. Use "resolved" only after verifying the correction. Keep decision at "iterate" until issues are resolved. Then use "ready".
