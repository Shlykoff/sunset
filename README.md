# SUNSET — Engineering Collective (Sejong University)

Portfolio/archive site for SUNSET, an independent student engineering collective. MVP built with Next.js (App Router), TypeScript, Tailwind CSS v4, and `next-intl` for `/en` / `/ko` localization.

## Structure

- `app/[locale]/` — routes (home, projects archive, project detail, people, timeline, about, join)
- `content/projects/*.json` — one file per project (bilingual `en`/`ko` fields); loaded via `lib/projects.ts`, not hardcoded in components
- `content/people.json`, `content/timeline.json` — other content data
- `messages/en.json`, `messages/ko.json` — UI strings (next-intl)
- `components/` — shared UI (ProjectCard, StatusLed, Pin, SiteHeader, etc.)
- `i18n/`, `proxy.ts` — next-intl routing config

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to `/en`).

## Adding a project

Drop a new JSON file in `content/projects/` following the shape of an existing one (see `lib/projects.ts` for the `Project` type). It's picked up automatically — no component changes needed.

## Deploy

```bash
npx vercel --prod
```
