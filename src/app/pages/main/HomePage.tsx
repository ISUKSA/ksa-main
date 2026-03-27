import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SmartHero } from '@/app/components/SmartHero';
import { HomeFeedGrid } from '@/app/components/HomeFeedGrid';
import { SmartFooter } from '@/app/components/SmartFooter';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#hero') {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="min-h-screen pt-20">
      <SmartHero />
      <HomeFeedGrid />
      <SmartFooter />
    </div>
  );
}