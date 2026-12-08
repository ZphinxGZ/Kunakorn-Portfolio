import { ExternalLink, Github, Layers3, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ProjectArt } from '../components/ProjectArt'
import { Reveal } from '../components/Reveal'
import { projects, type Category, type Project } from '../data/projects'
import { copy, type Locale } from '../locales/copy'

const filters = ['all', 'backend', 'fullstack', 'frontend'] as const

function RepositoryLink({ project, locale }: { project: Project; locale: Locale }) {
  return <a className="button secondary small" href={project.repository} target="_blank" rel="noreferrer"><Github size={16} />{copy[locale].repo}</a>
}

function ProjectDetails({ project, locale, onClose }: { project: Project; locale: Locale; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const t = copy[locale]
  const p = project.copy[locale]

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby="project-dialog-title" className="project-dialog" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <article className="dialog-content">
        <header className="dialog-heading">
          <div><p className="meta">{project.code}</p><h2 id="project-dialog-title">{project.title}</h2></div>
          <button autoFocus className="icon-control" type="button" aria-label={t.close} onClick={onClose}><X size={22} /></button>
        </header>
        <p className="project-role">{p.role}</p>
        <p>{p.description}</p>
        <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="detail-grid">
          <div><h3>{t.responsibility}</h3><ul>{p.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>{t.features}</h3><ul>{p.features.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <h3>{t.architecture}</h3><p>{p.architecture}</p>
        <h3>{t.challenge}</h3><p>{p.challenge}</p>
        <h3>{t.takeaway}</h3><p>{p.takeaway}</p>
        <div className="detail-sources">
          {project.sources.map(({ label, path }) => <a key={path} href={project.repository + '/blob/main/' + path} target="_blank" rel="noreferrer" lang="en">{label}<ExternalLink size={13} /></a>)}
        </div>
        <RepositoryLink project={project} locale={locale} />
      </article>
    </dialog>
  )
}

export function Projects({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<'all' | Category>('all')
  const [selected, setSelected] = useState<Project | null>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const t = copy[locale]
  const visible = projects.filter(project => filter === 'all' || filter === project.category)

  const close = () => {
    setSelected(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <section className="section shell" id="projects" aria-labelledby="projects-title">
      <Reveal>
        <div className="section-heading projects-heading">
          <div><div className="section-icon"><Layers3 size={21} /></div><h2 id="projects-title">{t.projectTitle}</h2><p>{t.projectIntro}</p></div>
          <div className="filters" role="group" aria-label={t.nav.projects}>
            {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{t.filters[value]}</button>)}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{t.results(visible.length)}</p>
        <div className="project-grid">
          {visible.map(project => {
            const p = project.copy[locale]
            const featured = project.id === 'stock'
            return (
              <article key={project.id} className={featured ? 'project-card featured-card' : 'project-card'}>
                <ProjectArt project={project} />
                <div className="project-content">
                  <div className="project-meta"><span>{project.code}</span>{featured && <span className="featured-pill">{t.featured}</span>}</div>
                  <h3>{project.title}</h3>
                  <p className="project-role">{p.role}</p>
                  <p className="project-description">{p.description}</p>
                  <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    <button type="button" className="button tertiary small" onClick={event => { trigger.current = event.currentTarget; setSelected(project) }}>{t.details}</button>
                    <RepositoryLink project={project} locale={locale} />
                    {project.demo && <a className="button secondary small" href={project.demo} target="_blank" rel="noreferrer">{t.demo}</a>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Reveal>
      {selected && <ProjectDetails project={selected} locale={locale} onClose={close} />}
    </section>
  )
}
