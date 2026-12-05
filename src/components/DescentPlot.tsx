import { useEffect, useRef } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { prefersReducedMotion } from '../lib/motion';

const STEPS = ['now', 'next', 'goal'] as const;
// Loss curve from the top-left down to the minimum on the right.
const PATH = 'M 30 40 C 160 40, 210 190, 330 205 S 520 250, 620 262 S 740 268, 770 268';
const POINTS: Record<(typeof STEPS)[number], [number, number]> = {
  now: [118, 64],
  next: [400, 226],
  goal: [770, 268],
};

/** "Gradient descent toward my goals": a ball rolls down the loss curve when the figure is visible. */
export function DescentPlot() {
  const { t } = useI18n();
  const figureRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    const path = pathRef.current;
    const ball = ballRef.current;
    if (!figure || !path || !ball) return;
    const length = path.getTotalLength();
    const place = (progress: number) => {
      const p = path.getPointAtLength(length * progress);
      ball.setAttribute('cx', p.x.toFixed(1));
      ball.setAttribute('cy', p.y.toFixed(1));
    };
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      place(1);
      return;
    }
    place(0);
    let raf = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 2600;
      const frame = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        place(k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); // ease-in-out
        if (k < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }, { threshold: 0.4 });
    observer.observe(figure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <figure className="descent" ref={figureRef}>
      <svg viewBox="0 0 800 320" className="descent__svg" aria-hidden="true" focusable="false">
        <text x="30" y="24" className="axis-label">L(θ)</text>
        <line x1="30" y1="292" x2="790" y2="292" className="axis" />
        <path ref={pathRef} d={PATH} className="descent__curve" />
        {STEPS.map((id) => (
          <g key={id} className="descent__step">
            <circle cx={POINTS[id][0]} cy={POINTS[id][1]} r="6" />
            <text x={POINTS[id][0]} y={POINTS[id][1] - 18} textAnchor={id === 'goal' ? 'end' : 'middle'} className="descent__label">
              {t(`plans.steps.${id}.label`)}
            </text>
          </g>
        ))}
        <circle ref={ballRef} r="9" cx="30" cy="40" className="descent__ball" />
      </svg>
      <figcaption className="sr-only">{t('plans.curveLabel')}</figcaption>
    </figure>
  );
}
