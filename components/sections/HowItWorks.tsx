import { ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";

export function HowItWorks({ t }: { t: Dictionary["how"] }) {
  return (
    <section id="how" aria-labelledby="how-title" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker={t.kicker} title={t.title} id="how-title" className="max-w-2xl" />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4" role="list">
          {t.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-sand-deep bg-white p-7">
              <span className="font-serif text-5xl leading-none text-terracotta-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-xl font-bold text-forest">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-1 rounded-2xl bg-olive/12 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
          <p className="flex items-center gap-2.5 font-display text-base font-bold text-forest">
            <ShieldCheck className="size-5 shrink-0 text-olive" aria-hidden />
            {t.highlight}
          </p>
          <p className="text-sm text-muted sm:ml-auto">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
