# Omar Mahmoud — portfolio

A one-page portfolio with three extra routes, built to follow rayraylab.com's
layout, type, spacing and motion. All of the content is yours; the imagery is
either a capture of your own project or a still made for the site.

## Run it

```
npm install
npm run dev
```

Then open the URL it prints. To build for a host:

```
npm run build
```

That writes a `dist/` folder you can put on any static host (Netlify, Vercel,
GitHub Pages, Cloudflare Pages). It is a single-page app, so the host needs to
send unknown paths to `index.html` — every one of those hosts has a one-click
setting for that ("SPA fallback" / "rewrite to index.html").

## The one file you edit

`src/data/site.js` — every word, link, project, award, certificate and skill
lives there. Nothing else needs to change for a content edit.

Two fields worth knowing:

- `site.contact.email` — the address shown in the contact section. **Set it to
  `null` and the mail line disappears**, nothing else to touch. You gave a phone
  number rather than an email, so if you would rather not publish the address,
  that is the one-line change.
- `site.meta.phone` / `site.meta.phoneHref` — the number shown in the contact
  rows and the link behind it.

Project images are in `src/assets/work/`, one per project, all 900×1350 (2:3).
Drop a replacement in at the same path with the same filename and it swaps in.

## What is in this build

- **Home** — one page: hero, about, featured work, awards, contact.
- **Hero background** — a real WebGL scene, not a video: a light sheet with
  four soft drifting forms that carry hairline edges, the name set as a sliced
  bitmap so its edges fringe, grain, and a pointer parallax. It reacts to the
  pointer speed and fades as you scroll. The name shivers when the pointer is
  over it and bursts apart for a moment on entry, then settles.
- **Page transitions** — a dark disc expands from the pointer across the
  screen, the route changes underneath it, and it contracts away. Every route
  change goes through it, including project to project.
- **Work route** (`/work`) — one large portrait card at a time, the artwork edge
  to edge, with the project name across it, a meta column on the left, the
  counter on the right, and a filmstrip of all five. Wheel, arrow keys and swipe
  step one project at a time. On mobile it is a stacked column instead.
- **Project pages** (`/work/:slug`) — title, three meta columns, the full-bleed
  image, summary and description, live and repository links, and a next-project
  block at the foot that goes straight into the next project.
- **Awards** — a technical chart rather than a list: split title with a hairline
  between the halves, the record plotted inside a pale panel, each award on a
  marked rule, then the certificates in the same panel with the notes under it.
  Everything reads from the data file.
- **Featured work** — a sideways row of tall cards with the name at the top, the
  date and disciplines at the foot, a second layer that opens vertically under
  the pointer, and a tick meter underneath.
- **Contact** — the wireframe cube with the disc inside it, leaning with the
  pointer, the email in the serif, then the labelled rows and the copyright.
- **Loader** — a small film panel and one mono line, once per browser session,
  then the stage lifts into the hero.

## Knowingly left as is

- **The about section's footage.** The reference runs real film there. There is
  no honest footage of you to use, so that slot is a built panel with a camera
  HUD instead of a fake clip. When you have a clip, it drops into one element.
- **The Warith card image.** The repository has no built site to photograph, so
  its image is a typographic still in the site's own language — the name on a
  hairline grid with its stack in the margin — rather than a screenshot of
  GitHub. Replace `src/assets/work/warith.jpg` when the project has a live page.
- **Hover on touch.** The "click for more details" line over the work cards and
  the second layer on the featured cards appear on hover only; on a phone there
  is no hover, so those cards read as plain cards.
- **The loader film** is a short black-and-white clip generated for the site
  (`src/assets/intro.mp4`). Swap the file, or delete the `<video>` in
  `src/components/Preloader.jsx`, and the loader still works.

## Verified

- `npm install` then `npm run build` on a clean extract of this folder: builds
  with no errors.
- Rendered and checked at 1440×900 and at 390×844: hero, about, featured work,
  awards chart, contact, `/work`, and a project page.
