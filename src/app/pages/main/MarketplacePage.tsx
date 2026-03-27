import { MarketplaceSection } from '@/app/components/MarketplaceSection';
import { SmartFooter } from '@/app/components/SmartFooter';

export function MarketplacePage() {
  return (
    <div className="min-h-screen pt-20">
      <MarketplaceSection />
      <SmartFooter />
    </div>
  );
}
