import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Briefcase, Search, Target } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-[64px] font-extrabold leading-tight -tracking-wider text-gray-900 dark:text-white">
              Start winning<br/>enterprise contracts<br/>80% faster!
            </h1>
            <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto md:mx-0">
              ProAI is the AI-Powered Tendering Platform that automates RFP intake, proposal drafting, and compliance across your entire organization. Focus on strategy, not document assembly.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="#">Start Your Free Trial</Link>
            </Button>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            {heroImage && (
              <div className="relative z-10 p-4">
                 <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  className="rounded-full object-cover shadow-2xl"
                  priority
                  data-ai-hint={heroImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: <Search className="w-10 h-10 text-primary" />,
      title: 'Advanced Search',
      description: 'Quickly find relevant tenders with our powerful and intuitive search filters.',
    },
    {
      icon: <Target className="w-10 h-10 text-primary" />,
      title: 'Personalized Alerts',
      description: 'Get notified about new tenders that match your business profile and interests.',
    },
    {
      icon: <Briefcase className="w-10 h-10 text-primary" />,
      title: 'Simplified Bidding',
      description: 'Our streamlined process makes bid submission faster and more efficient.',
    },
    {
      icon: <Award className="w-10 h-10 text-primary" />,
      title: 'Track Your Success',
      description: 'Monitor the status of your bids and analyze your performance over time.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose ProAI?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide the tools and insights you need to stay ahead of the competition.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                  {feature.icon}
                </div>
                <CardTitle className="pt-4 font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
