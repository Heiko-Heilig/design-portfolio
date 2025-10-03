This is a UX Portfolio starter built with [Next.js](https://nextjs.org) and Tailwind v4.

## Quick Start

```bash
npm run dev
```

Visit http://localhost:3000.

## Structure

- `src/app` — App Router pages
  - `page.tsx` — Home: project grid
  - `projects/page.tsx` — All projects
  - `projects/[slug]/page.tsx` — Project detail (minimal template)
  - `about/page.tsx` — About page
- `src/components` — `Header`, `Footer`, `ProjectCard`
- `src/data/projects.ts` — Sample projects data

## Customize

- Edit `src/data/projects.ts` to add or change projects.
- Update `src/app/projects/[slug]/page.tsx` template copy.
- Replace placeholder links in `Header` and `Footer`.
- Fonts are set via `next/font` (Geist). Adjust in `src/app/layout.tsx`.

## Build

```bash
npm run build && npm start
```
