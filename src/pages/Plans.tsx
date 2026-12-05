import { DescentPlot } from '../components/DescentPlot';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useI18n } from '../i18n/I18nProvider';

const STEPS = ['now', 'next', 'goal'] as const;

export function Plans() {
  const { t } = useI18n();
  return (
    <div className="container">
      <PageHeader kicker={t('plans.kicker')} title={t('plans.title')} intro={t('plans.intro')} />
      <Reveal>
        <DescentPlot />
      </Reveal>
      <ol className="grid grid--3 steps">
        {STEPS.map((id, i) => (
          <Reveal as="li" key={id} className="card step" delay={i * 120}>
            <p className="card__label mono">θ<sub>{i}</sub> · {t(`plans.steps.${id}.label`)}</p>
            <h2 className="card__title card__title--lg">{t(`plans.steps.${id}.title`)}</h2>
            <p className="card__text">{t(`plans.steps.${id}.text`)}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
