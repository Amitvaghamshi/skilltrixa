import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  Inbox,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MotionReveal, MotionStagger, itemFadeUp } from '@/components/ui/MotionReveal'
import { submitContact } from '@/lib/api'
import { contactPageVisuals } from '@/content/visuals'

const office = {
  hours: 'Monday–Friday, 9:00–18:00 IST',
  note: 'Replace with your real hours and holidays in this file or move to env-driven config.',
  email: 'partnerships@skilltrixa.com',
  emailNote: 'Replace with your official domain mailbox.',
  responseSla: 'We aim to acknowledge partnership inquiries within 2 business days.',
}

const afterYouSend = [
  {
    Icon: Inbox,
    title: 'Routed to partnerships',
    body: 'Your note lands with context—institution, cohort signals, and program interest—so the first reply is substantive.',
  },
  {
    Icon: Users,
    title: 'Right stakeholders looped in',
    body: 'Where helpful, we suggest a short discovery call with academic + T&P so calendars and outcomes align early.',
  },
  {
    Icon: Shield,
    title: 'Data handled carefully',
    body: 'Submissions are stored for follow-up only; we do not sell lists or reuse your inquiry for unrelated marketing.',
  },
  {
    Icon: CheckCircle2,
    title: 'Clear next step',
    body: 'Expect a proposed agenda: goals, rough timelines, and any sample dashboards or syllabi you asked for.',
  },
]

const inputClass =
  'mt-1.5 w-full rounded-xl border border-brand-200/90 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/25'

export function ContactExperience() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle')
  const [message, setMessage] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: '',
    institution: '',
    email: '',
    phone: '',
    programInterest: '',
    body: '',
  })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage(null)
    try {
      await submitContact({
        name: form.name,
        institution: form.institution,
        email: form.email,
        phone: form.phone,
        programInterest: form.programInterest,
        message: form.body,
      })
      setStatus('ok')
      setMessage('Thank you—our partnerships team will get back to you shortly.')
      setForm({ name: '', institution: '', email: '', phone: '', programInterest: '', body: '' })
    } catch (err: unknown) {
      setStatus('err')
      setMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={contactPageVisuals.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/94 via-brand-950/88 to-slate-900/78" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-35" aria-hidden />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-sky-400/15 blur-3xl" aria-hidden />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden />
                Connect
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.06]"
              >
                Let&apos;s design a <span className="text-gradient-brand">campus-ready</span> roadmap—starting with
                your goals, not our deck.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95"
              >
                Share your institution, cohort goals, and timelines. For fastest routing, mention whether you are
                academic leadership, training &amp; placement, or procurement—and whether you are exploring a pilot or a
                campus-wide mandate.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18, duration: 0.5 }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {['Pilot', 'Rollout', 'Placement season', 'LMS + assessments'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-50 backdrop-blur"
                  >
                    {t}
                  </span>
                ))}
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
                  src={contactPageVisuals.heroAccent}
                  alt="Team collaboration"
                  className="aspect-[5/4] w-full object-cover"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-medium text-white backdrop-blur">
                  <Sparkles className="h-4 w-4 shrink-0 text-sky-200" aria-hidden />
                  Prefer async first? This form is the fastest path into our partnerships queue.
                </div>
              </div>
              <motion.div
                aria-hidden
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-[14%] z-10 hidden max-w-[10.5rem] rounded-2xl border border-white/25 bg-white/95 p-3 shadow-xl backdrop-blur sm:block lg:-left-4"
              >
                <Clock className="h-4 w-4 text-brand-600" />
                <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-900">{office.hours}</div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="relative border-b border-brand-200/80 py-14 sm:py-16">
        <img
          src={contactPageVisuals.formBand}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/95 via-white to-brand-50/90" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" aria-hidden />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="rounded-[1.5rem] border border-brand-100/90 bg-white/95 p-6 shadow-2xl shadow-brand-900/10 ring-1 ring-black/5 backdrop-blur-md sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">Partnership inquiry</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Fields marked * are required. The more context you share (cohort sizes, departments, placement season
                  dates), the sharper our first response can be.
                </p>
                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-slate-800">
                      Full name *
                      <input
                        required
                        className={inputClass}
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        autoComplete="name"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-800">
                      Institution *
                      <input
                        required
                        className={inputClass}
                        value={form.institution}
                        onChange={(e) => setForm((f) => ({ ...f, institution: e.target.value }))}
                        autoComplete="organization"
                      />
                    </label>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-slate-800">
                      Work email *
                      <input
                        required
                        type="email"
                        className={inputClass}
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        autoComplete="email"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-800">
                      Phone
                      <input
                        className={inputClass}
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        autoComplete="tel"
                      />
                    </label>
                  </div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Programs of interest
                    <input
                      className={inputClass}
                      placeholder="e.g. MERN + placement bootcamp, analytics track, NAAC evidence pack"
                      value={form.programInterest}
                      onChange={(e) => setForm((f) => ({ ...f, programInterest: e.target.value }))}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-800">
                    Message *
                    <textarea
                      required
                      rows={6}
                      className={`${inputClass} resize-y min-h-[140px]`}
                      placeholder="Cohort sizes, departments, calendar windows, hiring targets, procurement constraints—anything that helps us propose responsibly."
                      value={form.body}
                      onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                    />
                  </label>
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                    whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'loading' ? (
                      'Sending…'
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden />
                        Submit inquiry
                      </>
                    )}
                  </motion.button>
                  {message ? (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-sm font-medium ${status === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}
                    >
                      {message}
                    </motion.p>
                  ) : null}
                </form>
              </div>
            </motion.div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg ring-1 ring-black/5"
              >
                <div className="relative h-36">
                  <img src={contactPageVisuals.sideCard} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <Headphones className="absolute left-4 top-4 h-8 w-8 text-white drop-shadow" aria-hidden />
                  <p className="absolute bottom-3 left-4 right-4 text-sm font-semibold text-white drop-shadow">
                    Human routing—not a black hole inbox.
                  </p>
                </div>
                <div className="space-y-5 p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-700">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      Office hours
                    </div>
                    <p className="mt-1 text-sm text-slate-700">{office.hours}</p>
                    <p className="mt-1 text-xs text-slate-500">{office.note}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-700">
                      <Mail className="h-3.5 w-3.5" aria-hidden />
                      Email
                    </div>
                    <p className="mt-1 font-mono text-sm text-slate-800">{office.email}</p>
                    <p className="mt-1 text-xs text-slate-500">{office.emailNote}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-700">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      Response SLA
                    </div>
                    <p className="mt-1 text-sm text-slate-700">{office.responseSla}</p>
                  </div>
                </div>
              </motion.div>

              <div className="rounded-2xl border border-dashed border-brand-300/80 bg-brand-50/60 p-5 text-center text-xs text-slate-600">
                Map or HQ address can live here—swap this block for an embedded map when you have a public location.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="After you send"
        title="What happens next—transparent and predictable"
        subtitle="No mystery tiers. We want your first experience of Skilltrixa to feel as composed as our campus programs."
      >
        <MotionStagger className="grid gap-5 sm:grid-cols-2">
          {afterYouSend.map(({ Icon, title, body }, i) => (
            <motion.div
              key={title}
              variants={itemFadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex gap-4 rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 p-6 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            </motion.div>
          ))}
        </MotionStagger>
      </Section>

      <Section
        muted
        eyebrow="Explore first"
        title="Bring context from these pages into your message"
        subtitle="Links open in the same tab—your inquiry can reference tracks, partnership mechanics, or outcomes language you already liked."
      >
        <MotionReveal>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Programs <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Partnerships <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/outcomes"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Outcomes <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/campus-placements"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Placements <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </MotionReveal>
      </Section>

      <section className="relative overflow-hidden border-t border-brand-200/80">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.15),transparent_50%)]" aria-hidden />
        <Container className="relative flex flex-col items-start justify-between gap-6 py-12 text-white sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-brand-50/95">
            Prefer to brief us live after a steering read? Mention it in the message—we can suggest a short discovery
            window with the right Skilltrixa leads.
          </p>
          <Link
            to="/join"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Join as a campus partner
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  )
}
