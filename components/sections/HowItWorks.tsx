import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";

export function HowItWorks({ t }: { t: Dictionary["how"] }) {
  return (
    <section id="how" aria-labelledby="how-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker={t.kicker} title={t.title} id="how-title" className="max-w-2xl" />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4" role="list">
          {t.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-sand-deep bg-white p-7">
              <span className="font-serif text-5xl leading-none text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-xl font-bold text-forest">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">{t.note}</p>
      </div>
    </section>
  );
}
