import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileActions from "@/components/MobileActions";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Andrews Coastal Plumbing | North Lauderdale, FL – (561) 467-8277",
  description:
    "Top-rated local plumber in North Lauderdale, FL. Fast, reliable, and affordable plumbing services. Water heaters, drain clearing, leaks, toilets & more. Call Mike at (561) 467-8277 for a free estimate.",
  keywords:
    "plumber North Lauderdale, plumbing Tamarac, emergency plumber Broward County, drain cleaning, water heater repair, Andrews Coastal Plumbing",
  openGraph: {
    title: "Andrews Coastal Plumbing | North Lauderdale, FL",
    description:
      "Reliable local plumbing services in North Lauderdale. Call (561) 467-8277.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-neutral-700 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <MobileActions />
      </body>
    </html>
  );
}
