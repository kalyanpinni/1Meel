# Revision 3 — CORE ingredient information popup

Baseline: 1MEEL_CORE_Round2_Revision2.zip. Approved Option A, Patients & Families → CORE only.

## Changes
- Replaced the permanently displayed description panel with an initially closed native HTML dialog. All nine existing ingredient buttons open their own details; existing ingredient deep-link IDs remain supported.
- Centered white desktop modal (maximum 560px); mobile bottom sheet below 640px, scrollable content for smaller viewports, visible close buttons and navy/teal styling.
- Native modal background inertness and keyboard focus containment; Escape, X, Close and backdrop dismissal, focus returned to the triggering ingredient without scrolling. Background body scroll locked while open and restored on close/unmount.
- Existing ingredient names, group summaries, all patient descriptions and safety notes read directly from unchanged data. No images, routes, packages, scientific claims, backend or other pages changed. Added only a short instruction to select an ingredient.

## Verification
- Source parsing/transpilation of all 45 TypeScript files, previous Round 1/2 and Revision 2 source invariants, and additional popup structural checks: PASS.
- Live browser interactions, actual rendering, dependency-aware typecheck and production build: not verified in this environment (dependencies unavailable).

## Local acceptance checklist
1. Open `/core` at 100% zoom: no default description panel or popup. All nine ingredient buttons and the existing architecture artwork remain visible.
2. Click every ingredient: the corresponding category, name, What it is, Why it is included, and note appear in the modal. Verify the L-glutamine critically ill warning is retained.
3. Close using X, Close, Escape and a backdrop click. Confirm no route or scroll-position jump, keyboard focus returns to the trigger and body scrolling resumes. Repeat for several selections.
4. Keyboard: Tab to an ingredient, press Enter/Space, Tab and Shift+Tab inside dialog, Escape to dismiss. Confirm background is not interactive while open.
5. Test 390px and 320px widths, and 125%/200% browser zoom. Confirm sheet content scrolls without clipping, title wraps and close controls are reachable.
6. Open `/core#inside-pea` directly and verify the corresponding ingredient opens. Navigate away and revisit CORE; confirm no modal remains open on a normal visit.
7. Run `npm ci`, `npm run typecheck`, `npm run build`, and `npm run dev -- --port 5173` on a local environment with npm access.

All previous release holds remain in force. No deployment or publication approval.
