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
send unknown paths to `index.html`. On Vercel that is `vercel.json`, which ships
in this project and is copied into `dist/` on every build; on other hosts use
their "SPA fallback" setting.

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

Project images are in `src/assets/work/` as `.webp`, one per project (they were
JPEG until 27 Dec 2026: same pixels, same look, half the bytes).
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

## The season

Between **1 December 2026 and 7 January 2027** the site carries a small winter
season of its own: snow, and the carol under it. Everything in it lives on the
same two dates.

### Snow

One full-page canvas of small specks in three depths, drifting on a slow wind.
It blends in difference mode, so each flake is white over the dark sections and
dark over the cream panels and the paper contact page: it always reads against
whatever is under it. Three things make it belong rather than sit on top:

- **It arrives.** A short flurry of faster, brighter flakes comes down over the
  first seconds and thins out into the steady drift.
- **It answers the pointer.** Flakes near the cursor are pushed aside and curl
  back, the way the hero leans away from the pointer.
- **It gathers.** A soft, uneven line of snow builds along the foot of the
  window over the first minute or so and stays, a hairline rule made of snow.

Reduced-motion visitors get still flakes and no line. It pauses in a hidden tab
and prints as nothing.

### The carol

*We Wish You a Merry Christmas* — the traditional tune, which is public domain —
in this site's own instrumental arrangement: a music box over a soft bass note
per bar and a little room. No recording of anybody else's performance is used.
The arrangement is generated from a script in the repo:

```
python3 tools/make-music.py     # writes the .wav
ffmpeg -i src/assets/audio/wish-you-merry-christmas.wav \
       -codec:a libmp3lame -b:a 64k -ar 32000 -ac 1 \
       src/assets/audio/wish-you-merry-christmas.mp3
```

The encoded loop is 32 seconds, 250 KB. It tries to start the moment the page
loads; where the browser blocks sound before a gesture, the first thing the
visitor does (a scroll, a move, a tap, a key) starts it instead. A small mono
chip at the foot of the page stops it, and that choice is remembered. If the
visitor prefers it silent from the start, set `music.on` to `false`.

### The pointer

For the same dates, the browser's arrow becomes a small evergreen: a 22×26 PNG
with its hot spot on the tip, so the click still lands exactly where the tree
points. Links, buttons and anything clickable keep the normal hand, touch
devices never see it, and it is a plain CSS cursor rather than an element
following the mouse, so it costs nothing per frame. Outside the window the class
comes off and the browser's own arrow is back.

### Turning it off

The window and the sound are in the data file:

```js
// src/data/site.js
seasonal: {
  snow: { from: '2026-12-01', until: '2027-01-08' },
  music: { on: true, volume: 0.42 },
},
```

`from` is the first day it shows, `until` the first day it is gone (both local
time). Outside that range both components render nothing at all: no canvas, no
loop, no audio element, no chip, nothing left in the page. To run it another
winter, change the two dates; to drop the season entirely, delete the
`seasonal` block or set `until` in the past.

## Knowingly left as is

- **The about section's footage.** The reference runs real film there. There is
  no honest footage of you to use, so that slot is a built panel with a camera
  HUD instead of a fake clip. When you have a clip, it drops into one element.
- **The Warith card image.** The repository has no built site to photograph, so
  its image is a typographic still in the site's own language — the name on a
  hairline grid with its stack in the margin — rather than a screenshot of
  GitHub. Replace `src/assets/work/warith.jpg` when the project has a live page.
- **Hover on touch.** The second layer on the featured cards appears on hover
  only; on a phone there is no hover, so those cards read as plain cards.
- **The loader film** is a short black-and-white clip generated for the site
  (`src/assets/intro.mp4`). Swap the file, or delete the `<video>` in
  `src/components/Preloader.jsx`, and the loader still works.

## Verified

- `npm install` then `npm run build` on a clean extract of this folder: builds
  with no errors.
- Rendered and checked at 1440×900 and at 390×844: hero, about, featured work,
  awards chart, contact, `/work`, and a project page.
