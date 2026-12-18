import type { Metadata } from "next";
import { services } from "@/lib/site-content";

// Verified live: https://adsilo.in/ permanently redirects to this origin.
export const SITE_URL = "https://www.adsilo.in";
export const HOME_TITLE = "AI Consulting & Automation Services in India | AdSilo";
export const HOME_DESCRIPTION = "AdSilo helps Indian businesses identify practical AI use cases, automate workflows, and build custom software and SaaS products. Start with the problem.";

// A production-mode local build is still a preview unless explicitly enabled.
// Vercel's preview/development value always wins over the local override.
export function isIndexableEnvironment(): boolean {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return process.env.SEO_INDEXABLE === "true";
}

export const homeMetadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website", siteName: "AdSilo", locale: "en_IN",
    url: `${SITE_URL}/`, title: HOME_TITLE, description: HOME_DESCRIPTION,
    images: [{ url: `${SITE_URL}/brand-mark.png`, width: 512, height: 512, alt: "AdSilo brand mark" }],
  },
  twitter: {
    card: "summary", title: HOME_TITLE, description: HOME_DESCRIPTION,
    images: [{ url: `${SITE_URL}/brand-mark.png`, alt: "AdSilo brand mark" }],
  },
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${SITE_URL}/#organization`,
      name: "AdSilo", url: `${SITE_URL}/`, email: "hello@adsilo.in",
      logo: `${SITE_URL}/brand-mark.png`,
      founder: { "@type": "Person", name: "Vansh Mittal" },
      areaServed: { "@type": "Country", name: "India" },
      description: HOME_DESCRIPTION,
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: "AdSilo services",
        itemListElement: services.map(service => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service", "@id": `${SITE_URL}/#${service.id}`,
            name: service.title, description: service.description,
            url: `${SITE_URL}/#${service.id}`,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "India" },
          },
        })),
      },
    },
    {
      "@type": "WebSite", "@id": `${SITE_URL}/#website`,
      name: "AdSilo", url: `${SITE_URL}/`, inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage", "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`, name: HOME_TITLE, description: HOME_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
