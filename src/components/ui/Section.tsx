import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Container } from './Container'

type Props = {
  id?: string
  eyebrow?: string
  title: string
  subtitle?: string
  children?: ReactNode
  className?: string
  muted?: boolean
}

export function Section({ id, eyebrow, title, subtitle, children, className = '', muted }: Props) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-16 sm:py-20 ${muted ? 'bg-white/85' : ''} ${className}`}
    >
      {muted ? (
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40"
          aria-hidden
        />
      ) : null}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-300/60 to-transparent" />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? (
            <span className="inline-flex items-center rounded-full border border-brand-200/80 bg-brand-50/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700 shadow-sm">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.35rem] lg:leading-tight">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{subtitle}</p>
          ) : null}
        </motion.div>
        {children ? <div className="mt-12">{children}</div> : null}
      </Container>
    </section>
  )
}
