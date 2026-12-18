import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import "./faq.css";
import "./story-video.css";
import { isIndexableEnvironment, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "AdSilo", template: "%s | AdSilo" },
  robots: { index: isIndexableEnvironment(), follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
