# Unified design-engineering reference

This is an original synthesized reference, not a wholesale copy of third-party skills. Use the source index to consult specialist detail if the circumstances require it. No remote installer or skill is executed automatically.

## Design decisions by surface

| Surface | Primary decision | Density & motion | Verification |
|---|---|---|---|
| Creative studio / editorial | An original visual proposition and image-led story | Varied pacing, signature reveal tied to subject | 3-second comprehension, navigation and independent case pages |
| Commercial product / storefront | Product, price, variants and confidence | Product-led photography; selection feedback, quiet checkout | Complete local/cart workflow, accurate totals, no fake commerce |
| SaaS / operations | A real repeated task; status and information architecture | Dense when justified, stable controls, concise feedback | Real edits, sorting/filtering/empty case, refresh persistence |
| Mobile | Thumb reach, reading order, safe areas, native expectations | Gesture optional; compact choreography, not desktop shrinking | Tap/keyboard alternatives, long copy, portrait and landscape |
| Data-rich dashboard | Correct comparisons, units and priorities | Tables for lookup, charts for patterns; motion only for change | No misleading axes; accessible data alternatives |

## Product and company selection

For a new studio portfolio or owned-product lab, grade potential projects on (1) important real problem, (2) specific audience with plausible demand, (3) recognizable differentiation, (4) visual storytelling inherent in the product, (5) complete executable demonstration, (6) realistic maintenance/revenue path. A creative website cannot rescue a vague product. An audit tool, quote workflow, accessibility inspector or creative editor can be stronger proof than another invented beverage or hardware brand, provided it actually works. Balance expressive brand exercises with software that demonstrates real value. Do not pretend a prototype has customers, pricing success, or actual business performance. User feedback and validated user needs beat model-generated market assumptions.

## Design system contract

Record the actual purpose and tokens in a project DESIGN.md. Do not stamp a fixed palette across unrelated products. Prefer a small semantic contract:

- A sentence defining the product's purpose, one audience, primary user journey, and one distinctive visual motif.
- Color roles rather than an unlabelled swatch list: text, surface, emphasis, action, warning, danger, focus. Verify pairs where used, including muted text and icons.
- Typography sizes, weights, leading, tracking, fallback, and mapping to headings/body/numerals. Use real measurements; scale intentionally across widths.
- Space and layout rules: gutters, max text measure, control heights, alignment, grid breaks and intentional exceptions.
- Material and media: camera perspective, crop, photographic style, lighting, texture, surface detail, illustration/icon geometry, license/source. Specify what must remain real and never stretch a product or crop key details.
- Component anatomy and state tokens. Separate navigation from actions; buttons/links do what they promise. State distinctions include unavailable, focus, error, success, selected and loading.
- Motion and reduced motion. Define UI feedback, state transition and editorial choreography separately.
- Approved examples and anti-examples, with why. Store correction and context, not just a negative phrase.

Google's DESIGN.md open format is an optional interoperability target; adopt its published spec when the client requires machine-readable lint/export, rather than implying this informal checklist is spec-conformant.

## Reference study worksheet

For each reference, record URL, observed date, viewport, surface and at least one specific insight:
- Which element wins attention first? What does the business offer? What remains understandable without images or motion?
- Identify the composition rule: grid/asymmetry, overlap, section boundaries, size contrast, headline hierarchy and type rhythm.
- Inspect the transition live: beginning, middle, end and reverse. Measure approximate motion duration or scroll distance from actual observation. Does it preserve orientation?
- Follow a meaningful CTA and work case; record whether the thing promised is real.
- Inspect mobile reinterpretation, crop, accessible controls and loading.
- Pick a transferable principle and a reason it belongs in this project. Do not copy trademark assets, exact design or distinctive compositions.

## Intentional visual craft

Start with the product, narrative or workflow. For a design studio, distinguish actual tools and product demos from fictional-client concepts. Give each case a distinct identity and story, not the same hero with alternate color. A realistic campaign needs correct physical product details, staging, shadows, material roughness and art-directed photography. If generated imagery is better than unconvincing handcrafted geometry, use it with honest provenance. For film, prefer continuous shot design, coherent lighting, actual object/camera motion and rhythm with a clear opening and end, not animated photos posing as a film.

Score identity on memorability *and* fit. A custom typeface is not automatically necessary; make deliberate typography decisions, use appropriate assets or custom lettering when the brand merits them. Avoid universal banned-font lists. Generic layouts arise when the same solution can be swapped onto unrelated brands unchanged.

## Motion decision table

| Interaction | Suggested starting behavior | Things to verify |
|---|---|---|
| Press/hover/focus | Immediate visible feedback through color, opacity or small transform | Keyboard/touch equivalent; no delayed activation |
| Popup/dialog | Short eased entry and shorter exit; stable anchor and focus | Escape, outside close if suitable, restore focus, no layout jump |
| Tab/view/sort | Shared spatial anchor, change only affected content | Interruption, reduced motion, no delayed data |
| Gesture | Follow input directly; release based on motion and boundaries | Reversal, cancel, keyboard / tap alternative |
| Editorial scroll / hero | One behavior related to a visual concept; transform image/text while preserving navigation | Reverse scroll, resize, scroll restoration, reduced motion, meaningful reading order |

Choose simple native CSS transitions for simple changes, the Web Animations API or Motion/GSAP for genuine coordination, and WebGL/Three.js only when scene geometry, shaders or camera movement materially add value. Favor compositor-friendly properties and explicit transitions. Avoid forced scroll interception, incessant moving UI, animations that hide information, and cursor-only effects required to use the product. Provide user controls where essential for media/accessibility, respecting design taste without sacrificing access. Reduced-motion mode should retain usable content, not simply delete everything.

## Engineering and real-world copy

Every label should name a user action or outcome. Don't expose implementation artifacts as marketing benefits unless the audience genuinely wants them. Use one clear CTA; avoid fictional results, clients or testimonials. Document demos accurately and avoid misleading endorsements. Make controls genuinely functional before presenting them as "live." Use a familiar component primitive when suitable rather than recreating fragile accessibility. Preserve existing behavior and data, respect the project framework, and don't install unnecessary dependencies.

## Anti-template review

Ask: if brand and images disappear, would this still be a recognizable concept? Is the lead image specific to the subject? Are all sections the same cards? Are headlines vague and labels redundant? Could an unfamiliar visitor identify the offer and complete its key task? Which one meaningful visual risk makes the experience distinct? If the answers are weak, change hierarchy, concept and assets instead of adding more animation.
