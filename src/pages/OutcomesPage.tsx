import { Helmet } from 'react-helmet-async'
import { OutcomesExperience } from '@/components/outcomes/OutcomesExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function OutcomesPage() {
  return (
    <>
      <Helmet>
        <title>{`Outcomes & milestones — ${siteName}`}</title>
        <meta
          name="description"
          content={`Milestones, cohort signals, and placement support metrics. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/outcomes`} />
        <meta property="og:title" content={`Outcomes — ${siteName}`} />
        <meta
          property="og:description"
          content="Cohort-level narratives, integrity-forward metrics, and milestones you can defend in accreditation conversations."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/outcomes`} />
      </Helmet>
      <OutcomesExperience />
    </>
  )
}
