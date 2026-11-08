# Validation record

Date: 2026-11-08. Host: Windows. Production toolchain: Node.js 22.23.4, Vinext 1.0.0-beta.5, Vite 8.0.13, Wrangler 4.92.0. Checks use a production build served over HTTP by the local Cloudflare Worker runtime. No development-server result is presented as a production check.

## Passed

- `npm run check`: TypeScript, strict mode, no emitted files.
- `npm run build`: Node-based production build containing the home, project index, and project detail routes.
- `npm run check:http -- http://127.0.0.1:4174`: five published pages return HTTP 200; each has exactly one H1, a main landmark, and a unique title.
- Six unpublished/unknown destinations return the custom page with HTTP 404, including `/notes/`, `/projects/sovita-web`, and an unknown project slug.
- All rendered internal page links and fragment anchors resolve. No Notes or CV actions are emitted. Email, LinkedIn, and GitHub use the owner's exact supplied destinations.
- Local JS/CSS/image assets load; sitemap contains only the five published pages. Canonical metadata uses the assigned real origin. Private publication emits noindex and a disallowing robots.txt.
- The GitHub profile, Excel Generator organization, and three project repositories returned HTTP 200 when followed with curl. This verifies destination availability, not the supplied personal claims.
- The 1200 × 630 PNG social image was generated and visually inspected.
- Static review: responsive breakpoints, keyboard-accessible native disclosures, menu focus/Escape handling, visible focus indicators, system reduced-motion handling, manual motion control, offscreen/document-hidden pausing, and honest clipboard failure feedback are present.

## Coverage limitations

The Browser plugin initialized but returned no available browser connections. Browser-based checks at 320/390/768/1024/1440 px, 200% zoom, keyboard interaction, Chrome/Edge/Firefox coverage, and mobile WebKit/Chromium emulation have not been performed. No real-device testing or visual approval of the web pages is claimed. The production HTTP checks establish server/content contracts; they do not establish visual layout or client interaction correctness.

LCP, CLS, and INP are unmeasured. No Lighthouse or field-performance result is claimed. Perform the three-run mobile lab baseline from `design.md` §13.1 once a browser is available.

## Content decisions

- Three featured case studies use the supplied individual contributions. Sovita Web remains a repository-linked collection entry.
- Project visuals are original identity/process illustrations, not supplied product screenshots. Replace/add real screenshots when available.
- The current BNI internship uses the supplied July–December 2026 period without describing it as completed.
- Team rankings, six individually solved challenges, academic reviews, and community participation figures retain their original contexts.
- The COMPFEST 16 sponsorship staff record remains stored but unpublished because its supplied Present date overlaps later role data and the source requests confirmation before publication.
- CV and Notes remain unavailable until real content is provided. No optional content or results were invented.

## Environment repairs

An initial Node download failed with ENOSPC; the disk later had sufficient free space and the task-local Node 22 installation completed. An initial Bun build did not discover page routes correctly and is superseded by the validated Node build. Stop the owned Wrangler preview before rebuilding on Windows to avoid EBUSY output locks. No personal files were deleted to resolve the disk issue.
