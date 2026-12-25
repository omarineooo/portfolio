import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import site from '../data/site'

/**
 * English-only build. The site is written and read in one language, so this
 * stays a thin context: `t()` takes a string or an { en } object and returns
 * the string. Kept as a hook so section components stay unchanged.
 */
const LangContext = createContext(null)

export function LangProvider({ children }) {
  useEffect(() => {
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    document.title = `${site.meta.name.en} — ${site.meta.role.en}`
  }, [])

  const t = useCallback((value) => {
    if (value == null) return ''
    if (typeof value === 'string') return value
    return value.en ?? ''
  }, [])

  const value = useMemo(
    () => ({ lang: 'en', dir: 'ltr', t, setLang: () => {}, isRTL: false }),
    [t],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang outside provider')
  return ctx
}
