import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Handshake,
  HeartHandshake,
  LineChart,
  ListOrdered,
  Scale,
  Shield,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import {
  faqs,
  missionVision,
  partnershipCommercialModels,
  partnershipPainCards,
  partnershipReportingPillars,
  partnershipStakeholders,
  partnershipSteps,
} from '@/content/site'
import { partnershipsVisuals } from '@/content/visuals'

export function PartnershipsExperience() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={partnershipsVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-brand-950/90 to-slate-900/80" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" aria-hidden />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-xs font-bold uppercase tracking-[0.22em] text-sky-200/95"
              >
                Partnerships
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.05]"
              >
                A single accountable partner for{' '}
                <span className="text-gradient-brand">academics</span>,{' '}
                <span className="text-gradient-brand">platforms</span>, and{' '}
                <span className="text-gradient-brand">placements</span>—designed for senate-ready narratives.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                {missionVision.mission}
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
                  Start a partnership conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Explore programs first
                </Link>
              </motion.div>
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.5 }}
                className="mt-10 flex flex-wrap gap-2"
              >
                {missionVision.values.map((v) => (
                  <li
                    key={v}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-50 backdrop-blur"
                  >
                    {v}
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-md lg:col-span-5"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-emerald-400/20 via-sky-400/15 to-brand-500/20 blur-2xl" aria-hidden />
              <div className="relative space-y-4">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/25">
                  <img
                    src={partnershipsVisuals.heroAccent}
                    alt="Team collaborating in a professional meeting"
                    width={900}
                    height={600}
                    className="aspect-[5/4] w-full object-cover"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur">
                    <HeartHandshake className="h-4 w-4 text-brand-600" aria-hidden />
                    Steering-ready workshops—not generic vendor pitches.
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                    <Building2 className="h-5 w-5 text-sky-200" aria-hidden />
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-sky-200">Governance</div>
                    <p className="mt-1 text-xs leading-snug text-slate-200">Evidence packs your quality cell can file.</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                    <Scale className="h-5 w-5 text-sky-200" aria-hidden />
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-sky-200">Commercial</div>
                    <p className="mt-1 text-xs leading-snug text-slate-200">Pilot → rollout → multi-year roadmaps.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="border-b border-brand-200/80 bg-white py-12">
        <Container>
          <MotionReveal>
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Who we align with</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-slate-600">
              One operating rhythm across stakeholders—so procurement, academics, and T&amp;P read the same story in committee
              rooms.
            </p>
          </MotionReveal>
          <MotionStagger className="mt-10 grid gap-6 md:grid-cols-3">
            {partnershipStakeholders.map((s, i) => (
              <motion.article
                key={s.title}
                variants={itemFadeUp}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={partnershipsVisuals.stakeholderCovers[i % partnershipsVisuals.stakeholderCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <Users className="absolute left-3 top-3 h-8 w-8 text-white/90 drop-shadow" aria-hidden />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h2 className="text-lg font-bold text-white drop-shadow">{s.title}</h2>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-sky-100/95">{s.subtitle}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-slate-600">{s.body}</p>
                  <ul className="mt-4 space-y-2 border-t border-brand-100 pt-4">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </MotionStagger>
        </Container>
      </section>

      <Section
        eyebrow="Problems we co-own"
        title="Why institutions replace ad-hoc vendor stacks with one composed partner"
        subtitle="We run joint diagnostics with academic councils and T&P—then sequence interventions so momentum compounds instead of resetting every semester."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {partnershipPainCards.map((card, i) => (
            <MotionReveal key={card.title} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={partnershipsVisuals.painCovers[i % partnershipsVisuals.painCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent" />
                  <Target className="absolute right-3 top-3 h-8 w-8 text-white/90 drop-shadow" aria-hidden />
                  <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white drop-shadow">{card.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-slate-600">{card.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {card.bullets.map((b) => (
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

      <Section
        muted
        eyebrow="Journey"
        title="From discovery to placement support—transparent at every gate"
        subtitle="Procurement, HoDs, and T&P always know what happens next. No black-box renewals."
      >
        <div className="space-y-6 md:space-y-8">
          {partnershipSteps.map((step, i) => (
            <MotionReveal key={step.title} delay={i * 0.05}>
              <div className="overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-lg ring-1 ring-black/5">
                <div className="grid md:grid-cols-5 md:gap-0">
                  <div className="relative min-h-[160px] md:col-span-2">
                    <img
                      src={partnershipsVisuals.journeyCovers[i % partnershipsVisuals.journeyCovers.length]}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-900/35 to-transparent" />
                    <div className="relative flex h-full flex-col justify-end p-5 md:p-6">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-800 shadow">
                        <ListOrdered className="h-3 w-3" aria-hidden />
                        Step {i + 1}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-white drop-shadow md:text-2xl">{step.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 md:col-span-3 md:p-8">
                    <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
                    <ul className="mt-4 space-y-2.5">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                          <span>{b}</span>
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

      <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
        <img
          src={partnershipsVisuals.band}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white via-brand-50/95 to-white" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" aria-hidden />
        <Container className="relative">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
              <LineChart className="h-3.5 w-3.5" aria-hidden />
              Reporting & accountability
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dashboards your committees will actually open—on a cadence you choose
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              We align field names and refresh windows to your MIS and quality processes so evidence stays trustworthy
              across semesters—not a one-off export buried in email.
            </p>
          </MotionReveal>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="grid gap-4 sm:grid-cols-2">
              {partnershipReportingPillars.map((p, i) => (
                <MotionReveal key={p.title} delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-brand-100 bg-white/95 p-5 shadow-md ring-1 ring-black/5">
                    <Shield className="h-6 w-6 text-brand-600" aria-hidden />
                    <h3 className="mt-3 text-base font-bold text-slate-900">{p.title}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>
            <MotionReveal delay={0.08}>
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-[1.5rem] shadow-2xl ring-1 ring-slate-900/10 lg:min-h-[360px]">
                <img
                  src={partnershipsVisuals.reporting}
                  alt="Team reviewing analytics on a large display"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-white/10 p-4 text-sm font-medium text-white backdrop-blur-md">
                  <Sparkles className="mb-2 h-5 w-5 text-sky-200" aria-hidden />
                  Shared definitions for “readiness,” “integrity,” and “placement risk”—so debates stay grounded.
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <Section
        muted
        eyebrow="Commercial models"
        title="Pilot, campus-wide, or multi-year—scoped with exit criteria you can defend"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {partnershipCommercialModels.map((m, i) => (
            <MotionReveal key={m.title} delay={i * 0.07}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={partnershipsVisuals.commercialCovers[i % partnershipsVisuals.commercialCovers.length]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 to-transparent" />
                  <Handshake className="absolute left-3 top-3 h-7 w-7 text-white/90 drop-shadow" aria-hidden />
                  <h3 className="absolute bottom-3 left-3 right-3 text-lg font-bold text-white drop-shadow">{m.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-slate-600">{m.body}</p>
                  <ul className="mt-4 space-y-2 border-t border-brand-100 pt-4">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-xs text-slate-700">
                        <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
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

      <Section eyebrow="FAQ" title="Questions partnership committees ask before the first pilot">
        <div className="divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white/95 shadow-md backdrop-blur">
          {faqs.slice(3, 8).map((f) => (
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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_50%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Bring Skilltrixa to your next academic council conversation</h2>
            <p className="mt-3 max-w-xl text-sm text-brand-50/95">
              Share governance needs, cohort sizes, and hiring targets—we will respond with a partnership map: journey,
              reporting cadence, and commercial options.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Contact partnerships
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
