import { areaServed, knowsAbout, servicePrices, site } from "@/content/site";
import { getCopy, getLocale } from "@/content/copy";
import { localePath, locales } from "@/i18n";

// schema.org JSON-LD: who you are, what you offer, where, and the FAQ, in the page's language.
export async function StructuredData() {
  const [locale, t] = await Promise.all([getLocale(), getCopy()]);
  const { faq, seo, services } = t;
  const pageUrl = `${site.url}${localePath(locale)}`;
  // The person and the business are the same on every language version; the page and its FAQ are not.
  const personId = `${site.url}/#person`;
  const serviceId = `${site.url}/#service`;
  const lowestFixed = Math.min(...servicePrices.flatMap((p) => ("from" in p ? [p.from] : [])));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: [...locales],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        jobTitle: t.role,
        url: `${site.url}/`,
        email: `mailto:${site.email}`,
        ...(site.photo ? { image: new URL(site.photo, `${site.url}/`).href } : {}),
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
        knowsAbout,
        knowsLanguage: ["en", "lv", "ru", "de"],
        sameAs: [site.linkedin],
        worksFor: { "@id": serviceId },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: `${site.name} · ${t.role}`,
        description: seo.description,
        url: `${site.url}/`,
        email: site.email,
        founder: { "@id": personId },
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
        areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
        currenciesAccepted: "EUR",
        priceRange: `${t.price.from(lowestFixed)}, ${t.price.hourly(site.hourlyRate)}`,
        knowsAbout,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.servicesSection.heading,
          itemListElement: services.map((s, i) => {
            const p = servicePrices[i];
            return {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.body },
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "EUR",
                ...("hourly" in p ? { price: p.hourly, unitText: "HOUR" } : { minPrice: p.from }),
              },
            };
          }),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output; escape "<" so content can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
