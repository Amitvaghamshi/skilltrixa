import { Helmet } from 'react-helmet-async'
import { WhyExperience } from '@/components/why/WhyExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function WhyPage() {
  return (
    <>
      <Helmet>
        <title>{`Why Skilltrixa — ${siteName}`}</title>
        <meta
          name="description"
          content={`Approach, pedagogy, and commitment for campus skilling. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/why-skilltrixa`} />
        <meta property="og:title" content={`Why Skilltrixa — ${siteName}`} />
        <meta
          property="og:description"
          content="Academic respect with industry realism—platforms, pedagogy, and placement accountability in one partner."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/why-skilltrixa`} />
      </Helmet>
      <WhyExperience />
    </>
  )
}
