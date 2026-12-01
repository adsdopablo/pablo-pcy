import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { headScript } from "@/lib/head-script";
import { isLocale, localeInfo, locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/config/photos";
import { LanguageGate } from "@/components/LanguageGate";
import { ConsentBanner } from "@/components/ConsentBanner";
import { ClientBoot } from "@/components/ClientBoot";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#173D32",
  width: "device-width",
  initialScale: 1,
};

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, `/${l}`]));
  languages["x-default"] = "/";
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${lang}`, languages },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: t.title,
      description: t.description,
      url: `/${lang}`,
      locale: localeInfo[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeInfo[l].og),
      images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: t.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [{ url: ogImage.src, alt: t.ogAlt }] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = getDictionary(locale);
  return (
    <html lang={localeInfo[locale].htmlLang} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <noscript>
          <style>{`#lang-gate{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-white">
          {t.a11y.skip}
        </a>
        {children}
        <ClientBoot />
        <ConsentBanner t={t.consent} />
        <LanguageGate mode="overlay" current={locale} />
      </body>
    </html>
  );
}
