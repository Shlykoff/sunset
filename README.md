# SUNSET — Engineering Collective (Sejong University)

Portfolio/archive site for SUNSET, an independent student engineering collective. MVP built with Next.js (App Router), TypeScript, Tailwind CSS v4, and `next-intl` for `/en` / `/ko` localization. Every page is statically prerendered.

## Structure

- `app/[locale]/` — routes (home, projects archive, project detail, people, timeline, about, join)
- `app/[locale]/not-found.tsx` — branded 404; `app/[locale]/[...rest]/` is the catch-all that routes unmatched URLs into it
- `app/sitemap.ts`, `app/robots.ts` — generated from the same content as the pages
- `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` — app icons; `public/og.png` is the link-preview image
- `content/projects/*.json` — one file per project (bilingual `en`/`ko` fields); loaded via `lib/projects.ts`, not hardcoded in components
- `content/people.json`, `content/timeline.json` — other content data
- `messages/en.json`, `messages/ko.json` — UI strings (next-intl)
- `components/` — shared UI (ProjectCard, StatusLed, Pin, SiteHeader, etc.)
- `lib/metadata.ts` — per-page titles, canonical + hreflang, Open Graph / Twitter cards
- `i18n/`, `proxy.ts` — next-intl routing config

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to `/en`).

## Adding a project

Drop a new JSON file in `content/projects/` following the shape of an existing one (see `lib/projects.ts` for the `Project` type). It's picked up automatically by the archive, the search, the sitemap and the related-projects links — no component changes needed.

`repoUrl` is optional. When a project has a real repository, add the field and the "Repository" block appears on its detail page; projects without it simply don't show one.

## Deploy

The site is served from `sunset.shlykoff.com`. The canonical origin used for absolute URLs (Open Graph, hreflang, sitemap) comes from `NEXT_PUBLIC_SITE_URL`, set on the Vercel project; the literal in `lib/metadata.ts` is the fallback for builds that run without it. Nothing needs to be set locally.

Pushing to `main` is what deploys — see `.github/workflows/ci.yml`.

```bash
npx vercel --prod
```
