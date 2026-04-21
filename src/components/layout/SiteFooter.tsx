import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { platformLinks } from '@/content/platforms'
import { poweredByLine, siteName } from '@/content/seo'
import { strips } from '@/content/visuals'

const explore = [
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/campus-placements', label: 'Campus placements' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/why-skilltrixa', label: 'Why Skilltrixa' },
  { to: '/outcomes', label: 'Outcomes' },
  { to: '/blog', label: 'Blog' },
  { to: '/join', label: 'Join / Partner' },
  { to: '/contact', label: 'Contact' },
]

const legal = [
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-brand-200/70 bg-slate-950 text-slate-200">
      <img
        src={strips.classroom}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/92 to-brand-950/88" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200/90">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {siteName}
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              University partnerships for skilling, assessments, and placement outcomes—with platforms your cohorts can
              live inside every week.
            </p>
            <p className="mt-6 text-xs font-semibold text-slate-500">{poweredByLine}</p>
          </motion.div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200/80">Explore</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {explore.map((l) => (
                <li key={l.to}>
                  <Link className="text-slate-300 transition hover:text-white" to={l.to}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200/80">Platforms</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {platformLinks.map((p) => (
                <li key={p.href}>
                  <a
                    className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200/80">Legal</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {legal.map((l) => (
                <li key={l.to}>
                  <Link className="text-slate-300 transition hover:text-white" to={l.to}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
