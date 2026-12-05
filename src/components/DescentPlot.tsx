import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { prefersReducedMotion } from '../lib/motion';

const STEPS = ['now', 'next', 'goal'] as const;
type Step = (typeof STEPS)[number];
// Loss curve from the top-left down to the minimum on the right.
const PATH = 'M 30 40 C 160 40, 210 190, 330 205 S 520 250, 620 262 S 740 268, 770 268';
/** Where each step sits along the curve (fraction of its length). */
const AT: Record<Step, number> = { now: 0.1, next: 0.5, goal: 1 };

/** "Gradient descent toward my goals": a ball rolls down the loss curve when the figure is visible. */
export function DescentPlot() {
  const { t } = useI18n();
  const figureRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);
  const [points, setPoints] = useState<Record<Step, { x: number; y: number }> | null>(null);

  // Markers are computed from the real curve, so they always lie exactly on it.
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const at = (k: number) => {
      const p = path.getPointAtLength(length * k);
      return { x: p.x, y: p.y };
    };
    setPoints({ now: at(AT.now), next: at(AT.next), goal: at(AT.goal) });
  }, []);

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
        {points &&
          STEPS.map((id) => (
            <g key={id} className="descent__step">
              <circle cx={points[id].x} cy={points[id].y} r="6" />
              <text
                x={points[id].x}
                y={points[id].y - 18}
                textAnchor={id === 'goal' ? 'end' : 'middle'}
                className="descent__label"
              >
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
