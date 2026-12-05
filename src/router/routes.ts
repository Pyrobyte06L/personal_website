import { isLang, type Lang } from '../i18n/languages';

/** Page identifiers; the order is the navigation order (01 … 06). */
export const NAV_PAGES = ['home', 'projects', 'education', 'activities', 'plans', 'contact'] as const;
export type PageId = (typeof NAV_PAGES)[number] | 'privacy' | 'notFound';

type Slug = 'projects' | 'education' | 'activities' | 'plans' | 'contact' | 'privacy';
const SLUGS: Record<Slug, PageId> = {
  projects: 'projects',
  education: 'education',
  activities: 'activities',
  plans: 'plans',
  contact: 'contact',
  privacy: 'privacy',
};

/** Own-property check: plain objects inherit keys such as "constructor" (review finding R-03). */
function slugToPage(segment: string): PageId | undefined {
  return Object.prototype.hasOwnProperty.call(SLUGS, segment) ? SLUGS[segment as Slug] : undefined;
}

export type ParsedPath =
  | { kind: 'root' }
  | { kind: 'page'; lang: Lang; page: PageId }
  | { kind: 'noLang'; firstSegment: string; isKnownPage: boolean };

export function parsePath(pathname: string): ParsedPath {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return { kind: 'root' };
  const [first, second, ...rest] = segments;
  if (!isLang(first)) return { kind: 'noLang', firstSegment: first, isKnownPage: slugToPage(first) !== undefined };
  if (!second) return { kind: 'page', lang: first, page: 'home' };
  const page = rest.length === 0 ? slugToPage(second) : undefined;
  return { kind: 'page', lang: first, page: page ?? 'notFound' };
}

export function pathFor(lang: Lang, page: PageId): string {
  if (page === 'home' || page === 'notFound') return `/${lang}/`;
  return `/${lang}/${page}`;
}

/** Same page in another language: only the language prefix changes (FR-02, AC-01). */
export function switchLangPath(pathname: string, lang: Lang): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isLang(segments[0])) segments[0] = lang;
  else segments.unshift(lang);
  const path = `/${segments.join('/')}`;
  return segments.length === 1 ? `${path}/` : path;
}
