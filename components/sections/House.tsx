import Image from "next/image";
import {
  BedDouble,
  CookingPot,
  Flame,
  Info,
  Layers,
  Refrigerator,
  ShoppingBasket,
  ShowerHead,
  Sofa,
  Utensils,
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

const iconMap: Record<string, LucideIcon> = {
  BedDouble,
  Sofa,
  Layers,
  CookingPot,
  Flame,
  Refrigerator,
  ShowerHead,
  ShoppingBasket,
  Utensils,
  WashingMachine,
};

export function House({ t }: { t: Dictionary }) {
  const h = t.house;
  const vars = { laundry: siteConfig.pricing.laundryApprox };
  return (
    <section id="house" aria-labelledby="house-title" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading kicker={h.kicker} title={h.title} id="house-title" />
            <p className="mt-4 font-serif text-xl italic leading-snug text-olive">{h.subtitle}</p>
          </div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink/80">
            {h.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {housePhotos.length > 0 && (
          <div className="mt-14">
            <h3 className="text-xl font-bold text-forest">{h.galleryTitle}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-6" role="list">
              {housePhotos.map((p, i) => (
                <li
                  key={p.src}
                  className={`relative overflow-hidden rounded-2xl bg-sand-deep ${
                    i === 0
                      ? "col-span-2 aspect-[4/5] sm:aspect-[4/3] md:col-span-3 md:aspect-[4/5]"
                      : i === 1
                        ? "aspect-[4/5] md:col-span-3"
                        : "aspect-[4/5] md:col-span-2"
                  }`}
                >
                  <Image
                    src={p.src}
                    alt={h.photoAlts[p.alt] ?? h.rooms[p.room]}
                    fill
                    sizes={i < 2 ? "(min-width: 768px) 46vw, 92vw" : "(min-width: 768px) 30vw, 46vw"}
                    className="object-cover"
                    style={{ objectPosition: p.position }}
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-forest">{h.rooms[p.room]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl bg-paper p-6 sm:p-8">
            <h3 className="text-xl font-bold text-forest">{h.amenitiesTitle}</h3>
            <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2" role="list">
              {amenities.map((a) => {
                const Icon = iconMap[a.icon];
                return (
                  <li key={a.key} className="flex items-center gap-3 text-ink/85">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-forest">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    {h.amenities[a.key]}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col rounded-3xl border-2 border-terracotta/30 bg-paper p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-forest">
              <Info className="size-5 text-terracotta" aria-hidden />
              {h.importantTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-ink/80" role="list">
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
