import { useRef, useState, type KeyboardEvent } from 'react';
import { JourneyPlot } from '../components/JourneyPlot';
import { PageHeader, SectionTitle } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SUBJECTS, TERMS, type Subject } from '../data/subjects';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { pathFor } from '../router/routes';

const TABS = ['completed', 'inProgress', 'planned'] as const;
type Tab = (typeof TABS)[number];

function SubjectCard({ subject }: { subject: Subject }) {
  const { lang, t } = useI18n();
  return (
    <li className="card subject">
      <h4 className="subject__name" lang={subject.officialEn && lang !== 'en' ? 'en' : undefined}>
        {t(`subjects.${subject.id}.name`)}
      </h4>
      <p className="card__text">{t(`subjects.${subject.id}.desc`)}</p>
      {subject.project && (
        <p className="subject__related">
          <span className="mono">{t('education.portfolio.related')}:</span>{' '}
          <Link to={`${pathFor(lang, 'projects')}#${subject.project}`}>{t(`projects.items.${subject.project}.title`)}</Link>
        </p>
      )}
    </li>
  );
}

function Portfolio() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>('completed');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;
    else return;
    event.preventDefault();
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  const terms = TERMS.filter((term) => SUBJECTS.some((s) => s.term === term && s.status === tab));
  const general = SUBJECTS.filter((s) => s.status === tab && !s.core);

  return (
    <section aria-labelledby="portfolio-title" className="portfolio">
      <SectionTitle id="portfolio-title">{t('education.portfolio.title')}</SectionTitle>
      <p className="muted">{t('education.portfolio.intro')}</p>
      <div role="tablist" aria-label={t('education.portfolio.tablistLabel')} className="tabs">
        {TABS.map((id, i) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            className="tabs__tab"
            onClick={() => setTab(id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {t(`common.status.${id}`)}
            <span className="tabs__count mono">{SUBJECTS.filter((s) => s.status === id).length}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="tabs__panel" key={tab}>
        {terms.map((term) => {
          const core = SUBJECTS.filter((s) => s.term === term && s.status === tab && s.core);
          if (core.length === 0) return null;
          return (
            <div key={term} className="term">
              <h3 className="term__title mono">{t(`education.portfolio.terms.${term}`)}</h3>
              <ul className="grid grid--3">
                {core.map((s) => <SubjectCard key={s.id} subject={s} />)}
              </ul>
            </div>
          );
        })}
        {general.length > 0 && (
          <div className="term">
            <h3 className="term__title mono">{t('education.portfolio.general')}</h3>
            <ul className="chips">
              {general.map((s) => <li key={s.id} className="chip">{t(`subjects.${s.id}.name`)}</li>)}
            </ul>
          </div>
        )}
        {tab !== 'completed' && <p className="muted small">{t('education.portfolio.electives')}</p>}
      </div>
    </section>
  );
}

export function Education() {
  const { t } = useI18n();
  return (
    <div className="container">
      <PageHeader kicker={t('education.kicker')} title={t('education.title')} intro={t('education.intro')} />
      <div className="grid grid--2 edu-cards">
        {(['kbtu', 'highschool'] as const).map((id, i) => (
          <Reveal as="article" key={id} className="card edu-card" delay={i * 100}>
            <p className="card__label mono">{t(`education.${id}.label`)}</p>
            <h2 className="card__title card__title--lg">{t(`education.${id}.name`)}</h2>
            <ul className="facts">
              {(id === 'kbtu' ? ['school', 'major', 'years', 'city'] : ['profile', 'years', 'city']).map((k) => (
                <li key={k}>{t(`education.${id}.${k}`)}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal as="section" aria-labelledby="plot-title" className="plot-section">
        <SectionTitle id="plot-title">{t('education.plot.title')}</SectionTitle>
        <JourneyPlot />
      </Reveal>
      <Portfolio />
    </div>
  );
}
