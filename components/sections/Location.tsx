import { AlertTriangle, Car, TrainFront } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";
import { RegionMap } from "./RegionMap";

const timeIcons = [TrainFront, Car];

export function Location({ t }: { t: Dictionary["location"] }) {
  return (
    <section id="location" aria-labelledby="location-title" className="bg-forest py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8">
        <div>
          <SectionHeading kicker={t.kicker} title={t.title} id="location-title" tone="light" />
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-white/85">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-wider text-white/70">{t.timesTitle}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2" role="list">
            {t.times.map((x, i) => {
              const Icon = timeIcons[i] ?? TrainFront;
              return (
                <li key={x.label} className="rounded-2xl bg-white/10 p-5">
                  <Icon className="size-5 text-terracotta" aria-hidden />
                  <p className="mt-3 font-serif text-3xl leading-none">{x.value}</p>
                  <p className="mt-2 font-display text-sm font-semibold">{x.label}</p>
                  <p className="text-sm text-white/70">{x.how}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-white/65">{t.timesNote}</p>
          <p className="mt-6 flex gap-3 text-sm leading-relaxed text-white/70">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            {t.safety}
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold">{t.mapTitle}</h3>
          <RegionMap t={t} />
          <p className="mt-3 text-xs leading-relaxed text-white/65">{t.mapNote}</p>
        </div>
      </div>
    </section>
  );
}
