import type { BlogDetailResponse, BlogListResponse, BlogPost } from '@/types/blog'

const prefix = import.meta.env.VITE_API_PREFIX ?? ''

async function parseJson<T>(res: Response): Promise<T> {
  const text = await res.text()
  try {
    return JSON.parse(text) as T
  } catch {
    throw new Error('Invalid JSON from server')
  }
}

export async function fetchPublishedBlogs(): Promise<BlogPost[]> {
  const res = await fetch(`${prefix}/api/blogs?status=published&site=skilltrixa`)
  if (!res.ok) throw new Error('Could not load blogs')
  const json = await parseJson<BlogListResponse>(res)
  return Array.isArray(json.data) ? json.data : []
}

export async function fetchBlogBySlug(slug: string): Promise<BlogPost | null> {
  const res = await fetch(`${prefix}/api/blogs/${encodeURIComponent(slug)}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Could not load article')
  const json = await parseJson<BlogDetailResponse>(res)
  return json.data ?? null
}

export async function submitContact(payload: Record<string, string>): Promise<void> {
  const res = await fetch(`${prefix}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const text = await res.text()
  let json: { error?: string } = {}
  try {
    json = JSON.parse(text) as { error?: string }
  } catch {
    /* ignore */
  }
  if (!res.ok) {
    throw new Error(json.error || 'Could not send message')
  }
}
