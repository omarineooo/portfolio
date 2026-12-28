/**
 * Certificates and photos.
 *
 * Certificates: the award sits on its own at the top of the page, the courses
 * follow in the grid, in the order they are listed here.
 *
 * To add a certificate:
 *   1. put the image in public/certificates/ (jpg, png or webp, any size —
 *      1280 px wide is plenty),
 *   2. add one object to the list below with the path, the title, the issuer
 *      and the date.
 * The path starts with /certificates/ because that folder is served from the
 * site root, not bundled.
 *
 * Photos: file names from public/me/, in the order they should appear. They
 * carry no captions. Add one line per photo.
 */

// An award, shown above the courses in its own block.
export const award = {
  image: '/certificates/icpc-ecpc-2026-qualifications.webp',
  title: 'ICPC ECPC 2026 Qualifications, Day 6',
  issuer: 'Borg El Arab Technological University',
  date: '18 August 2026',
  note: 'Honorable Mention',
}

export const certificates = [
  {
    image: '/certificates/html-and-css3.webp',
    title: 'HTML and CSS3',
    issuer: 'Intrast / New Horizons / Skills Dynamix',
    date: 'August 2026',
    detail: '32-hour course',
  },
  {
    image: '/certificates/javascript.webp',
    title: 'JavaScript',
    issuer: 'Intrast / New Horizons / Skills Dynamix',
    date: 'September 2026',
    detail: '40-hour course',
  },
  {
    image: '/certificates/bootstrap.webp',
    title: 'Bootstrap',
    issuer: 'Intrast / New Horizons / Skills Dynamix',
    date: 'October 2026',
    detail: '16-hour course',
  },
  {
    image: '/certificates/react-js.webp',
    title: 'React JS',
    issuer: 'Intrast / New Horizons / Skills Dynamix',
    date: 'November 2026',
    detail: '40-hour course',
  },
]

export const photos = [
  // '/me/photo-01.webp',
  // '/me/photo-02.webp',
]
