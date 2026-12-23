
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '../layouts/SiteLayout'
import { Home } from '../pages/Home'
import { Internships } from '../pages/Internships'
import { InternshipTrackDetail } from '../pages/InternshipTrackDetail'
import { NotFound } from '../pages/NotFound'
import SupabaseTest from '../SupabaseTest'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="internships" element={<Internships />} />
        <Route path="internships/:trackSlug" element={<InternshipTrackDetail />} />
        <Route path="supabase-test" element={<SupabaseTest />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
