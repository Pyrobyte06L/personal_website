import { SITE } from '../data/site';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { pathFor } from '../router/routes';
import { ExternalLink } from './ExternalLink';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const { lang, t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__rights">{t('common.footer.rights', { year: 2026 })}</p>
          <p className="site-footer__built">{t('common.footer.built')}</p>
        </div>
        <ul className="site-footer__links">
          <li><ExternalLink href={SITE.github}>GitHub</ExternalLink></li>
          <li><ExternalLink href={SITE.linkedin}>LinkedIn</ExternalLink></li>
          <li><Link to={pathFor(lang, 'privacy')}>{t('common.footer.privacy')}</Link></li>
        </ul>
        <LanguageSwitcher label={t('common.languageFooter')} />
      </div>
    </footer>
  );
}
