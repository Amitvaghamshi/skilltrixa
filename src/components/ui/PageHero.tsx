import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Container } from './Container'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  image?: string
  imageAlt?: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, subtitle, image, imageAlt = '', children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-brand-200/80">
      {image ? (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/78 to-brand-900/55" />
        </>
      ) : (
        <div className="absolute inset-0 hero-mesh opacity-90" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_50%)]" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200/90">{eyebrow}</p>
          ) : null}
          <h1 className={`mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl ${image ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h1>
          {subtitle ? (
            <p className={`mt-5 text-lg leading-relaxed ${image ? 'text-slate-200' : 'text-slate-600'}`}>{subtitle}</p>
          ) : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </motion.div>
      </Container>
    </section>
  )
}
