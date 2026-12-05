/**
 * Learning portfolio (source: official transcript and working curriculum; grades intentionally omitted).
 * Names and descriptions are in the locale files under subjects.<id>.
 */
export type Term = 'y1f' | 'y1s' | 'y2f' | 'y2s' | 'y3f' | 'y3s' | 'y4';

export interface Subject {
  id: string;
  term: Term;
  status: 'completed' | 'inProgress' | 'planned';
  /** core subjects get a description card, general ones are listed by name */
  core: boolean;
  /** the official course title is English in every language → rendered with lang="en" (WCAG 3.1.2, review R-08) */
  officialEn?: boolean;
  project?: 'studyhub' | 'bank' | 'signtext' | 'university';
}

export const SUBJECTS: Subject[] = [
  // Year 1 — Fall 2024
  { id: 'pp1', term: 'y1f', status: 'completed', core: true, officialEn: true },
  { id: 'calc1', term: 'y1f', status: 'completed', core: true, officialEn: true },
  { id: 'linalg', term: 'y1f', status: 'completed', core: true, officialEn: true },
  { id: 'ict', term: 'y1f', status: 'completed', core: true },
  { id: 'english', term: 'y1f', status: 'completed', core: false },
  { id: 'sociopolitical', term: 'y1f', status: 'completed', core: false },
  // Year 1 — Spring 2025
  { id: 'pp2', term: 'y1s', status: 'completed', core: true, officialEn: true },
  { id: 'calc2', term: 'y1s', status: 'completed', core: true, officialEn: true },
  { id: 'discrete', term: 'y1s', status: 'completed', core: true, officialEn: true },
  { id: 'history', term: 'y1s', status: 'completed', core: false },
  // Year 2 — Fall 2025
  { id: 'algo', term: 'y2f', status: 'completed', core: true, officialEn: true },
  { id: 'db', term: 'y2f', status: 'completed', core: true, officialEn: true },
  { id: 'stats', term: 'y2f', status: 'completed', core: true, officialEn: true },
  { id: 'physics', term: 'y2f', status: 'completed', core: true, officialEn: true },
  { id: 'kazakh', term: 'y2f', status: 'completed', core: false },
  { id: 'pe', term: 'y2f', status: 'completed', core: false },
  // Year 2 — Spring 2026
  { id: 'introml', term: 'y2s', status: 'completed', core: true, officialEn: true, project: 'bank' },
  { id: 'oop', term: 'y2s', status: 'completed', core: true, officialEn: true, project: 'university' },
  { id: 'os', term: 'y2s', status: 'completed', core: true, officialEn: true },
  { id: 'webdev', term: 'y2s', status: 'completed', core: true, officialEn: true, project: 'studyhub' },
  // Year 3 — Fall 2026 (current)
  { id: 'se', term: 'y3f', status: 'inProgress', core: true, officialEn: true },
  { id: 'ml', term: 'y3f', status: 'inProgress', core: true, officialEn: true },
  { id: 'arch', term: 'y3f', status: 'inProgress', core: true, officialEn: true },
  { id: 'diffeq', term: 'y3f', status: 'inProgress', core: true },
  { id: 'ee', term: 'y3f', status: 'inProgress', core: true, officialEn: true },
  { id: 'philosophy', term: 'y3f', status: 'inProgress', core: false },
  // Planned (working curriculum)
  { id: 'networks', term: 'y3s', status: 'planned', core: true, officialEn: true },
  { id: 'electronics', term: 'y3s', status: 'planned', core: true, officialEn: true },
  { id: 'cyber', term: 'y4', status: 'planned', core: true, officialEn: true },
  { id: 'iot', term: 'y4', status: 'planned', core: true, officialEn: true },
  { id: 'internship', term: 'y4', status: 'planned', core: true },
  { id: 'prediploma', term: 'y4', status: 'planned', core: true },
  { id: 'diploma', term: 'y4', status: 'planned', core: true },
];

export const TERMS: Term[] = ['y1f', 'y1s', 'y2f', 'y2s', 'y3f', 'y3s', 'y4'];
