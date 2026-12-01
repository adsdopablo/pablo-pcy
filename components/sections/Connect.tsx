import type { Dictionary } from "@/dictionaries/en";

/** Decorative line-art globe: meridians and parallels, no fake photos or numbers. */
function Globe() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden fill="none" stroke="currentColor" strokeWidth="0.8">
      <circle cx="100" cy="100" r="90" />
      {[25, 50, 70, 85].map((rx) => (
        <ellipse key={rx} cx="100" cy="100" rx={rx} ry="90" />
      ))}
      {[-60, -30, 0, 30, 60].map((dy) => (
        <ellipse key={dy} cx="100" cy={100 + dy} rx={Math.sqrt(90 * 90 - dy * dy)} ry={6} />
      ))}
      <path d="M40 120 Q100 40 160 95" strokeDasharray="3 4" strokeWidth="1.4" />
      <circle cx="40" cy="120" r="3.5" fill="currentColor" />
      <circle cx="160" cy="95" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function Connect({ t }: { t: Dictionary["connect"] }) {
  return (
    <section aria-labelledby="connect-title" className="relative overflow-hidden bg-sand py-20 lg:py-28 grain">
      <div className="pointer-events-none absolute -right-24 top-1/2 size-[28rem] -translate-y-1/2 text-olive/25 sm:size-[34rem]">
        <Globe />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 id="connect-title" className="font-serif text-4xl font-normal leading-[1.1] text-forest sm:text-5xl lg:text-6xl" style={{ letterSpacing: "-0.01em" }}>
          {t.title}
        </h2>
        <div className="mx-auto mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink/80">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
