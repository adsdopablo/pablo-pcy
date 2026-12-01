import Image from "next/image";
import { ArrowDown, BadgeCheck, Globe2, MapPin, Users } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { housePhotos } from "@/config/photos";
import { ContactButton } from "../contact/ContactButton";

const chipIcons = [MapPin, Users, Globe2, BadgeCheck];

export function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  const main = housePhotos[0];
  const second = housePhotos.find((p) => p.room === "kitchen") ?? housePhotos[1];
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden bg-sand grain">
      <div className="mx-auto grid max-w-7xl gap-7 px-4 pb-14 pt-5 sm:gap-10 sm:px-6 sm:pt-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-olive">{h.eyebrow}</p>
          <h1 id="hero-title" className="mt-4 text-[2.2rem] font-extrabold leading-[1.04] text-forest sm:text-5xl lg:text-[3.6rem]">
            {h.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">{h.subtitle}</p>

          <div className="mt-7 inline-flex w-fit items-baseline gap-3 rounded-2xl bg-forest px-5 py-3 text-white shadow-sm">
            <span className="whitespace-nowrap font-serif text-[2.6rem] leading-none sm:text-6xl">
              {siteConfig.pricing.currency} {siteConfig.pricing.pricePerNight}
            </span>
            <span className="font-display text-base font-semibold text-white/85 sm:text-lg">{h.perPerson}</span>
          </div>

          <ul className="mt-6 grid gap-2 text-[0.95rem] text-ink/90 sm:grid-cols-2" role="list">
            {h.chips.map((c, i) => {
              const Icon = chipIcons[i] ?? MapPin;
              return (
                <li key={c} className="flex items-center gap-2.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper text-olive">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className={i === 3 ? "font-semibold text-forest" : ""}>{c}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ContactButton location="hero" className="w-full sm:w-auto">
              {h.cta}
            </ContactButton>
            <a
              href="#house"
              data-cta="view_accommodation"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-forest/25 px-6 font-display font-bold text-forest hover:bg-paper"
            >
              {h.ctaSecondary}
              <ArrowDown className="size-4" aria-hidden />
            </a>
          </div>
          <p className="mt-3 text-sm text-muted">{h.reassurance}</p>
        </div>

        <div className="relative order-first lg:order-none">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] shadow-xl sm:aspect-[5/4] sm:rounded-[2rem] lg:aspect-[4/5]">
            <Image src={main.src} alt={h.imageAlt} fill priority fetchPriority="high" sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            <figcaption className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold text-forest shadow-sm">
              {h.imageCaption}
            </figcaption>
          </figure>
          <div className="absolute -bottom-6 -left-2 hidden w-36 overflow-hidden rounded-2xl border-4 border-paper shadow-xl sm:block lg:-left-8 lg:w-44">
            <div className="relative aspect-[4/5]">
              <Image src={second.src} alt={h.secondaryAlt} fill sizes="180px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
