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

## Certificates and photos (`/certificates`)

The page is reached from the header (WORK / CERTIFICATES / CONTACT). It has three
parts, all driven by one file: **`src/data/certificates.js`**.

### Certificates

1. Put the image in **`public/certificates/`**. JPG, PNG or WebP, any size;
   about 1280 px wide is plenty (that is what the current five are).
2. Add one object to the `certificates` list in `src/data/certificates.js`:

```js
{
  image: '/certificates/my-new-certificate.webp',
  title: 'Course name',
  issuer: 'Who issued it',
  date: 'March 2027',
  detail: '20-hour course',   // optional, shown in the viewer
},
```

The path starts with `/certificates/` because that folder is served from the
site root — those files are not processed by the build, so dropping a file in
and adding the line is the whole job.

The award (`ICPC ECPC 2026 Qualifications, Day 6`) is the `award` object at the
top of the same file. It gets its own block above the courses: one cream panel,
centred, about half the screen wide, with the certificate image inside it and
the words split above (label + title) and below (issuer, date, note). To swap
it, point `award.image` at the new file and change the three text fields.

### Photos

1. Put the photo in **`public/me/`**.
2. Add its path to the `photos` list in the same file, one line per photo:

```js
export const photos = [
  '/me/photo-01.webp',
  '/me/photo-02.webp',
]
```

Photos carry no captions and are shown two-up on a phone and four-up on a
desktop. While the list is empty the page says "No photos yet." instead of
showing an empty frame.

### Sizes and weight

Anything you drop in these two folders is served as-is, so keep each image under
about 300 KB. The five certificates that ship are 1280 px wide WebP files of
51–66 KB each; they are readable at card size and sharp in the full-size viewer.

## Stack

React 19, Vite, Tailwind 3, React Router, Three.js with @react-three/fiber and drei for the hero
wordmark and the contact cube, GSAP + ScrollTrigger for the pinned sections, Lenis for smooth scroll.
Fonts are self-hosted in `src/assets/fonts/` (Inter Tight, Instrument Serif, Azeret Mono, Amiri,
IBM Plex Sans Arabic) and declared in `src/fonts.css`.

## Known rough edges in this version

- The four project images are generated abstract textures, not screenshots of the real projects.
- The "film" panel in the about section is a generated moving light, not real footage.
- The Arabic layout has not been checked on a viewport yet.
- The photos group on `/certificates` is empty until photos are added (see above).
