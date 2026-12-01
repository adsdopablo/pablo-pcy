"use client";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { fmt } from "@/lib/i18n";
import { track } from "@/lib/analytics";

/** Native <details>/<summary> accordion: keyboard and screen-reader friendly by default. */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  const vars = {
    laundry: siteConfig.pricing.laundryApprox,
    couple: siteConfig.pricing.couplePricePerPerson,
    price: siteConfig.pricing.pricePerNight,
    guests: siteConfig.capacity.maxGuests,
  };
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
        <div>
          <p className="eyebrow text-terracotta-deep">{t.kicker}</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-extrabold text-forest sm:text-4xl">
            {t.title}
          </h2>
        </div>
        <div className="divide-y divide-sand-deep border-y border-sand-deep">
          {t.items.map((item, i) => (
            <details
              key={item.q}
              className="group"
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", { faq_index: i + 1, faq_question: item.q.slice(0, 100) });
              }}
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-forest marker:hidden [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 text-terracotta transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 pr-8 leading-relaxed text-ink/80">{fmt(item.a, vars)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
