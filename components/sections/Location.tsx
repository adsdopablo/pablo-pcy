import { AlertTriangle, TrainFront } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";
import { RegionMap } from "./RegionMap";

export function Location({ t }: { t: Dictionary["location"] }) {
  return (
    <section aria-labelledby="location-title" className="bg-forest py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div>
          <SectionHeading kicker={t.kicker} title={t.title} id="location-title" tone="light" />
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-white/85">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/10 p-4 text-[0.95rem] leading-relaxed">
            <TrainFront className="mt-0.5 size-5 shrink-0 text-terracotta" aria-hidden />
            {t.honest}
          </p>
          <p className="mt-4 flex gap-3 text-sm leading-relaxed text-white/70">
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
