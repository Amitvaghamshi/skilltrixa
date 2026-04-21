import type { BlogPost } from '@/types/blog'

export function pickArticleBody(post: BlogPost): string {
  const raw = (post.content ?? post.html ?? post.body ?? '').trim()
  return raw
}

function sanitizeBlogHtml(html: string) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\s(on\w+|javascript:)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
}

export function looksLikeHtml(s: string) {
  return /<\/?[a-z][\s\S]*?>/i.test(s.trim())
}

function splitPlainParagraphs(raw: string): string[] {
  const t = raw.replace(/\r\n/g, '\n').trim()
  if (!t) return []
  if (/\n\n+/.test(t)) return t.split(/\n\n+/).map((p) => p.trim()).filter(Boolean)
  if (/\n/.test(t)) return t.split(/\n/).map((p) => p.trim()).filter(Boolean)
  return [t]
}

function isLikelyHeading(line: string) {
  const t = line.trim()
  if (!t || t.length > 100) return false
  if (t.includes('.')) return false
  if (t.includes(',')) return false
  return /^[A-Z]/.test(t)
}

export function renderPlainArticleBody(text: string) {
  const paragraphs = splitPlainParagraphs(text)
  return paragraphs.map((para, i) => {
    const lines = para.split(/\n/).map((l) => l.trim()).filter(Boolean)
    if (lines.length === 1 && isLikelyHeading(lines[0])) {
      return (
        <h2
          key={i}
          className="scroll-mt-28 mt-12 border-b border-brand-100 pb-2 text-2xl font-bold tracking-tight text-slate-900 first:mt-0 sm:mt-14 sm:text-3xl"
        >
          {lines[0]}
        </h2>
      )
    }
    return (
      <p key={i} className="mt-5 text-[1.0625rem] leading-[1.75] text-slate-700 first:mt-0 sm:text-lg sm:leading-relaxed">
        {lines.join(' ')}
      </p>
    )
  })
}

const blogHtmlClass =
  'blog-html max-w-none text-slate-700 [&_p]:mt-5 [&_p:first-child]:mt-0 [&_h1]:mt-10 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-slate-900 [&_h2]:mt-10 [&_h2]:border-b [&_h2]:border-brand-100 [&_h2]:pb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1.5 [&_a]:font-medium [&_a]:text-brand-700 [&_a]:underline [&_a]:underline-offset-2 [&_strong]:font-semibold [&_strong]:text-slate-900 [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:bg-brand-50/50 [&_blockquote]:py-3 [&_blockquote]:pl-4 [&_blockquote]:pr-4 [&_blockquote]:italic [&_img]:my-6 [&_img]:max-h-[28rem] [&_img]:w-full [&_img]:rounded-xl [&_img]:object-cover [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:text-slate-100'

export function BlogArticleBody({ body }: { body: string }) {
  if (!body) {
    return <p className="text-slate-600">No article body available.</p>
  }
  if (looksLikeHtml(body)) {
    return (
      <div
        className={blogHtmlClass}
        // API content is trusted site content; still strip scripts / inline handlers.
        dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(body) }}
      />
    )
  }
  return <div className="article-body">{renderPlainArticleBody(body)}</div>
}
