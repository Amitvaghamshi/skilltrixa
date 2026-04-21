export type BlogPost = {
  id: string
  title: string
  slug: string
  excerpt?: string
  hero?: string
  category?: string
  date?: string
  readTime?: string
  tags?: string[]
  /** Plain text (paragraphs separated by newlines) */
  content?: string
  /** Some APIs return HTML instead of `content` */
  html?: string
  body?: string
  author?: string
}

export type BlogListResponse = {
  success?: boolean
  data?: BlogPost[]
}

export type BlogDetailResponse = {
  success?: boolean
  data?: BlogPost
}
