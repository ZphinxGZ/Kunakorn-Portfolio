import { CodeXml, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siteBase } from '../config/profile'
import { copy, sections, type Locale, type Section } from '../locales/copy'

type Props = {
  locale: Locale
  theme: 'light' | 'dark'
  active: Section
  isHome: boolean
  onLanguage: () => void
  onTheme: () => void
}

export function Navigation({ locale, theme, active, isHome, onLanguage, onTheme }: Props) {
  const t = copy[locale]
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    navigation.current?.querySelector('a')?.focus()
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="site-header">
      <div className="shell header-content">
        <a className="brand" href={isHome ? '#home' : siteBase} aria-label={'au.dev · ' + t.nav.home}>
          <span className="brand-icon"><CodeXml size={19} /></span><strong>au<span>.</span>dev</strong>
        </a>
        <nav ref={navigation} id="main-navigation" aria-label={t.menu} className={open ? 'nav-links is-open' : 'nav-links'}>
          {sections.map(id => (
            <a key={id} href={(isHome ? '' : siteBase) + '#' + id} aria-current={isHome && active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="lang-control" onClick={onLanguage} aria-label={'EN / TH · ' + t.language}>
            <span className={locale === 'en' ? 'selected' : undefined}>EN</span><span aria-hidden="true">/</span><span className={locale === 'th' ? 'selected' : undefined}>TH</span>
          </button>
          <button type="button" className="icon-control" aria-label={t.theme} title={t.theme} onClick={onTheme}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button ref={trigger} type="button" className="icon-control menu-control" aria-label={t.menu} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  )
}
