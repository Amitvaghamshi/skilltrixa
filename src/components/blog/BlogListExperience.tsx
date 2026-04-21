import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Loader2, Sparkles } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { MotionReveal } from '@/components/ui/MotionReveal'
import { fetchPublishedBlogs } from '@/lib/api'
import type { BlogPost } from '@/types/blog'
import { blogPageVisuals } from '@/content/visuals'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

function cardImage(post: BlogPost, index: number) {
  if (post.hero) return post.hero
  return blogPageVisuals.cardFallbacks[index % blogPageVisuals.cardFallbacks.length]
}

export function BlogListExperience() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [cat, setCat] = useState<string>('All')

  useEffect(() => {
    let cancelled = false
    fetchPublishedBlogs()
      .then((data) => {
        if (!cancelled) setPosts(data)
      })
      .catch(() => {
        if (!cancelled) setErr('Unable to load articles right now.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const categories = useMemo(() => {
    const set = new Set<string>()
    posts.forEach((p) => {
      if (p.category) set.add(p.category)
    })
    return ['All', ...Array.from(set).sort()]
  }, [posts])

  const filtered = cat === 'All' ? posts : posts.filter((p) => p.category === cat)
  const [featured, ...rest] = filtered

  return (
    <>
      <Helmet>
        <title>{`Blog — ${siteName}`}</title>
        <meta
          name="description"
          content={`Insights on skilling, engineering, and campus placements. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/blog`} />
        <meta property="og:title" content={`Blog — ${siteName}`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/blog`} />
      </Helmet>
      <section className="relative overflow-hidden border-b border-brand-200/80">
        <img
          src={blogPageVisuals.listHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-brand-950/88 to-slate-900/78" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-30" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur">
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              Insights
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.06]">
              Skilltrixa <span className="text-gradient-brand">blog</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200/95">
              Frameworks, roadmaps, and platform thinking for campus teams—written for deans, HoDs, T&amp;P, and curious
              learners.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-brand-200/80 bg-white py-12 sm:py-14">
        <Container>
          {loading ? (
            <div className="flex items-center gap-3 text-slate-600">
              <Loader2 className="h-5 w-5 animate-spin text-brand-600" aria-hidden />
              <span className="text-sm font-medium">Loading articles…</span>
            </div>
          ) : null}
          {err ? (
            <div className="rounded-2xl border border-red-200 bg-red-50/90 px-5 py-4 text-sm text-red-800">{err}</div>
          ) : null}

          {!loading && !err && posts.length === 0 ? (
            <p className="rounded-2xl border border-brand-100 bg-brand-50/80 px-5 py-6 text-sm text-slate-700">
              No published articles yet. Check back soon—or reach out if you expect to see content here.
            </p>
          ) : null}

          {!loading && posts.length > 0 && filtered.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/80 px-5 py-4 text-sm text-slate-700">
              No articles in this category yet. Try <strong>All</strong> or another topic.
            </p>
          ) : null}

          {!loading && posts.length > 0 && filtered.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Topics</span>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      c === cat
                        ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25'
                        : 'border border-brand-200 bg-white text-brand-900 shadow-sm hover:border-brand-300 hover:bg-brand-50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {featured ? (
                <MotionReveal className="mt-10">
                  <Link
                    to={`/blog/${featured.slug}`}
                    className="group relative grid overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-xl ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-2xl lg:grid-cols-2"
                  >
                    <div className="relative min-h-[220px] lg:min-h-[280px]">
                      <img
                        src={cardImage(featured, 0)}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                        loading="eager"
                        width={1200}
                        height={800}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent lg:bg-gradient-to-r" />
                      <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-800 shadow">
                        <Sparkles className="h-3 w-3" aria-hidden />
                        Featured
                      </span>
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                      <span className="text-xs font-bold uppercase tracking-wide text-brand-700">
                        {featured.category || 'Article'}
                      </span>
                      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 transition group-hover:text-brand-800 sm:text-3xl">
                        {featured.title}
                      </h2>
                      <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {featured.excerpt}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                        {featured.date ? <span>{featured.date}</span> : null}
                        {featured.readTime ? <span>{featured.readTime}</span> : null}
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                        Read article
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </MotionReveal>
              ) : null}

              {rest.length > 0 ? (
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => (
                    <MotionReveal key={post.slug} delay={(i % 6) * 0.05}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={cardImage(post, i + 1)}
                            alt=""
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            loading="lazy"
                            width={900}
                            height={600}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 transition group-hover:opacity-100" />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <div className="text-[11px] font-bold uppercase tracking-wide text-brand-700">
                            {post.category || 'Article'}
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-brand-800">{post.title}</h3>
                          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                          <div className="mt-4 flex items-center justify-between text-xs font-medium text-slate-500">
                            <span>{post.date}</span>
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                      </Link>
                    </MotionReveal>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </Container>
      </section>

      <section className="bg-gradient-to-r from-brand-800 via-brand-600 to-sky-600 py-10 text-center text-white">
        <Container>
          <p className="text-sm font-medium text-brand-50/95">
            Want campus-specific playbooks? Mention your institution when you{' '}
            <Link to="/contact" className="font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
              get in touch
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  )
}
