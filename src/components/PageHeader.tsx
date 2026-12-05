import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

/** Page title block: section number (§0n), h1 and an introduction. */
export function PageHeader({ kicker, title, intro, children }: { kicker: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <Reveal as="header" className="page-header">
      <p className="kicker mono" aria-hidden="true">{kicker}</p>
      <h1 className="page-title" tabIndex={-1} data-page-title>
        {title}
      </h1>
      {intro && <p className="page-intro">{intro}</p>}
      {children}
    </Reveal>
  );
}

export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 className="section-title" id={id}>
      <span className="section-title__rule" aria-hidden="true" />
      {children}
    </h2>
  );
}
