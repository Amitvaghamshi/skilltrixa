import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Layers,
  Quote,
  Rocket,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { partnershipSteps, testimonials } from '@/content/site'
import { joinPageVisuals } from '@/content/visuals'

const highlights = [
  {
    title: 'Pilot with exit criteria',
    body: 'Prove lift on one department or one placement season before you scale budgets and mentor load campus-wide.',
    bullets: ['Shared success metrics', '30 / 60 / 90 checkpoints', 'Clean handoff to rollout'],
    Icon: Target,
  },
  {
    title: 'One composed stack',
    body: 'Programs, LMS, assessments, and placement rituals narrated together—so students feel one journey, not three vendors.',
    bullets: ['Aligned rubrics', 'Single readiness language', 'T&P-friendly reporting'],
    Icon: Layers,
  },
  {
    title: 'Faculty-respecting delivery',
    body: 'We co-design around your timetable, lab capacity, and moderation needs—then stay accountable to engagement.',
    bullets: ['Dry-runs for faculty', 'Async + deep-dive blend', 'Escalation when cohorts drift'],
    Icon: Users,
  },
  {
    title: 'Placement season mode',
    body: 'When clocks matter most, we switch to intensive grids: mocks, packs, and retros that inherit from prior cohorts.',
    bullets: ['Employer archetypes', 'Mock panels', 'Post-drive learning loops'],
    Icon: Zap,
  },
]

function initialsFrom(name: string) {
  const parts = name.replace(/[^a-zA-Z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)
  const a = parts[0]?.[0] ?? '?'
  const b = parts[1]?.[0] ?? parts[0]?.[1] ?? '?'
  return `${a}${b}`.toUpperCase()
}

export function JoinExperience() {
  const featured = testimonials[0]

  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={joinPageVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-brand-950/85 to-slate-900/75" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur"
              >
                <Rocket className="h-3.5 w-3.5" aria-hidden />
                Join Skilltrixa
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.05]"
              >
                Join as a <span className="text-gradient-brand">campus partner</span>—pilots, rollouts, and multi-year
                roadmaps with grown-up governance.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200/95"
              >
                Whether you are exploring a pilot for one department or a university-wide mandate, we co-design a roadmap
                with clear milestones, mentor coverage, and platform access for every enrolled learner—so your senate and
                T&amp;P teams can narrate the same outcomes story.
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
                  Start a conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/partnerships"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Partnership journey
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-lg lg:col-span-6"
            >
              <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-tr from-sky-400/25 via-brand-400/15 to-emerald-400/15 blur-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-[1.35rem] shadow-2xl ring-2 ring-white/25">
                <img
                  src={joinPageVisuals.heroAccent}
                  alt="Graduates celebrating on campus"
                  className="aspect-[5/4] w-full object-cover sm:aspect-[16/11]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="rounded-xl bg-white/92 px-3 py-2 text-[11px] font-semibold text-slate-800 shadow-lg backdrop-blur">
                    Governance-friendly pacing
                  </span>
                  <span className="rounded-xl bg-brand-600 px-3 py-2 text-[11px] font-semibold text-white shadow-lg">
                    Placement-ready cohorts
                  </span>
                </div>
              </div>
              <motion.div
                aria-hidden
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-1 top-[12%] z-10 hidden rounded-2xl border border-white/30 bg-white/95 p-3 shadow-xl backdrop-blur sm:block"
              >
                <Building2 className="h-4 w-4 text-brand-600" />
                <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-900">Campus-wide</div>
                <p className="text-[10px] text-slate-600">Optional multi-year map.</p>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Why join now"
        title="Four reasons institutions shortlist Skilltrixa in the same quarter they meet us"
        subtitle="We are built for Indian higher-ed realities: crowded calendars, mixed cohorts, and placement committees that need receipts—not vibes."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {highlights.map((h, i) => {
            const HiIcon = h.Icon
            return (
            <MotionReveal key={h.title} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-lg ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={joinPageVisuals.highlightCovers[i % joinPageVisuals.highlightCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/78 to-transparent" />
                  <HiIcon className="absolute left-3 top-3 h-8 w-8 text-white drop-shadow" aria-hidden />
                  <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white drop-shadow">{h.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-slate-600">{h.body}</p>
                  <ul className="mt-4 space-y-2">
                    {h.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionReveal>
            )
          })}
        </div>
      </Section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <div className="absolute inset-0 hero-mesh opacity-95" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
              <Calendar className="h-3.5 w-3.5" aria-hidden />
              How partnering starts
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A compressed view of the first five gates—before contracts and long procurement threads
            </h2>
          </MotionReveal>
          <div className="mt-12 space-y-5">
            {partnershipSteps.slice(0, 5).map((step, i) => (
              <MotionReveal key={step.title} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white/95 shadow-md ring-1 ring-black/5 backdrop-blur">
                  <div className="grid md:grid-cols-5">
                    <div className="relative min-h-[140px] md:col-span-2">
                      <img
                        src={joinPageVisuals.pathCovers[i % joinPageVisuals.pathCovers.length]}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/85 via-slate-900/40 to-transparent" />
                      <div className="relative flex h-full flex-col justify-end p-5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-sky-200">Step {i + 1}</span>
                        <h3 className="mt-1 text-lg font-bold text-white drop-shadow">{step.title}</h3>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center p-6 md:col-span-3">
                      <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <Section muted eyebrow="Proof" title="What campus leaders say after the first placement season">
        <MotionReveal>
          <figure className="relative overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white p-8 shadow-xl ring-1 ring-black/5 sm:p-10">
            <Quote className="absolute right-8 top-8 h-14 w-14 text-brand-100" aria-hidden />
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-lg font-black text-white shadow-lg">
                {initialsFrom(featured.name)}
              </div>
              <div>
                <blockquote className="text-lg font-medium leading-relaxed text-slate-800 sm:text-xl">
                  “{featured.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold text-slate-900">{featured.name}</figcaption>
                <div className="text-xs text-slate-500">{featured.org}</div>
              </div>
            </div>
          </figure>
        </MotionReveal>
      </Section>

      <Section
        eyebrow="Ready when you are"
        title="Bring your next academic council or T&P review—we will meet you with substance"
      >
        <MotionStagger className="flex flex-wrap gap-3">
          <motion.div variants={itemFadeUp} transition={{ duration: 0.45, ease: 'easeOut' }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Open the partnership form
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div variants={itemFadeUp} transition={{ duration: 0.45, ease: 'easeOut' }}>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Browse programs
            </Link>
          </motion.div>
          <motion.div variants={itemFadeUp} transition={{ duration: 0.45, ease: 'easeOut' }}>
            <Link
              to="/outcomes"
              className="inline-flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              See outcomes framing
            </Link>
          </motion.div>
        </MotionStagger>
      </Section>

      <section className="relative overflow-hidden border-t border-brand-200/80">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.16),transparent_45%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 text-white sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-sky-200">
              <Sparkles className="h-5 w-5" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Next step</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Tell us what “good” looks like on your campus</h2>
            <p className="mt-3 max-w-xl text-sm text-brand-50/95">
              Cohort sizes, departments, placement windows, and any procurement constraints—we respond with a composed
              proposal, not a generic brochure dump.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Go to contact
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
