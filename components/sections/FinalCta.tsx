import type { Dictionary } from "@/dictionaries/en";
import { ContactButton } from "../contact/ContactButton";

export function FinalCta({ t }: { t: Dictionary["final"] }) {
  return (
    <section id="contact" aria-labelledby="final-title" className="bg-terracotta-deep px-4 py-20 text-white sm:px-6 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="final-title" className="text-3xl font-extrabold leading-[1.08] sm:text-5xl">
          {t.title}
        </h2>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/90">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-9 flex flex-col items-center gap-3">
          <ContactButton location="final_cta" variant="light" className="w-full sm:w-auto">
            {t.cta}
          </ContactButton>
          <p className="font-serif text-base italic text-white/85">{t.support}</p>
        </div>
      </div>
    </section>
  );
}
