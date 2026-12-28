import cappuccino from '../assets/work/cappuccino.webp'
import warith from '../assets/work/warith.webp'
import emad from '../assets/work/emad.webp'
import souqna from '../assets/work/souqna.webp'
import grandAtlas from '../assets/work/grand-atlas.webp'
import elSayad from '../assets/work/el-sayad.webp'

import capCover from '../assets/work/cap-cover.webp'
import cappuccinoProblem from '../assets/work/cappuccino-problem.webp'
import cappuccinoIcpc from '../assets/work/cappuccino-icpc.webp'
import esCover from '../assets/work/es-cover.webp'
import esCat from '../assets/work/es-cat.webp'
import esProduct from '../assets/work/es-product.webp'
import esAbout from '../assets/work/es-about.webp'
import sqCover from '../assets/work/sq-cover.webp'
import sqHero from '../assets/work/sq-hero.webp'
import sqService from '../assets/work/sq-service.webp'
import sqRequest from '../assets/work/sq-request.webp'
import esShop from '../assets/work/es-shop.webp'
import gaCover from '../assets/work/ga-cover.webp'
import gaUnit1 from '../assets/work/ga-unit-1.webp'
import gaUnit2 from '../assets/work/ga-unit-2.webp'
import emadCover from '../assets/work/emad-cover.webp'

// the card image on the home page: the project's strongest single view
export const images = {
  cappuccino,
  warith,
  emad,
  souqna,
  'grand-atlas': grandAtlas,
  'el-sayad': elSayad,
}

/**
 * The views shown sideways inside a project page. No view is repeated inside a
 * project, and no view here is the card image itself: the card and the hero of
 * the project page already carry that one.
 */
export const galleries = {
  cappuccino: [capCover, cappuccinoProblem, cappuccinoIcpc],
  'el-sayad': [esCover, esShop, esCat, esProduct, esAbout],
  emad: [emadCover, emad],
  souqna: [sqCover, sqHero, sqService, sqRequest],
  'grand-atlas': [gaCover, gaUnit1, gaUnit2],
  warith: [warith],
}

export default images

/**
 * Wide browser shots that need a different crop anchor than dead centre when
 * they are cut down to a tall thumbnail. Everything else centres.
 */
const FOCUS = new Map([[capCover, '30% 50%']])

/** The wide hero shots the owner sent as each project's cover. */
const COVERS = new Set([capCover, esCover, gaCover, sqCover, emadCover])

export const isCover = (src) => COVERS.has(src)

/** A project's cover, when the owner sent one. */
export const coverOf = (slug) => {
  const g = galleries[slug] || []
  return g.length && isCover(g[0]) ? g[0] : null
}

/** A project's views with the cover taken out of the row. */
export const restOf = (slug) => (galleries[slug] || []).filter((src) => !isCover(src))

export const focusFor = (src) => FOCUS.get(src) || '50% 50%'
