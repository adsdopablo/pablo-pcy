import type { Locale } from "@/lib/i18n";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";
import { pt } from "./pt";

const dictionaries: Record<Locale, Dictionary> = { en, es, fr, de, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
