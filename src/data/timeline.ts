/** Points of the education "journey" plot. t is a decimal year; the curve is illustrative, not a metric. */
export interface JourneyPoint {
  id: 'school' | 'kbtu' | 'internship' | 'now' | 'graduation';
  t: number;
  future?: boolean;
}

export const JOURNEY: JourneyPoint[] = [
  { id: 'school', t: 2024.45 },
  { id: 'kbtu', t: 2024.67 },
  { id: 'internship', t: 2026.0 },
  { id: 'now', t: 2026.93 },
  { id: 'graduation', t: 2028.45, future: true },
];
