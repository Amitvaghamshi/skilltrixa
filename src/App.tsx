import { Navigate, Route, Routes } from 'react-router-dom'
import { MarketingLayout } from '@/layouts/MarketingLayout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { ProgramsPage } from '@/pages/ProgramsPage'
import { PartnershipsPage } from '@/pages/PartnershipsPage'
import { WhyPage } from '@/pages/WhyPage'
import { OutcomesPage } from '@/pages/OutcomesPage'
import { JoinPage } from '@/pages/JoinPage'
import { CampusPlacementsPage } from '@/pages/CampusPlacementsPage'
import { BlogListPage } from '@/pages/BlogListPage'
import { BlogPostPage } from '@/pages/BlogPostPage'
import { ContactPage } from '@/pages/ContactPage'
import { PrivacyPage, TermsPage } from '@/pages/LegalPage'

export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="partnerships" element={<PartnershipsPage />} />
        <Route path="why-skilltrixa" element={<WhyPage />} />
        <Route path="outcomes" element={<OutcomesPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="campus-placements" element={<CampusPlacementsPage />} />
        <Route path="blog" element={<BlogListPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
