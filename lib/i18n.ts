export const locales = ["en", "es", "fr", "de", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LANG_KEY = "rwf_lang";

/** Names are always written in their own language (no flags). */
export const localeInfo: Record<Locale, { native: string; english: string; htmlLang: string; og: string }> = {
  en: { native: "English", english: "English", htmlLang: "en", og: "en_US" },
  es: { native: "Español", english: "Spanish", htmlLang: "es", og: "es_ES" },
  fr: { native: "Français", english: "French", htmlLang: "fr", og: "fr_FR" },
  de: { native: "Deutsch", english: "German", htmlLang: "de", og: "de_DE" },
  pt: { native: "Português", english: "Portuguese (Brazil)", htmlLang: "pt-BR", og: "pt_BR" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** Pick the most likely locale from a list like navigator.languages or Accept-Language. */
export function matchLocale(candidates: readonly string[]): Locale | null {
  for (const c of candidates) {
    const base = c.trim().toLowerCase().split(/[-_;]/)[0];
    if (isLocale(base)) return base;
  }
  return null;
}

export function parseAcceptLanguage(header: string | null): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag, q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .map((x) => x.tag);
}

/** Replace {placeholders} in a string. */
export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}
