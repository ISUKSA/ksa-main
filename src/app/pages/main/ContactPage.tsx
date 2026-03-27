import { EmergencyContact } from '@/app/components/EmergencyContact';
import { SmartFooter } from '@/app/components/SmartFooter';

export function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <EmergencyContact />
      <SmartFooter />
    </div>
  );
}
