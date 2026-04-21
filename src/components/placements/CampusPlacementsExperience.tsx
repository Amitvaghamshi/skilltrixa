import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Rocket,
  Sparkles,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import {
  builtForCampuses,
  campusPlacementsHero,
  campusStats,
  campusTracks,
  employerDisclaimer,
  employerIntro,
  employers,
  placementPipeline,
} from '@/content/campus-placements'
import { placementsPageVisuals } from '@/content/visuals'

function employerMark(name: string) {
  const clean = name.replace(/[^a-zA-Z]/g, '')
  return clean.slice(0, 2).toUpperCase() || '?'
}

export function CampusPlacementsExperience() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={placementsPageVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-brand-950/88 to-slate-900/78" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <div className="pointer-events-none absolute right-0 top-1/2 h-[min(100vw,480px)] w-[min(100vw,480px)] -translate-y-1/2 translate-x-1/4 rounded-full bg-sky-400/15 blur-3xl" aria-hidden />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold uppercase tracking-[0.22em] text-sky-200/95"
              >
                {campusPlacementsHero.eyebrow}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.06]"
              >
                Training that <span className="text-gradient-brand">prepares</span>—and placements that{' '}
                <span className="text-gradient-brand">open doors</span>.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                {campusPlacementsHero.subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
                >
                  Partner with us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/why-skilltrixa"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Why Skilltrixa
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-md lg:col-span-5"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-emerald-400/20 via-sky-400/15 to-brand-500/20 blur-2xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/25">
                <img
                  src={placementsPageVisuals.heroAccent}
                  alt="Professional interview coaching"
                  width={900}
                  height={700}
                  className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="rounded-xl bg-white/92 px-3 py-2 text-[11px] font-semibold text-slate-800 shadow-lg backdrop-blur">
                    Mock panels + rubrics
                  </span>
                  <span className="rounded-xl bg-brand-600 px-3 py-2 text-[11px] font-semibold text-white shadow-lg">
                    Drive-ready cohorts
                  </span>
                </div>
              </div>
              <motion.div
                aria-hidden
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-[12%] z-10 hidden max-w-[11rem] rounded-2xl border border-white/30 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:block lg:-left-4"
              >
                <Briefcase className="h-4 w-4 text-brand-600" />
                <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-800">Employer packs</div>
                <p className="mt-0.5 text-[10px] leading-snug text-slate-600">Archetypes tuned to your invites.</p>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-14 sm:py-16">
        <img
          src={placementsPageVisuals.statsBand}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-slate-950/82" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-950/80 via-transparent to-cyan-950/40 mix-blend-multiply" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-sky-200/90">Signal strip</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-slate-300">
              Illustrative figures you can swap for audited campus numbers anytime.
            </p>
          </MotionReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {campusStats.map((s, i) => (
              <MotionReveal key={s.label} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-6 shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-sky-300/40">
                  <div className="text-3xl font-black tabular-nums text-white">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-sky-100">{s.label}</div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">{s.hint}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <img
          src={placementsPageVisuals.employerBand}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-50/95 to-white" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
              <Award className="h-3.5 w-3.5" aria-hidden />
              Placements & careers
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Our students placed in top companies
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{employerIntro}</p>
          </MotionReveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {employers.map((e, i) => (
              <MotionReveal key={e.name} delay={(i % 4) * 0.04}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-brand-100/90 bg-white/95 p-5 text-center shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-500 text-sm font-black text-white shadow-lg transition group-hover:scale-105">
                    {employerMark(e.name)}
                  </div>
                  <div className="mt-3 text-sm font-bold text-slate-900">{e.name}</div>
                  <div className="mt-1 text-[11px] font-medium text-slate-500">{e.tag}</div>
                </div>
              </MotionReveal>
            ))}
          </div>
          <MotionReveal delay={0.12}>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate-600">{employerDisclaimer}</p>
          </MotionReveal>
        </Container>
      </section>

      <Section
        eyebrow="Placement funnel"
        title="From weekly practice to offer-ready—without losing the plot"
        subtitle="Placement season stays legible when signals, mocks, and drives share one vocabulary between students, mentors, and your T&P desk."
      >
        <MotionStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {placementPipeline.map((step, i) => (
            <motion.div
              key={step.title}
              variants={itemFadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg ring-1 ring-black/5"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={placementsPageVisuals.pipelineCovers[i % placementsPageVisuals.pipelineCovers.length]}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-xs font-black text-brand-800 shadow">
                  {i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </MotionStagger>
      </Section>

      <Section muted eyebrow="Campus fit" title={builtForCampuses.title}>
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <MotionReveal>
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-2xl ring-1 ring-slate-900/10">
              <img
                src={placementsPageVisuals.builtStrip}
                alt="Students on campus"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:min-h-[320px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-white backdrop-blur">
                <Building2 className="h-4 w-4 shrink-0 text-sky-200" aria-hidden />
                Built for your senate calendar—not a vendor slide deck alone.
              </div>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-lg leading-relaxed text-slate-600">{builtForCampuses.body}</p>
            <ul className="mt-8 space-y-4">
              {builtForCampuses.bullets.map((b) => (
                <li key={b} className="flex gap-3 rounded-xl border border-brand-100 bg-white/90 p-4 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                  <span className="text-sm font-medium text-slate-800">{b}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </Section>

      <Section
        eyebrow="On campus"
        title="Programs we deliver where your cohorts already are"
        subtitle="Deep tracks and add-on modules—scheduled around your academic calendar and delivered by mentors who teach and ship software."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campusTracks.map((t, i) => (
            <MotionReveal key={t.title} delay={i * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={placementsPageVisuals.trackCovers[i % placementsPageVisuals.trackCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                  <Rocket className="absolute right-3 top-3 h-7 w-7 text-white/90 drop-shadow" aria-hidden />
                  <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white drop-shadow">{t.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-slate-600">{t.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {t.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-full border border-brand-200/80 bg-brand-50/90 px-2.5 py-1 text-[11px] font-semibold text-brand-900"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden border-t border-brand-200/80">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_45%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 text-white sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-sky-200">
              <Sparkles className="h-5 w-5" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Next step</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Ready to bring Skilltrixa to your campus?</h2>
            <p className="mt-3 max-w-xl text-sm text-brand-50/95">
              Tell us cohort size, timelines, and hiring targets—we will propose a training and placement roadmap that
              fits your calendar and governance style.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              View programs
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
