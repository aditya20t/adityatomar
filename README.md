# Aditya Tomar: Portfolio

Personal site, live at https://aditya20t.github.io/adityatomar/.
Built with React, TypeScript and Vite, and deployed to GitHub Pages on every push to `main`.

## Run locally

Use Node 22 (the version CI uses).

```bash
npm ci
npm run dev       # http://localhost:5173/adityatomar/
npm run lint
npm run build     # type-check and build into dist/
```

## Editing content

Most updates only touch the data files in `src/data/`:

| What | File |
| --- | --- |
| Work experience | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Projects (`featured: true` shows it on Home) | `src/data/projects.json` |
| Publications | `src/data/publications.json` |
| Activity feed | `src/data/news.json` |
| Resume behind "Download CV" | `public/resume.pdf` |

## Adding a page

1. Create the page in `src/pages/`.
2. Add its route in `src/App.tsx`.
3. Add it to `navLinks` in `src/routes.ts`.

The build reads `navLinks` and writes an HTML file for each page, so direct links such as `/adityatomar/education` work on GitHub Pages.
It also writes `404.html`, so unknown URLs show the site's own "Page not found" screen.

## Design

Colors, fonts and spacing live as CSS variables at the top of `src/index.css`.
The palette is paper and ink with an indigo accent, and it follows the visitor's system light or dark setting.
Headings use Source Serif 4, body text uses Inter, and dates, tags and terminals use JetBrains Mono.

On screens 1024px and wider, every page uses a two-column layout (`.split-layout`): an intro column that stays pinned on the left and the content on the right.
Smaller screens stack the two.
The timeline and publication cards adapt to the width they are given (container queries), so they work in both the home column and full pages.
