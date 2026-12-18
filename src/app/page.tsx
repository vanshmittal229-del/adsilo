import { SitePage } from "@/components/site-page";
import { Hero } from "@/components/hero";
import { ServicesSection } from "@/components/services-section";
import { FounderSection } from "@/components/founder-section";
import { homeMetadata, homeStructuredData } from "@/lib/seo";

export const metadata = homeMetadata;

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }} />
    <SitePage hero={<Hero />} services={<ServicesSection />} founder={<FounderSection />} />
  </>;
}
