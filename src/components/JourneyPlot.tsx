import { JOURNEY, type JourneyPoint } from '../data/timeline';
import { useI18n } from '../i18n/I18nProvider';

const VB_W = 800;
const VB_H = 340; // extra room below the axis so the axis label (incl. letters like р, p) is not cut off
const T0 = 2023.85;
const T1 = 2028.9;
const X0 = 70;
const X1 = 770;
const Y0 = 280; // bottom
const Y1 = 40; // top

const x = (t: number) => X0 + ((t - T0) / (T1 - T0)) * (X1 - X0);
/** Illustrative learning curve: grows fast at first, then keeps rising more slowly. */
const f = (t: number) => 1 - Math.exp(-(t - T0) * 0.62);
const y = (t: number) => Y0 - f(t) * (Y0 - Y1) * 0.95;

function curve(from: number, to: number, steps = 60): string {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = from + ((to - from) * i) / steps;
    d += `${i === 0 ? 'M' : 'L'} ${x(t).toFixed(1)} ${y(t).toFixed(1)} `;
  }
  return d.trim();
}

const NOW = JOURNEY.find((p) => p.id === 'now')!.t;
const LABEL_POS: Record<JourneyPoint['id'], { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  school: { dx: 10, dy: 26, anchor: 'start' },
  kbtu: { dx: -8, dy: -14, anchor: 'end' },
  internship: { dx: -8, dy: -14, anchor: 'end' },
  now: { dx: 10, dy: 26, anchor: 'start' },
  graduation: { dx: 0, dy: -16, anchor: 'end' },
};

/** Education timeline drawn as a plotted function f(t); the line draws itself when revealed. */
export function JourneyPlot() {
  const { t } = useI18n();
  return (
    <figure className="journey">
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="journey__svg" aria-hidden="true" focusable="false">
        {/* axes */}
        <line x1={X0} y1={Y0} x2={X1 + 10} y2={Y0} className="axis" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 20} className="axis" />
        <text x={X0 - 12} y={Y1 - 22} className="axis-label" textAnchor="end">f(t)</text>
        <text x={X1 + 10} y={Y0 + 44} className="axis-label" textAnchor="end">{t('education.plot.axis')} →</text>
        {[2024, 2025, 2026, 2027, 2028].map((year) => (
          <g key={year}>
            <line x1={x(year)} y1={Y0} x2={x(year)} y2={Y0 + 6} className="axis" />
            <text x={x(year)} y={Y0 + 22} className="tick" textAnchor="middle">{year}</text>
          </g>
        ))}
        {/* curve: solid up to now, dashed in the future */}
        <path d={curve(T0 + 0.2, NOW)} className="journey__line" pathLength={1} />
        <path d={curve(NOW, T1 - 0.2)} className="journey__line journey__line--future" />
        {JOURNEY.map((p, i) => {
          const pos = LABEL_POS[p.id];
          return (
            <g key={p.id} className="journey__point" style={{ ['--i' as string]: i }}>
              <circle cx={x(p.t)} cy={y(p.t)} r={p.id === 'now' ? 7 : 5} className={p.id === 'now' ? 'is-now' : p.future ? 'is-future' : ''} />
              <text x={x(p.t) + pos.dx} y={y(p.t) + pos.dy} textAnchor={pos.anchor} className="journey__label">
                {t(`education.plot.points.${p.id}`)}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="journey__legend">
        {JOURNEY.map((p) => (
          <li key={p.id} className={p.future ? 'is-future' : undefined}>
            <span className="mono">{p.id === 'graduation' ? '2028' : Math.floor(p.t)}</span> {t(`education.plot.points.${p.id}`)}
          </li>
        ))}
      </ol>
      <figcaption className="muted small">{t('education.plot.caption')}</figcaption>
    </figure>
  );
}
