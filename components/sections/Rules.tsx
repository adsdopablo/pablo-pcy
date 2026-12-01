import { Ban, Clock, Handshake, HeartHandshake, Luggage, MessageSquareText, Route, Sparkles, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { SectionHeading } from "../ui/SectionHeading";

const icons: LucideIcon[] = [Handshake, Ban, HeartHandshake, Sparkles, Clock, Luggage, MessageSquareText, Route];

export function Rules({ t }: { t: Dictionary["rules"] }) {
  return (
    <section aria-labelledby="rules-title" className="bg-paper pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-sand-deep bg-white p-6 sm:p-10">
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeading kicker={t.kicker} title={t.title} id="rules-title" />
            <p className="text-lg leading-relaxed text-ink/75">{t.intro}</p>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {t.items.map((r, i) => {
              const Icon = icons[i] ?? Handshake;
              return (
                <li key={r.title}>
                  <Icon className="size-6 text-olive" aria-hidden />
                  <h3 className="mt-3 font-display text-base font-bold text-forest">{r.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{r.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
