# Point-by-point implementation status

“Implemented” below means source changes are present. It does not mean the compiled website was browser-tested. See TEST_RESULTS.md and BOLT_FINAL_REVIEW_PROMPT.md.

| Point | Scope | Source status / review notes |
|---|---|---|
| 1 | Consumer hero | Updated exact headline, supporting headline, description and two links; original static carton shown for design review. Replace label artwork before launch. |
| 2 | Product introduction | Updated copy and five highlights, derived photo-only asset from approved composition. Product representation needs label approval. |
| 3 | Alongside meals | Approved copy, standalone meal crop, medicine/meal disclaimer; preserved original clinical warning and links. |
| 4 | Ingredient architecture | Four categories, nine selectable ingredient buttons around cropped orbital artwork, preserved original ingredient detail and hash links. Motion is deliberately limited to CSS hover, not a fully animated 3D orbit. |
| 5 | Why CORE? | Approved text and convergence crop; dark editorial section. |
| 6 | Nutrition | Typed label schema, four summary metrics, accordions and modal prepared; data returns null and CTA disabled until approved. No invented values. |
| 7 | Intended profiles | Three portrait crops and approved descriptions; retained medical consultation and exclusion lists plus before-use guidance. |
| 8 | Preparation | Exact client headline/copy and disabled final guide; four individual MP4 prototypes with controls, one stage at a time, playing label, static posters and offscreen pause. Illustrative review-only, not final photo/medical guidance. |
| 9 | Caregiver | Single family scene crop, headline/copy, six original questions and copy/print; neutral all-negative message. Existing question/summary grid retained, so review its visual alignment in Bolt. |
| 10 | Approach | Four visual principles and exact commitment, live headings/text. Extracted four artwork crops rather than a single full infographic; pillar/ribbon effects simplified. |
| 11 | Story | Editorial question/belief/purpose rows, vision, existing company and DPIIT certificate panel, GST pending. No fabricated founders. |
| 12 | HCP overview | Exact revised copy, CTA links, static artwork and five summary items; no finished-product evaluation panel. Preserved existing clinical limitations, architecture and guidance. Visual crop needs final review. |
| 13 | Evidence | Nine full reviewed summaries, three columns, group filters, clickable reference anchors, all 15 Vancouver references and responsibility note. Legacy clinical/rationale refs retain distinct L-series, not silently renumbered. Medical review and source validation still required. |
| 14 | Knowledge Center | Search/category filters, six runtime scientific PDF types, original DPIIT PDF, shared native dialog viewer, download/open fallback; original monographs and professional QA retained. Revision dates omitted. Runtime PDF generation requires browser test. |
| 15 | FAQs | Updated exact four answers, retained 27 entries; topic navigation, search, counts, native accordions. Four single-column rows at CORE page end. |
| 16 | Availability | Dark navy/teal section, delivery scene crop, two distinct links, packaging details subject to label verification; placed before FAQ. No purchase/price promise. |
| 17 | Contact | Exact copy, five existing categories, inputs, privacy/safety, disabled Submit enquiry and preventDefault handler. No actual requests, no fake success. |
| 18 | Global style | Shared colors and typography, responsive layout rules, light HCP heroes except approved dark feature, simplified mobile menu, shared CTA treatment, reduced motion. No new concept images to override approved points. |

Design choices without explicit user direction: extracted and resized artwork portions to WebP; simplified decorative 3D effects, used native HTML details/dialog controls and separated old citation numbering to preserve source accuracy. The review banner/noindex and illustrative asset caveats are temporary release safeguards. These may be visually fine-tuned after build validation, not removed before content approval.
