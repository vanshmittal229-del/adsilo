import type { MetadataRoute } from "next";
import { isIndexableEnvironment, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableEnvironment()) return [];
  const pages = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly" as const, priority: 1 },
    { url: `${SITE_URL}/services/ai-consulting/`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${SITE_URL}/services/ai-automation/`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${SITE_URL}/services/custom-software/`, changeFrequency: "monthly" as const, priority: 0.9 },
  ];
  return pages;
}
