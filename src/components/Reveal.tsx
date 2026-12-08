import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import type { ReactNode } from 'react'

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : { y: [12, 0], opacity: [0.65, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.32 }}
    >
      {children}
    </m.div>
  )
}
