import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Anton, IBM_Plex_Mono, Inter, Oswald } from "next/font/google";
import { site } from "@/content/site";
import { getCopy, getLocale } from "@/content/copy";
import { languageAlternates, localePath, locales, ogLocales } from "@/i18n";
import { StructuredData } from "@/components/StructuredData";
import "../globals.css";

// `subsets` only picks what is preloaded. Other alphabets still load on demand if the copy uses them.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
// Anton has no Cyrillic letters, so Russian headings draw Cyrillic in Oswald (Latin stays in Anton).
// Oswald downloads only on pages that show Cyrillic.
const oswald = Oswald({ weight: "700", subsets: ["cyrillic"], variable: "--font-oswald", display: "swap", preload: false });
const plex = IBM_Plex_Mono({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-plex", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// One static page per language. Any other first path segment is a 404 (see getLocale).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  const path = localePath(locale);
  return {
    metadataBase: new URL(site.url),
    title: t.seo.title,
    description: t.seo.description,
    keywords: t.seo.keywords,
    authors: [{ name: site.name, url: site.linkedin }],
    creator: site.name,
    alternates: { canonical: path, languages: languageAlternates() },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      type: "profile",
      url: path,
      siteName: site.name,
      title: t.seo.title,
      description: t.seo.description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      firstName: "Daniels",
      lastName: "Haitovs",
    },
    twitter: { card: "summary_large_image", title: t.seo.title, description: t.seo.description },
    other: { "geo.region": "LV-RIX", "geo.placename": "Riga" },
  };
}

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

// Heading font stack for the Russian page: Anton first, then Oswald for the letters Anton lacks.
// Anton's own metric fallback (Arial) is left out, because it has Cyrillic and would win over Oswald.
const cyrillicHeadings = { "--font-anton": `${anton.style.fontFamily.split(",")[0]}, ${oswald.style.fontFamily}` } as CSSProperties;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${anton.variable} ${oswald.variable} ${plex.variable} ${inter.variable}`}
      style={locale === "ru" ? cyrillicHeadings : undefined}
    >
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
