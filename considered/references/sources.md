# Specialist sources and standards

The [catalog](../scripts/catalog.json) records upstream revisions. The installer includes a reviewed copy of pick-ui-library and its MIT notice in [reviewed.json](../scripts/reviewed.json). Installing that specialist requires an explicit request. Other entries are suggestions for the agent to review if available.

| Source (official) | What to take from it | License / boundary |
|---|---|---|
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Brief-specific identity, typography, composition and self-critique | Apache 2.0 per skill LICENSE |
| [Impeccable](https://github.com/pbakaus/impeccable) | Specialized polish, anti-pattern critique, audit, and persistent product/design context; optional detector | Apache 2.0, includes upstream notices |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Motion intent, choreography, interruption, gestures, layout shifts, test scenarios, taste capture | MIT; choose specialist skill, not all at once |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Explore industry-specific patterns, token research, responsive design, option generation | MIT; use as hypothesis generator, not designer replacement |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Accessibility, forms, interactions, resilience and web implementation review | MIT; add actual browser tests |
| [Vercel agent skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | A structured UI review with a pinned checklist | Consult upstream pinned reference when using their audit |
| [Google DESIGN.md](https://github.com/google-labs-code/design.md) | Cross-agent persistent semantic design systems, machine-readable tokens and rationale | Apache 2.0; official spec has its own schema |
| [Google Stitch skills](https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-utilities/skills/design-md) | Extract from existing designs instead of resetting style | Stitch-specific workflow; use only with access |
| [gstack design review](https://github.com/garrytan/gstack/blob/main/design-review/SKILL.md) | Browser-based evidence, targeted fix-and-retest loop and discriminating release evidence | MIT repo; more specific upstream notices may apply |
| [Agent Skills](https://agentskills.io/) | Portable name, description and progressive-disclosure folder layout | Open specification; actual client loader varies |
| [Playwright](https://playwright.dev/docs/test-snapshots) | Comparable rendered evidence and journey tests | Optional local test dependency |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Normative accessibility criteria and minimum requirements | Technical standard; no claim of full conformance from our helper |

Reference research should be based on the specific product, audience and interaction. Inspect the actual pages; record the relevant design decisions without reproducing their distinctive identity.

Optional runtime building blocks: [Motion](https://motion.dev/), [GSAP](https://gsap.com/docs/v3/), [Three.js](https://threejs.org/docs/), [Radix](https://www.radix-ui.com/primitives), [React Aria](https://react-spectrum.adobe.com/react-aria/), and the project's existing components. Choose tools only when the experience requires them. This skill intentionally has no mandatory framework or external API.

## Reference discovery and product benchmarks
- [Lapa Ninja](https://www.lapa.ninja/): first-pass curated reference discovery by industry, page, section and motion. [Optional official MCP](https://www.lapa.ninja/mcp/) requires Pro access.

- [Hallmark](https://github.com/Nutlope/hallmark): MIT, art-direction vocabulary and visual design practices.
- [UI Styling](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): MIT, product interface styling and design selection.
