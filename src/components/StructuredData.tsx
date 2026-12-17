import { areaServed, faq, knowsAbout, seo, services, site } from "@/content/site";

// schema.org JSON-LD: who you are, what you offer, where, and the FAQ.
export function StructuredData() {
  const personId = `${site.url}/#person`;
  const serviceId = `${site.url}/#service`;
  const price = (p: string) => p.match(/\d+/)?.[0];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        jobTitle: site.role,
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
        name: `${site.name} · Freelance full-stack development`,
        description: seo.description,
        url: `${site.url}/`,
        email: site.email,
        founder: { "@id": personId },
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
        areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
        currenciesAccepted: "EUR",
        priceRange: `from €250 fixed, ${site.rate}`,
        knowsAbout,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.body },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "EUR",
              ...(s.price.includes("/h")
                ? { price: price(s.price), unitText: "HOUR" }
                : { minPrice: price(s.price) }),
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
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
