# Zufar Romli Amri — Portfolio

English, dark-only portfolio for software engineering and cybersecurity. Built with React, TypeScript, and the Vinext/Vite Sites starter. Public pages render HTML on a Cloudflare Worker; no database, custom API, or account system is needed by the portfolio.

## Run locally

Requires Node.js 22.13+ and npm. On this workstation, the launcher also detects the task-local Node 22 installation under `.tools/` when the global runtime is older.

```sh
npm ci
npm run dev
```

Use the URL printed by the development server. The project directory is an isolated Git repository; run commands here rather than in its parent repository.

## Build and verify

```sh
npm run check
npm run build
npm start -- --port 4174
```

In another terminal, run `npm run check:http -- http://127.0.0.1:4174`. This checks page/status contracts, anchors, local assets, contact destinations, metadata, sitemap, and private indexing. Stop the preview server before rebuilding on Windows to avoid locked output files. Build with Node rather than Bun: the installed Vinext version did not discover page routes correctly during a Bun build on this Windows workstation.

## Content

- `lib/portfolio.ts`: profile, projects, experience, achievements, community work, and capabilities. Contact details reflect the owner's latest message.
- `app/page.tsx`: concise home composition with accessible native disclosures for additional contributions.
- `app/projects/`: collection plus three detailed case studies. Sovita Web links directly to its repository; its unsupported detail page is unpublished.
- `components/hero-art.tsx`: original animated SVG with a complete static state, pause control, offscreen pausing, and reduced-motion support.
- `components/project-card.tsx`: original process/identity illustrations rather than product screenshots.

CV actions stay hidden until a PDF exists. Notes are unpublished and absent from navigation and sitemap. Empty Notes URLs return the branded HTTP 404, including `/notes/`. The COMPFEST 16 staff role is preserved in the content collection with `published: false` because its supplied chronology requires confirmation before publication. Its separately supplied 2025 expert role is available.

## Deployment

`.openai/hosting.json` retains the Sites project identity. The initial deployment remains owner-private. `lib/site.ts` is the single public-origin configuration and accepts `SITE_URL`; it defaults to the real assigned hosting address. Preview/private builds use `noindex` and disallow crawling. Set `SITE_INDEXABLE=true` only for a public production release. No custom domain or DNS purchase is required.

`public/social-preview.png` is generated from the authored SVG by `node scripts/generate-social.mjs`. It is committed for reproducible deployment. The typefaces use Google Fonts with system fallbacks.

See `VALIDATION.md` for verification coverage and remaining limitations.
