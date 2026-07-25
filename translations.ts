import enLocale from "../locales/en.json";
import faLocale from "../locales/fa.json";
import psLocale from "../locales/ps.json";

export type Language = "en" | "fa" | "ps";

export interface TranslationDictionary {
  [key: string]: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: enLocale as TranslationDictionary,
  fa: faLocale as TranslationDictionary,
  ps: psLocale as TranslationDictionary
};

/**
 * Helper to convert English digits (0-9) to Persian/Pashto digits (۰-۹)
 */
export function toPersianDigits(str: string | number): string {
  if (str === null || str === undefined) return "";
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(str).replace(/[0-9]/g, (w) => persianDigits[parseInt(w, 10)]);
}

/**
 * Format numbers according to current language
 */
export function formatLangNumber(num: number | string, lang?: string): string {
  if (lang === "fa" || lang === "ps") {
    return toPersianDigits(num);
  }
  return String(num);
}

/**
 * Safely get a translation key with dev-mode missing key detection warning
 */
export function getTranslation(key: string, lang?: string, fallback?: string): string {
  const targetLang = (lang as Language) || "en";
  const dict = TRANSLATIONS[targetLang] || TRANSLATIONS.en;
  const value = dict[key];

  if (!value) {
    if (typeof window !== "undefined" && (import.meta as any).env?.DEV) {
      console.warn(`[i18n Warning] Missing translation key: "${key}" for language: "${lang}"`);
    }
    // Fallback to English dictionary if present, else fallback argument or formatted key
    const enValue = TRANSLATIONS.en[key];
    if (enValue) return enValue;
    return fallback || key;
  }

  return value;
}
