import { ArrowUp, CodeXml } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { useActiveSection } from './hooks/useActiveSection'
import { usePreferences } from './hooks/usePreferences'
import { copy } from './locales/copy'
import { Hero } from './sections/Hero'
import { About, Contact, Experience, Skills } from './sections/Information'
import { Projects } from './sections/Projects'
import { contactLinks, profile, siteBase } from './config/profile'

export function App() {
  const { locale, theme, toggleLocale, toggleTheme } = usePreferences()
  const t = copy[locale]
  const isHome = [siteBase, siteBase + 'index.html'].includes(location.pathname)
  const { active, showTop } = useActiveSection(isHome)

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <Navigation locale={locale} theme={theme} active={active} isHome={isHome} onLanguage={toggleLocale} onTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        {isHome ? (
          <>
            <Hero locale={locale} />
            <Projects locale={locale} />
            <About locale={locale} />
            <Skills locale={locale} />
            <Experience locale={locale} />
            <Contact locale={locale} />
          </>
        ) : (
          <section className="shell not-found">
            <p className="meta">404</p><h1>{t.notFound}</h1><p>{t.notFoundBody}</p><a className="button primary" href={siteBase}>{t.goHome}</a>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="shell footer-content">
          <span><CodeXml size={17} /> {profile.name[locale]} · {t.copyright}</span>
          <div className="footer-links">
            <a href={contactLinks.email}>{profile.email}</a>
            <a href={contactLinks.phone}>{profile.phone.display}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
      {isHome && showTop && <a className="back-top icon-control" href="#home" aria-label={t.back} title={t.back}><ArrowUp size={20} /></a>}
    </MotionConfig>
  )
}
