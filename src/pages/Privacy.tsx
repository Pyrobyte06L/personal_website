import { PageHeader } from '../components/PageHeader';
import { useI18n } from '../i18n/I18nProvider';

const SECTIONS = ['who', 'collect', 'purpose', 'storage', 'local', 'rights'] as const;

export function Privacy() {
  const { t } = useI18n();
  return (
    <div className="container container--narrow">
      <PageHeader kicker={t('privacy.kicker')} title={t('privacy.title')} intro={t('privacy.updated')} />
      {SECTIONS.map((id) => (
        <section key={id} className="prose" aria-labelledby={`pv-${id}`}>
          <h2 id={`pv-${id}`}>{t(`privacy.sections.${id}.title`)}</h2>
          <p>{t(`privacy.sections.${id}.text`)}</p>
        </section>
      ))}
    </div>
  );
}
