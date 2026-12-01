"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Globe2 } from "lucide-react";
import { localeInfo, locales, type Locale } from "@/lib/i18n";
import { localizedHref, saveLangPref } from "@/lib/preferences";
import { track } from "@/lib/analytics";

type Labels = { language: string; changeLanguage: string; current: string };

function useSwitch(current: Locale, source: string, onDone?: () => void) {
  const router = useRouter();
  return (e: React.MouseEvent, l: Locale) => {
    e.preventDefault();
    onDone?.();
    if (l === current) return;
    saveLangPref(l);
    track("language_selection", { selected_language: l, previous_language: current, selection_source: source });
    router.push(localizedHref(l));
  };
}

/** Compact dropdown (header). Preserves all query params (UTMs, fbclid) when switching. */
export function LanguageDropdown({ current, labels }: { current: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const go = useSwitch(current, "header", () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${labels.changeLanguage}: ${localeInfo[current].native}`}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink hover:bg-sand"
      >
        <Globe2 aria-hidden className="size-4 text-olive" />
        <span className="uppercase">{current}</span>
        <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-sand-deep bg-paper py-1.5 shadow-xl" role="list">
          {locales.map((l) => (
            <li key={l}>
              <a
                href={`/${l}`}
                hrefLang={localeInfo[l].htmlLang}
                lang={localeInfo[l].htmlLang}
                aria-current={l === current ? "true" : undefined}
                onClick={(e) => go(e, l)}
                className={`flex min-h-11 items-center justify-between px-4 text-sm hover:bg-sand ${l === current ? "font-bold text-forest" : "text-ink"}`}
              >
                {localeInfo[l].native}
                {l === current && <span className="sr-only">({labels.current})</span>}
                {l === current && <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Inline list (mobile menu + footer). */
export function LanguageList({
  current,
  labels,
  source,
  onNavigate,
  tone = "light",
}: {
  current: Locale;
  labels: Labels;
  source: string;
  onNavigate?: () => void;
  tone?: "light" | "dark";
}) {
  const go = useSwitch(current, source, onNavigate);
  return (
    <nav aria-label={labels.language}>
      <ul className="flex flex-wrap gap-2" role="list">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={`/${l}`}
              hrefLang={localeInfo[l].htmlLang}
              lang={localeInfo[l].htmlLang}
              aria-current={l === current ? "true" : undefined}
              onClick={(e) => go(e, l)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${
                tone === "dark"
                  ? l === current
                    ? "border-white bg-white font-bold text-forest"
                    : "border-white/25 text-white/85 hover:border-white"
                  : l === current
                    ? "border-forest bg-forest font-bold text-white"
                    : "border-sand-deep text-ink hover:border-olive"
              }`}
            >
              {localeInfo[l].native}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
