
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { AuthModal } from '@/components/auth/auth-modal';

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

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
        <div className="flex items-center gap-2">
           <div className="hidden md:flex items-center gap-2">
             <AuthModal />
             <Button asChild>
                <Link href="#">Start Trial</Link>
              </Button>
           </div>
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <SheetClose asChild>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold"
                     onClick={() => setIsSheetOpen(false)}
                  >
                    <span className="font-bold text-lg font-headline text-primary">ProAI</span>
                  </Link>
                </SheetClose>
                 <SheetClose asChild>
                    <Link href="#" className="text-muted-foreground hover:text-foreground"  onClick={() => setIsSheetOpen(false)}>
                        Features
                    </Link>
                 </SheetClose>
                 <SheetClose asChild>
                    <Link href="#" className="text-muted-foreground hover:text-foreground"  onClick={() => setIsSheetOpen(false)}>
                        Pricing
                    </Link>
                 </SheetClose>
                 <SheetClose asChild>
                    <Link href="/contact" className="text-muted-foreground hover:text-foreground"  onClick={() => setIsSheetOpen(false)}>
                        Contact
                    </Link>
                 </SheetClose>
              </nav>
               <div className="absolute bottom-4 right-4 left-4 flex flex-col gap-2">
                    <AuthModal />
                    <Button asChild >
                        <Link href="#">Start Trial</Link>
                    </Button>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
