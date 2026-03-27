import { JobsSection } from '@/app/components/JobsSection';
import { SmartFooter } from '@/app/components/SmartFooter';

export function JobsPage() {
  return (
    <div className="min-h-screen pt-20">
      <JobsSection />
      <SmartFooter />
    </div>
  );
}
