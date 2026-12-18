# AdSilo

Production website: https://www.adsilo.in/

## Repository layout

- `src/` contains the recovered Next.js application and its npm manifest.
- `SEO/` contains the verified Search Console baseline and SEO operating plan.

## Local development

```bash
cd src
npm ci
npm run dev
```

Build and type-check:

```bash
npm run typecheck
npm run build
```

## Deployment safety

The live domain and DNS are intentionally not modified by this repository recovery. The existing Vercel project is `adsilo-vercel-deploy`. Confirm its Git connection and root directory (`src`) in Vercel before enabling automatic production deployments.

## Recovered source completeness

Application source, styles, scripts, package manifests, SVG/PNG/JPEG assets and captions were recovered from the inspected Vercel deployment. The large MP4 explainer asset exceeded the Vercel file-content API limit and is not included in this recovery commit. Restore `src/public/adsilo-character-explainer.mp4` from the original media source before treating the repository as a byte-for-byte backup.
