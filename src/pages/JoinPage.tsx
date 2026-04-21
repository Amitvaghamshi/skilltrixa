import { Helmet } from 'react-helmet-async'
import { JoinExperience } from '@/components/join/JoinExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function JoinPage() {
  return (
    <>
      <Helmet>
        <title>{`Join Skilltrixa — ${siteName}`}</title>
        <meta
          name="description"
          content={`Partner with ${siteName} for campus skilling, assessments, and placements—from pilot to multi-year roadmaps. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/join`} />
        <meta property="og:title" content={`Join Skilltrixa — ${siteName}`} />
        <meta
          property="og:description"
          content="Campus partnerships with clear milestones, mentor coverage, and platform access for every enrolled learner."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/join`} />
      </Helmet>
      <JoinExperience />
    </>
  )
}
