import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LatestNews } from '@/app/components/LatestNews';
import { SmartFooter } from '@/app/components/SmartFooter';

export function NewsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#hero') {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div id="hero" className="min-h-screen pt-20">
      <LatestNews />
      <SmartFooter />
    </div>
  );
}
