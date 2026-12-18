import type { MetadataRoute } from "next";
import { isIndexableEnvironment, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only one indexable document exists. Section fragments are not pages.
  // Omit lastModified: there is no reliable content modification history yet.
  return isIndexableEnvironment() ? [{ url: `${SITE_URL}/` }] : [];
}
