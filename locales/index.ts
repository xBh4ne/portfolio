import en from "./en.json";
import it from "./it.json";

export const locales = { en, it } as const;

export type Lang = keyof typeof locales;
export type Translations = typeof en;

export const LANGS: readonly Lang[] = ["it", "en"];
export const DEFAULT_LANG: Lang = "it";

export function isLang(value: string): value is Lang {
  return value === "it" || value === "en";
}

export function getDictionary(lang: Lang): Translations {
  return locales[lang] as Translations;
}
