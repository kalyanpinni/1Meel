# Pending requirements and publication gates

| ID | Requirement | Current behaviour | Required before public release |
|---|---|---|---|
| PT-001 | Verified nutrition label | No figures; CTA disabled; data schema, accordions and modal present | Approved serving size, energy/macros, fibre, vitamins/minerals per 100 g and serving, applicable RDA, ingredients, allergens, warnings, optional PDF; validate clinical/regulatory copy and populate schema. |
| PT-002 | Preparation guide | Disabled final guide; explicit design-review-only prototype | Exact liquid type/quantity/temp, mixing method, use/storage, actual final sachet and professionally approved step photographs/videos. Remove review-only clips from public build or replace with approved media. |
| PT-003 | Finished-product evaluation | No status panel on HCP Overview or Evidence, as user revised | Verify internally; original client wanted separate status. Obtain client sign-off on removal, no unsupported status statements. |
| PT-004 | Documents | Scientific PDF review copies generated client-side; original DPIIT document | Verify all scientific text, original source URLs and reference mapping; official release-approved documents and true revision dates; verify certificate publication consent. No internal audit workbook published. |
| PT-005 | Distribution | Availability enquiry CTAs, illustrative handover; no pricing or purchase | Confirm actual ordering/delivery model, price and availability. Approve delivery artwork or replace with neutral imagery if delivery is unavailable. |
| PT-006 | Enquiry backend | Form and category selection only; permanent disabled submit; no network handler | Secure API, Resend sender/domain, server-side secret storage, database policies, ticket ID, email notifications, duplicate prevention, privacy and E2E tests. Out of current scope. |

## Additional release checks

- Replace **all** legacy carton artwork, including the product-introduction and HCP/story imagery containing old CORE Clinical Recovery label or unverified nutrition/claim text. The user-approved concept is not approval of legacy label claims. Current images are review-only; do not show old pack text publicly. Confirm label, 480 g net weight and 12 × 40 g pack details against final packaging.
- The human, ingredient and scientific illustrative artwork is AI-generated or derived from approved concept mockups, not licensed real-world product/staff photographs. Replace with genuine or client-approved visuals where authenticity or specific preparation claims matter. No fake founder portraits. The client's founder-photo request differs from approved no-founder layout; confirm this.
- Obtain medical/regulatory approval for full audited scientific summaries (especially internal evidence limitations wording) and reconcile legacy supporting sources with updated bibliography. The evidence reference URLs are supplied sources, not independently verified here. Retain exact evidence caveat.
- Original GSTIN was incomplete; do not display as verified. FSSAI number is inherited from baseline and requires owner verification. DPIIT recognition is company recognition, not product endorsement. No fake certificates.
- Review all legacy claims about manufacturing, quality, nutrient content and availability before deployment. Restrict review environment; noindex is not authentication. Remove review banner/noindex **only** after approval. Do not enable contact submission in this phase.
