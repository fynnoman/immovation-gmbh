import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MobileBar from "@/components/site/MobileBar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Immovation GmbH · Hausmeisterservice, Reinigung und Hausverwaltung im Saarland",
    template: "%s · Immovation GmbH",
  },
  description:
    "Facility Services aus einer Hand: Hausmeisterservice, Reinigung in jeder Form und Hausverwaltung für Wohnanlagen, Eigentümergemeinschaften und Gewerbe im Saarland.",
};

export const viewport: Viewport = { themeColor: "#f6f2ec", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${display.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
