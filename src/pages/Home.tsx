import { GoldenHero } from '../components/GoldenHero';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/PageHeader';
import { useI18n } from '../i18n/I18nProvider';

const HIGHLIGHTS = ['hackathon', 'internship', 'kbtu', 'languages'] as const;

export function Home() {
  const { t, tl } = useI18n();
  return (
    <>
      <GoldenHero />
      <div className="container home-below">
        <Reveal as="section" className="now" aria-labelledby="now-title">
          <SectionTitle id="now-title">{t('home.nowTitle')}</SectionTitle>
          <ol className="now__list">
            {tl('home.now').map((item, i) => (
              <li key={i}>
                <span className="mono now__idx" aria-hidden="true">x<sub>{i + 1}</sub></span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <section aria-labelledby="hl-title">
          <SectionTitle id="hl-title">{t('home.highlightsTitle')}</SectionTitle>
          <ul className="grid grid--4">
            {HIGHLIGHTS.map((id, i) => (
              <Reveal as="li" key={id} className="card card--hl" delay={i * 90}>
                <h3 className="card__title">{t(`home.highlights.${id}.title`)}</h3>
                <p className="card__text">{t(`home.highlights.${id}.text`)}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
