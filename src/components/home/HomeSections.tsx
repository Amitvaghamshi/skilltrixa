import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Handshake,
  Layers,
  LineChart,
  MonitorPlay,
  Quote,
  Shield,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { platformLinks } from '@/content/platforms'
import {
  deliveryModels,
  differentiators,
  faqs,
  milestones,
  offerings,
  painOutcomes,
  partnerPlaceholders,
  pedagogy,
  stats,
  testimonials,
} from '@/content/site'
import { bento, ecosystemVisuals, hero, heroCollage, offeringCovers, statsBackdrop, strips } from '@/content/visuals'
import { fetchPublishedBlogs } from '@/lib/api'
import type { BlogPost } from '@/types/blog'

const statIcons = [Users, Building2, Handshake, Clock]
const deliveryIcons = [Building2, MonitorPlay, Zap]
const pedagogyIcons = [Target, LineChart, UserCheck]

const trustTickerItems = [
  'LMS + proctored assessments',
  'Placement-season playbooks',
  'Faculty rubrics & reporting',
  'Hybrid + on-campus labs',
  'Employer-aligned projects',
  'NAAC-friendly documentation',
  'Mentor practitioners',
  'Single partner accountability',
]

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-brand-200/80">
      <div className="absolute inset-0 hero-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-50" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-sky-400/25 blur-3xl animate-float-soft" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl animate-float-soft [animation-delay:-2s]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(90vw,520px)] w-[min(90vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-200/25 blur-[100px]" aria-hidden />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-800 shadow-sm backdrop-blur"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden />
              Built for Indian campuses
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
            >
              One partnership for{' '}
              <span className="text-gradient-brand">platforms</span>,{' '}
              <span className="text-gradient-brand">pedagogy</span>, and{' '}
              <span className="text-gradient-brand">placements</span>—without fragmenting your academic year.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              We compose semester-friendly tracks, continuous practice on our LMS and test stack, mentor-led deep dives,
              and transparent readiness signals your T&amp;P team can defend in placement committees and governance
              reviews.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/35 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl"
              >
                Book a campus walkthrough
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-2xl border border-brand-300/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
              >
                Browse program tracks
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.22, duration: 0.5 }}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {[
                { icon: Shield, t: 'Governance-ready reporting', d: 'Rubrics, attendance, and outcomes in one view.' },
                { icon: Cpu, t: 'Product-grade stack', d: 'Courses, LMS, and assessments—not patched PDFs.' },
                { icon: Users, t: 'Mentors who still ship', d: 'Practitioners aligned to hiring bar in your region.' },
              ].map(({ icon: Icon, t, d }) => (
                <li
                  key={t}
                  className="rounded-2xl border border-brand-100/90 bg-white/80 p-4 shadow-sm ring-1 ring-white/60 backdrop-blur"
                >
                  <Icon className="h-5 w-5 text-brand-600" aria-hidden />
                  <div className="mt-2 text-sm font-bold text-slate-900">{t}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{d}</p>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {['Accreditation-friendly pacing', 'Capstones & demos', 'Mock interview studio', 'Employer microtracks'].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-full border border-brand-200/70 bg-brand-50/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-900"
                  >
                    {label}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            <div className="absolute -inset-10 rounded-[2.5rem] bg-gradient-to-tr from-sky-400/30 via-cyan-300/20 to-brand-500/25 blur-3xl" aria-hidden />
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[1/1.05] sm:aspect-[5/4] lg:aspect-[1.15/1]">
                <div className="absolute inset-[8%_6%_0_6%] overflow-hidden rounded-[1.65rem] shadow-2xl ring-1 ring-white/80 shimmer-edge">
                  <img
                    src={hero.main}
                    alt={hero.alt}
                    width={900}
                    height={700}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/5 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-5 sm:left-5">
                    <span className="rounded-xl bg-white/92 px-3 py-2 text-[11px] font-semibold text-slate-800 shadow-lg backdrop-blur">
                      Blended cohort delivery
                    </span>
                    <span className="rounded-xl bg-brand-600 px-3 py-2 text-[11px] font-semibold text-white shadow-lg">
                      Portfolio-grade outcomes
                    </span>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -right-1 top-[2%] w-[38%] overflow-hidden rounded-2xl shadow-xl ring-2 ring-white/90 sm:right-0 sm:w-[34%]"
                >
                  <img src={heroCollage.workshop} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                  <span className="absolute bottom-2 left-2 right-2 text-[10px] font-bold uppercase tracking-wide text-white drop-shadow">
                    Mentor studios
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.42, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-2 bottom-[6%] w-[40%] overflow-hidden rounded-2xl shadow-xl ring-2 ring-white/90 sm:-left-4 sm:w-[36%]"
                >
                  <img src={heroCollage.lab} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 to-transparent" />
                  <span className="absolute bottom-2 left-2 right-2 text-[10px] font-bold uppercase tracking-wide text-white drop-shadow">
                    Lab sprints
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute bottom-[18%] left-1/2 hidden w-[32%] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/50 shadow-2xl sm:block"
                >
                  <img src={heroCollage.interview} alt="" className="aspect-[5/3] w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-slate-900/35" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-bold uppercase tracking-wide text-white">
                    Interview realism
                  </span>
                </motion.div>
              </div>

              <motion.div
                aria-hidden
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-[18%] z-10 hidden rounded-2xl border border-white/70 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md sm:block lg:-left-6"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand-700">Live readiness</div>
                <div className="mt-0.5 text-xl font-black tabular-nums text-slate-900">+41%</div>
                <div className="text-[10px] text-slate-500">mock bar vs. baseline</div>
              </motion.div>

              <motion.div
                aria-hidden
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -right-1 bottom-[26%] z-10 hidden max-w-[11rem] rounded-2xl border border-brand-100 bg-gradient-to-br from-white to-brand-50/90 p-3.5 shadow-xl sm:block"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-brand-800">
                  <LineChart className="h-3.5 w-3.5" aria-hidden />
                  Cohort pulse
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-600">Weekly practice streaks surfaced for HoDs.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export function HomeTrustMarquee() {
  const loop = [...trustTickerItems, ...trustTickerItems]
  return (
    <div className="relative z-[1] border-b border-brand-200/70 bg-white/75 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-16 bg-gradient-to-r from-brand-50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-16 bg-gradient-to-l from-brand-50 to-transparent" />
      <div className="overflow-hidden">
        <div className="flex w-max items-center gap-10 animate-marquee-scroll pr-10">
          {loop.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 shadow-[0_0_0_3px_rgba(14,165,233,0.25)]" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HomeStats() {
  return (
    <section className="relative overflow-hidden border-b border-brand-200/80 py-16 sm:py-20">
      <img
        src={statsBackdrop}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        width={2000}
        height={1200}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-slate-950/80" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-950/90 via-slate-950/70 to-cyan-950/50 mix-blend-multiply"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-30" aria-hidden />

      <Container className="relative">
        <MotionReveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur">
              Proof, not promises
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.4rem] lg:leading-tight">
              Outcomes your senate, board, and parents can read in plain language
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/95">
              Swap in audited figures when ready—the layout is tuned for bold proof points over a cinematic campus
              backdrop so metrics feel human, not like a spreadsheet slide.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {stats.map((s, i) => {
            const Icon = statIcons[i % statIcons.length]
            return (
              <MotionReveal key={s.label} delay={i * 0.07}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/20 ring-1 ring-white/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/14">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky-400/20 blur-2xl transition group-hover:bg-sky-300/30" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-sky-100 ring-1 ring-white/20">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="relative mt-5 text-4xl font-black tracking-tight text-white tabular-nums">{s.value}</div>
                  <div className="relative mt-1 text-sm font-semibold text-sky-50">{s.label}</div>
                  <p className="relative mt-3 text-sm leading-relaxed text-slate-300/95">{s.sub}</p>
                </div>
              </MotionReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function HomeBentoShowcase() {
  return (
    <section className="relative overflow-hidden border-b border-brand-200/80 bg-brand-50/40 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" aria-hidden />
      <Container className="relative">
        <MotionReveal>
          <span className="inline-flex items-center rounded-full border border-brand-200/80 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 shadow-sm">
            Campus OS
          </span>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A bento-style view of how Skilltrixa sits inside your institution
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            Each tile is a real surface area we operate on—so deans and HoDs see the whole picture, not a single workshop
            invoice.
          </p>
        </MotionReveal>

        <div className="mt-12 grid auto-rows-[minmax(160px,auto)] gap-4 sm:gap-5 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7 lg:row-span-2" delay={0.04}>
            <div className="relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-slate-900/10 sm:min-h-[320px]">
              <img
                src={bento.flagship}
                alt="Students studying together on campus"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/45 to-transparent" />
              <div className="relative p-6 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200/90">Flagship narrative</p>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">One operating system for skilling</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200/95">
                  Programs, platforms, and placement rituals orchestrated with the same calendar language your faculty
                  already uses.
                </p>
                <Link
                  to="/why-skilltrixa"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  See the Skilltrixa difference
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-5" delay={0.08}>
            <div className="relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl shadow-lg ring-1 ring-brand-100">
              <img src={bento.analytics} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-slate-900/35 to-transparent" />
              <div className="relative p-6">
                <LineChart className="h-6 w-6 text-sky-200" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-white">Signals HoDs actually open</h3>
                <p className="mt-2 text-sm text-slate-200/90">Practice streaks, rubric gaps, and cohort risk—weekly.</p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-5" delay={0.1}>
            <div className="relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl shadow-lg ring-1 ring-brand-100">
              <img src={bento.team} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/85 via-transparent to-transparent" />
              <div className="relative p-6">
                <Users className="h-6 w-6 text-sky-200" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-white">Mentor pods, not ad-hoc freelancers</h3>
                <p className="mt-2 text-sm text-slate-200/90">Consistent reviewers across modules and mocks.</p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-4" delay={0.06}>
            <div className="relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md">
              <img src={bento.graduate} alt="" className="absolute inset-0 h-full w-full object-cover opacity-95" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent" />
              <div className="relative p-6">
                <h3 className="text-lg font-bold text-slate-900">Graduation-ready artifacts</h3>
                <p className="mt-2 text-sm text-slate-600">Repos, decks, and demos students can defend in tech screens.</p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-4" delay={0.1}>
            <div className="flex h-full min-h-[200px] flex-col justify-between rounded-2xl border border-brand-200/80 bg-gradient-to-br from-brand-700 via-brand-600 to-sky-600 p-6 text-white shadow-xl">
              <Zap className="h-7 w-7 text-sky-100" aria-hidden />
              <div>
                <h3 className="text-lg font-bold">Placement season mode</h3>
                <p className="mt-2 text-sm text-brand-50/95">
                  Intensive tracks, employer micro-drills, and transparent readiness tiers when clocks matter most.
                </p>
                <Link
                  to="/campus-placements"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  Open placements story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-4" delay={0.12}>
            <div className="flex h-full min-h-[200px] flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl">
              <BookOpen className="h-7 w-7 text-sky-300" aria-hidden />
              <div>
                <h3 className="text-lg font-bold">Programs that respect the timetable</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Modular credits, lab windows, and faculty co-teach options—no surprise schedule collisions.
                </p>
                <Link
                  to="/programs"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-200 hover:text-white"
                >
                  Explore tracks
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  )
}

export function HomeForUniversities() {
  return (
    <Section
      eyebrow="Institution lens"
      title="Designed for deans, HoDs, and training & placement teams"
      subtitle="We translate industry velocity into campus-friendly programs without diluting academic rigor."
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
        <MotionReveal className="relative overflow-hidden rounded-[1.5rem] ring-1 ring-brand-100 shadow-lg">
          <img
            src={strips.campus}
            alt="University classroom workshop with students and instructor"
            width={1600}
            height={1067}
            className="h-56 w-full object-cover sm:h-full sm:min-h-[320px]"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/70 via-slate-900/25 to-transparent" />
          <div className="absolute bottom-5 left-5 max-w-xs text-sm font-medium text-white drop-shadow">
            Campus-first delivery—not a generic vendor webinar series.
          </div>
        </MotionReveal>
        <div className="grid gap-6">
          {painOutcomes.map((col, idx) => (
            <MotionReveal key={col.title} delay={idx * 0.08}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-brand-100 bg-white p-8 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-brand-100/80 blur-2xl" />
                <h3 className="relative text-lg font-bold text-slate-900">{col.title}</h3>
                <ul className="relative mt-4 space-y-3">
                  {col.points.map((p) => (
                    <li key={p} className="flex gap-3 text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function HomeOfferings() {
  return (
    <Section
      muted
      eyebrow="What we offer"
      title="Programs that map to your playbook—and your placement season"
      subtitle="College training, offline delivery, placement readiness, and deep skill courses—composed the way your institution needs them."
    >
      <div className="grid gap-7 md:grid-cols-2">
        {offerings.map((o, i) => (
          <MotionReveal key={o.title} delay={i * 0.06}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100/90 bg-white shadow-md ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={offeringCovers[i % offeringCovers.length]}
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white">
                  <BookOpen className="h-5 w-5 opacity-90" aria-hidden />
                  <span className="text-sm font-bold tracking-wide">Track {i + 1}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-slate-900">{o.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{o.body}</p>
                <Link
                  to="/programs"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  Explore programs <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}

export function HomeDelivery() {
  return (
    <Section
      eyebrow="Delivery"
      title="Flexible models that respect attendance, labs, and faculty bandwidth"
      subtitle="Choose the blend that matches your campus reality—we stay accountable to engagement and outcomes."
    >
      <MotionStagger className="grid gap-6 md:grid-cols-3">
        {deliveryModels.map((d, i) => {
          const Icon = deliveryIcons[i % deliveryIcons.length]
          return (
            <motion.div
              key={d.title}
              variants={itemFadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/90 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-200/50 blur-2xl" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="relative mt-5 text-lg font-bold text-slate-900">{d.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{d.body}</p>
            </motion.div>
          )
        })}
      </MotionStagger>
    </Section>
  )
}

export function HomePedagogy() {
  return (
    <Section
      muted
      eyebrow="Pedagogy"
      title="Modular, mentor-led, and measurable—so skills stick beyond the workshop week"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <MotionStagger className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
          {pedagogy.map((p, i) => {
            const Icon = pedagogyIcons[i % pedagogyIcons.length]
            return (
              <motion.div
                key={p.title}
                variants={itemFadeUp}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex gap-4 rounded-2xl border border-brand-100 bg-white/95 p-5 shadow-sm backdrop-blur transition hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
                </div>
              </motion.div>
            )
          })}
        </MotionStagger>
        <MotionReveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[1.5rem] shadow-xl ring-1 ring-brand-100">
            <img src={strips.celebrate} alt="" className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:min-h-[340px]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white drop-shadow">
              Students ship portfolio artifacts—not slide-only certificates.
            </p>
          </div>
        </MotionReveal>
      </div>
    </Section>
  )
}

export function HomePlacementTeaser() {
  return (
    <Section
      eyebrow="Placements"
      title="Interview realism, employer-aligned practice, and transparent readiness signals"
      subtitle="See how we narrate outcomes, employer targets, and on-campus tracks for your cohorts."
    >
      <MotionReveal>
        <div className="grid overflow-hidden rounded-[1.5rem] border border-brand-200/80 bg-slate-900 shadow-2xl lg:grid-cols-2">
          <div className="relative min-h-[220px]">
            <img src={strips.handshake} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 to-slate-900/20" />
            <div className="relative flex h-full flex-col justify-end p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200/90">Placement desk</p>
              <p className="mt-2 max-w-sm text-lg font-semibold text-white">
                Full funnel coaching—from aptitude to take-home builds.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-5 bg-gradient-to-br from-slate-900 via-brand-900 to-slate-950 p-8 sm:p-10">
            <p className="text-sm leading-relaxed text-slate-200">
              Explore the dedicated campus placements story—stats, target employers, and program cards aligned to hiring
              reality.
            </p>
            <Link
              to="/campus-placements"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Campus placements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </MotionReveal>
    </Section>
  )
}

export function HomeMilestones() {
  return (
    <Section
      muted
      eyebrow="Milestones"
      title="A roadmap you can narrate in senate rooms and board decks"
    >
      <div className="relative">
        <div className="absolute left-[1.15rem] top-3 bottom-3 hidden w-px bg-gradient-to-b from-brand-300 via-brand-200 to-transparent md:block" aria-hidden />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {milestones.map((m, i) => (
            <MotionReveal key={m.year} delay={i * 0.07}>
              <div className="relative rounded-2xl border border-brand-100 bg-white/95 p-6 shadow-sm ring-1 ring-black/[0.03] transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-black text-white shadow-md shadow-brand-600/30">
                    {m.year.slice(-2)}
                  </span>
                  <div className="text-xs font-bold uppercase tracking-wide text-brand-700">{m.year}</div>
                </div>
                <div className="mt-3 text-lg font-bold text-slate-900">{m.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.body}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

function initialsFrom(label: string) {
  const parts = label
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
  const a = parts[0]?.[0] ?? '?'
  const b = parts[1]?.[0] ?? parts[0]?.[1] ?? '?'
  return `${a}${b}`.toUpperCase()
}

export function HomePartners() {
  return (
    <Section
      eyebrow="Partner institutions"
      title="Trusted by forward-looking campuses across India"
      subtitle="Swap these initials for your approved logo wall—layout is ready for SVG or PNG marks."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {partnerPlaceholders.map((name, i) => (
          <MotionReveal key={name} delay={(i % 6) * 0.04}>
            <div className="flex h-24 flex-col items-center justify-center rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/80 p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-400 text-xs font-black text-white shadow-inner">
                {initialsFrom(name)}
              </div>
              <div className="mt-2 text-[11px] font-semibold leading-tight text-slate-600">{name}</div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}

export function HomeTestimonials() {
  return (
    <Section
      muted
      eyebrow="Voices from campuses"
      title="Leaders choose partners who respect faculty time and student dignity"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <MotionReveal key={t.name} delay={i * 0.07}>
            <figure className="relative h-full overflow-hidden rounded-2xl border border-brand-100 bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <Quote className="absolute right-6 top-6 h-10 w-10 text-brand-100" aria-hidden />
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-sm font-black text-white shadow-lg">
                  {initialsFrom(t.name)}
                </div>
                <div>
                  <figcaption className="text-sm font-bold text-slate-900">{t.name}</figcaption>
                  <div className="text-xs text-slate-500">{t.org}</div>
                </div>
              </div>
              <blockquote className="relative mt-5 text-sm leading-relaxed text-slate-700">“{t.quote}”</blockquote>
            </figure>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}

export function HomeDifferentiators() {
  return (
    <Section
      eyebrow="Why Skilltrixa"
      title="Differentiators that compound—platform + pedagogy + placement accountability"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {differentiators.map((d, i) => (
          <MotionReveal key={d.title} delay={i * 0.06}>
            <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-sky-600 p-[1px] shadow-xl">
              <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800/95 via-brand-700 to-slate-900 p-8 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/25 blur-3xl transition group-hover:bg-sky-300/35" />
                <Layers className="relative h-8 w-8 text-sky-200" aria-hidden />
                <h3 className="relative mt-4 text-lg font-bold">{d.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-brand-50/95">{d.body}</p>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}

export function HomeBlogPreview() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchPublishedBlogs()
      .then((data) => {
        if (!cancelled) setPosts(data.slice(0, 3))
      })
      .catch(() => {
        if (!cancelled) setErr('Blog feed temporarily unavailable.')
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Section
      muted
      eyebrow="Insights"
      title="Latest from the Skilltrixa blog"
      subtitle="Engineering, placements, and platform thinking for campus teams."
    >
      {err ? <p className="text-sm text-red-600">{err}</p> : null}
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post, i) => (
          <MotionReveal key={post.slug} delay={i * 0.07}>
            <Link
              to={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden">
                {post.hero ? (
                  <img src={post.hero} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-brand-200 via-sky-200 to-cyan-300" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-[11px] font-bold uppercase tracking-wide text-brand-700">{post.category}</div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-brand-800">{post.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{post.excerpt}</p>
                <div className="mt-4 text-xs font-medium text-slate-500">{post.date}</div>
              </div>
            </Link>
          </MotionReveal>
        ))}
      </div>
      <MotionReveal delay={0.15}>
        <div className="mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm transition hover:bg-brand-50"
          >
            View all articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </MotionReveal>
    </Section>
  )
}

export function HomeEcosystem() {
  return (
    <Section
      eyebrow="Ecosystem"
      title="Skilltrixa platforms your students already expect"
      subtitle="Open each product in a new tab while keeping this marketing site as your anchor story."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {platformLinks.map((p, i) => (
          <MotionReveal key={p.href} delay={i * 0.07}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md ring-1 ring-black/[0.03] transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={ecosystemVisuals[i % ecosystemVisuals.length]}
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-800 shadow">
                  Live product
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-lg font-bold text-slate-900">{p.label}</div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  Open platform <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}

export function HomeFaq() {
  return (
    <Section muted eyebrow="FAQ" title="Questions institutions ask before the first pilot">
      <div className="divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white/95 shadow-md backdrop-blur">
        {faqs.map((f) => (
          <details key={f.q} className="group p-6 transition-colors open:bg-brand-50/60">
            <summary className="cursor-pointer list-none text-left font-semibold text-slate-900 marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                {f.q}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function HomeFinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-brand-200/80">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_45%)]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
      <Container className="relative flex flex-col items-start justify-between gap-8 py-16 text-white sm:flex-row sm:items-center">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold sm:text-3xl">Ready for a campus-ready skilling roadmap?</h2>
          <p className="mt-3 max-w-xl text-sm text-brand-50/95">
            Share cohort sizes, department goals, and placement timelines—we will respond with a structured proposal.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08 }}>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Talk to our team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}
