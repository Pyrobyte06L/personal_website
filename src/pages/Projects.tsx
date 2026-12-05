import { useEffect } from 'react';
import { ExternalLink } from '../components/ExternalLink';
import { PageHeader, SectionTitle } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { INTERNSHIP, PROJECTS, type Project } from '../data/projects';
import { SITE } from '../data/site';
import { useI18n } from '../i18n/I18nProvider';
import { useRouter } from '../router/Router';

/** Decorative training curve; its steepness differs per project. */
function LossCurve({ k }: { k: number }) {
  const d = `M 2 6 C ${20 + k * 20} ${30 + k * 10}, ${50 + k * 10} 40, 80 42 S 120 46, 138 46`;
  return (
    <svg className="loss" viewBox="0 0 140 50" aria-hidden="true" focusable="false">
      <path d={d} pathLength={1} />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, tl } = useI18n();
  const base = `projects.items.${project.id}`;
  return (
    <Reveal as="article" className="card project" id={project.id} delay={index * 80} aria-labelledby={`${project.id}-title`}>
      <div className="project__head">
        <div>
          <p className="card__label mono">
            {t(`common.status.${project.status}`)} · {project.team ? t('common.team') : t('common.solo')}
          </p>
          <h3 className="card__title card__title--lg" id={`${project.id}-title`}>{t(`${base}.title`)}</h3>
        </div>
        <LossCurve k={project.curve} />
      </div>
      <p className="project__summary">{t(`${base}.summary`)}</p>
      <ul className="bullets">
        {tl(`${base}.bullets`).map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <p className="sr-only">{t('projects.stackLabel')}:</p>
      <ul className="chips" aria-label={t('projects.stackLabel')}>
        {project.stack.map((s) => <li key={s} className="chip chip--mono">{s}</li>)}
      </ul>
      <div className="project__foot">
        {project.course && (
          <span className="muted small">{t('projects.course', { name: t(`subjects.${project.course}.name`) })}</span>
        )}
        <ExternalLink href={project.repo ?? SITE.github}>{t('projects.repoProfile')}</ExternalLink>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const { t, tl } = useI18n();
  const { hash } = useRouter();

  // Links like /en/projects#bank (from the Education page) scroll to the right card.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    el?.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <div className="container">
      <PageHeader kicker={t('projects.kicker')} title={t('projects.title')} intro={t('projects.intro')} />
      <section aria-labelledby="exp-title">
        <SectionTitle id="exp-title">{t('projects.experienceTitle')}</SectionTitle>
        <Reveal as="article" className="card card--feature internship">
          <div className="internship__meta">
            <p className="card__label mono">{t('projects.internship.period')}</p>
            <h3 className="card__title card__title--lg">{t('projects.internship.role')}</h3>
            <p className="muted">{t('projects.internship.company')}</p>
          </div>
          <div>
            <ul className="bullets">
              {tl('projects.internship.bullets').map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <ul className="chips" aria-label={t('projects.stackLabel')}>
              {INTERNSHIP.stack.map((s) => <li key={s} className="chip chip--mono">{s}</li>)}
              {INTERNSHIP.stackKeys.map((k) => <li key={k} className="chip chip--mono">{t(`projects.internship.stack.${k}`)}</li>)}
            </ul>
          </div>
        </Reveal>
      </section>
      <section aria-labelledby="proj-title">
        <SectionTitle id="proj-title">{t('projects.projectsTitle')}</SectionTitle>
        <div className="grid grid--2">
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
