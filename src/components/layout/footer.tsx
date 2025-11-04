import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b3c7c] text-white">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="relative grid md:grid-cols-2 gap-12 items-center border-b border-white/20 pb-12">
            <div>
                <h2 className="text-4xl font-bold font-headline">Ready to scale your bidding?</h2>
                <p className="mt-4 text-lg text-white/80">
                    Our Bidding Strategists are ready to design a solution for your high-volume process.
                    Enter your work email below to start the conversation.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                    <Input 
                        type="email" 
                        placeholder="Introduce your work email" 
                        className="bg-white text-gray-900 placeholder-gray-500 border-none flex-grow"
                    />
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        Request a Demo
                    </Button>
                </div>
            </div>
            <div className="hidden md:block">
                 <div className="absolute right-0 top-1/2 -translate-y-1/2">
                    <svg width="200" height="100" viewBox="0 0 200 100" className="overflow-visible">
                        <defs>
                            <path id="paper-plane-path" d="M0,50 C50,20 100,80 150,50" fill="none" />
                        </defs>
                        <g transform="translate(175, 50) rotate(-15) scale(0.3)">
                            <path d="M0 0 L50 25 L0 50 L15 25 Z" fill="#99ccff"/>
                            <path d="M0 0 L25 12.5 L0 25 Z" fill="#3399ff" />
                        </g>
                        <path d="M0,50 C30,20 50,20 70,50 C90,80 110,80 130,50 C140,40, 160,45 170,48" stroke="white" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                    </svg>
                 </div>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm pt-12 pb-8">
            <div className="space-y-4">
                <h3 className="font-bold text-lg font-headline text-white">ProAI</h3>
                <ul className="space-y-3">
                <li><Link href="#" className="text-white/80 hover:text-white">Start Trial</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white">Features</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white">Pricing</Link></li>
                </ul>
            </div>
            <div className="space-y-4 pt-10">
                <ul className="space-y-3">
                <li><Link href="#" className="text-white/80 hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white">Terms of Service</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white">Cookies</Link></li>
                </ul>
            </div>
            <div className="col-span-2 md:col-span-1 md:col-start-4 space-y-4">
                <h3 className="font-bold text-lg font-headline text-white">Support</h3>
                <ul className="space-y-3">
                    <li>
                        <a href="mailto:support@proai.com" className="flex items-center gap-2 text-white/80 hover:text-white">
                            <Mail className="h-4 w-4" />
                            support@proai.com
                        </a>
                    </li>
                    <li>
                        <a href="tel:+17861234567" className="flex items-center gap-2 text-white/80 hover:text-white">
                            <Phone className="h-4 w-4" />
                            +1 (786) 123-4567
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <div className="mt-8 text-sm text-white/60 text-left">
          <p>&copy; {new Date().getFullYear()} ProAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
