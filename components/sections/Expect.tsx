import { BadgeDollarSign, CalendarCheck, Check, Compass, Footprints, Home, Languages, MapPinned, Minus, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { fmt } from "@/lib/i18n";
import { SectionHeading } from "../ui/SectionHeading";
import { ContactButton } from "../contact/ContactButton";

const icons: LucideIcon[] = [BadgeDollarSign, Compass, Home, Languages, MapPinned, Footprints, CalendarCheck];

export function Expect({ t }: { t: Dictionary["expect"] }) {
  const { currency, pricePerNight, couplePricePerPerson } = siteConfig.pricing;
  return (
    <section aria-labelledby="expect-title" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker={t.kicker} title={t.title} id="expect-title" className="max-w-3xl" />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <ul className="grid gap-4 sm:grid-cols-2" role="list">
              {t.benefits.map((b, i) => {
                const Icon = icons[i] ?? Check;
                return (
                  <li key={b.title} className="flex gap-4 rounded-2xl border border-sand-deep bg-white p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sand text-forest">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-forest">{b.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{b.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 rounded-2xl bg-sand p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-forest">{t.sharedTitle}</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2" role="list">
                {t.shared.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[0.95rem] text-ink/85">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-olive" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside aria-labelledby="price-title" className="h-fit rounded-[2rem] bg-forest-deep p-7 text-white sm:p-9 lg:sticky lg:top-24">
            <p id="price-title" className="eyebrow text-terracotta">{t.priceTitle}</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="whitespace-nowrap font-serif text-6xl leading-none sm:text-7xl">
                {currency} {pricePerNight}
              </span>
              <span className="font-display text-base font-semibold text-white/75">{t.perPerson}</span>
            </p>
            <p className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2 font-display text-sm font-semibold">
              {fmt(t.couple, { couple: couplePricePerPerson })}
            </p>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/70">{t.includedTitle}</h3>
                <ul className="mt-3 grid gap-2" role="list">
                  {t.included.map((i) => (
                    <li key={i} className="flex gap-2.5 text-[0.95rem] text-white/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#9fc28a]" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/70">{t.notIncludedTitle}</h3>
                <ul className="mt-3 grid gap-2" role="list">
                  {t.notIncluded.map((i) => (
                    <li key={i} className="flex gap-2.5 text-[0.95rem] text-white/75">
                      <Minus className="mt-0.5 size-4 shrink-0" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-7 rounded-2xl bg-white/10 p-4 font-display text-sm font-semibold">{t.payment}</p>
            <ContactButton location="pricing" variant="primary" className="mt-6 w-full">
              {t.cta}
            </ContactButton>
          </aside>
        </div>
      </div>
    </section>
  );
}
