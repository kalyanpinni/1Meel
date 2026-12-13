# Consolidated validation results — Round 2 local review

## Executed checks

| Check | Result |
|---|---|
| TypeScript source parsing and transpilation of all 45 TS/TSX files with installed global TypeScript | PASS |
| Round 1 regression invariants: 27 FAQ entries, 9 ingredients / 4 groups, 9 audited evidence rows and 15 audited references | PASS |
| Round 2 source invariants (guide, audience navigation, scoped spacing, source links, exact banner removal, sole-source warning, image assets) | PASS |
| Contact disabled and submission prevented; nutrition data null | PASS |
| package.json, package-lock.json, original clinical reference and audited data, FAQ data, ContactPage, inquiry service, migrations, original DPIIT PDF and original stage videos/posters compared to Round 1 | PASS — byte-identical |
| Approved Rev 03 preparation guide PDF compared with supplied approved file | PASS — byte-identical |
| Corrected rotation metadata compared with Dec 11 GIF | PASS — 30 frames, 100 ms per frame, 3-second cycle, infinite loop |
| Visual inspection of four revised carton crops, 30 rotation frames (contact sheet), vision crop and approved PDF render | Review performed; inspect retouching, edge frames and live layouts locally |
| Secrets / actual .env in source | None found in project |
| npm ci | BLOCKED: dependency fetch failed with EAI_AGAIN and npm exit-handler error |
| Dependency-aware TypeScript typecheck, Vite build, ESLint, browser E2E, visual regression | NOT RUN — missing installed dependencies |

`node scripts/source-audit.cjs` after `npm ci` reruns the source invariants. Static parsing is not a substitute for full typecheck or browser testing.

## Local regression checklist

First run `npm ci`, `npm run typecheck`, `npm run build`, `npm run dev -- --port 5173`. Do not deploy until these and the release checks pass.

| Route | Verify |
|---|---|
| `/` | Original rotating-carton motion only here; label CORE, 12 sachets / 40 g / 480 g; pause/play, reduced-motion fallback; original hero and meal section |
| `/core` | Product art, 2×2 Why CORE labels, no duplicate alongside-meals section; all safety information; nutrition button disabled; video stages and guide toggle/download; PDF directions, caregiver, availability, 4 FAQs |
| `/approach` | Compact commitment banner, text and gold closing line, existing links |
| `/our-story` | Vision text live, no duplicate raster text, approved shared-vision image, existing company/registration/certificate details |
| `/faqs` | All 27 questions, search and topic filters |
| `/contact` | Existing category query links, disabled submit and no requests |
| `/professionals` | Static carton and unchanged ingredient discs, intended-use/safety, scientific overview |
| `/professionals/formulation` | Navy/gold Full Evidence Summary links to Evidence; quality icons unchanged |
| `/professionals/rationale` | Reduced gap only after opening rationale copy; literature links work |
| `/professionals/evidence` | All 9 summaries, 15 audited references, filters, caveat |
| `/professionals/clinical-considerations` | Seven exclusions retained; L5–L8 links navigate to corresponding Knowledge Center anchors; compact Medical Enquiry banner |
| `/professionals/knowledge-center` | Legacy L-series and audited references, filters, PDF previews/downloads |

For both audiences: tabs at top-left, switch from any of the 12 routes (especially shared Contact/Our Story) to respective Overview, verify menu and scroll top, active-tab no-op, refresh/deep links, browser back/forward, root defaults to Patients & Families even with saved HCP selection, first visit with cleared storage. Check at 360, 390, 768, 1024 and 1440 px; no overflow, keyboard focus visible, text legible, images natural. No global private-review banner on any route; noindex and safety caveats remain. Test all 4 videos and compare visible animation against the written preparation instructions before release. Confirm carton artwork at full size and review the motion loop; label overlays are not final commercial artwork.
