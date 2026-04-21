import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Flag,
  LineChart,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal } from '@/components/ui/MotionReveal'
import { milestones, outcomePillars, stats } from '@/content/site'
import { outcomesPageVisuals, statsBackdrop } from '@/content/visuals'

const statIcons = [TrendingUp, Users, BarChart3, LineChart]

export function OutcomesExperience() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={outcomesPageVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/94 via-brand-950/88 to-slate-900/80" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Outcomes
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.06]"
              >
                Outcomes that stand <span className="text-gradient-brand">scrutiny</span>—without exposing learners in
                the wrong ways.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                We publish cohort-level narratives you can defend in accreditation conversations—while protecting individual
                student privacy. Swap illustrative figures for audited numbers when your finance and quality teams are
                ready.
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
                  Request evidence samples
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  How programs produce signals
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-md lg:col-span-5"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-sky-400/25 to-cyan-400/15 blur-2xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/20">
                <img
                  src={outcomesPageVisuals.heroAccent}
                  alt="Analytics and dashboards"
                  className="aspect-[5/4] w-full object-cover"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/10 p-3 text-xs font-medium text-white backdrop-blur">
                  <LineChart className="mb-2 inline h-4 w-4 text-sky-200" aria-hidden />
                  Cohort narratives + integrity signals in one governance-friendly view.
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <img src={statsBackdrop} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-slate-950/78" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-950/70 via-transparent to-cyan-950/35 mix-blend-multiply" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Snapshot metrics institutions track</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-300">
              Replace with audited figures anytime—the layout is built to spotlight proof.
            </p>
          </MotionReveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => {
              const Icon = statIcons[i % statIcons.length]
              return (
                <MotionReveal key={s.label} delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-6 shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-sky-300/35">
                    <Icon className="h-5 w-5 text-sky-200" aria-hidden />
                    <div className="mt-4 text-3xl font-black tabular-nums text-white">{s.value}</div>
                    <div className="mt-1 text-sm font-semibold text-sky-100">{s.label}</div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">{s.sub}</p>
                  </div>
                </MotionReveal>
              )
            })}
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Narrative pillars"
        title="What “outcomes” means when we report to your committees"
        subtitle="We avoid vanity charts. Every pillar ties to behavior your faculty and T&P can recognize—and act on."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {outcomePillars.map((p, i) => (
            <MotionReveal key={p.title} delay={i * 0.06}>
              <div className="flex h-full gap-4 rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/50 p-6 shadow-md ring-1 ring-black/5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Shield className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.body}</p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section
        muted
        eyebrow="Milestones"
        title="A transparent arc—from pilots to platform-led delivery"
        subtitle="Each phase ships with clearer reporting, stronger mentor coverage, and placement rituals your campus can reuse."
      >
        <div className="space-y-6">
          {milestones.map((m, i) => (
            <MotionReveal key={m.year} delay={i * 0.07}>
              <div className="overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-lg ring-1 ring-black/5">
                <div className="grid md:grid-cols-5">
                  <div className="relative min-h-[160px] md:col-span-2">
                    <img
                      src={outcomesPageVisuals.milestoneCovers[i % outcomesPageVisuals.milestoneCovers.length]}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/35 to-transparent" />
                    <div className="relative flex h-full flex-col justify-end p-5">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-brand-800 shadow">
                        <Flag className="h-3 w-3" aria-hidden />
                        {m.year}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-white drop-shadow">{m.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 md:col-span-3 md:p-8">
                    <p className="text-sm leading-relaxed text-slate-600">{m.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {['Reporting depth', 'Mentor bench', 'Placement playbooks'].map((tag) => (
                        <li
                          key={`${m.year}-${tag}`}
                          className="inline-flex items-center gap-1 rounded-full border border-brand-200/80 bg-brand-50/90 px-2.5 py-1 text-[11px] font-semibold text-brand-900"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-500" aria-hidden />
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden border-t border-brand-200/80">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.15),transparent_50%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to align outcomes language across your campus?</h2>
            <p className="mt-3 max-w-xl text-sm text-brand-50/95">
              We will walk your HoDs and T&P through sample dashboards, field definitions, and refresh windows—before any
              long-form procurement step.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Book an outcomes walkthrough
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
