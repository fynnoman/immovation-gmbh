import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MobileBar from "@/components/site/MobileBar";
import JsonLd from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hausmeisterservice, Reinigung & Hausverwaltung im Saarland | Immovation",
    template: "%s · Immovation GmbH",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legal, url: SITE.url }],
  creator: SITE.legal,
  publisher: SITE.legal,
  category: "Facility Management",
  alternates: { canonical: "/", languages: { "de-DE": "/" } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: SITE.name,
    title: "Immovation · Hausmeisterservice, Reinigung und Hausverwaltung im Saarland",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Immovation · Facility Services im Saarland",
    description: SITE.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  other: { "geo.region": "DE-SL", "geo.placename": SITE.city },
};

export const viewport: Viewport = { themeColor: "#f6f2ec", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${display.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-Zusammenfassung" />
      </head>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-3">Zum Inhalt springen</a>
        <SiteHeader />
        <main id="inhalt">{children}</main>
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
