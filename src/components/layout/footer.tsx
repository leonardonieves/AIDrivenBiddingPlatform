import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
             <h3 className="font-bold text-lg font-headline text-primary">ProAI</h3>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Product</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Features</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Case studies</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Reviews</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Updates</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Culture</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Getting started</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Help center</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Server status</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Report a bug</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Chat support</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Legal</h3>
            <ul className="space-y-3">
               <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-sm text-muted-foreground flex justify-between items-center">
          <p>&copy; {new Date().getFullYear()} ProAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
