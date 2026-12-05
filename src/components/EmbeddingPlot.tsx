import { useMemo, useState } from 'react';
import { SKILL_CLUSTERS } from '../data/skills';
import { useI18n } from '../i18n/I18nProvider';
import { seededRandom } from '../lib/golden';

/**
 * Skills as points in a 2-D "embedding space". Points of one cluster are spread around the cluster
 * centre on a golden-angle spiral; hovering or focusing a cluster label highlights it.
 * A plain list is provided for screen readers.
 */
export function EmbeddingPlot() {
  const { t } = useI18n();
  // hovered/focused = temporary highlight; pinned = toggled by click (the only state in aria-pressed, review R-10)
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const active = pinned ?? hovered;

  const points = useMemo(() => {
    const random = seededRandom(42);
    const golden = Math.PI * (3 - Math.sqrt(5));
    return SKILL_CLUSTERS.flatMap((c) =>
      c.skills.map((skill, i) => {
        const r = 4.2 * Math.sqrt(i + 0.6);
        const a = i * golden + random() * 0.4;
        return { skill, cluster: c.id, x: c.center[0] + r * Math.cos(a) * 1.35, y: c.center[1] + r * Math.sin(a), delay: random() * 4 };
      }),
    );
  }, []);

  return (
    <figure className="embedding">
      <div className="embedding__plot" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="embedding__grid">
          {[20, 40, 60, 80].map((v) => (
            <g key={v}>
              <line x1={v} y1={0} x2={v} y2={100} />
              <line x1={0} y1={v} x2={100} y2={v} />
            </g>
          ))}
        </svg>
        {points.map((p) => (
          <span
            key={p.skill}
            className={`emb-point emb-point--${p.cluster} ${active && active !== p.cluster ? 'is-dim' : ''} ${active === p.cluster ? 'is-active' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${-p.delay}s` }}
          >
            <span className="emb-point__dot" />
            <span className="emb-point__label">{p.skill}</span>
          </span>
        ))}
        <span className="emb-axis emb-axis--x mono">z₁</span>
        <span className="emb-axis emb-axis--y mono">z₂</span>
      </div>
      <ul className="embedding__legend">
        {SKILL_CLUSTERS.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className={`legend-btn legend-btn--${c.id}`}
              aria-pressed={pinned === c.id}
              onMouseEnter={() => setHovered(c.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(c.id)}
              onBlur={() => setHovered(null)}
              onClick={() => setPinned(pinned === c.id ? null : c.id)}
            >
              <span className="legend-btn__dot" aria-hidden="true" />
              {t(`activities.clusters.${c.id}`)}
              <span className="sr-only">: {c.skills.join(', ')}</span>
            </button>
          </li>
        ))}
      </ul>
      <figcaption className="muted small">{t('activities.skillsIntro')}</figcaption>
    </figure>
  );
}
