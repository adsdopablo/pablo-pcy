"use client";
import { useEffect, useState } from "react";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, type ConsentState } from "@/lib/consent";
import type { Dictionary } from "@/dictionaries/en";

export function ConsentBanner({ t }: { t: Dictionary["consent"] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    if (!readConsent()) setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (visible) html.setAttribute("data-consent-open", "1");
    else html.removeAttribute("data-consent-open");
  }, [visible]);

  if (!visible) return null;
  const choose = (s: ConsentState) => {
    saveConsent(s);
    setVisible(false);
  };
  return (
    <section
      aria-label={t.label}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-2xl border border-sand-deep bg-paper/95 p-4 shadow-xl backdrop-blur sm:inset-x-6 sm:bottom-6 sm:p-5"
    >
      <p className="text-sm leading-relaxed text-ink">{t.text}</p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 rounded-full border border-ink/20 px-5 text-sm font-semibold text-ink hover:bg-sand"
        >
          {t.reject}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 rounded-full bg-forest px-5 text-sm font-semibold text-white hover:bg-forest-deep"
        >
          {t.accept}
        </button>
      </div>
    </section>
  );
}
