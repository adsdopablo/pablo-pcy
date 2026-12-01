import { Check, Minus } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { fmt } from "@/lib/i18n";
import { ContactButton } from "../contact/ContactButton";

export function Pricing({ t }: { t: Dictionary["pricing"] }) {
  return (
    <section aria-labelledby="pricing-title" className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-forest-deep text-white">
        <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:p-16">
          <div>
            <p className="eyebrow text-terracotta">{t.kicker}</p>
            <h2 id="pricing-title" className="mt-3 text-3xl font-extrabold leading-[1.08] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="font-serif text-7xl leading-none sm:text-8xl">
                {siteConfig.pricing.currency} {siteConfig.pricing.pricePerNight}
              </span>
              <span className="font-display text-lg font-semibold text-white/70">{t.perNight}</span>
            </p>
            <p className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2 font-display text-sm font-semibold text-white">
              {fmt(t.couple, { couple: siteConfig.pricing.couplePricePerPerson })}
            </p>
            <div className="mt-8 space-y-4 leading-relaxed text-white/80">
              {t.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="rounded-3xl bg-white/[0.07] p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold">{t.includedTitle}</h3>
              <ul className="mt-4 grid gap-2.5" role="list">
                {t.included.map((i) => (
                  <li key={i} className="flex gap-3 text-white/90">
                    <Check className="mt-0.5 size-5 shrink-0 text-[#9fc28a]" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/15 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold">{t.notIncludedTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {t.notIncluded.map((i) => (
                  <li key={i} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/80">
                    <Minus className="size-3.5" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm leading-relaxed text-white/70">{t.payment}</p>
            <ContactButton location="pricing" className="w-full sm:w-auto sm:self-start">
              {t.cta}
            </ContactButton>
          </div>
        </div>
      </div>
    </section>
  );
}
