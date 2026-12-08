import { BriefcaseBusiness, CalendarDays, CodeXml, Download, Github, GraduationCap, Mail, Phone, UserRound } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { contactLinks, profile } from '../config/profile'
import { development } from '../data/development'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { copy, type Locale } from '../locales/copy'

export function About({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section className="section shell" id="about" aria-labelledby="about-title">
      <Reveal>
        <div className="section-heading"><div className="section-icon"><UserRound size={21} /></div><h2 id="about-title">{t.aboutTitle}</h2></div>
        <div className="bento about-grid">
          <article className="panel about-copy"><h3>{profile.name[locale]} <span>({profile.nickname})</span></h3><p>{t.aboutBody}</p><p>{t.aboutFocus}</p></article>
          <div className="panel about-facts">
            <div><GraduationCap size={23} /><div><h3>{t.school}</h3><p>{t.major} · {t.year}</p></div></div>
            <div><CodeXml size={23} /><div><h3>{t.interested}</h3><p>{t.roles}</p></div></div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Skills({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section className="section shell" id="skills" aria-labelledby="skills-title">
      <Reveal>
        <div className="section-heading"><div className="section-icon"><CodeXml size={21} /></div><h2 id="skills-title">{t.skillTitle}</h2></div>
        <div className="bento skills-grid">
          {skills.map(({ name, icon: Icon, items }, index) => (
            <article className="panel skill-card" key={name}>
              <div className="skill-heading"><Icon size={21} aria-hidden="true" /><h3>{t.skills[index]}</h3></div>
              <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function Experience({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section className="section shell" id="experience" aria-labelledby="experience-title">
      <Reveal>
        <div className="section-heading"><div className="section-icon"><BriefcaseBusiness size={21} /></div><h2 id="experience-title">{t.experienceTitle}</h2><p>{t.experienceIntro}</p></div>
        <div className="bento experience-grid">
          <ol className="panel experience-list">
            {projects.map(project => (
              <li key={project.id}>
                <h3>{project.title}</h3>
                {project.id === 'coffee' && <span className="meta">{project.code}</span>}
                <div className="project-role">{project.copy[locale].role}</div>
                <p>{development[project.id][locale]}</p>
              </li>
            ))}
          </ol>
          <article className="panel experience-card">
            <div className="section-icon"><GraduationCap size={21} /></div>
            <h3>{t.schoolTitle}</h3>
            <p className="education-school">{t.school}</p>
            <p>{t.faculty}<br />{t.major}<br />{t.year}</p>
          </article>
        </div>
      </Reveal>
    </section>
  )
}

export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const channels = [
    { id: 'github', Icon: Github, label: 'GitHub', text: '@' + profile.githubHandle, url: profile.github },
    { id: 'email', Icon: Mail, label: t.email, text: profile.email, url: contactLinks.email },
    { id: 'phone', Icon: Phone, label: t.phone, text: profile.phone.display, url: contactLinks.phone },
    { id: 'resume', Icon: Download, label: t.resume, text: 'PDF', url: profile.resume },
  ]

  return (
    <section className="section shell contact-section" id="contact" aria-labelledby="contact-title">
      <Reveal>
        <div className="contact-panel">
          <div className="contact-intro">
            <div className="section-icon"><Mail size={21} /></div>
            <h2 id="contact-title">{t.contactTitle}</h2>
            <p>{t.contactBody}</p>
            <div className="contact-date"><CalendarDays size={18} /><span><time dateTime={profile.start}>{profile.availability[locale].split(' – ')[0]}</time> – <time dateTime={profile.end}>{profile.availability[locale].split(' – ')[1]}</time></span></div>
            <a className="resume-preview" href={profile.resume} target="_blank" rel="noreferrer">{t.previewResume}</a>
          </div>
          <div className="contact-links">
            {channels.map(({ id, Icon, label, text, url }) => (
              <a className="contact-item" id={id} key={id} href={url} target={id === 'github' ? '_blank' : undefined} rel={id === 'github' ? 'noreferrer' : undefined} download={id === 'resume' || undefined}>
                <Icon size={19} /><span><strong>{label}</strong><span>{text}</span></span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
