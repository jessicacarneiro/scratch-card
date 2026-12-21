import { useEffect, useMemo, useState } from 'react'
import { detectLocale, I18nContext, messages } from './i18n.js'

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(detectLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = messages[locale].documentTitle
  }, [locale])

  useEffect(() => {
    const handleLanguageChange = () => setLocale(detectLocale())

    window.addEventListener('languagechange', handleLanguageChange)
    return () => window.removeEventListener('languagechange', handleLanguageChange)
  }, [])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key, ...args) => {
        const message = messages[locale]?.[key]
        return typeof message === 'function' ? message(...args) : (message ?? key)
      },
    }),
    [locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
