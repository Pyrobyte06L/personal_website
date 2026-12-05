import { PageHeader } from '../components/PageHeader';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { NAV_PAGES, pathFor } from '../router/routes';

/** Localized 404 page with links to every main page (FR-12, AC-13). */
export function NotFound() {
  const { lang, t } = useI18n();
  return (
    <div className="container container--narrow not-found">
      <PageHeader kicker={t('notFound.code')} title={t('notFound.title')} intro={t('notFound.text')} />
      <ul className="chips">
        {NAV_PAGES.map((id) => (
          <li key={id}>
            <Link className="chip chip--link" to={pathFor(lang, id)}>{t(`common.nav.${id}`)}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
