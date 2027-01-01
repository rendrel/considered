# Evidence and release gate

## Hard blockers (do not call complete)
- Broken primary flow or navigation, misleading CTA, data loss, inaccessible essential content, uncontrolled horizontal page overflow, unreadable text, major responsive overlap, uncaught runtime exception, missing key assets.
- In a real product, important error, empty, loading or recovery state not handled. Respect the system's accessibility preferences and keyboard.
- Insufficient evidence: a screenshot does not verify a click; source code does not verify a render. If a browser, API or device is unavailable, report what is untested.
- Unapproved publication, hidden external data transfer, fictitious commercial claims or rights/provenance issues.

## Human visual rubric (0–5 for each; subjective, never generated metrics)
1. Identity and concept specificity.
2. Typography and legibility.
3. Layout, rhythm, hierarchy and responsive composition.
4. Asset quality, fit and provenance.
5. Motion coherence, directness and feedback.
6. Copy and business clarity.
7. Real user journeys, graceful error/empty/loading states.
8. Accessibility and performance evidence.

0 = broken or absent; 1 = generic/weak; 2 = partial; 3 = competent; 4 = polished and intentional; 5 = exceptional with concrete evidence. Grade against the brief and comparable work, not a universal style. Any hard blocker overrides score. Aim for every category relevant to the task at least 4 before asking for public release, with explicit limitations. No promise of awards.

## Automated helper

With a reviewed local Node 20+ and Playwright already installed (or install them via the user's approved setup), run:

    node PATH_TO_SKILL/scripts/audit.cjs http://127.0.0.1:PORT/ --out ./audit-evidence

Optionally set CHROMIUM_PATH for an existing system Chromium. The helper tests four viewports and reduced-motion mode for document width, visible unresolved internal anchors, empty buttons/links, image failures or missing alt, browser errors, and other structural warnings. It captures screenshots and JSON. It does not log in, follow external links, submit forms, run arbitrary third-party code, scan other origins, or modify project files. It is intended for authorized local/preview URLs. It does not establish WCAG compliance, real-world performance or aesthetics. Examine each warning: intentionally decorative images with empty alt and horizontally scrolling tables are valid when implemented appropriately.

For an actual product add project-specific tests:
- Primary journey: specify user actions, expected visible results and state changes.
- At least one negative/empty/long-data case. Re-open or reload for persistence.
- Test keyboard-only primary path and focus after overlays.
- Run reduced-motion checks with no loss of content and compare movement frames.
- Inspect desktop/mobile screenshots of start and end. Compare against reference intent, not screenshot pixel similarity to another company's site.
- Test clean install/build, real browser console, and measure performance under realistic conditions. Use axe/WCAG review where available. Record browser/device/viewport, date and assumptions.

## Compare the rendered design with the brief
Before implementation, render or capture at least three candidate compositions and the relevant live reference states; choose a genuinely different visual system, not superficial color variants. Compare the same first-view and core interaction side by side. Record five concrete differences in typographic voice, composition, brand-specific imagery, motion, and product proof. If the work still resembles a familiar AI template, stop; replace the composition rather than polishing it. For motion capture at least two states and test user-triggered interaction, reduced motion, and performance. A basic successful CLI test cannot clear a failed art-direction gate. User rejection is a failure datum: record it and change the workflow before repeating the test. 
Copy gate: remove redundant category labels, invented edition/date metadata, decorative numbered phases and generic footer descriptors unless they help a real visitor make a decision. A label is not a visual concept. Review the copy against the product's actual offer and ask whether each line informs or helps users act.
