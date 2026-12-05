import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { goldenTiling } from '../lib/golden';
import { Link } from '../router/Router';
import { pathFor, type PageId } from '../router/routes';
import { IconArrowRight, IconMail } from './Icons';
import { NeuralBackground } from './NeuralBackground';

const W = 1000;
const COUNT = 9;
const { height: H, squares } = goldenTiling(W, COUNT);
const FIB = [89, 55, 34, 21, 13, 8, 5, 3, 2];
const TILES: Array<{ page: PageId; n: string }> = [
  { page: 'projects', n: '§02' },
  { page: 'education', n: '§03' },
  { page: 'activities', n: '§04' },
  { page: 'plans', n: '§05' },
  { page: 'contact', n: '§06' },
];

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

/**
 * Home hero: a golden rectangle (1 : φ) tiled into Fibonacci squares. The biggest square holds the
 * introduction; the next five squares are navigation tiles. Squares appear from the smallest one
 * (1, 1, 2, 3, 5 …) and then the golden spiral draws itself (CSS animations, see home.css).
 */
export function GoldenHero() {
  const { lang, t } = useI18n();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <NeuralBackground />
      <div className="hero__frame">
        <svg className="hero__spiral" viewBox={`0 0 ${W} ${H.toFixed(2)}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          {squares.map((sq, i) => (
            <g key={`sq${i}`} className="fib-square" style={{ ['--order' as string]: COUNT - 1 - i }}>
              <rect x={sq.x} y={sq.y} width={sq.size} height={sq.size} />
              {sq.size > 40 && (
                <text x={sq.x + sq.size - 8} y={sq.y + 18} textAnchor="end">
                  {FIB[i]}
                </text>
              )}
            </g>
          ))}
          {squares.map((sq, i) => (
            <path
              key={`arc${i}`}
              d={sq.arc}
              pathLength={1}
              className={`spiral-arc ${i === 0 ? 'spiral-arc--main' : ''} ${active === i ? 'is-active' : ''}`}
              style={{ ['--order' as string]: COUNT - 1 - i }}
            />
          ))}
        </svg>

        <div className="hero__intro" style={{ width: pct(squares[0].size, W) }}>
          <div className="hero__intro-inner">
            <p className="hero__eq mono" aria-hidden="true">{t('home.eq')}</p>
            <h1 id="hero-title" className="hero__name" tabIndex={-1} data-page-title>
              {t('home.first')}
              <br />
              {t('home.last')}
              <span className="hero__dot" aria-hidden="true">.</span>
            </h1>
            <p className="hero__lead">{t('home.lead')}</p>
            <div className="hero__cta">
              <Link to={pathFor(lang, 'projects')} className="btn btn--solid">
                {t('home.ctaProjects')} <IconArrowRight size={16} />
              </Link>
              <Link to={pathFor(lang, 'contact')} className="btn btn--ghost">
                {t('home.ctaContact')}
              </Link>
            </div>
          </div>
        </div>

        <nav className="hero__tiles" aria-label={t('home.tilesLabel')}>
          <ul>
            {TILES.map((tile, k) => {
              const sq = squares[k + 1];
              const size = sq.size / W;
              return (
                <li
                  key={tile.page}
                  className={`tile tile--${k + 1}`}
                  style={{
                    left: pct(sq.x, W),
                    top: pct(sq.y, H),
                    width: pct(sq.size, W),
                    height: pct(sq.size, H),
                    ['--s' as string]: size,
                  }}
                >
                  <Link
                    to={pathFor(lang, tile.page)}
                    className="tile__link"
                    onMouseEnter={() => setActive(k + 1)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(k + 1)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="tile__num mono" aria-hidden="true">{tile.n}</span>
                    {/* The smallest tile is too small for a word in every language: an icon is shown instead
                        on wide screens, the text stays for screen readers and for the mobile layout. */}
                    {k === 4 && <IconMail className="tile__icon" />}
                    <span className="tile__title">{t(`home.tiles.${tile.page}.title`)}</span>
                    {k === 0 && (
                      <>
                        <span className="tile__sub">{t('home.tiles.projects.sub')}</span>
                        <span className="tile__sub tile__sub--dim">{t('home.tiles.projects.sub2')}</span>
                        <svg className="tile__loss" viewBox="0 0 120 44" aria-hidden="true" focusable="false">
                          <path d="M2 4 C 20 30, 38 36, 60 38 S 100 41, 118 41" pathLength={1} />
                        </svg>
                      </>
                    )}
                    {k === 1 && <span className="tile__sub">{t('home.tiles.education.sub')}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <p className="sr-only">{t('home.spiralNote')}</p>
    </section>
  );
}
