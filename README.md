# Omar Mahmoud — portfolio

A React + Vite build in the style of rayraylab.com, with all of Omar's own content.

## Run it

```
npm install
npm run dev
```

Then open the URL Vite prints (http://localhost:5173).

Build for production with `npm run build`; the output goes to `dist/`.

## Where the content lives

Everything you would want to edit is in **`src/data/site.js`** — one file:

- `site.meta` — name, wordmark, brand, languages
- `site.nav`, `site.loader`, `site.hero`, `site.about`, `site.unique` — header and first two screens
- `site.work.items` — the four projects (name, date, disciplines, industry, summary, description, link, image key). Order in this array is the order on the page.
- `site.awards`, `site.contact`, `site.workIndex`, `site.projectPage` — the rest

Every string is `{ en: '...', ar: '...' }`, so both languages are edited in the same place.

Project images live in `src/assets/work/` as `.webp` and are wired up in `src/pages/workImages.js`.
To swap one, replace the file with the same name (`.webp`); the build hashes and optimises it.

## Stack

React 19, Vite, Tailwind 3, React Router, Three.js with @react-three/fiber and drei for the hero
wordmark and the contact cube, GSAP + ScrollTrigger for the pinned sections, Lenis for smooth scroll.
Fonts are self-hosted in `src/assets/fonts/` (Inter Tight, Instrument Serif, Azeret Mono, Amiri,
IBM Plex Sans Arabic) and declared in `src/fonts.css`.

## Known rough edges in this version

- The four project images are generated abstract textures, not screenshots of the real projects.
- The "film" panel in the about section is a generated moving light, not real footage.
- The Arabic layout has not been checked on a viewport yet.
