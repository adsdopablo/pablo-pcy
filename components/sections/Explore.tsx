import Image from "next/image";
import { TreePine } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { destinations, type Destination } from "@/config/destinations";
import { SectionHeading } from "../ui/SectionHeading";
import { TrackedLink } from "../ui/TrackedLink";

function Card({ d, t, big = false }: { d: Destination; t: Dictionary["explore"]; big?: boolean }) {
  const c = t.places[d.id];
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-white">
      {d.image ? (
        <figure className={`relative bg-sand ${big ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          <Image
            src={d.image.src}
            alt={c.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            className="object-cover"
            style={{ objectPosition: d.image.position }}
          />
          <figcaption className="absolute bottom-2 right-2 max-w-[90%] truncate rounded-full bg-black/55 px-2.5 py-1 text-[0.65rem] text-white/90">
            <TrackedLink href={d.image.sourceUrl} event={{ destination_id: d.id, link_type: "photo_credit" }} className="hover:underline">
              {t.photo}: {d.image.credit} · {d.image.license}
            </TrackedLink>
          </figcaption>
        </figure>
      ) : (
        <div className="flex aspect-[16/10] items-end bg-forest p-6 text-white grain" aria-hidden>
          <TreePine className="size-10 text-white/40" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h4 className="text-lg font-bold text-forest">{c.name}</h4>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
        {d.link && (
          <TrackedLink
            href={d.link}
            event={{ destination_id: d.id, link_type: "more_info" }}
            className="mt-auto inline-flex min-h-11 items-center gap-1 pt-3 text-sm font-semibold text-terracotta-deep hover:underline"
          >
            {t.moreInfo} →
          </TrackedLink>
        )}
      </div>
    </li>
  );
}

export function Explore({ t }: { t: Dictionary["explore"] }) {
  const groups = (["classic", "nature", "local"] as const).map((g) => ({ id: g, items: destinations.filter((d) => d.group === g) }));
  return (
    <section id="explore" aria-labelledby="explore-title" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading kicker={t.kicker} title={t.title} id="explore-title" />
          <p className="text-lg leading-relaxed text-ink/80">{t.intro}</p>
        </div>

        {groups.map((g) => (
          <div key={g.id} className="mt-12">
            <h3 className="eyebrow text-olive">{t.groups[g.id]}</h3>
            <ul
              className={`mt-4 grid gap-4 ${g.id === "classic" ? "sm:grid-cols-2 lg:grid-cols-4" : g.id === "nature" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}
              role="list"
            >
              {g.items.map((d) => (
                <Card key={d.id} d={d} t={t} big={g.id === "classic"} />
              ))}
            </ul>
          </div>
        ))}

        <div className="mt-12 rounded-3xl bg-sand p-6 sm:p-8 grain">
          <h3 className="font-display text-lg font-bold text-forest">{t.everydayTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-2" role="list">
            {t.everyday.map((e) => (
              <li key={e} className="rounded-full border border-sand-deep bg-paper px-4 py-2 text-sm text-ink/85">
                {e}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-sm text-muted">{t.disclaimer}</p>
      </div>
    </section>
  );
}
