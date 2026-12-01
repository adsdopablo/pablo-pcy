import type { Dictionary } from "@/dictionaries/en";
import { hostPhotos } from "@/config/photos";
import { HostCarousel } from "./HostCarousel";

export function Host({ t }: { t: Dictionary["host"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper pb-20 lg:pb-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow text-terracotta">{t.kicker}</p>
          <h2 id="about-title" className="mt-3 text-3xl font-extrabold leading-[1.08] text-forest sm:text-4xl lg:text-[2.75rem]">
            {t.title}
          </h2>
          <p className="mt-3 font-display text-sm font-semibold text-olive">{t.subtitle}</p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <HostCarousel photos={hostPhotos} t={t.gallery} />
          </div>
        </div>
        <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink/80 lg:col-start-1 lg:row-start-2">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <blockquote className="mt-8 rounded-3xl bg-forest p-7 text-white sm:p-9">
            <p className="font-serif text-2xl leading-snug sm:text-3xl">“{t.quote}”</p>
            <footer className="mt-4 font-display text-sm font-semibold text-white/70">— Pablo</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
