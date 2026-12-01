"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Globe2 } from "lucide-react";
import { localeInfo, locales, matchLocale, type Locale } from "@/lib/i18n";
import { localizedHref, readLangPref, saveLangPref } from "@/lib/preferences";
import { track, trackAcrossNavigation } from "@/lib/analytics";
import { Logo } from "./ui/Logo";

type Props = { mode: "overlay" | "page"; current: Locale | null; suggested?: Locale | null };

/**
 * Mandatory first-visit language choice. Titles are intentionally in English
 * (the visitor has not chosen yet); each language is written in its own language.
 */
export function LanguageGate({ mode, current, suggested: serverSuggested = null }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [suggested, setSuggested] = useState<Locale | null>(serverSuggested ?? current);
  const firstRef = useRef<HTMLAnchorElement | null>(null);

  // Reads browser-only storage after hydration; the server cannot know these values.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const pref = readLangPref();
    if (pref) {
      if (mode === "page") router.replace(localizedHref(pref));
      else setOpen(false);
      return;
    }
    const browser = matchLocale(navigator.languages ?? [navigator.language]);
    if (browser) setSuggested(browser);
  }, [mode, router]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!open || mode !== "overlay") return;
    const html = document.documentElement;
    if (html.hasAttribute("data-lang-chosen")) return;
    html.style.overflow = "hidden";
    firstRef.current?.focus();
    return () => {
      html.style.overflow = "";
    };
  }, [open, mode]);

  if (!open) return null;

  const choose = (e: React.MouseEvent, l: Locale) => {
    e.preventDefault();
    saveLangPref(l);
    (mode === "page" ? trackAcrossNavigation : track)("language_selection", { selected_language: l, suggested_language: suggested ?? "none", selection_source: "first_visit_gate" });
    if (mode === "overlay" && l === current) {
      setOpen(false);
      return;
    }
    router.push(localizedHref(l));
  };

  const ordered = suggested ? [suggested, ...locales.filter((l) => l !== suggested)] : [...locales];

  return (
    <div
      id="lang-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-gate-title"
      className={
        mode === "overlay"
          ? "fixed inset-0 z-[90] flex items-end justify-center bg-forest-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          : "flex min-h-dvh items-center justify-center bg-sand p-4 grain"
      }
    >
      <div className="w-full max-w-lg rounded-t-[2rem] bg-paper px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-7 shadow-2xl sm:rounded-[2rem] sm:px-9 sm:pb-9">
        <div className="flex items-center justify-between gap-4">
          <Logo className="text-forest" />
          <Globe2 aria-hidden className="size-5 text-olive" />
        </div>
        <h1 id="lang-gate-title" className="mt-6 text-2xl font-extrabold leading-tight text-forest sm:text-3xl">
          Welcome! Choose your language.
        </h1>
        <p className="mt-2 font-serif text-lg italic text-muted">Different languages, one world. Let&apos;s connect.</p>
        <ul className="mt-6 grid gap-2.5" role="list">
          {ordered.map((l, i) => {
            const isSuggested = l === suggested;
            return (
              <li key={l}>
                <a
                  ref={i === 0 ? firstRef : undefined}
                  href={`/${l}`}
                  lang={localeInfo[l].htmlLang}
                  hrefLang={localeInfo[l].htmlLang}
                  onClick={(e) => choose(e, l)}
                  data-language={l}
                  className={`group flex min-h-14 items-center justify-between rounded-2xl border px-5 py-3 transition-colors ${
                    isSuggested
                      ? "border-forest bg-forest text-white hover:bg-forest-deep"
                      : "border-sand-deep bg-white text-ink hover:border-olive hover:bg-sand"
                  }`}
                >
                  <span className="flex flex-col">
                    <span className="font-display text-lg font-bold">{localeInfo[l].native}</span>
                    {l !== "en" && (
                      <span className={`text-xs ${isSuggested ? "text-white/75" : "text-muted"}`} lang="en">
                        {localeInfo[l].english}
                      </span>
                    )}
                  </span>
                  {isSuggested ? (
                    <Check aria-label="Suggested" className="size-5" />
                  ) : (
                    <span aria-hidden className="text-olive transition-transform group-hover:translate-x-0.5">→</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
