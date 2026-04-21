import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Code2,
  GraduationCap,
  LayoutGrid,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import { platformLinks } from '@/content/platforms'
import { siteName } from '@/content/seo'
import { Container } from '@/components/ui/Container'
import { SkilltrixaMark } from '@/components/brand/SkilltrixaMark'

type NavItem = { to: string; label: string; end?: boolean }

const mainNav: NavItem[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/programs', label: 'Programs' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/campus-placements', label: 'Placements' },
  { to: '/why-skilltrixa', label: 'Why us' },
  { to: '/outcomes', label: 'Outcomes' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
]

const platformIcons = [Code2, BookOpen, GraduationCap]

function NavPillLink({
  to,
  end,
  children,
  onClick,
}: {
  to: string
  end?: boolean
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        [
          'relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold tracking-normal transition-all duration-200',
          isActive
            ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-md shadow-brand-600/25 ring-1 ring-white/20'
            : 'text-slate-600 hover:bg-white/90 hover:text-slate-900 hover:shadow-sm',
        ].join(' ')
      }
    >
      {children}
    </NavLink>
  )
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [platformOpen, setPlatformOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const platformRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!platformRef.current?.contains(e.target as Node)) setPlatformOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setPlatformOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={[
        'sticky top-0 z-50 transition-[box-shadow,background-color,border-color] duration-300',
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-lg shadow-slate-900/8 backdrop-blur-xl'
          : 'border-b border-white/50 bg-brand-50/75 shadow-sm shadow-brand-900/5 backdrop-blur-xl',
      ].join(' ')}
    >
      <Container className="flex min-h-[4.5rem] items-center justify-between gap-3 py-2 sm:min-h-[4.75rem] sm:gap-4 lg:gap-6">
        {/* Logo */}
        <Link
          to="/"
          className="group relative z-10 flex shrink-0 items-center gap-3 rounded-2xl py-1 pr-2 outline-none ring-brand-400/0 transition focus-visible:ring-2 focus-visible:ring-brand-400/60"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative shrink-0 transition group-hover:scale-[1.04]">
            <SkilltrixaMark className="h-11 w-11 sm:h-[3.25rem] sm:w-[3.25rem]" />
          </span>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{siteName}</span>
            <span className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-600/90 sm:text-xs">
              For universities
            </span>
          </span>
        </Link>

        {/* Desktop: centered nav rail */}
        <div className="hidden min-w-0 flex-1 justify-center px-1 lg:flex">
          <div className="flex w-full max-w-[min(100%,58rem)] min-w-0 items-center gap-1 rounded-full border border-slate-200/70 bg-gradient-to-b from-white/95 to-slate-50/90 p-1.5 pl-2 shadow-inner shadow-slate-900/5 ring-1 ring-white/80">
            <div className="min-w-0 flex-1 overflow-x-auto px-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex min-w-max items-center gap-1.5">
                {mainNav.map((item) => (
                  <NavPillLink key={item.to} to={item.to} end={item.end}>
                    {item.label}
                  </NavPillLink>
                ))}
              </div>
            </div>

            <span className="mx-0.5 hidden h-7 w-px shrink-0 bg-gradient-to-b from-transparent via-slate-200 to-transparent sm:block" aria-hidden />

            <div className="relative shrink-0 pr-0.5" ref={platformRef}>
              <button
                type="button"
                className={[
                  'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200',
                  platformOpen
                    ? 'bg-brand-50 text-brand-900 ring-1 ring-brand-200/80 shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900',
                ].join(' ')}
                aria-expanded={platformOpen}
                aria-controls="platforms-menu"
                id="platforms-trigger"
                onClick={() => setPlatformOpen((v) => !v)}
              >
                <LayoutGrid className="h-4 w-4 text-brand-600" aria-hidden />
                Platforms
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${platformOpen ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
              <AnimatePresence>
                {platformOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    id="platforms-menu"
                    role="menu"
                    aria-labelledby="platforms-trigger"
                    className="absolute right-0 top-[calc(100%+10px)] w-[min(calc(100vw-2rem),20rem)] origin-top-right rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5 backdrop-blur-2xl"
                  >
                    <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      Product suite
                    </p>
                    {platformLinks.map((p, i) => {
                      const Icon = platformIcons[i % platformIcons.length]
                      return (
                        <a
                          key={p.href}
                          role="menuitem"
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/item flex items-start gap-3 rounded-xl px-3 py-3 transition hover:bg-brand-50/90"
                          onClick={() => setPlatformOpen(false)}
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-sky-500 text-white shadow-md shadow-brand-600/25 ring-1 ring-white/30 transition group-hover/item:scale-105">
                            <Icon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1 font-bold text-slate-900">
                              {p.label}
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition group-hover/item:opacity-100" aria-hidden />
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-slate-600">{p.description}</span>
                          </span>
                        </a>
                      )
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <Link
            to="/join"
            className="rounded-full border border-slate-200/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-200 hover:bg-white hover:text-brand-900 hover:shadow-md"
          >
            Join
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 via-brand-600 to-sky-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/35"
          >
            <Sparkles className="h-4 w-4 opacity-90" aria-hidden />
            Contact
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 text-slate-800 shadow-sm backdrop-blur transition hover:bg-white hover:shadow-md lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm lg:hidden"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              id="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(100%,20rem)] flex-col border-l border-slate-200/80 bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                <Link
                  to="/"
                  className="flex items-center gap-2.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <SkilltrixaMark className="h-10 w-10 shrink-0" />
                  <span className="text-base font-extrabold tracking-tight text-slate-900">{siteName}</span>
                </Link>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
                <div className="flex flex-col gap-1">
                  {mainNav.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        [
                          'rounded-xl px-3 py-3.5 text-base font-semibold transition',
                          isActive
                            ? 'bg-brand-600 text-white shadow-md'
                            : 'text-slate-800 hover:bg-slate-50',
                        ].join(' ')
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-3">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Platforms</div>
                  <div className="mt-2 space-y-1">
                    {platformLinks.map((p, i) => {
                      const Icon = platformIcons[i % platformIcons.length]
                      return (
                        <a
                          key={p.href}
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 rounded-xl px-2 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-white"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-sky-500 text-white">
                            <Icon className="h-4 w-4" aria-hidden />
                          </span>
                          {p.label}
                        </a>
                      )
                    })}
                  </div>
                </div>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  <Link
                    to="/join"
                    className="block rounded-xl border border-slate-200 bg-white px-3 py-3 text-center text-sm font-semibold text-slate-800"
                    onClick={() => setMobileOpen(false)}
                  >
                    Join
                  </Link>
                  <Link
                    to="/contact"
                    className="block rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 px-3 py-3 text-center text-sm font-bold text-white shadow-lg"
                    onClick={() => setMobileOpen(false)}
                  >
                    Contact us
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
