import { CalendarDays, Download, Github, Mail, MessageSquare, Terminal } from 'lucide-react'
import { useState } from 'react'
import { contactLinks, profile } from '../config/profile'
import { copy, type Locale } from '../locales/copy'

export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const [imageFailed, setImageFailed] = useState(false)
  const [givenName, ...surname] = profile.name[locale].split(' ')

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-content">
          <div className="availability"><span aria-hidden="true" />{t.status}</div>
          <h1 id="hero-title">{givenName}<br /><em>{surname.join(' ')}{locale === 'en' && <span aria-hidden="true">.</span>}</em></h1>
          <p className="hero-role">{t.role}</p>
          <p className="hero-description">{t.description}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">{t.viewProjects}</a>
            <a className="button secondary" href={profile.resume} download><Download size={17} />{t.resume}</a>
          </div>
          <div className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub</a>
            <a href={contactLinks.email}><Mail size={17} />{t.email}</a>
            <a href="#contact"><MessageSquare size={17} />{t.nav.contact}</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-large" aria-hidden="true" />
          <div className="orbit orbit-small" aria-hidden="true" />
          <div className="portrait-frame">
            {!imageFailed
              ? <img src={profile.portrait} width="300" height="360" alt={t.portrait} fetchPriority="high" onError={() => setImageFailed(true)} />
              : <div className="portrait-placeholder" role="img" aria-label={t.portrait}>Au</div>}
            <span className="portrait-id">@{profile.githubHandle}</span>
          </div>
          <div className="terminal" aria-hidden="true" lang="en">
            <div className="terminal-bar"><div className="window-dots"><i /><i /><i /></div><span><Terminal size={13} /> {t.profileFile}</span></div>
            <pre><span className="code-pink">const</span>{' developer = {\n  name: '}<span className="code-green">'Au'</span>{',\n  focus: ['}<span className="code-green">'Backend'</span>{', '}<span className="code-green">'APIs'</span>{'],\n  internship: '}<span className="code-pink">true</span>{',\n}'}<span className="cursor">▌</span></pre>
          </div>
        </div>
        <div className="hero-foot">
          <span><CalendarDays size={17} /> <span className="hero-foot-label">{t.internshipDates}</span><span>{profile.availability[locale]}</span></span>
          <span>{t.major} <span className="foot-separator">/</span> SPU</span>
        </div>
      </div>
    </section>
  )
}
