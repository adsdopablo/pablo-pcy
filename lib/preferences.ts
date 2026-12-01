"use client";
import { LANG_KEY, type Locale, isLocale } from "./i18n";

const ONE_YEAR = 60 * 60 * 24 * 365;

export function readLangPref(): Locale | null {
  try {
    const ls = window.localStorage.getItem(LANG_KEY);
    if (isLocale(ls)) return ls;
  } catch {}
  const m = document.cookie.match(new RegExp(`(?:^|; )${LANG_KEY}=([a-z]{2})`));
  return m && isLocale(m[1]) ? m[1] : null;
}

export function saveLangPref(locale: Locale) {
  try {
    window.localStorage.setItem(LANG_KEY, locale);
  } catch {}
  document.cookie = `${LANG_KEY}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  document.documentElement.setAttribute("data-lang-chosen", "1");
}

/** Build a localized URL keeping every query parameter (UTMs, fbclid…) and the hash. */
export function localizedHref(locale: Locale) {
  if (typeof window === "undefined") return `/${locale}`;
  return `/${locale}${window.location.search}${window.location.hash}`;
}
