import Image from "next/image";
import { Check } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { heroImage } from "@/config/destinations";
import { hostPhotos } from "@/config/photos";
import { ContactButton } from "../contact/ContactButton";

export function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  const host = hostPhotos[0];
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden bg-sand grain">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-olive">{h.eyebrow}</p>
          <h1 id="hero-title" className="mt-4 text-[2.35rem] font-extrabold leading-[1.02] text-forest sm:text-5xl lg:text-[4.1rem]">
            {h.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">{h.subtitle}</p>

          <div className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="flex items-baseline gap-2 text-forest">
              <span className="font-serif text-5xl leading-none sm:text-6xl">
                {siteConfig.pricing.currency} {siteConfig.pricing.pricePerNight}
              </span>
              <span className="font-display text-lg font-semibold text-olive">{h.perNight}</span>
            </p>
            <p className="max-w-xs pb-1 font-serif text-base italic leading-snug text-muted">{h.priceNote}</p>
          </div>

          <div className="mt-8">
            <ContactButton location="hero" className="w-full sm:w-auto">
              {h.cta}
            </ContactButton>
          </div>

          <ul className="mt-7 grid gap-2.5 text-[0.95rem] text-ink/85" role="list">
            {h.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-olive/15 text-olive">
                  <Check className="size-3.5" aria-hidden strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={heroImage.src}
              alt={h.imageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-4 pt-12 text-white">
              <span className="block font-display text-sm font-semibold">{h.imageCaption}</span>
              <a href={heroImage.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[0.7rem] text-white/80 underline-offset-2 hover:underline">
                {t.explore.photo}: {heroImage.credit} · {heroImage.license}
                <span className="sr-only"> {t.a11y.newTab}</span>
              </a>
            </figcaption>
          </figure>
          <div className="absolute -top-6 right-2 w-28 rotate-[4deg] rounded-2xl bg-paper p-1.5 shadow-xl sm:w-36 lg:-bottom-6 lg:-left-10 lg:right-auto lg:top-auto lg:w-44 lg:rotate-[-4deg]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image src={host.src} alt={h.hostAlt} fill sizes="180px" className="object-cover" style={{ objectPosition: host.position }} />
            </div>
            <p className="px-1 pb-0.5 pt-1.5 text-center font-serif text-sm italic text-forest">Pablo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
