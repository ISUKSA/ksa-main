import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LatestInfoSection } from '@/app/components/LatestInfoSection';
import { SmartFooter } from '@/app/components/SmartFooter';

export function AnnouncementsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#hero') {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div id="hero" className="min-h-screen pt-20">
      <LatestInfoSection />
      <SmartFooter />
    </div>
  );
}
