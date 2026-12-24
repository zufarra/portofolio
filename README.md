# Zufar Romli Amri — portfolio

Personal portfolio: experience, projects, achievements, and CTF archive.

Built with React 19, TypeScript, Tailwind CSS 4, and [Vinext](https://github.com/cloudflare/vinext) (the Next.js App Router on Vite). The production build is a Cloudflare Worker.

## Run locally

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Check and build

```sh
npm run check
npm run lint
npm test
npm run build
npm start -- --port 4174
```

`npm test` needs Google Chrome installed.

## Content

- `lib/editorial-content.ts`: experience, projects, achievements, and image references
- `lib/portfolio.ts`: profile and contact details
- `public/docs/`: optimized photos and screenshots, generated from a local `image/` folder (not in this repository) with `node scripts/optimize-docs.mjs`

## Deploy

Copy the names in `.env.example` into the hosting provider's environment settings:

| Variable | Production value |
|---|---|
| `SITE_URL` | the public address, for example `https://example.com` |
| `SITE_INDEXABLE` | `true` to allow search engines (default: hidden) |

Security headers, including the Content Security Policy, are set in `next.config.ts`. A new third-party script, font, or embed has to be added there first.
