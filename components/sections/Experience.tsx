import { Compass, House, Languages } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";

const icons = [House, Compass, Languages];

export function Experience({ t }: { t: Dictionary["experience"] }) {
  return (
    <section aria-labelledby="experience-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading kicker={t.kicker} title={t.title} id="experience-title" />
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="border-l-2 border-terracotta pl-5 font-serif text-xl italic text-forest">{t.closing}</p>
          </div>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-3" role="list">
          {t.cards.map((c, i) => {
            const Icon = icons[i];
            return (
              <li key={c.title} className="rounded-3xl border border-sand-deep bg-white p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-sand text-forest">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold text-forest">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
