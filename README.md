# Portfolio

Portfolio site of **Taisiia Silkina**, product designer for B2B SaaS & AI.
Built with Astro and Tailwind, deployed to GitHub Pages: https://taisniklis.github.io/Portfolio/

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321/Portfolio/
npm run build    # static site in dist/
```

## Where things live

- `src/data/site.ts`: all homepage copy and lists (hero tags, work, AI steps, Playground, experience, links)
- `src/content/cases/*.mdx`: case studies, one file each (written with the `case-study-writer` skill)
- `src/pages/index.astro`: homepage; `src/pages/work/[slug].astro`: case-study page
- `src/pages/cv.astro`: the CV page (`/cv/`), with its print (A4) styles; `scripts/cv-pdf.mjs` renders it to
  `cv/Taisiia-Silkina-CV.pdf` on deploy, with clickable links. Locally: `npm run build && npm run cv:pdf`
- `src/assets/`: logo and portrait
- `.claude/settings.json`: turns on the Claude skills from [design-skills](https://github.com/TaisNiklis/design-skills)
  (`case-study-writer`, `ui-shots`, `user-flow`, `customer-journey-map`); edit the skills there, not here

## Add a case study

Write it with the `case-study-writer` skill, save it to `src/content/cases/<slug>.mdx`,
then add or update its card in `src/data/site.ts` with `slug: '<slug>'`.
Images go next to it and replace the `[TODO: file.png]` slots in `<Figure src=…>`.

## Earlier work and tags

Older Behance cases live in `earlierWork` in `src/data/site.ts`: title, summary, year, `filters`, a 16:9 cover in
`src/assets/cases/earlier/` and `href` to the case on Behance. They show under Selected work on the Work page.
The tag chips on the Work page come from `workFilters`; give every case (selected or earlier) its tags in `filters`.

## Deploy

Two versions of the site, built from two branches by `.github/workflows/deploy.yml`:

- `main` → https://taisniklis.github.io/Portfolio/: the live site everyone sees.
- `preview` → https://taisniklis.github.io/Portfolio/preview/: the test version, hidden from search engines and
  marked with a "Preview" badge. A push to `preview` publishes it in about two minutes (through `preview.yml`).

Try changes on `preview`; when they look right, merge them into `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
