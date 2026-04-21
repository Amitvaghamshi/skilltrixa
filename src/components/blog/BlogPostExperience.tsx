import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { fetchBlogBySlug } from '@/lib/api'
import { BlogArticleBody, pickArticleBody } from '@/lib/blogContent'
import type { BlogPost } from '@/types/blog'
import { siteName } from '@/content/seo'
import { blogPageVisuals } from '@/content/visuals'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function BlogPostExperience() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogPost | null | undefined>(undefined)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setPost(null)
      setErr('Missing article.')
      return
    }
    let cancelled = false
    setPost(undefined)
    setErr(null)
    fetchBlogBySlug(slug)
      .then((p) => {
        if (!cancelled) setPost(p)
      })
      .catch(() => {
        if (!cancelled) setErr('Could not load this article.')
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  if (post === undefined && !err) {
    return (
      <div className="min-h-[50vh] border-b border-brand-100 bg-white">
        <Container className="py-20">
          <div className="mx-auto max-w-2xl animate-pulse space-y-4">
            <div className="h-4 w-24 rounded-full bg-brand-100" />
            <div className="h-10 w-full max-w-xl rounded-lg bg-slate-100" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-5/6 rounded bg-slate-100" />
            <div className="mt-8 h-56 w-full rounded-2xl bg-slate-100" />
          </div>
        </Container>
      </div>
    )
  }

  if (err || !post) {
    return (
      <Container className="py-20">
        <Helmet>
          <title>{`Article not found — ${siteName}`}</title>
        </Helmet>
        <div className="mx-auto max-w-lg rounded-[1.5rem] border border-brand-100 bg-white p-10 text-center shadow-xl ring-1 ring-black/5">
          <p className="text-lg font-semibold text-slate-900">{err || 'Article not found.'}</p>
          <p className="mt-2 text-sm text-slate-600">The link may be outdated or the article was unpublished.</p>
          <Link
            to="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to blog
          </Link>
        </div>
      </Container>
    )
  }

  const heroSrc = post.hero || blogPageVisuals.cardFallbacks[0]
  const articleBody = pickArticleBody(post)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author || siteName },
    image: heroSrc,
    description: post.excerpt,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  }

  return (
    <>
      <Helmet>
        <title>{`${post.title} — ${siteName}`}</title>
        <meta name="description" content={post.excerpt || post.title} />
        <link rel="canonical" href={`${siteUrl}/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={heroSrc} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article>
        <section className="relative min-h-[38vh] overflow-hidden border-b border-brand-200/80 sm:min-h-[42vh]">
          <img
            src={heroSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/45" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-noise-soft opacity-25" aria-hidden />
          <Container className="relative flex min-h-[38vh] flex-col justify-end pb-10 pt-24 sm:min-h-[42vh] sm:pb-12 sm:pt-28">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                All articles
              </Link>
              <nav className="mt-4 text-xs font-medium text-sky-200/90" aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link to="/blog" className="hover:text-white">
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li className="text-white/90">{post.category || 'Article'}</li>
                </ol>
              </nav>
              <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {post.title}
              </h1>
              {post.excerpt ? (
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">{post.excerpt}</p>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
                {post.author ? (
                  <span className="inline-flex items-center gap-2">
                    <User className="h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                    {post.author}
                  </span>
                ) : null}
                {post.date ? (
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                    {post.date}
                  </span>
                ) : null}
                {post.readTime ? (
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                    {post.readTime}
                  </span>
                ) : null}
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Reader-first: full article width, no cramped sidebar beside body */}
        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-[1.5rem] border border-brand-100/90 bg-white/95 p-6 shadow-sm ring-1 ring-black/5 sm:p-8 lg:p-12">
              <BlogArticleBody body={articleBody} />
            </div>

            {post.tags?.length ? (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-brand-600" aria-hidden />
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-6 border-t border-brand-100 pt-12 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/50 p-6 shadow-md ring-1 ring-black/5">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">More from the blog</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Browse all articles for campus teams—frameworks, roadmaps, and platform thinking.
              </p>
              <Link
                to="/blog"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                All articles
              </Link>
            </div>
            <div className="overflow-hidden rounded-2xl border border-brand-100 shadow-md ring-1 ring-black/5">
              <img
                src={blogPageVisuals.cardFallbacks[2]}
                alt=""
                className="h-32 w-full object-cover sm:h-full sm:min-h-[140px]"
                loading="lazy"
              />
              <div className="bg-slate-900 px-5 py-4 text-sm text-slate-200">
                <p className="font-semibold text-white">Partner with Skilltrixa</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Bring these ideas to your next academic council readout—we help campuses ship, not just strategize.
                </p>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex text-xs font-bold uppercase tracking-wide text-sky-300 hover:text-white"
                >
                  Contact us →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </article>
    </>
  )
}
