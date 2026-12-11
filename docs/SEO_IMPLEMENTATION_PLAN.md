# Unicon Leather SEO implementation plan

**Repository:** ytheeapparel-oss/unicon-export  
**Base branch:** main  
**Working branch:** seo/technical-international-geo-2026-12  
**Production domain:** https://www.uniconleather.com  
**Framework:** Next.js 14.2.18  
**Status:** Planning and audit baseline only; no production changes authorized.

## Release guardrails

- All work stays on this SEO branch until reviewed.
- Do not merge to `main`, promote a deployment, or change production domains without explicit user approval.
- Do not publish unverified company, capacity, certification, compliance, delivery, MOQ, sourcing, or factory claims.
- Treat existing claims as unverified until the user supplies evidence or confirms them.
- Do not invent Search Console or GA4 performance metrics. Await user-provided exports.
- Preserve existing functionality and form handling; validate changes in a Vercel Preview deployment.

## Repository inspection: initial observations

Inspected files:
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/components/seo/JsonLdScript.tsx`
- `src/app/en-us/page.tsx`
- `src/data/exportHubs.ts`

Initial issues to validate before editing:
1. Root layout emits `<html lang="en">` and changes language/RTL attributes client-side using an inline script. Locale should be correct in server-rendered HTML for every locale route.
2. Sitemap code includes a broad shared hreflang map, but only the homepage and international market gateway routes visibly attach it in the inspected excerpt. Verify each locale route is a true equivalent and that alternate links are reciprocal.
3. `robots.ts` advertises both `/sitemap.xml` and `/sitemap_index.xml`; this project defines a Next.js sitemap route at `src/app/sitemap.ts`. Confirm whether the index URL exists and remove references to nonexistent endpoints.
4. Sitemap entries use fixed last-modified dates. Replace with truthful source modification dates or omit lastModified where reliable dates are unavailable.
5. Root metadata includes a long keyword list and legacy geo/DC/business meta tags. Prioritize accurate page titles/descriptions and structured data; remove obsolete or unsupported metadata after impact review.
6. Organization JSON-LD combines Organization and LocalBusiness and embeds multiple physical locations, coordinates, opening hours, company legal name, and extensive compliance/market claims. Validate all facts and use an accurate entity/location model before publishing.
7. Homepage, international route data, FAQs, and export hubs contain specific MOQ, capacity, LWG, REACH, Prop 65, SMETA, testing, logistics, tariff and delivery claims. Do not repeat or strengthen these without written confirmation and evidence.
8. Root layout and homepage both define metadata. Check precedence and duplicate/overridden values for each route.
9. `package.json` uses Next.js 14.2.18 and the lint script `next lint`. Review framework security/support status and build/lint commands; upgrade only in a separately tested change with dependency compatibility checks.

These are code-review observations, not proof that every corresponding live URL is broken. Verify rendered HTML and HTTP responses before changing behavior.

## Phase 0 — Baseline and evidence collection

- Capture current production URL inventory, status codes, redirects, canonical tags, robots directives, sitemap output, rendered title/description/H1, hreflang, structured data, and mobile performance.
- Run a clean install, lint, type-check (if configured), and production build on the SEO branch.
- Record existing deployment and commit; compare all later changes against this baseline.
- Obtain Search Console exports: Performance by query, page, country, device and date; Page indexing; Sitemaps; Core Web Vitals.
- Obtain GA4 exports: landing page, session source/medium, country, device, key events and lead form submissions.
- Do not make traffic or ranking claims until the exports are reviewed.

## Phase 1 — Technical SEO

- Correct locale handling so server-rendered HTML has the appropriate lang and dir attributes; remove client-only language mutation where no longer needed.
- Verify canonical host and protocol; normalize trailing slash policy and redirects without redirect chains.
- Validate sitemap XML and robots.txt responses; ensure robots references only real sitemap endpoints.
- Make sitemap URLs canonical, indexable, successful, and useful. Remove redirects, noindex pages, duplicates and thin/invalid URLs.
- Use truthful last-modified dates; do not stamp every URL with a fabricated shared date.
- Check metadata uniqueness, title/description length and H1 hierarchy.
- Validate image dimensions, alt text, loading priority, font loading, caching and Core Web Vitals.
- Check 404/410 behavior, internal broken links, pagination, query parameters and redirect maps.
- Review dependency security and Next.js upgrade path in a separate change.

## Phase 2 — International SEO

- Build a route inventory mapping each actual localized page to its genuine equivalents.
- Emit reciprocal hreflang sets only for equivalent pages; include self-reference and x-default where appropriate.
- Ensure each localized page has a self-referencing canonical and correct server-rendered language.
- Do not label English-only pages as German/French/Italian/etc. language alternates.
- Prioritize markets based on Search Console and GA4 evidence; do not create doorway pages for every country or city.
- Localize terminology, buyer requirements, shipping information and legal/compliance content only where accurate.
- Check all hreflang URLs return 200 and are indexable.

## Phase 3 — On-page and conversion SEO

- Map one primary search intent to each key page.
- Improve product category pages for handbags, wallets/cardholders, belts, backpacks/briefcases, travel bags and small leather goods.
- Add clear OEM/ODM, private-label, sampling and enquiry pathways.
- Use original product/factory images with descriptive alt text; do not use stock images as proof of factory capability.
- Add internal links between product pages, manufacturing process, quality, sustainability, buyer guides and contact.
- Remove repetitive keyword blocks and unsupported superlatives.

## Phase 4 — Structured data and GEO

- Maintain one consistent Organization entity with stable @id, verified legal name, URL, logo and contact details.
- Represent real physical locations accurately; do not mark a factory or office as a public LocalBusiness unless it meets the relevant definition and details are verified.
- Add BreadcrumbList where applicable; use Product only for actual products with accurate fields; use Article for genuine editorial content.
- Validate JSON-LD with schema validators and Rich Results Test; structured data must match visible page content.
- Publish original manufacturing explainers, material guides, quality-control methodology, verified case studies and named expert/company authorship.
- Treat llms.txt as optional supplementary documentation, not a ranking factor or substitute for crawlable HTML.
- Do not promise AI citations or rankings.

## Phase 5 — Preview QA and release

- Ensure branch pushes generate Vercel Preview deployments, not production.
- Test representative pages: homepage, product category, product detail, about, sustainability, compliance, export hub, localized page, contact and guide.
- Check server-rendered HTML, metadata, canonicals, hreflang, robots, sitemap, schema, links, forms, mobile layout and console/network errors.
- Compare Lighthouse/PageSpeed and Core Web Vitals before/after.
- Review all claims with the user and attach evidence or remove them.
- Prepare a change log and rollback plan.
- Request explicit approval before merging to main or promoting any deployment.

## User verification register — must be confirmed before publication

Please confirm or provide evidence for:
- Legal company name and registration details.
- Correct corporate office address, factory address(es), and which locations are open to visitors.
- Factory ownership/operation and actual manufacturing processes performed in-house versus outsourced.
- Production capacity by product category and time period.
- MOQ by product category, leather availability and custom-dye requirements.
- Sampling and bulk production lead times.
- Leather origin, tannery relationships and any LWG status/certificates.
- REACH, California Proposition 65, CPSIA, SMETA/SEDEX, ISO, SGS/Intertek and other compliance/testing claims, including report scope and validity.
- AQL standard and inspection process.
- Incoterms and countries where DDP service is genuinely available.
- Export markets and customer/project case studies that may be publicly named.
- Contact email, telephone, business hours and map coordinates.

## Acceptance criteria

- No production deployment or merge without explicit user approval.
- No unsupported factual claims remain in published content or structured data.
- All indexable URLs have correct status, canonical, title, description and language signals.
- Sitemap contains only intended canonical indexable URLs and robots references valid sitemap endpoints.
- Hreflang sets are reciprocal and point to real equivalent pages.
- Structured data validates and matches visible content.
- Build, lint and type checks pass, or known pre-existing failures are documented.
- Preview QA is complete and Search Console/GA4 baseline has been reviewed before final prioritization.
