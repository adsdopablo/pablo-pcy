import { Check } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import { ContactLinks } from "../contact/ContactLinks";

export function FinalCta({ t, whatsappMessage }: { t: Dictionary["final"]; whatsappMessage: string }) {
  return (
    <section id="contact" aria-labelledby="final-title" className="bg-forest-deep px-4 py-20 text-white sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="final-title" className="text-3xl font-extrabold leading-[1.08] sm:text-5xl">
          {t.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{t.subtitle}</p>
        <ul className="mt-7 flex flex-wrap justify-center gap-2" role="list">
          {t.chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
              <Check className="size-4 text-[#9fc28a]" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
          <ContactLinks location="final_cta" whatsappMessage={whatsappMessage} labels={t} />
        </div>
        <p className="mt-4 text-sm text-white/70">{t.support}</p>
      </div>
    </section>
  );
}
