import { Helmet } from 'react-helmet-async'
import { PartnershipsExperience } from '@/components/partnerships/PartnershipsExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function PartnershipsPage() {
  return (
    <>
      <Helmet>
        <title>{`Partnerships — ${siteName}`}</title>
        <meta
          name="description"
          content={`University partnerships: discovery, governance-ready reporting, delivery, and placement accountability. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/partnerships`} />
        <meta property="og:title" content={`Partnerships — ${siteName}`} />
        <meta
          property="og:description"
          content="One partner for academics, platforms, and placements—pilot to multi-year roadmaps with transparent reporting."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/partnerships`} />
      </Helmet>
      <PartnershipsExperience />
    </>
  )
}
