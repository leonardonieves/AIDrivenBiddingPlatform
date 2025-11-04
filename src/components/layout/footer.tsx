import Link from "next/link";
import { Logo } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg font-headline">TenderFlow</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm font-medium">
            <Link href="#" className="text-foreground/80 transition-colors hover:text-foreground">
              About Us
            </Link>
            <Link href="#" className="text-foreground/80 transition-colors hover:text-foreground">
              Contact
            </Link>
            <Link href="#" className="text-foreground/80 transition-colors hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="#" className="text-foreground/80 transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} TenderFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
