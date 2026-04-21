import { Helmet } from 'react-helmet-async'
import { ContactExperience } from '@/components/contact/ContactExperience'
import { defaultDescription, siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function ContactPage() {
  return (
    <>
      <Helmet>
        <title>{`Contact — ${siteName}`}</title>
        <meta
          name="description"
          content={`Contact ${siteName} for university partnerships, pilots, and placement programs. ${defaultDescription}`}
        />
        <link rel="canonical" href={`${siteUrl}/contact`} />
        <meta property="og:title" content={`Contact — ${siteName}`} />
        <meta
          property="og:description"
          content="Partnership inquiries, office hours, and a clear path after you submit—campus-ready skilling and placements."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/contact`} />
      </Helmet>
      <ContactExperience />
    </>
  )
}
