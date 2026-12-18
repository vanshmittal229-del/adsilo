import type { Metadata } from "next";
import { services } from "@/lib/site-content";

// Verified live: https://adsilo.in/ permanently redirects to this origin.
export const SITE_URL = "https://www.adsilo.in";
export const HOME_TITLE = "AI Consulting, Software & Automation in India | AdSilo";
export const HOME_DESCRIPTION = "AdSilo helps businesses in India with AI consulting, custom software, SaaS, automation and website development. Tell us whatâ€™s getting in the way.";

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
      "@type"¶»§q«^