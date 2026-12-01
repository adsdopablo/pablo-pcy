import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/config/photos";
import { localeInfo, locales } from "@/lib/i18n";
import { ClientBoot } from "@/components/ClientBoot";

export const viewport: Viewport = { themeColor: "#173D32", width: "device-width", initialScale: 1 };

const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, `/${l}`]));
languages["x-default"] = "/";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Rio Without Filters | Local Homestay in Rio de Janeiro, Brazil",
  description:
    "Welcome! Choose your language. Stay in a Brazilian home in Nilópolis, experience everyday Brazilian life and connect with different cultures.",
  alternates: { canonical: "/", languages },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Rio Without Filters",
    description: siteConfig.slogan,
    url: "/",
    images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height }],
  },
  twitter: { card: "summary_large_image", title: "Rio Without Filters", description: siteConfig.slogan, images: [ogImage.src] },
};

export default function SelectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        {children}
        <ClientBoot />
      </body>
    </html>
  );
}
