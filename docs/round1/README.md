# 1 MEEL CORE — updated React project (client design review)

This is an in-place update of `project-bolt-11dec.zip`, not a newly generated site. The original ZIP remains unchanged. React 18, TypeScript, Vite, Tailwind and existing dependencies remain. No additional packages were introduced. No backend or deployment changes were made.

**NOT APPROVED FOR PUBLIC RELEASE.** The source includes review-only scientific summaries, legacy packaging artwork and illustrative imagery, plus a preparation concept. Keep the preview private/access-controlled. The visible design-review notice and noindex tag are not security controls. Do not publish to the live GCP site until the release checklist is cleared.

## Run locally or in Bolt

Use Node 22.12+ (or the version required by the pinned Vite dependency). Extract ZIP. The directory containing `package.json` is the project root.

```sh
npm ci
npm run typecheck
npm run build
npm run dev -- --host 0.0.0.0
```

For production-build review, `npm run preview -- --host 0.0.0.0`. BrowserRouter needs SPA fallback for direct routes; existing `_redirects` is retained. GCP reverse proxy must continue to serve `index.html` for application routes.

## Important files

- `src/pages/` — updated existing routes, no duplicate application.
- `src/components/ui/Editorial.tsx`, `src/index.css` — shared design system.
- `src/components/core/` — ingredient interaction, nutrition scaffold, prototype preparation sequence, caregiver checklist and featured FAQ.
- `src/data/auditedEvidence.ts` — nine scientific summaries and 15 audited Vancouver references from the approved Point 13 review; public wording not cleared.
- `src/data/nutrition.ts` — returns null until verified nutrition label values available.
- `src/data/faqs.ts` — 27 existing FAQs, four updated.
- `src/lib/pdf.ts`, `src/components/professionals/ResourceLibrary.tsx`, `src/components/CertificateModal.tsx` — browser PDF generation and document viewer.
- `public/images/` — optimized artwork crops, not full webpage screenshots. See `ASSET_MAPPING.md`.
- `public/videos/review/` — illustrative stage prototypes; never use as final preparation instructions.
- `PENDING_REQUIREMENTS.md`, `IMPLEMENTATION_STATUS.md`, `TEST_RESULTS.md`, `BOLT_FINAL_REVIEW_PROMPT.md` — handoff documents.

Original `.env` was deliberately excluded. `.env.example` is empty, because contact submission is disabled. Backend service source and migrations remain unchanged. No secret keys are needed for this review. Original large medical source HTML and obsolete unused media were omitted from this handoff; they remain in the unmodified baseline archive. Keep all confidential material out of public assets.

## Validation limitations

Dependency installation was attempted but the package registry could not be resolved (EAI_AGAIN). The exact dependency graph cannot be installed in this environment; a full Vite build, dependency-aware TypeScript check, lint and live React browser regression were not completed. Source parsing/transpilation and data/asset checks are recorded separately. The first Bolt task is build verification, then visual review. Do not represent this ZIP as production-tested.
