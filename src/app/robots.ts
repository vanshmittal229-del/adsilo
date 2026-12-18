import type { MetadataRoute } from "next";
import { isIndexableEnvironment, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Allow crawling of previews so robots meta / X-Robots-Tag can be read.
  // robots.txt is not authentication. No private routes currently exist.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isIndexableEnvironment() ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
