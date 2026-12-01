import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localeInfo, locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, `${siteConfig.siteUrl}/${l}`]));
  return locales.map((l) => ({
    url: `${siteConfig.siteUrl}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages: { ...languages, "x-default": `${siteConfig.siteUrl}/` } },
  }));
}
