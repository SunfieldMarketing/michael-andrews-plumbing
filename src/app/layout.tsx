import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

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
      <body className={`${plusJakartaSans.variable} ${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-white text-gray-600`}>
        <Navbar />
        <main className="flex-1 w-full relative z-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
