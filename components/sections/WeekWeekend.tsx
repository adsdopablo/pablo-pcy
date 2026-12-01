import { Laptop, Sun } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";

export function WeekWeekend({ t }: { t: Dictionary["week"] }) {
  return (
    <section aria-labelledby="week-title" className="pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="week-title" className="text-3xl font-extrabold text-forest sm:text-4xl">
          {t.title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-[2rem] bg-forest p-8 text-white sm:p-10">
            <Laptop className="size-8 text-terracotta" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold">{t.weekday.label}</h3>
            <div className="mt-4 space-y-3 leading-relaxed text-white/85">
              {t.weekday.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
          <article className="rounded-[2rem] bg-sand p-8 sm:p-10 grain">
            <Sun className="size-8 text-terracotta" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold text-forest">{t.weekend.label}</h3>
            <div className="mt-4 space-y-3 leading-relaxed text-ink/80">
              {t.weekend.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center font-serif text-xl italic leading-snug text-forest sm:text-2xl">{t.independence}</p>
      </div>
    </section>
  );
}
