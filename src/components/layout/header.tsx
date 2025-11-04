import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <span className="font-bold text-lg font-headline text-primary">ProAI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="#"
              className="text-foreground/80 transition-colors hover:text-foreground"
              prefetch={false}
            >
              Features
            </Link>
            <Link
              href="#"
              className="text-foreground/80 transition-colors hover:text-foreground"
              prefetch={false}
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className="text-foreground/80 transition-colors hover:text-foreground"
              prefetch={false}
            >
              Contact
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
           <Button asChild variant="ghost">
              <Link href="#">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="#">Start Trial</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
