import { useLang } from '../lib/lang'
import site from '../data/site'

function Row({ items, variant }) {
  const { t } = useLang()
  const set = [...items, ...items, ...items, ...items]
  return (
    <div className="relative w-full overflow-hidden">
      <div className={`marquee-track ${variant}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {set.map((w, i) => (
              <span
                key={`${k}-${i}`}
                className="t-mono shrink-0 whitespace-nowrap px-[18px] text-[10px] uppercase leading-[14px] text-ink/80 md:px-[26px] md:text-[11px] md:leading-[12px]"
              >
                {t(w)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const items = [...site.hero.band.rowA, ...site.hero.band.rowB]
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[41%] z-10 md:top-[38.8%]">
      <div className="border-y border-ink/[0.10] bg-[#fbfbfa] py-[5px] md:py-[7px]">
        <Row items={items} variant="a" />
      </div>
    </div>
  )
}
