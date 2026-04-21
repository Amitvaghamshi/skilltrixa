import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Heart,
  Layers,
  LineChart,
  Quote,
  Scale,
  Shield,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { differentiators, missionVision, pedagogy, testimonials } from '@/content/site'
import { whyPageVisuals } from '@/content/visuals'

const pedagogyIcons = [Target, LineChart, Users]

function initialsFrom(name: string) {
  const parts = name.replace(/[^a-zA-Z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)
  const a = parts[0]?.[0] ?? '?'
  const b = parts[1]?.[0] ?? parts[0]?.[1] ?? '?'
  return `${a}${b}`.toUpperCase()
}

export function WhyExperience() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <div className="absolute inset-0 hero-mesh" />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-40" aria-hidden />
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-sky-400/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" aria-hidden />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden />
                Why Skilltrixa
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.1rem] lg:leading-[1.06]"
              >
                Academic respect + <span className="text-gradient-brand">industry realism</span>—without choosing one
                over the other.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
              >
                We invest in faculty briefings, integrity in evaluation, and student dignity—while still driving the
                repetition required for interview confidence. One partner owns platforms, pedagogy, and placement
                rituals.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  See program tracks
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/outcomes"
                  className="inline-flex items-center gap-2 rounded-2xl border border-brand-300/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Outcomes we report
                </Link>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.5 }}
                className="mt-8 text-sm italic leading-relaxed text-slate-500"
              >
                “{missionVision.vision}”
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-lg lg:col-span-6"
            >
              <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-tr from-sky-400/30 via-brand-400/20 to-cyan-300/25 blur-3xl" aria-hidden />
              <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                <div className="col-span-2 overflow-hidden rounded-2xl shadow-xl ring-1 ring-brand-100">
                  <img
                    src={whyPageVisuals.heroMeshSide}
                    alt="Students collaborating"
                    className="aspect-[16/9] w-full object-cover"
                    loading="eager"
                  />
                </div>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/80"
                >
                  <img src={whyPageVisuals.collageA} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                </motion.div>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/80"
                >
                  <img src={whyPageVisuals.collageB} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                </motion.div>
              </div>
              <motion.div
                aria-hidden
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 bottom-[18%] hidden rounded-2xl border border-brand-100 bg-white/95 p-3 shadow-xl backdrop-blur sm:block"
              >
                <Scale className="h-4 w-4 text-brand-600" />
                <div className="mt-1 text-[10px] font-bold uppercase text-brand-800">Governance</div>
                <p className="text-[10px] text-slate-600">NAAC-friendly evidence paths.</p>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Our approach"
        title="Pedagogy engineered for volume + depth"
        subtitle="Students need both miles and mentorship. We design weekly loops that compound—and stay visible to HoDs and T&P."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {pedagogy.map((p, i) => {
            const Icon = pedagogyIcons[i % pedagogyIcons.length]
            return (
              <MotionReveal key={p.title} delay={i * 0.07}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={whyPageVisuals.pedagogyCovers[i % whyPageVisuals.pedagogyCovers.length]}
                      alt=""
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                    <BookOpen className="absolute left-3 top-3 h-7 w-7 text-white/90 drop-shadow" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Icon className="h-4 w-4" aria-hidden />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                </article>
              </MotionReveal>
            )
          })}
        </div>
      </Section>

      <Section
        muted
        eyebrow="Our commitment"
        title="What we hold ourselves accountable to"
        subtitle="Transparent milestones, documented mentor credentials, and placement support that maps to readiness data—not guesswork."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {differentiators.map((d, i) => (
            <MotionReveal key={d.title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-sky-600 p-[1px] shadow-xl">
                <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800/95 via-brand-700 to-slate-900 p-8 text-white">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl transition group-hover:bg-sky-300/30" />
                  <Layers className="relative h-8 w-8 text-sky-200" aria-hidden />
                  <h3 className="relative mt-4 text-lg font-bold">{d.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-brand-50/95">{d.body}</p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <img
          src={whyPageVisuals.testimonialBand}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-50/98 to-white" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
              <Heart className="h-3.5 w-3.5 text-rose-500" aria-hidden />
              Voices from campuses
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Leaders choose partners who respect faculty time and student dignity
            </h2>
          </MotionReveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <MotionReveal key={t.name} delay={i * 0.08}>
                <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white/95 p-7 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
                  <Quote className="absolute right-5 top-5 h-10 w-10 text-brand-100" aria-hidden />
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-sm font-black text-white shadow-lg">
                      {initialsFrom(t.name)}
                    </div>
                    <div>
                      <figcaption className="text-sm font-bold text-slate-900">{t.name}</figcaption>
                      <div className="text-xs text-slate-500">{t.org}</div>
                    </div>
                  </div>
                  <blockquote className="relative mt-5 flex-1 text-sm leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <Section eyebrow="Principles" title="Non-negotiables we publish to every steering committee">
        <MotionStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {missionVision.values.map((v) => (
            <motion.div
              key={v}
              variants={itemFadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/60 p-5 shadow-sm"
            >
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <span className="text-sm font-bold text-slate-900">{v}</span>
            </motion.div>
          ))}
        </MotionStagger>
        <MotionReveal delay={0.12}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
            {missionVision.mission}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Partnerships
            </Link>
          </div>
        </MotionReveal>
      </Section>
    </>
  )
}
