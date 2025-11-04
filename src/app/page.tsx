import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FileText, Sparkles, Lock, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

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
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob hidden md:block"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 hidden md:block"></div>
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

const AiPoweredWinningSection = () => {
  const features = [
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: 'AI-Powered Opportunity Matching',
      description: 'Automated matching against your business profile and knowledge base.',
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: 'From RFP to 80% Draft in Minutes',
      description: 'Create proposals using approved content from your knowledge base.',
    },
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: 'Vetted Content & Zero-Trust Security',
      description: 'AES-256 encryption, strict user role control, and full data isolation.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">AI-Powered Winning</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our AI-First methodology is designed to eliminate manual bottlenecks across your entire bidding lifecycle. Here's how our engine helps your team focus on strategy, not paperwork.
          </p>
        </div>
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 hidden md:block">
            <svg width="100%" height="100%" className="overflow-visible">
              <line x1="16.66%" y1="0" x2="83.33%" y2="0" strokeDasharray="8 8" stroke="hsl(var(--border))" strokeWidth="2"/>
            </svg>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {features.map((feature, index) => (
              <Card key={index} className="text-left shadow-md hover:shadow-xl transition-shadow duration-300 bg-card p-6 border-blue-200 border-2 rounded-2xl">
                <div className="mb-4">
                  {feature.icon}
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="pt-2 font-bold text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-2">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  const plans = [
    {
      name: 'Trial',
      price: 'Free',
      period: '14 days',
      features: [
        '5 RFP Responses',
        'Basic AI Matching',
        'Email Support',
        'Standard Security',
      ],
      isPopular: false,
    },
    {
      name: 'Basic',
      price: '$499',
      period: 'per month',
      features: [
        '25 RFP Responses/mo',
        'AI-Powered Matching',
        'Priority Email Support',
        'AES-256 Encryption',
        '2 Team Members',
      ],
      isPopular: false,
    },
    {
      name: 'Professional',
      price: '$1,499',
      period: 'per month',
      features: [
        'Unlimited RFP Responses',
        'Advanced AI Analytics',
        '24/7 Priority Support',
        'Enterprise Security',
        '10 Team Members',
      ],
      isPopular: true,
    },
    {
      name: 'Enterprise',
      price: '$2,999',
      period: 'per month',
      features: [
        'Everything in Professional',
        'Dedicated Account Manager',
        'Custom Integrations',
        'SLA Guarantee',
        'Unlimited Team Members',
      ],
      isPopular: false,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Simple Plans. Real-World Results.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan optimized for your proposal volume and team size.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                'flex flex-col h-full rounded-2xl shadow-lg transition-transform transform hover:-translate-y-2',
                plan.isPopular ? 'border-primary border-2 relative' : 'border-gray-200'
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="pt-10">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6 pt-0">
                 <Button size="lg" className="w-full" variant={plan.isPopular ? 'default' : 'outline'}>
                    Get Started
                  </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AiPoweredWinningSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}
