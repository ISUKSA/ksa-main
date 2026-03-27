import { ShoppingCart, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function MarketplaceSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Board</p>
          <h2 className="text-2xl font-bold text-neutral-900">중고</h2>
        </div>

        <Card className="border-2 border-secondary/20">
          <CardHeader className="bg-secondary/10">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-secondary-foreground" />
                중고장터
              </CardTitle>
              <Badge variant="secondary" className="gap-1">
                <ExternalLink className="w-3 h-3" />
                Padlet
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">Buy & sell items within the community</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="min-h-[500px] bg-muted/30 p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 shadow-md transform rotate-1">
                  <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center text-4xl">🪑</div>
                  <p className="font-semibold text-sm mb-1">Study Desk</p>
                  <p className="text-xs text-muted-foreground mb-2">$30 - Like new</p>
                  <p className="text-xs">Contact: sarah@iastate.edu</p>
                </div>
                <div className="bg-pink-50 border-2 border-pink-200 rounded-lg p-4 shadow-md transform -rotate-1">
                  <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center text-4xl">📚</div>
                  <p className="font-semibold text-sm mb-1">Textbooks</p>
                  <p className="text-xs text-muted-foreground mb-2">$50 - Math 165/166</p>
                  <p className="text-xs">Contact: david@iastate.edu</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-900 font-mono">
                  🔧 Replace with Padlet board embed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
