import { Briefcase, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function JobsSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Board</p>
          <h2 className="text-2xl font-bold text-neutral-900">취업</h2>
        </div>

        <Card className="border-2 border-primary/20">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                취업공고
              </CardTitle>
              <Badge variant="secondary" className="gap-1">
                <ExternalLink className="w-3 h-3" />
                Notion Table
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">Job opportunities shared by community members</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="min-h-[500px] bg-muted/30 p-6">
              <div className="bg-white rounded-lg overflow-hidden border">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left text-xs font-semibold text-muted-foreground p-3">Company</th>
                      <th className="text-left text-xs font-semibold text-muted-foreground p-3">Role</th>
                      <th className="text-left text-xs font-semibold text-muted-foreground p-3">Deadline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr className="hover:bg-muted/30">
                      <td className="p-3"><p className="text-sm font-medium">John Deere</p><p className="text-xs text-muted-foreground">Ames, IA</p></td>
                      <td className="p-3"><p className="text-sm">Software Engineer Intern</p><Badge className="mt-1 text-xs" variant="secondary">Internship</Badge></td>
                      <td className="p-3"><p className="text-sm">Mar 1</p><Badge className="mt-1 text-xs bg-orange-100 text-orange-700">2 weeks left</Badge></td>
                    </tr>
                    <tr className="hover:bg-muted/30">
                      <td className="p-3"><p className="text-sm font-medium">Principal Financial</p><p className="text-xs text-muted-foreground">Des Moines, IA</p></td>
                      <td className="p-3"><p className="text-sm">Data Analyst</p><Badge className="mt-1 text-xs" variant="secondary">Full-time</Badge></td>
                      <td className="p-3"><p className="text-sm">Feb 28</p><Badge className="mt-1 text-xs bg-red-100 text-red-700">1 week left</Badge></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-900 font-mono">
                  🔧 Replace with Notion database embed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
