import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { MainLayout } from '@/app/components/MainLayout';
import { HomePage } from '@/app/pages/main/HomePage';
import { ContactPage } from '@/app/pages/main/ContactPage';
import { AboutKSAPage } from '@/app/pages/main/AboutKSAPage';
import { AboutISUPage } from '@/app/pages/main/AboutISUPage';
import { GalleryPage } from '@/app/pages/main/GalleryPage';
import { AnnouncementsPage } from '@/app/pages/main/AnnouncementsPage';
import { CalendarPage } from '@/app/pages/main/CalendarPage';
import { JobsPage } from '@/app/pages/main/JobsPage';
import { MarketplacePage } from '@/app/pages/main/MarketplacePage';
import { NewsPage } from '@/app/pages/main/NewsPage';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-ksa" element={<AboutKSAPage />} />
          <Route path="/about-isu" element={<AboutISUPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/emergency" element={<ContactPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
