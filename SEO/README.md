# AdSilo SEO workspace

This repository is the working SEO and source-recovery workspace for https://www.adsilo.in/.

## Current verified baseline (18 December 2026)

- Google Search Console Domain property: `sc-domain:adsilo.in`
- Homepage inspection: PASS; submitted and indexed.
- Google-selected canonical: `https://www.adsilo.in/`
- User-declared canonical: `https://www.adsilo.in/`
- Robots: ALLOWED; page fetch: SUCCESSFUL.
- Search Console sitemap inventory: 0 submitted sitemaps.
- Existing production app: Next.js 16.3.4, React 19.2.6.
- Vercel production deployment inspected: READY.
- Existing deployed source already includes `src/app/robots.ts`, `src/app/sitemap.ts`, and `src/lib/seo.ts`.

## Important operating rule

Do not replace the production site or alter DNS as part of SEO work. Recover and validate the deployed source first, then make small reviewable changes and deploy through the existing Vercel project.

## Initial priorities

1. Recover the complete deployed source tree into this repository.
2. Verify the sitemap URL returns a valid XML sitemap and submit it in Search Console.
3. Inspect the homepage and all discovered URLs in Search Console.
4. Audit metadata, canonical URLs, robots directives, structured data, internal links, accessibility, performance and mobile UX.
5. Research search demand before creating or rewriting service pages.
6. Track organic clicks, impressions, CTR, query groups and landing-page performance.

## No unsupported claims

Search-volume estimates, rankings, backlink counts and traffic changes must come from measured sources. Do not invent testimonials, case studies, client logos, service locations or performance claims.
