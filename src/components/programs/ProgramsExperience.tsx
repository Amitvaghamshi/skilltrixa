import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Layers,
  LineChart,
  ListOrdered,
  Shield,
  Sparkles,
  Timer,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { deliveryModels, faqs, offerings, partnershipSteps, programTracks } from '@/content/site'
import { offeringCovers, programsVisuals } from '@/content/visuals'

const deliverables: { Icon: typeof BookOpen; title: string; text: string }[] = [
  {
    Icon: BookOpen,
    title: 'Curriculum spine + LMS drops',
    text: 'Sequenced modules, readings, and checkpoints—not a dump of videos without a calendar.',
  },
  {
    Icon: ClipboardList,
    title: 'Assessments that match outcomes',
    text: 'Quizzes, labs, proctored rounds, and rubrics shared with faculty before day one.',
  },
  {
    Icon: LineChart,
    title: 'Cohort analytics for HoDs',
    text: 'Practice streaks, risk flags, and skill heatmaps your T&P team can act on weekly.',
  },
  {
    Icon: Users,
    title: 'Mentor pods & office hours',
    text: 'Practitioner-led reviews, code walk-throughs, and mock panels with consistent reviewers.',
  },
  {
    Icon: Shield,
    title: 'Integrity & audit trails',
    text: 'Structured evidence for accreditation conversations—without surprising your compliance office.',
  },
  {
    Icon: Sparkles,
    title: 'Demo-ready artifacts',
    text: 'Repos, decks, dashboards, and write-ups students can defend in real interview rooms.',
  },
]

export function ProgramsExperience() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={programsVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-brand-950/88 to-slate-900/75" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-40" aria-hidden />
        <div className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-xs font-bold uppercase tracking-[0.22em] text-sky-200/95"
              >
                Programs
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
              >
                Compose <span className="text-gradient-brand">placement</span>,{' '}
                <span className="text-gradient-brand">engineering</span>, and{' '}
                <span className="text-gradient-brand">analytics</span> tracks around your real calendar—not ours.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                Every engagement bundles curriculum, delivery, assessments, and reporting. We map modules to your
                outcomes, run hybrid or on-campus blocks, and keep readiness signals visible to faculty and T&amp;P from
                week one.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
                >
                  Request a program map
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/partnerships"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Partnership models
                </Link>
              </motion.div>
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.5 }}
                className="mt-10 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-sky-100/90"
              >
                {['Semester pacing', 'LMS + test stack', 'Faculty kits', 'Placement grids'].map((t) => (
                  <li key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur">
                    {t}
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-md lg:col-span-5"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-sky-400/25 to-cyan-400/15 blur-2xl" aria-hidden />
              <div className="relative space-y-4">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/30">
                  <img
                    src={programsVisuals.heroAccent}
                    alt="Learner on laptop in a workshop setting"
                    width={800}
                    height={520}
                    className="aspect-[5/4] w-full object-cover"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">Typical pilot</div>
                    <div className="mt-1 text-2xl font-black text-white">4–8 wks</div>
                    <div className="text-[11px] text-slate-300">to first measurable lift</div>
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">Delivery</div>
                    <div className="mt-1 text-2xl font-black text-white">Hybrid</div>
                    <div className="text-[11px] text-slate-300">labs + async LMS</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="border-b border-brand-200/80 bg-white py-12">
        <Container>
          <MotionStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deliverables.map(({ Icon, title, text }) => (
              <motion.div
                key={title}
                variants={itemFadeUp}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/50 p-5 shadow-sm ring-1 ring-black/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h2 className="mt-3 text-sm font-bold text-slate-900">{title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{text}</p>
              </motion.div>
            ))}
          </MotionStagger>
        </Container>
      </section>

      <Section
        eyebrow="Core offerings"
        title="Four spines we compose into your roadmap"
        subtitle="Each spine ships with LMS structure, mentor touchpoints, assessments on our test stack, and reporting your governance teams can read without a translator."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {offerings.map((o, i) => (
            <MotionReveal key={o.title} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand-100/90 bg-white shadow-lg ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={offeringCovers[i % offeringCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-800 shadow">
                    <Layers className="h-3 w-3" aria-hidden />
                    Offering {i + 1}
                  </span>
                  <h3 className="absolute bottom-4 left-4 right-4 text-xl font-bold text-white drop-shadow">{o.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-slate-600">{o.body}</p>
                  {o.bullets?.length ? (
                    <ul className="mt-5 space-y-2.5 border-t border-brand-100 pt-5">
                      {o.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section
        muted
        eyebrow="Tracks"
        title="Popular tracks—each with projects, rubrics, and mentor office hours"
        subtitle="Pick one spine as the hero narrative, or stack tracks across semesters. We tune difficulty to your intake and regional hiring mix."
      >
        <div className="grid gap-7 lg:grid-cols-2">
          {programTracks.map((p, i) => (
            <MotionReveal key={p.title} delay={i * 0.07}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={programsVisuals.trackCovers[i % programsVisuals.trackCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-900 shadow">
                      {p.stack}
                    </span>
                    <span className="rounded-full bg-brand-600/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                      {p.cadence}
                    </span>
                  </div>
                  <h3 className="absolute bottom-4 left-4 right-4 text-2xl font-bold text-white drop-shadow">{p.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-slate-600">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-full border border-brand-200/80 bg-brand-50/80 px-3 py-1 text-xs font-semibold text-brand-900"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                  {p.outcomes?.length ? (
                    <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/40 p-4">
                      <div className="text-[10px] font-bold uppercase tracking-wide text-brand-800">Outcomes for your desk</div>
                      <ul className="mt-2 space-y-1.5">
                        {p.outcomes.map((line) => (
                          <li key={line} className="flex gap-2 text-xs text-slate-700">
                            <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <img
          src={programsVisuals.offeringBand}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 via-white/95 to-brand-50" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <span className="inline-flex rounded-full border border-brand-200 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
              Delivery
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Flexible models that respect attendance, labs, and faculty bandwidth
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Same academic integrity—different intensity curves. We stay accountable to engagement, not just hours
              logged.
            </p>
          </MotionReveal>
          <MotionStagger className="mt-12 grid gap-6 md:grid-cols-3">
            {deliveryModels.map((d, i) => (
              <motion.div
                key={d.title}
                variants={itemFadeUp}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg ring-1 ring-black/5"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={programsVisuals.deliveryCovers[i % programsVisuals.deliveryCovers.length]}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                  <Timer className="absolute right-3 top-3 h-8 w-8 text-white/90 drop-shadow" aria-hidden />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.body}</p>
                </div>
              </motion.div>
            ))}
          </MotionStagger>
        </Container>
      </section>

      <Section
        muted
        eyebrow="How we compose"
        title="From discovery to placement season—one accountable thread"
      >
        <div className="relative">
          <div
            className="absolute left-[1.35rem] top-2 bottom-2 hidden w-px bg-gradient-to-b from-brand-400 via-brand-200 to-transparent md:block"
            aria-hidden
          />
          <div className="grid gap-6 md:gap-8">
            {partnershipSteps.map((step, i) => (
              <MotionReveal key={step.title} delay={i * 0.06}>
                <div className="relative flex gap-5 md:gap-8 md:pl-2">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-sm font-black text-white shadow-lg shadow-brand-600/30 md:relative md:z-[1]">
                    {i + 1}
                  </div>
                  <div className="flex-1 rounded-2xl border border-brand-100 bg-white/95 p-6 shadow-md ring-1 ring-black/5 md:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <ListOrdered className="h-4 w-4 text-brand-600" aria-hidden />
                      <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.body}</p>
                    {step.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {step.bullets.map((b) => (
                          <li key={b} className="flex gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="What program committees ask before signing">
        <div className="divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white/95 shadow-md backdrop-blur">
          {faqs.slice(0, 5).map((f) => (
            <details key={f.q} className="group p-6 transition-colors open:bg-brand-50/60">
              <summary className="cursor-pointer list-none text-left font-semibold text-slate-900 marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden border-t border-brand-200/80">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.18),transparent_45%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Want a track map for your departments?</h2>
            <p className="mt-3 max-w-xl text-sm text-brand-50/95">
              Share cohort sizes, calendar windows, and hiring targets—we will respond with a composed proposal: modules,
              assessments, mentor rhythm, and placement overlays.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Talk to our team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
