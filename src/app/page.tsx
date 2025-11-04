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
    <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
          Find and Win Tenders with Ease
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
          TenderFlow streamlines the entire procurement lifecycle, from discovery to submission, empowering you to secure your next big contract.
        </p>
        <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href="/dashboard">Explore Tenders</Link>
        </Button>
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
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose TenderFlow?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide the tools and insights you need to stay ahead of the competition.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-accent/30 rounded-full p-4 w-fit">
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
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
