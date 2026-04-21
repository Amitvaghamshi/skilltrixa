import { Helmet } from 'react-helmet-async'
import { CampusPlacementsExperience } from '@/components/placements/CampusPlacementsExperience'
import { campusPlacementsHero } from '@/content/campus-placements'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function CampusPlacementsPage() {
  return (
    <>
      <Helmet>
        <title>{`Campus placements & training — ${siteName}`}</title>
        <meta name="description" content={`${campusPlacementsHero.title}. ${defaultDescription}`} />
        <link rel="canonical" href={`${siteUrl}/campus-placements`} />
        <meta property="og:title" content={`Campus placements — ${siteName}`} />
        <meta
          property="og:description"
          content="Structured skilling, assessments, and placement support—from practice signals to drive-ready cohorts."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/campus-placements`} />
      </Helmet>
      <CampusPlacementsExperience />
    </>
  )
}
