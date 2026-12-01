import { notFound } from "next/navigation";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { Hero } from "@/components/sections/Hero";
import { Why } from "@/components/sections/Why";
import { House } from "@/components/sections/House";
import { Expect } from "@/components/sections/Expect";
import { Location } from "@/components/sections/Location";
import { Explore } from "@/components/sections/Explore";
import { Host } from "@/components/sections/Host";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Rules } from "@/components/sections/Rules";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

/**
 * Message hierarchy: 1) budget stay, 2) travel experience, 3) cultural exchange, 4) host.
 */
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <ContactProvider t={t.modal} whatsappMessage={t.whatsappMessage}>
      <Header locale={lang} t={t} />
      <main id="main">
        <Hero t={t} />
        <Why t={t.why} />
        <House t={t} />
        <Expect t={t.expect} />
        <Location t={t.location} />
        <Explore t={t.explore} />
        <Host t={t.host} />
        <HowItWorks t={t.how} />
        <Rules t={t.rules} />
        <Faq t={t.faq} />
        <FinalCta t={t.final} whatsappMessage={t.whatsappMessage} />
      </main>
      <Footer locale={lang} t={t} />
      <StickyCta label={t.sticky.cta} />
    </ContactProvider>
  );
}
