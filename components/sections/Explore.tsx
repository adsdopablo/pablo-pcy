import Image from "next/image";
import { MapPin, TreePine } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { destinations } from "@/config/destinations";
import { SectionHeading } from "../ui/SectionHeading";
import { TrackedLink } from "../ui/TrackedLink";

export function Explore({ t }: { t: Dictionary["explore"] }) {
  return (
    <section id="explore" aria-labelledby="explore-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading kicker={t.kicker} title={t.title} id="explore-title" />
          <div className="space-y-4 text-[1.05rem] leading-relaxed text-ink/80">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {destinations.map((d) => {
            const c = t.places[d.id];
            return (
              <li key={d.id} className="flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-white">
                {d.image ? (
                  <figure className="relative aspect-[4/3] bg-sand">
                    <Image src={d.image.src} alt={c.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
                    <figcaption className="absolute bottom-2 right-2 max-w-[90%] truncate rounded-full bg-black/55 px-2.5 py-1 text-[0.65rem] text-white/90">
                      <TrackedLink
                        href={d.image.sourceUrl}
                        event={{ destination_id: d.id, link_type: "photo_credit" }}
                        className="hover:underline"
                      >
                        {t.photo}: {d.image.credit} · {d.image.license}
                      </TrackedLink>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="flex aspect-[4/3] items-end bg-forest p-6 text-white grain" aria-hidden>
                    <TreePine className="size-10 text-white/40" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-olive">
                    <MapPin className="size-3.5" aria-hidden />
                    {c.place}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-forest">{c.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
                  {c.note && <p className="mt-3 rounded-xl bg-sand px-3 py-2 text-sm leading-snug text-ink/75">{c.note}</p>}
                  {d.link && (
                    <TrackedLink
                      href={d.link}
                      event={{ destination_id: d.id, link_type: "more_info" }}
                      className="mt-auto inline-flex min-h-11 items-center gap-1 pt-4 text-sm font-semibold text-terracotta-deep hover:underline"
                    >
                      {t.moreInfo} →
                    </TrackedLink>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-muted">{t.disclaimer}</p>
      </div>
    </section>
  );
}
