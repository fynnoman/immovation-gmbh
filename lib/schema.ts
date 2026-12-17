import { SITE, SERVICES, AREAS, type Service } from "./site";

const ORG_ID = `${SITE.url}/#organization`;
const WEB_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legal,
    alternateName: ["Immovation", SITE.legalShort],
    description: SITE.description,
    url: SITE.url,
    logo: `${SITE.url}/icon.svg`,
    image: `${SITE.url}/opengraph-image`,
    email: SITE.email,
    telephone: SITE.phone.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "DE",
    },
    areaServed: [
      { "@type": "State", name: "Saarland" },
      ...AREAS.map((a) => ({ "@type": "City", name: a })),
    ],
    knowsLanguage: "de",
    knowsAbout: [
      "Facility Management", "Hausmeisterservice", "Gebäudereinigung", "Unterhaltsreinigung",
      "Treppenhausreinigung", "Glasreinigung", "Winterdienst", "Grünpflege", "Hausverwaltung",
      "WEG-Verwaltung", "Mietverwaltung", "Sondereigentumsverwaltung",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Facility Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "OfferCatalog",
        name: s.title,
        itemListElement: s.items.map((it) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: it.title, description: it.text },
        })),
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: SITE.phone.replace(/\s/g, ""),
      email: SITE.email,
      areaServed: "DE-SL",
      availableLanguage: "German",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEB_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "de-DE",
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}/leistungen/${s.slug}#service`,
    name: s.title,
    serviceType: s.schemaType,
    description: s.seoDescription,
    url: `${SITE.url}/leistungen/${s.slug}`,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "State", name: "Saarland" }, ...AREAS.map((a) => ({ "@type": "City", name: a }))],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.map((it) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: it.title, description: it.text },
      })),
    },
  };
}

export function faqSchema(items: { q: string; a: string }[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}${path}#faq`,
    inLanguage: "de-DE",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function webPageSchema(type: string, path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE.url}${path}#webpage`,
    url: `${SITE.url}${path}`,
    name,
    description,
    inLanguage: "de-DE",
    isPartOf: { "@id": WEB_ID },
    about: { "@id": ORG_ID },
  };
}
