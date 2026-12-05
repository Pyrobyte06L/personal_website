const QUERY = '(prefers-reduced-motion: reduce)';

/** true when the operating system asks for reduced motion (NFR-02, AC-10). */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.(QUERY).matches === true;
}
