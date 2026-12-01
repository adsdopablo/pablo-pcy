import { Check } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";

export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section aria-labelledby="why-title" className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <div>
          <SectionHeading kicker={t.kicker} title={t.title} id="why-title" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="self-center rounded-3xl border border-sand-deep bg-white p-7 sm:p-8">
          <h3 className="text-lg font-bold text-forest">{t.audienceTitle}</h3>
          <ul className="mt-5 grid gap-3" role="list">
            {t.audience.map((a) => (
              <li key={a} className="flex items-start gap-3 text-ink/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-olive/15 text-olive">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
