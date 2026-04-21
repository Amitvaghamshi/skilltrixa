import { Helmet } from 'react-helmet-async'
import { Container } from '@/components/ui/Container'
import { siteName } from '@/content/seo'

const siteUrl = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>{`Privacy policy — ${siteName}`}</title>
        <meta name="description" content={`Privacy policy for ${siteName}.`} />
        <link rel="canonical" href={`${siteUrl}/privacy`} />
      </Helmet>
      <Container className="max-w-3xl space-y-4 py-14 text-slate-700">
        <h1 className="text-3xl font-bold text-slate-900">Privacy policy</h1>
        <p>
          This placeholder describes how {siteName} collects and uses information when you use our website and contact
          forms. Replace this document with counsel-reviewed text before production launch.
        </p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">Information we collect</h2>
        <p>
          We may collect identifiers you voluntarily submit (name, institution, email, phone) and technical metadata
          such as IP address and user agent for security and abuse prevention.
        </p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">How we use information</h2>
        <p>
          Contact submissions are used to respond to partnership inquiries and to operate our services. We do not sell
          personal information.
        </p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">Retention</h2>
        <p>Records are retained according to internal policy and legal obligations applicable to your jurisdiction.</p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">Contact</h2>
        <p>For privacy requests, contact the address published on the Contact page once you configure it.</p>
      </Container>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <Helmet>
        <title>{`Terms of use — ${siteName}`}</title>
        <meta name="description" content={`Terms of use for ${siteName}.`} />
        <link rel="canonical" href={`${siteUrl}/terms`} />
      </Helmet>
      <Container className="max-w-3xl space-y-4 py-14 text-slate-700">
        <h1 className="text-3xl font-bold text-slate-900">Terms of use</h1>
        <p>
          These placeholder terms govern use of the {siteName} marketing website. Replace with counsel-reviewed terms
          before production.
        </p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">Acceptable use</h2>
        <p>You agree not to misuse the site, attempt unauthorized access, or interfere with other users.</p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">No warranty</h2>
        <p>Materials are provided as general information and may change without notice.</p>
        <h2 className="pt-4 text-xl font-semibold text-slate-900">Limitation of liability</h2>
        <p>To the maximum extent permitted by law, {siteName} disclaims liability arising from use of this site.</p>
      </Container>
    </>
  )
}
