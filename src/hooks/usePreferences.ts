import { useEffect, useState } from 'react'
import type { Locale } from '../locales/copy'

type Theme = 'dark' | 'light'

function read<T extends string>(key: string, fallback: T, alternative: T): T {
  try {
    return localStorage.getItem(key) === alternative ? alternative : fallback
  } catch {
    return fallback
  }
}

export function usePreferences() {
  const [locale, setLocale] = useState<Locale>(() => read<Locale>('au-lang', 'en', 'th'))
  const [theme, setTheme] = useState<Theme>(() => read<Theme>('au-theme', 'dark', 'light'))

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dataset.theme = theme
    const background = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
    document.title = locale === 'th' ? 'คุณากร ขำเจริญ | พอร์ตโฟลิโอนักพัฒนา Backend' : 'Kunakorn Khamcharoen | Backend Developer Portfolio'
    try {
      localStorage.setItem('au-lang', locale)
      localStorage.setItem('au-theme', theme)
    } catch {
      // The selected preferences still apply for this visit.
    }
  }, [locale, theme])

  return { locale, theme, toggleLocale: () => setLocale(locale === 'en' ? 'th' : 'en'), toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
