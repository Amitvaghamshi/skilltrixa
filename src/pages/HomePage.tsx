import { Helmet } from 'react-helmet-async'
import { defaultDescription, organizationJsonLd, siteName, siteTagline } from '@/content/seo'
import {
  HomeBentoShowcase,
  HomeBlogPreview,
  HomeDelivery,
  HomeDifferentiators,
  HomeEcosystem,
  HomeFaq,
  HomeFinalCta,
  HomeForUniversities,
  HomeHero,
  HomeMilestones,
  HomeOfferings,
  HomePartners,
  HomePedagogy,
  HomePlacementTeaser,
  HomeStats,
  HomeTestimonials,
  HomeTrustMarquee,
} from '@/components/home/HomeSections'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function HomePage() {
  const orgLd = {
    ...organizationJsonLd,
    url: siteUrl,
  }

  return (
    <>
      <Helmet>
        <title>{`${siteName} — ${siteTagline}`}</title>
        <meta name="description" content={defaultDescription} />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:title" content={`${siteName} — University partnerships`} />
        <meta property="og:description" content={defaultDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
        <script type="application/ld+json">{JSON.stringify(orgLd)}</script>
      </Helmet>
      <HomeHero />
      <HomeTrustMarquee />
      <HomeStats />
      <HomeBentoShowcase />
      <HomeForUniversities />
      <HomeOfferings />
      <HomeDelivery />
      <HomePedagogy />
      <HomePlacementTeaser />
      <HomeMilestones />
      <HomePartners />
      <HomeTestimonials />
      <HomeDifferentiators />
      <HomeBlogPreview />
      <HomeEcosystem />
      <HomeFaq />
      <HomeFinalCta />
    </>
  )
}
