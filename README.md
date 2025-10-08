# MedLearn Neuro MRI Fellowship — Landing Site

This repository contains the Next.js-based landing site for the "MedLearn Neuro MRI Fellowship". It's a TypeScript + React project using the Next.js App Router and Tailwind-style utilities.

## At a glance

- Framework: Next.js (App Router)
- Next version (declared): 15.2.4
- Language: TypeScript (devDependency)
- Styling: global CSS + Tailwind ecosystem
- Assets: served from `public/`
- Project root relevant files:
  - `app/` — App Router pages and layout (`app/layout.tsx` is the root layout and exports `metadata`)
  - `components/` — UI and sections
  - `public/` — static assets (images, favicon, etc.)
  - `styles/` — global styles

## Quick start (recommended)

PowerShell-friendly commands:

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser. The favicon should be available at `/favicon.svg`.

## Available scripts (from package.json)

- `dev` — start dev server (Next.js)
- `build` — production build (`next build`)
- `start` — start built server (`next start`)
- `lint` — run `next lint`

Run them with `pnpm <script>` (or `npm run <script>`).

## Favicon and metadata details

- Favicon path: `/favicon.svg` (file: `public/favicon.svg`).
- The canonical place for shared metadata in this project is `app/layout.tsx` which exports `metadata: Metadata`. The `icons` field is set to reference `/favicon.svg` so Next will include the correct <link> tags.

## Project structure (brief)

- app/
  - layout.tsx (site root layout + metadata)
  - page.tsx (home page)
  - api/ (server routes)
- components/
  - ui/ (design system / primitives)
  - sections/ (landing sections)
- public/
  - images/ (static images)
  - favicon.svg (added)
- styles/
  - globals.css