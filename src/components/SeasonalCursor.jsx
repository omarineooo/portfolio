import { useEffect } from 'react'
import site from '../data/site'
import { inSeason } from './Snow'

/**
 * The season's pointer: a small evergreen instead of the browser's arrow, for
 * the same dates as the snow and nothing longer.
 *
 * It is a plain CSS cursor (see .season-cursor in index.css), so there is no
 * element following the mouse and no cost per frame. The tree is 22×26 with its
 * hot spot on the tip, and links, buttons and anything clickable keep the normal
 * hand, so the page still clicks where it looks like it clicks. Touch devices
 * never see it, and outside the window the class comes off and the browser's own
 * arrow is back.
 */
export default function SeasonalCursor() {
  const active = inSeason(site.seasonal?.snow)

  useEffect(() => {
    const root = document.documentElement
    if (!active) return undefined
    root.classList.add('season-cursor')
    return () => root.classList.remove('season-cursor')
  }, [active])

  return null
}
