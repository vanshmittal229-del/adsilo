# AdSilo website (Vercel-ready)

This is a standard Next.js App Router project made from the AdSilo private Sites preview. It has the same six sections, copy, responsive styling, and client interactions. No Sites hosting files or secrets are included.

## Local run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` before deployment.

Indexing uses `VERCEL_ENV`: only `production` is indexable. Local builds and
Vercel previews default to `noindex, follow`. Noncanonical hosts also receive
`X-Robots-Tag: noindex, follow`, even when serving a production build. To simulate
production locally, set `SEO_INDEXABLE=true` for build and start; normal localhost
requests still receive the protective header. The HTTP check uses the production
Host header without changing DNS.

Run `node scripts/check-seo.mjs http://127.0.0.1:3100` against the production
simulation; add `--preview` after a preview build. Browser and lab scripts need
Playwright through `BROWSER_NODE_MODULES` and Chrome through `BROWSER_EXECUTABLE`,
or a local Playwright installation. They never send email or deploy.

For public post-release checks, run
`node scripts/check-seo.mjs https://www.adsilo.in --live`.

See `../SEO-HANDOVER.md` for the audit, mapping and Search Console instructions.
The owner authorized production deployment during the live-browser follow-up on
3 October 2026. Target the existing `adsilo-vercel-deploy` project and preserve
domain/DNS assignments. The authorized SE¶»§q«^