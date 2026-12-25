import { useLang } from '../lib/lang'
import site from '../data/site'

export default function SideBadge() {
  const { t } = useLang()
  return (
    <a
      href="https://github.com/omarineooo"
      target="_blank"
      rel="noreferrer"
      data-cursor="GITHUB"
      className="group fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 md:block"
      aria-label={t(site.meta.badge.side)}
    >
      <div className="relative flex h-[154px] w-[30px] flex-col items-center justify-between bg-ink py-[10px] text-paper">
        <span className="t-display text-[13px] font-bold leading-none">{site.meta.badge.mark}</span>
        <span
          className="t-mono whitespace-nowrap text-[9px] uppercase tracking-[0.06em]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {t(site.meta.badge.side)}
        </span>
      </div>
    </a>
  )
}
