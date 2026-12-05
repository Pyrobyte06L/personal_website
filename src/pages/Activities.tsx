import type { ComponentType } from 'react';
import { EmbeddingPlot } from '../components/EmbeddingPlot';
import { IconChess, IconDumbbell, IconGamepad, IconGlove, IconGuitar, IconMountain } from '../components/Icons';
import { PageHeader, SectionTitle } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useI18n } from '../i18n/I18nProvider';

const ACHIEVEMENTS = ['hackathon', 'kbtuopen', 'olympiad', 'robotics', 'alliance'] as const;
const HOBBIES: Array<[string, ComponentType<{ size?: number }>]> = [
  ['gym', IconDumbbell],
  ['boxing', IconGlove],
  ['chess', IconChess],
  ['games', IconGamepad],
  ['guitar', IconGuitar],
  ['mountains', IconMountain],
];

export function Activities() {
  const { t } = useI18n();
  return (
    <div className="container">
      <PageHeader kicker={t('activities.kicker')} title={t('activities.title')} intro={t('activities.intro')} />

      <section aria-labelledby="ach-title">
        <SectionTitle id="ach-title">{t('activities.achievementsTitle')}</SectionTitle>
        <ol className="achievements">
          {ACHIEVEMENTS.map((id, i) => (
            <Reveal as="li" key={id} className="achievement" delay={i * 70}>
              <span className="achievement__n mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="card__title">{t(`activities.achievements.${id}.title`)}</h3>
                <p className="card__label mono">{t(`activities.achievements.${id}.meta`)}</p>
                <p className="card__text">{t(`activities.achievements.${id}.text`)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <div className="grid grid--2 activities-split">
        <section aria-labelledby="club-title">
          <SectionTitle id="club-title">{t('activities.clubTitle')}</SectionTitle>
          <Reveal as="article" className="card club">
            <IconMountain size={36} />
            <h3 className="card__title card__title--lg">{t('activities.club.name')}</h3>
            <p className="card__text">{t('activities.club.text')}</p>
          </Reveal>
        </section>
        <section aria-labelledby="hob-title">
          <SectionTitle id="hob-title">{t('activities.hobbiesTitle')}</SectionTitle>
          <ul className="hobbies">
            {HOBBIES.map(([id, Icon], i) => (
              <Reveal as="li" key={id} className="hobby" delay={i * 60}>
                <Icon size={22} />
                <span>{t(`activities.hobbies.${id}`)}</span>
              </Reveal>
            ))}
          </ul>
          <p className="muted small">{t('activities.earlier')}</p>
        </section>
      </div>

      <Reveal as="section" aria-labelledby="skills-title">
        <SectionTitle id="skills-title">{t('activities.skillsTitle')}</SectionTitle>
        <EmbeddingPlot />
      </Reveal>
    </div>
  );
}
