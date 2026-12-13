# Post-Round 2 review fixes

## Changes
1. Removed the startup root redirect that restored a saved HCP selection. `/` is route-driven and always selects Patients & Families. Direct HCP URLs and shared-page audience persistence remain intact. Existing top-left tabs and explicit audience switch navigation are unchanged.
2. Scoped spacing to Our Story/About: editorial rows 24px per side mobile, 32px desktop (previously 48–96px); intro bottom 12/16px; vision 32/40px per side; company section 40/56px per side. Existing copy, assets, colors and section order retained. This is a proposed visual refinement based on source inspection, not a completed live visual approval.
3. All six formulation categories use the same fixed table layout with colgroup proportions Component 26%, Formulation role 38%, Identity 18%, References 18%. Consistent left/top alignment, same existing cell padding, wrap text, minimum table width 760px with keyboard-accessible local horizontal scrolling. Existing rows and links preserved.

## Validation
- Existing 45-file TypeScript syntax/transpilation audit and Round 1/2 source invariants: PASS.
- Six categories, shared colgroup, column proportions, root route and absence of startup redirect: source checks PASS.
- Dependency-aware typecheck, Vite build and full browser interactions: not executed in this environment; dependencies unavailable. Standalone browser layout check timed out; visual confirmation required locally.
- No dependencies, scientific data, images, videos, backend, or approved copy changed.

## Local checks
Open `/` after selecting HCP and closing/reopening the site; expect Patients & Families. Refresh `/professionals/formulation`; expect HCP. Switch from Contact/Our Story both ways; expect respective Overview. Check Our Story desktop and mobile for comfortable gaps. Compare all six table column positions at desktop width and test local scrolling at 390px. Run `npm run typecheck`, `npm run build`, `npm run dev -- --port 5173`.
