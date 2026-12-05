import { useI18n } from '../i18n/I18nProvider';
import { LANGS, LANG_INFO } from '../i18n/languages';
import { Link, useRouter } from '../router/Router';
import { switchLangPath } from '../router/routes';

/** Four language links; each keeps the current page and changes only the URL prefix (FR-02, AC-01). */
export function LanguageSwitcher({
  variant = 'compact',
  onNavigate,
  label,
}: {
  variant?: 'compact' | 'full';
  onNavigate?: () => void;
  /** distinct landmark name when the switcher appears twice on a page (review R-09) */
  label?: string;
}) {
  const { lang, t } = useI18n();
  const { path } = useRouter();
  return (
    <nav aria-label={label ?? t('common.language')} className={`lang-switch lang-switch--${variant}`}>
      <ul>
        {LANGS.map((code) => {
          const info = LANG_INFO[code];
          const current = code === lang;
          return (
            <li key={code}>
              <Link
                to={switchLangPath(path, code)}
                hrefLang={code}
                lang={code}
                aria-current={current ? 'true' : undefined}
                aria-label={variant === 'compact' ? `${info.short} — ${info.native}` : undefined}
                title={info.native}
                className={current ? 'is-current' : undefined}
                onClick={onNavigate}
              >
                {variant === 'compact' ? info.short : info.native}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
