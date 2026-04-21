import { useParams } from 'react-router-dom'
import { BlogPostExperience } from '@/components/blog/BlogPostExperience'

export function BlogPostPage() {
  const { slug } = useParams()
  return <BlogPostExperience key={slug ?? 'missing'} />
}
