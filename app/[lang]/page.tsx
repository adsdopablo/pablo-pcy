import { notFound } from "next/navigation";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Host } from "@/components/sections/Host";
import { House } from "@/components/sections/House";
import { Explore } from "@/components/sections/Explore";
import { Location } from "@/components/sections/Location";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WeekWeekend } from "@/components/sections/WeekWeekend";
import { Pricing } from "@/components/sections/Pricing";
import { Connect } from "@/components/sections/Connect";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <ContactProvider t={t.modal} whatsappMessage={t.whatsappMessage}>
      <Header locale={lang} t={t} />
      <main id="main">
        <Hero t={t} />
        <Experience t={t.experience} />
        <Host t={t.host} />
        <House t={t} />
        <Explore t={t.explore} />
        <Location t={t.location} />
        <HowItWorks t={t.how} />
        <WeekWeekend t={t.week} />
        <Pricing t={t.pricing} />
        <Connect t={t.connect} />
        <Faq t={t.faq} />
        <FinalCta t={t.final} />
      </main>
      <Footer locale={lang} t={t} />
      <StickyCta label={t.sticky.cta} />
    </ContactProvider>
  );
}
