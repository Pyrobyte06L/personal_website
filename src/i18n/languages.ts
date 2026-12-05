import { readStorage } from '../lib/storage';

export const LANGS = ['kk', 'ru', 'en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_INFO: Record<Lang, { short: string; native: string }> = {
  kk: { short: 'KK', native: 'Қазақша' },
  ru: { short: 'RU', native: 'Русский' },
  en: { short: 'EN', native: 'English' },
  fr: { short: 'FR', native: 'Français' },
};

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** Saved choice → browser language → English (FR-03). */
export function detectLang(): Lang {
  const saved = readStorage('lang');
  if (isLang(saved)) return saved;
  const browser = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const code of browser) {
    const base = code?.slice(0, 2).toLowerCase();
    if (isLang(base)) return base;
  }
  return DEFAULT_LANG;
}
