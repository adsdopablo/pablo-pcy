import Image from "next/image";
import type { Dictionary } from "@/dictionaries/en";
import { hostPhotos } from "@/config/photos";

/** Deliberately compact: the host complements the offer, the stay is the product. */
export function Host({ t }: { t: Dictionary["host"] }) {
  return (
    <section id="host" aria-labelledby="host-title" className="bg-sand py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:gap-16 lg:px-8">
        <div className="grid grid-cols-2 gap-3">
          {hostPhotos.slice(0, 2).map((p, i) => (
            <div key={p.src} className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${i === 1 ? "mt-8" : ""}`}>
              <Image src={p.src} alt={t.photoAlts[i] ?? ""} fill sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" style={{ objectPosition: p.position }} />
            </div>
          ))}
        </div>
        <div>
          <p className="eyebrow text-terracotta-deep">{t.kicker}</p>
          <h2 id="host-title" className="mt-3 text-3xl font-extrabold text-forest sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-2 font-display text-sm font-semibold text-olive">{t.subtitle}</p>
          <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border-l-4 border-olive bg-paper px-5 py-4 font-display text-[0.95rem] font-semibold text-forest">{t.optional}</p>
          <p className="mt-6 font-serif text-xl italic text-forest/80">“{t.quote}”</p>
        </div>
      </div>
    </section>
  );
}
