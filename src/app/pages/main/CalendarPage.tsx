import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CalendarSection } from '@/app/components/CalendarSection';
import { SmartFooter } from '@/app/components/SmartFooter';

export function CalendarPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#hero') {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div id="hero" className="min-h-screen pt-20">
      <CalendarSection />
      <SmartFooter />
    </div>
  );
}
