import Image from "next/image";
import {
  BedDouble,
  CookingPot,
  Info,
  Layers,
  Moon,
  ShoppingBasket,
  ShowerHead,
  Tent,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { amenities } from "@/config/amenities";
import { housePhotos } from "@/config/photos";
import { siteConfig } from "@/config/site";
import { fmt } from "@/lib/i18n";
import { SectionHeading } from "../ui/SectionHeading";
import { ContactButton } from "../contact/ContactButton";

const iconMap: Record<string, LucideIcon> = { BedDouble, Layers, Tent, CookingPot, ShowerHead, ShoppingBasket, WashingMachine };

export function House({ t }: { t: Dictionary }) {
  const h = t.house;
  const vars = { laundry: siteConfig.pricing.laundryApprox, guests: siteConfig.capacity.maxGuests };
  return (
    <section id="house" aria-labelledby="house-title" className="bg-sand py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading kicker={h.kicker} title={h.title} id="house-title" />
            <p className="mt-4 font-serif text-xl italic leading-snug text-olive">{h.subtitle}</p>
          </div>
          <div className="space-y-4 text-[1.05rem] leading-relaxed text-ink/80">
            {h.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {housePhotos.length > 0 && (
          <div className="mt-12">
            <h3 className="sr-only">{h.galleryTitle}</h3>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2" role="list">
              {housePhotos.map((p, i) => (
                <li
                  key={p.src}
                  className={`relative overflow-hidden rounded-2xl bg-sand-deep ${
                    i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[4/5] md:aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={p.src}
                    alt={h.photoAlts[p.alt] ?? h.rooms[p.room]}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 48vw, 92vw" : "(min-width: 768px) 24vw, 46vw"}
                    className="object-cover"
                    style={{ objectPosition: p.position }}
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-forest">{h.rooms[p.room]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl bg-forest p-6 text-white sm:p-8 lg:col-span-1">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <Moon className="size-5 text-terracotta" aria-hidden />
              {h.sleepTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-[0.97rem] leading-relaxed text-white/90" role="list">
              {h.sleep.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta" />
                  {fmt(s, vars)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-paper p-6 sm:p-8">
            <h3 className="text-xl font-bold text-forest">{h.amenitiesTitle}</h3>
            <ul className="mt-5 grid gap-3.5" role="list">
              {amenities.map((a) => {
                const Icon = iconMap[a.icon];
                return (
                  <li key={a.key} className="flex items-center gap-3 text-ink/85">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sand text-forest">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    {h.amenities[a.key]}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col rounded-3xl border-2 border-terracotta/30 bg-paper p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-forest">
              <Info className="size-5 text-terracotta-deep" aria-hidden />
              {h.importantTitle}
            </h3>
            <ul className="mt-5 space-y-3.5 text-[0.95rem] leading-relaxed text-ink/80" role="list">
              {h.important.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta" />
                  {fmt(i, vars)}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <ContactButton location="accommodation" variant="outline" size="md">
                {h.cta}
              </ContactButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
