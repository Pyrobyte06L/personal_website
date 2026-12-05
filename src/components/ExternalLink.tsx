import type { ReactNode } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { IconExternal } from './Icons';

/** Link to another site: new tab, rel="noopener noreferrer" (AC-04) and a screen-reader hint. */
export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const { t } = useI18n();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`ext-link ${className}`}>
      {children}
      <IconExternal size={14} />
      <span className="sr-only"> {t('common.newTab')}</span>
    </a>
  );
}
