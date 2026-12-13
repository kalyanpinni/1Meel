# Round 1 + Round 2 merge report

Baseline: `1MEEL_CORE_Updated_React_Project_Review.zip` (Round 1 review). The Dec 11 project is used only for the original product GIF. No destructive replacement of the application. No unresolvable requirement conflicts found. Several intentional supersessions and dependencies are resolved below.

| Round 2 | Resolution and implementation | Status |
|---|---|---|
| R01 | Existing sequential four MP4s, posters, order, stage timings and controls preserved; original source bytes unchanged. Replaced disabled guide with accessible inline expandable written guide, exact approved Rev 03 text, original PDF and its step illustrations. Default collapsed. Animation remains illustrative; written guide authoritative. | Implemented; browser/media review required |
| R02 | Why CORE labels 2 × 2, gold rules, 16 px text, existing copy and ribbon retained. | Implemented |
| R03 | Nutrition modal and typed schema retained; no nutrition figures or dummy data. Disabled CTA until verified lab/label data. | Deferred |
| R04 | Compact deep teal commitment banner, exact text, gold serif closing clause, 40/28 px desktop/mobile padding. Existing CTAs retained. | Implemented |
| R05 | Reused approved front-face design with CORE, 12 sachets, 40 g per serve, 480 g net weight. Perspective-composited carton faces into existing static artwork; original handle, roof logo, background and surrounding compositions retained. Removed visible unverified claims/licence placeholders and registered mark; side panels blank rather than invented back/side labels. Corrected adjacent sachet's old recovery wording in ProductIntro to preserve global product name. Story artwork originally cropped and remains cropped; no artificial extension. Artwork is illustrative and approximate; inspect at full resolution. | Implemented for review |
| R06 | Reused original Dec 11 rotating GIF geometry, 30 frames, 100 ms/frame, original loop and background. Corrected visible label in projected frames and cleaned side claims; retained motion source instead of new MP4 or synthetic spin. Only Patients Overview hero rotates; pause/static and reduced-motion support added. Perspective cleanup is approximate; inspect full loop for label artifacts. | Implemented for review |
| R07 | Navy upper header tabs left, warm ivory active rectangle, exact full labels, responsive wrapping. Existing lower logo/navigation untouched. | Implemented |
| R08 | Existing Nutrition Sciences terminology retained (HCP's existing Medical Information audience label stays). | No change |
| R09 | Scoped navy/gold Full Evidence Summary link with document icon and arrow; same Evidence destination. | Implemented |
| R10 | Existing Quality Framework ShieldCheck and TestTube icons retained. | No change |
| R11 | Rationale-only hero bottom and next section top padding 32+24 px desktop, 16+16 mobile. Actual Round 1 heading precedes the statement; reduce the gap from statement to the four cards without moving or duplicating the heading. Other PageHero paddings unchanged. | Implemented |
| R12 | Retain all exclusions, audience-specific safety information and FAQs. | No change |
| R13 | Preserve existing Sources and L5–L8 links, which target Knowledge Center legacy-ref anchors. | No change |
| R14 | Medical Enquiry strip `py-6 md:py-8`, no other CTA changes. | Implemented |
| R15 | Approved three-person shared-imagination artwork adapted to standalone WebP; raster lettering removed, exact vision statement is live HTML on left with gold emphasis, image right, mobile stacked. Same people/sparkles/illustrative symbols retained; slight retouching possible. Conceptual image, not actual staff. | Implemented for review |
| R16 | Explicit change between audiences routes to correct Overview, including shared Contact/About, preserving local choice, page refresh and normal route navigation. Post-merge correction: bare-root entry always opens Patients & Families; active tab is no-op. Scroll reset via existing Layout. Existing HCP notice preserved and hidden when switching back to Patients. | Implemented; browser test required |
| R17 | Removed AlongsideMeals only from CORE; preserved on Patients Overview. Sole-source warning explicitly retained in CORE's Before use list. | Implemented |
| R18 | Removed exact shared private-design-review banner and related CSS, so all pages lose it. Separate clinical/illustrative caveats and noindex remain. | Implemented |

## Overlap and conflict resolution

1. R01 supersedes Round 1's disabled preparation guide and review-only wrapper. No video asset replacement. Rev 03 guide supplies the measured-water instruction that the old animation may not show; do not release the sequence without checking consistency.
2. R05 + R06 supersede Round 1 static hero and old label. Preserve approved visual composition and actual original GIF motion; only local asset label edits. No new regulatory or nutrition numbers.
3. R07 + R16 extend the same shared header/context; no duplicate state or route system. R08 preserves existing branding terminology.
4. R17 supersedes Round 1 duplicate render, not clinical exclusions or patient warning. R12 retains safety copy; explicit sole-source warning restored in remaining section.
5. R13 final approval reverses earlier proposed deletion; retain source labels and links exactly as in baseline.
6. R18 removes UI notice only. This is not permission to remove noindex, hide scientific caveats, enable contact submission, or publish.
7. R15 approved graphic included raster text. It is adapted to keep the wording real HTML and responsive, with no duplicate text or full webpage screenshot. The generated people are not represented as actual founders.

## Scope boundaries

13 change requirements implemented at source level, 4 no-change decisions, 1 deferred. Full runtime testing is outstanding because npm registry DNS was unavailable. Actual carton labels, GIF edge-frame retouching, original animation vs manual, vision visual framing and premium visual consistency require local review. Original archive and all unchanged source data are preserved; no backend deployment, external credentials, new libraries or invented clinical information. See TEST_RESULTS.md.
