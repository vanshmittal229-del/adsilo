# AdSilo — initial SEO baseline

**Snapshot date:** 18 December 2026  
**Source:** Google Search Console, property `sc-domain:adsilo.in`  
**Period:** Last 30 days available in the connected trial account (18 Nov–16 Dec 2026 in returned daily rows)

## What is verified

- Homepage URL inspection: PASS; Google reports the page as submitted and indexed.
- Google-selected canonical and user-declared canonical both resolve to `https://www.adsilo.in/`.
- Robots check: allowed; page fetch: successful.
- Last recorded crawl in the inspected result: 16 December 2026.
- Search Console currently reports **0 submitted sitemaps** for the domain property.
- Existing deployed Next.js source contains generated `robots.ts` and `sitemap.ts` routes. The sitemap route is configured to publish the canonical homepage URL in indexable production builds.

## Search query baseline

The connected Search Console data returned these query totals for the available 30-day period:

| Query | Clicks | Impressions |
|---|---:|---:|
| adsilo | 10 | 30 |
| addsilo | 8 | 42 |
| adzola advertising agency | 0 | 4 |
| ad silo | 0 | 1 |
| adilo | 0 | 2 |
| adiso | 0 | 1 |
| **Total** | **18** | **80** |

All returned query rows point to the homepage. Almost all observed visibility is for brand-name spellings and variants. This is an early baseline, not evidence of established non-brand discovery.

## Findings and priorities

### P0 — Sitemap submission and validation
1. Open `https://www.adsilo.in/sitemap.xml` and confirm it returns valid XML with HTTP 200.
2. Confirm `https://www.adsilo.in/robots.txt` references the sitemap.
3. Submit `https://www.adsilo.in/sitemap.xml` in the `sc-domain:adsilo.in` Search Console property.
4. Recheck the sitemap status after Google processes it. Do not mark this complete until Search Console reports it.

### P1 — Non-brand search visibility
1. The current query sample is almost entirely brand-related. Research demand and intent for each actual AdSilo service before creating target pages.
2. Build distinct, useful landing pages only for services AdSilo genuinely offers and can explain credibly.
3. Each page should answer: who the service is for, the problem addressed, deliverables, process, realistic use cases, FAQs and a clear next step.
4. Avoid thin location pages, keyword stuffing, invented case studies, unsupported guarantees or fake customer proof.

### P1 — Technical SEO review
- Verify canonical consistency across apex and www, HTTP and HTTPS, and trailing-slash variants.
- Check page titles, descriptions, heading hierarchy, internal links, image alt text, Open Graph metadata and structured data.
- Test mobile usability, Core Web Vitals and page performance using measured tools before prioritizing fixes.
- Confirm all intended public routes are indexable and no staging/preview route is indexable.

### P2 — Measurement
- Track non-brand queries separately from brand misspellings.
- Review Search Console clicks, impressions, CTR and average position by query and landing page.
- Compare full periods only when the data source supports them; Search Console metrics are not additive across arbitrary breakdowns.

## Scope and limitations

- This report uses the connected Search Console data available to the current account. A request for 90 days was rejected because the current trial exposes only 30 days of history.
- No keyword-volume estimates, ranking guarantees, backlink counts, competitor traffic estimates or website speed scores are asserted here.
- Search Console's 0-sitemap result is verified; actual sitemap HTTP response has not yet been tested.
- DNS nameserver propagation has not been verified by a live authoritative DNS check in this workflow.

## Change-safety rule

Do not change production DNS, replace the current website, or deploy speculative SEO changes. Recover and validate the deployed source first, then make small, reviewable changes through the existing Vercel project.
