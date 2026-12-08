import { useEffect, useState } from 'react'
import { sections, type Section } from '../locales/copy'

export function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<Section>('home')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const update = () => {
      const threshold = Math.min(180, window.innerHeight / 3)
      let selected: Section = 'home'
      let selectedTop = -Infinity
      for (const section of sections) {
        const top = document.getElementById(section)?.getBoundingClientRect().top
        if (top !== undefined && top <= threshold && top >= selectedTop) {
          selected = section
          selectedTop = top
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
      setActive(atBottom && window.scrollY > 0 ? 'contact' : selected)
      setShowTop(window.scrollY > 520)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])

  return { active, showTop }
}
