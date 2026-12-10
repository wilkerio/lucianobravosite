import type { ReactNode } from 'react';

/** Sobretítulo numerado + título + texto de apoio. */
export function Heading({ n, eyebrow, children, lead }: { n?: string; eyebrow: string; children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="heading reveal">
      <p className="eyebrow">{n && <span>{n}</span>}{eyebrow}</p>
      <h2>{children}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}
