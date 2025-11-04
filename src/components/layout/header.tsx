import Link from 'next/link';
import { Logo } from '@/components/icons';
import { AuthModal } from '@/components/auth/auth-modal';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">TenderFlow</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-foreground/80 transition-colors hover:text-foreground"
            prefetch={false}
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="text-foreground/80 transition-colors hover:text-foreground"
            prefetch={false}
          >
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <AuthModal />
        </div>
      </div>
    </header>
  );
}
