import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { businessInfo } from "@/lib/site-data";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Smart Barbing Salon | Executive Grooming in Oluyole",
    template: "%s | Smart Barbing Salon",
  },
  description:
    "Executive men's grooming in Oluyole, Ibadan with strict hygiene, premium cuts, and WhatsApp-first priority booking.",
  keywords: [
    "barbing salon in Oluyole",
    "executive grooming Ibadan",
    "priority barber booking",
    "men's haircut Oluyole",
  ],
  metadataBase: new URL("https://smart-barbing-salon.vercel.app"),
  openGraph: {
    title: "Smart Barbing Salon",
    description: businessInfo.tagline,
    siteName: "Smart Barbing Salon",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
