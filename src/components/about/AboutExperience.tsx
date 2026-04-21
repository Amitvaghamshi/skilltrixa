import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Shield, Sparkles, Target, Users } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { missionVision } from '@/content/site'
import { defaultDescription, siteName } from '@/content/seo'
import { aboutPageVisuals } from '@/content/visuals'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

const valueIcons = [Shield, Heart, Users, Target] as const
const valueMeta = missionVision.values.map((label, i) => ({
  label,
  Icon: valueIcons[i % valueIcons.length],
}))

export function AboutExperience() {
  return (
    <>
      <Helmet>
        <title>{`About us — ${siteName}`}</title>
        <meta name="description" content={`Who we are, mission, and vision for ${siteName}. ${defaultDescription}`} />
        <link rel="canonical" href={`${siteUrl}/about`} />
        <meta property="og:title" content={`About — ${siteName}`} />
        <meta
          property="og:description"
          content="University-first skilling partner—live instruction, platforms, and placement playbooks in one accountable stack."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/about`} />
      </Helmet>

      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={aboutPageVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/93 via-brand-950/88 to-slate-900/75" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                About Skilltrixa
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.06]"
              >
                A university-first partner for <span className="text-gradient-brand">skilling</span> that respects your
                senate calendar.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                Skilltrixa combines live instruction, digital platforms, and placement playbooks so institutions can offer
                industry-grade experiences without fragmenting across vendors—or diluting academic integrity.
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
                  Talk to us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/partnerships"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Partnership model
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
              <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/25">
                <img
                  src={aboutPageVisuals.heroAccent}
                  alt="Students collaborating with laptops in a classroom"
                  className="aspect-[5/4] w-full object-cover sm:aspect-[4/3]"
                  width={1000}
                  height={750}
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="border-b border-brand-200/80 bg-white py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <MotionReveal>
              <div className="relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-[1.5rem] shadow-xl ring-1 ring-slate-900/10">
                <img
                  src={aboutPageVisuals.mission}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-900/35 to-transparent" />
                <div className="relative p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200/90">Mission</p>
                  <p className="mt-3 text-lg font-semibold leading-relaxed text-white">{missionVision.mission}</p>
                </div>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.08}>
              <div className="relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-[1.5rem] shadow-xl ring-1 ring-slate-900/10">
                <img
                  src={aboutPageVisuals.vision}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-slate-900/35 to-transparent" />
                <div className="relative p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200/90">Vision</p>
                  <p className="mt-3 text-lg font-semibold leading-relaxed text-white">{missionVision.vision}</p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Values"
        title="Principles we bring to every steering committee"
        subtitle="These guide syllabus workshops, assessment design, placement week support, and how we report cohort signals."
      >
        <MotionStagger className="grid gap-5 sm:grid-cols-2">
          {valueMeta.map(({ label, Icon }) => (
            <motion.div
              key={label}
              variants={itemFadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex gap-4 rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 p-6 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <p className="text-base font-semibold leading-snug text-slate-900">{label}</p>
            </motion.div>
          ))}
        </MotionStagger>
      </Section>

      <Section
        muted
        eyebrow="Operating model"
        title="Embedded with academics and T&P—not a quarterly vendor check-in"
        subtitle="We document outcomes, iterate with data, and keep mentor benches practitioner-heavy. Platforms are built for practice volume and integrity."
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <MotionReveal>
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-2xl ring-1 ring-slate-900/10">
              <img
                src={aboutPageVisuals.operating}
                alt="Team working with laptops"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:min-h-[320px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/40 to-transparent" />
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="space-y-5 text-base leading-relaxed text-slate-700">
              <p>
                Whether you are modernizing a computer science department, scaling placement training across branches, or
                launching an AI literacy mandate, we bring a single accountable partner who can align with procurement,
                academic council decisions, and student success metrics.
              </p>
              <p>
                Expect joint working sessions, rubrics you can reuse, and dashboards HoDs actually open—without turning
                your campus into a patchwork of one-off workshops.
              </p>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900"
              >
                See how programs compose
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </Section>

      <section className="border-t border-brand-200/80 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600 py-12">
        <Container className="flex flex-col items-start justify-between gap-6 text-white sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-brand-50/95">
            Ready for a campus-ready roadmap? Share cohort goals and calendars—we will respond with substance, not a
            generic deck.
          </p>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Contact Skilltrixa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
