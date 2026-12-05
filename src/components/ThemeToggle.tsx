import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { writeStorage } from '../lib/storage';
import { IconMoon, IconSun } from './Icons';

type Theme = 'dark' | 'light';

function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

/** Dark is the default; the visitor's choice is remembered (FR-13). */
export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme>(currentTheme);

  // Several toggles can be on screen (header + mobile menu): keep them in sync (review R-07).
  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    window.addEventListener('themechange', sync);
    return () => window.removeEventListener('themechange', sync);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'; // read the DOM, not possibly stale state
    document.documentElement.setAttribute('data-theme', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b1020' : '#f6f2e9');
    writeStorage('theme', next);
    setTheme(next);
    window.dispatchEvent(new CustomEvent('themechange'));
  };

  const label = theme === 'dark' ? t('common.theme.toLight') : t('common.theme.toDark');
  return (
    <button type="button" className={`icon-btn ${withLabel ? 'icon-btn--label' : ''}`} onClick={toggle} aria-label={withLabel ? undefined : label} title={label}>
      {theme === 'dark' ? <IconSun /> : <IconMoon />}
      {withLabel && <span>{label}</span>}
    </button>
  );
}
