import { Helmet } from 'react-helmet-async'
import { ProgramsExperience } from '@/components/programs/ProgramsExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function ProgramsPage() {
  return (
    <>
      <Helmet>
        <title>{`Programs — ${siteName}`}</title>
        <meta
          name="description"
          content={`Campus programs, placement training, skill tracks, and delivery models. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/programs`} />
        <meta property="og:title" content={`Programs — ${siteName}`} />
        <meta
          property="og:description"
          content="Compose placement, engineering, and analytics tracks around your academic calendar—with LMS, assessments, and mentor pods."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/programs`} />
      </Helmet>
      <ProgramsExperience />
    </>
  )
}
