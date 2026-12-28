/**
 * ─────────────────────────────────────────────────────────────
 *  THIS IS THE ONLY FILE YOU EDIT.
 *  Every piece of text on the site lives here:  { en: 'Hello' }
 *  Swap the words, the projects, the links. Nothing else needs
 *  to change. Project images live in src/assets/work/.
 *
 *  Contact email: site.contact.email below. Set it to null and
 *  the mail line disappears from the contact section.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  meta: {
    name: { en: 'Omar Mahmoud' },
    // the giant wordmark on the first screen
    wordmark: { en: 'OMAR MAHMOUD' },
    // short mark used in the header and the badge
    brand: { en: 'OMAR' },
    role: { en: 'Front-end developer' },
    location: { en: 'Alexandria, Egypt' },
    email: 'kingpesach123@gmail.com',
    github: 'omarineooo',
    linkedin: 'https://www.linkedin.com/in/omar-mahmoud-b6297435b',
    // he confirmed this number can be public on the site
    phone: '01288169390',
    phoneHref: 'tel:+201288169390',
    // the small fixed badge on the right edge of the screen
    badge: {
      side: { en: 'Portfolio 2026' },
      mark: 'OM.',
    },
  },

  // The seasonal overlay. Snow falls over the site between these two dates and
  // stops on its own after the second one, leaving nothing behind. Dates are
  // local YYYY-MM-DD: the first day it shows, and the first day it is gone.
  seasonal: {
    snow: { from: '2026-12-01', until: '2027-01-08' },
    // the carol over the snow: on by default, at this volume, same dates.
    // Set on: false to keep the season silent.
    music: { on: true, volume: 0.42 },
  },

  nav: {
    work: { en: 'Work' },
    certificates: { en: 'Certificates' },
    contact: { en: 'Contact' },
    lan: { en: 'LAN' },
    backHome: { en: 'Back home' },
    menu: { en: 'Menu' },
    close: { en: 'Close' },
  },

  // the certificates page (the awards section has its own `certificates` list)
  certificatesPage: {
    label: { en: '(Certificates)' },
    title: { en: 'Certificates' },
    awardLabel: { en: '(Award)' },
    coursesLabel: { en: '(Courses)' },
    photosLabel: { en: '(Photos)' },
    photosEmpty: { en: 'No photos yet.' },
  },

  // the loading screen
  loader: {
    lines: [
      { en: 'Front-end dev,' },
      { en: 'Interface design,' },
      { en: 'web experience lab' },
    ],
  },

  hero: {
    band: {
      rowA: [
        { en: 'Front-end' },
        { en: 'React' },
        { en: 'Interface' },
        { en: 'Motion' },
        { en: 'WebGL' },
        { en: 'In Alexandria' },
        { en: 'Design systems' },
        { en: '(01)' },
        { en: 'TypeScript' },
      ],
      rowB: [
        { en: 'UI engineering' },
        { en: 'Tailwind' },
        { en: 'Three.js' },
        { en: 'Dynamic' },
        { en: 'Interaction' },
        { en: 'Craft' },
        { en: '(02)' },
        { en: 'One-person' },
      ],
    },
    intro: {
      en: 'Omar Mahmoud is a front-end developer working in React and Three.js. He designs and builds interfaces for the web, and pays close attention to how they move.',
    },
    scroll: { en: 'Please scroll down' },
  },

  about: {
    label: { en: '(Who we are)' },
    headline: {
      en: 'Omar builds interfaces that move. Not motion for its own sake, but interfaces that explain themselves through how they respond — a button that answers back, a page that knows where you are, a list that steps aside. The detail is the product.',
    },
    paragraph: {
      en: 'He starts from the brand, not the template: the grid, the type and the motion all come out of what the product is actually for.',
    },
    film: {
      cam: { en: 'Cam 02 — rrl/lab' },
      rec: { en: 'REC' },
      batch: { en: 'Batch 07 · Purity 99.1%' },
      cooking: { en: 'Now cooking · brand' },
    },
  },

  education: {
    label: { en: 'Education' },
    school: {
      en: 'Borg El Arab Technological University',
    },
    detail: { en: 'Second year' },
  },

  skills: {
    label: { en: 'Skills' },
    items: [
      { en: 'Front-End Development' },
      { en: 'React.js' },
      { en: 'JavaScript' },
      { en: 'Web Deployment' },
      { en: 'Generative AI' },
      { en: 'AI-Assisted Development' },
      { en: 'Prompt Engineering' },
      { en: 'UI Implementation' },
      { en: 'Figma' },
      { en: 'HTML5' },
      { en: 'CSS3' },
      { en: 'Tailwind CSS' },
      { en: 'Bootstrap' },
      { en: 'Responsive Web Design' },
      { en: 'GitHub' },
      { en: 'Git' },
    ],
  },

  unique: {
    label: { en: "(What's unique)" },
    paragraphs: [
      {
        en: 'Working across design and code means nothing gets lost in the handover. What is drawn is what ships — the spacing, the easing curves, the way a card lifts on hover, all built by the same pair of hands that decided them.',
      },
      {
        en: 'He works in React, TypeScript and Tailwind day to day, and reaches for Three.js when a flat page is not enough. Nothing is called finished before it has been tried on a real phone.',
      },
    ],
  },

  lens: {
    center: {
      en: 'Dynamic interactions\nthat make the interface move',
    },
    frames: 9,
  },

  work: {
    label: { en: '(Featured work)' },
    items: [
      {
        slug: 'cappuccino',
        name: 'Cappuccino',
        date: 'December 2026',
        disciplines: 'UXUI, Web development',
        industry: 'ICPC practice platform',
        summary:
          'A practice platform for competitive programming students built on top of Codeforces: five problems picked by level and topic, judged inside the site, explained in Arabic.',
        description:
          'Cappuccino sits on top of the Codeforces archive. It picks five problems by level and topic, ordered easiest to hardest, judges your solution inside the site with Judge0, and explains the mistake in Arabic. It also runs a daily-problem bot on Telegram. Built in five days for the JudgeCraft 2026 hackathon, where it placed third. React, Vite, Supabase, Judge0.',
        link: { label: 'Live site', url: 'https://cappuccino.up.railway.app' },
        image: 'cappuccino',
      },
      {
        slug: 'warith',
        name: 'Warith',
        status: 'In progress',
        date: 'August 2026',
        disciplines: 'WebGL, Art direction',
        industry: 'Heritage experience',
        summary:
          'A heritage project still in progress: a browser experience built in CSS, HTML and JavaScript. No public build yet.',
        description:
          'Warith is still in progress. The repository is CSS, HTML and JavaScript with no public build yet, and its README does not describe the finished idea, so this stays short rather than guessing at what it will become. The work is in the open at the repository below.',
        link: { label: 'Repository', url: 'https://github.com/WARETH-WEB/Warith-web' },
        image: 'warith',
      },
      {
        slug: 'emad',
        name: 'Emad',
        date: 'November 2026',
        disciplines: 'Web app, UXUI',
        industry: 'Factory accounting',
        summary:
          'A private Arabic-only accounting app for a garment factory, built for one owner: fabric by weight, tailors, accessories and the true per-piece cost.',
        description:
          'A private Arabic-only accounting app for a garment factory, built for one owner. It records fabric bought from suppliers by weight, what goes to each tailor and comes back as finished pieces, the accessories drawn from stock, and the true per-piece cost. Day, week, month and all-time records, PDF and Excel reports, a PIN and fingerprint lock, and an encrypted backup; it installs on the phone as an app. React, Vite, Tailwind, deployed on Cloudflare Workers.',
        link: { label: 'Live site', url: 'https://emad-app.kingpesach123.workers.dev' },
        repo: 'https://github.com/omarineooo/emad-app',
        image: 'emad',
      },
      {
        slug: 'souqna',
        name: 'Souqna',
        date: 'December 2026',
        disciplines: 'UXUI, Web development',
        industry: 'Student services marketplace',
        summary:
          'A bilingual student services marketplace for a university campus: tutoring, design, translation and coding offered and requested by students.',
        description:
          'A bilingual student services marketplace for a university campus, where students offer tutoring, design, translation and coding and others request them. Twelve pages, full sign-up and login, request flow and profiles, Arabic and English with right-to-left support. Built as the Web Development I team project. React, Firebase.',
        link: { label: 'Live site', url: 'https://souqna1-delta.vercel.app' },
        repo: 'https://github.com/omarineooo/souqna',
        image: 'souqna',
      },
      {
        slug: 'grand-atlas',
        name: 'Grand Atlas',
        date: 'December 2026',
        disciplines: 'Web development, UXUI',
        industry: 'Real-estate catalogue',
        summary:
          'A real-estate property catalogue built as a training project: units browsed by zone and developer, photo galleries, pricing and direct WhatsApp enquiries.',
        description:
          'A real-estate property catalogue, built as a training project rather than client work. It browses units by zone and developer, with photo galleries, pricing and direct WhatsApp enquiries. React, Tailwind, Vite, deployed on Vercel.',
        link: { label: 'Live site', url: 'https://grand-atlas-silk.vercel.app' },
        repo: 'https://github.com/omarineooo/Grand-Atlas',
        image: 'grand-atlas',
      },
      {
        slug: 'el-sayad',
        name: 'El Sayad Store',
        date: 'November 2026',
        disciplines: 'UXUI, Web development',
        industry: 'Shoe shop, bilingual store',
        summary:
          'A bilingual shop site for a family shoe store in Idku: thirteen sections from classic to kids, a product catalogue with prices in Egyptian pounds, and every order going straight to the shop on WhatsApp.',
        description:
          'Built for the owner of El Sayad Store in Idku, Beheira, a shop that had been selling through WhatsApp and a phone number. Thirteen sections run from classic, sport and sneakers through kids, women, slippers, belts, caps, socks, glasses and watches, with a new-arrivals rail on the front page and the full catalogue behind it: prices in Egyptian pounds, discounts marked on the card, and a product view for each pair. Arabic and English both run the whole site, right to left in Arabic, and the order button opens WhatsApp with the item already in the message, which is how the shop already sells. React, Vite, Tailwind v4, deployed on Cloudflare Workers.',
        link: { label: 'Live site', url: 'https://el-sayad-store.kingpesach123.workers.dev' },
        repo: 'https://github.com/omarineooo/EL-sayad-store',
        image: 'el-sayad',
      },
    ],
  },

  awards: {
    labelA: { en: '(Awards' },
    labelB: { en: '& Recognition)' },
    headline: {
      en: 'The work has been recognised in competitions and in production. Every line below is something that shipped or placed.',
    },
    panel: {
      title: 'OMAR MAHMOUD',
      tag: { en: 'Recognition record' },
    },
    items: [
      { name: '3rd Place — JudgeCraft 2026 Hackathon', count: 'Dec 2026' },
      { name: 'ICPC ECPC Qualifications 2026 — Honorable Mention', count: 'Aug 2026' },
    ],
    notes: [
      'JudgeCraft 2026, December 2026. Organised by the BATU ICPC community DevSec committee. Project: Cappuccino.',
      'ICPC ECPC Qualifications 2026, 18 August 2026, with Borg El Arab Technological University.',
    ],
  },

  certificates: {
    label: 'Certificates',
    issuer: 'Issued by Abdelwahab El adawy',
    items: [
      { name: 'HTML and CSS3', hours: '32 hours', date: 'August 2026' },
      { name: 'JavaScript', hours: '40 hours', date: 'September 2026' },
      { name: 'Bootstrap', hours: '16 hours', date: 'October 2026' },
      { name: 'React JS', hours: '40 hours', date: 'November 2026' },
    ],
  },

  contact: {
    // public contact email - set to null to remove the mail line entirely
    email: { en: 'kingpesach123@gmail.com' },
    headline: {
      en: 'Omar Mahmoud is a front-end developer based in Alexandria. The ability to design an interface and then build it himself, without losing anything in the handover, creates a directness that keeps the detail intact and the motion honest.',
    },
    rows: [
      {
        label: { en: 'business' },
        value: { en: 'Front-end development, interface design, motion' },
      },
      {
        label: { en: 'address' },
        value: { en: 'Alexandria, Egypt' },
      },
      {
        label: { en: 'github' },
        value: { en: '@omarineooo' },
        href: 'https://github.com/omarineooo',
        latin: true,
      },
      {
        label: { en: 'linkedin' },
        value: { en: 'in/omar-mahmoud' },
        href: 'https://www.linkedin.com/in/omar-mahmoud-b6297435b',
        latin: true,
      },
      {
        label: { en: 'phone' },
        value: { en: '01288169390' },
        href: 'tel:+201288169390',
        latin: true,
      },
      {
        label: { en: 'status' },
        value: { en: 'Open for work' },
      },
    ],
    copyright: { en: '©All content reserved by Omar Mahmoud' },
  },

  workIndex: {
    title: { en: 'Work' },
    counter: { en: 'of' },
    close: { en: 'Close' },
  },

  projectPage: {
    metaLabels: {
      date: { en: 'Date' },
      service: { en: 'Service' },
      industry: { en: 'Industry' },
    },
    next: { en: 'Next project' },
    back: { en: 'All work' },
  },
}

export default site
