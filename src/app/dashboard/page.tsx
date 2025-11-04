import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { TenderCard } from '@/components/tender-card';
import { tenders } from '@/lib/placeholder-data';
import type { Tender } from '@/lib/placeholder-data';

export default function DashboardPage() {
  const activeTenders = tenders.filter(tender => tender.status === 'Open' || tender.status === 'Under Evaluation');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Tender Dashboard</h1>
            <p className="mt-2 text-lg text-muted-foreground">Browse and manage active tender opportunities.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTenders.map((tender: Tender) => (
              <TenderCard key={tender.id} tender={tender} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
