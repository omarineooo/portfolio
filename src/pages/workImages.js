import cappuccino from '../assets/work/cappuccino.jpg'
import warith from '../assets/work/warith.jpg'
import emad from '../assets/work/emad.jpg'
import souqna from '../assets/work/souqna.jpg'
import grandAtlas from '../assets/work/grand-atlas.jpg'
import elSayad from '../assets/work/el-sayad.jpg'

import capCover from '../assets/work/cap-cover.jpg'
import cappuccinoProblem from '../assets/work/cappuccino-problem.jpg'
import cappuccinoIcpc from '../assets/work/cappuccino-icpc.jpg'
import esCover from '../assets/work/es-cover.jpg'
import esCat from '../assets/work/es-cat.jpg'
import esProduct from '../assets/work/es-product.jpg'
import esAbout from '../assets/work/es-about.jpg'
import sqCover from '../assets/work/sq-cover.jpg'
import sqHero from '../assets/work/sq-hero.jpg'
import sqService from '../assets/work/sq-service.jpg'
import sqRequest from '../assets/work/sq-request.jpg'
import esShop from '../assets/work/es-shop.jpg'
import gaCover from '../assets/work/ga-cover.jpg'
import gaUnit1 from '../assets/work/ga-unit-1.jpg'
import gaUnit2 from '../assets/work/ga-unit-2.jpg'
import emadCover from '../assets/work/emad-cover.jpg'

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
