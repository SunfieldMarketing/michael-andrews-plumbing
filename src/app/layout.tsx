import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Phone, MessageSquare } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Michael Andrews Plumbing | North Lauderdale, FL",
  description: "Reliable plumbing services in North Lauderdale. Service plumbing, blockages, water heaters, toilets, faucets, and more. Call Michael Andrews at 561-467-8277.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl text-primary tracking-tight">Andrews Coastal</span>
              <span className="font-semibold text-lg text-muted-foreground hidden sm:inline-block">| Plumbing</span>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
              <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</a>
            </nav>
            <div className="flex items-center gap-4">
              <a href="tel:5614678277" className="hidden md:flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                <Phone className="w-4 h-4 mr-2" />
                (561) 467-8277
              </a>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        {/* Sticky Mobile Action Buttons */}
        <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center gap-4 px-4 md:hidden">
          <a href="tel:5614678277" className="flex-1 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25 border border-primary/50 active:scale-95 transition-transform">
            <Phone className="w-5 h-5 fill-current" />
            Call Now
          </a>
          <a href="sms:5614678277" className="flex-1 flex h-12 items-center justify-center gap-2 rounded-full bg-secondary text-secondary-foreground font-bold shadow-lg border border-border active:scale-95 transition-transform">
            <MessageSquare className="w-5 h-5 fill-current" />
            Text Now
          </a>
        </div>
      </body>
    </html>
  );
}
