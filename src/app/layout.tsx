import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Mono, Inter } from "next/font/google";
import { seo, site } from "@/content/site";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

// `subsets` only picks what is preloaded. Other alphabets still load on demand if the copy uses them.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const plex = IBM_Plex_Mono({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-plex", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: seo.title,
    description: seo.description,
    locale: "en_GB",
    firstName: "Daniels",
    lastName: "Haitovs",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  other: { "geo.region": "LV-RIX", "geo.placename": "Riga" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${plex.variable} ${inter.variable}`}>
      <body>
        {/* grain filter used by the hero headline */}
        <svg className="svg-defs" aria-hidden="true">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={1} seed={4} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -3.2 2.75" result="m" />
            <feComposite in="SourceGraphic" in2="m" operator="in" />
          </filter>
        </svg>
        {children}
        <StructuredData />
      </body>
    </html>
  );
}
