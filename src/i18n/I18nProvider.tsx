import { createContext, useContext, useMemo, type ReactNode } from 'react';
import en from '../locales/en.json';
import ru from '../locales/ru.json';
import kk from '../locales/kk.json';
import fr from '../locales/fr.json';
import type { Lang } from './languages';

type Dict = Record<string, unknown>;
const DICTS: Record<Lang, Dict> = { en, ru, kk, fr };

function lookup(dict: Dict, key: string): unknown {
  return key.split('.').reduce<unknown>(
    (node, part) => (node && typeof node === 'object' ? (node as Dict)[part] : undefined),
    dict,
  );
}

export interface I18n {
  lang: Lang;
  /** Translated string; falls back to English, then to the key itself. Supports {name} placeholders. */
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** Translated list of strings (e.g. bullet points). */
  tl: (key: string) => string[];
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<I18n>(() => {
    const get = (key: string) => {
      const own = lookup(DICTS[lang], key);
      return own !== undefined ? own : lookup(DICTS.en, key);
    };
    return {
      lang,
      t: (key, vars) => {
        const raw = get(key);
        if (typeof raw !== 'string') {
          if (import.meta.env.DEV) console.warn(`[i18n] missing string: ${key}`);
          return key;
        }
        return vars ? raw.replace(/\{(\w+)\}/g, (m, name: string) => String(vars[name] ?? m)) : raw;
      },
      tl: (key) => {
        const raw = get(key);
        return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
      },
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
