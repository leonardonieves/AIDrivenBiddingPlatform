import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to scale your bidding?</h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Our Bidding Strategists are ready to design a solution for your high-volume process.
              Enter your work email below to start the conversation.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Introduce your work email"
                className="bg-primary-foreground text-foreground placeholder:text-muted-foreground flex-1"
              />
              <Button variant="secondary" size="lg">Request a Demo</Button>
            </div>
          </div>
          <div className="hidden md:flex justify-center items-center">
            <div className="relative">
                <svg width="200" height="100" viewBox="0 0 200 100" className="opacity-50">
                    <path d="M0 50 C 50 20, 100 80, 150 50" stroke="white" fill="transparent" strokeWidth="2" strokeDasharray="4 4"/>
                </svg>
                <Send className="absolute -right-5 -top-2 h-16 w-16 text-primary-foreground/80 -rotate-12" />
            </div>
          </div>
        </div>

        <hr className="my-10 border-primary-foreground/20" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-4">
            <h3 className="font-bold text-lg font-headline">TenderFlow</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Start Trial</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Features</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Pricing</Link></li>
            </ul>
          </div>
          <div className="space-y-4 md:mt-[46px]">
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Terms of Service</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Cookies</Link></li>
            </ul>
          </div>
          <div className="space-y-4 col-span-2 md:col-span-1 md:justify-self-end">
            <h3 className="font-bold text-lg font-headline">Support</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:support@tenderflow.com" className="text-primary-foreground/80 hover:text-primary-foreground">support@tenderflow.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-primary-foreground/80">+1 (786) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} TenderFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
