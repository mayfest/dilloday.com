import type { ReactNode } from 'react';

interface TermsSectionProps {
  id: string;
  title: string;
  aliases?: string[];
  children: ReactNode;
}

export default function TermsSection({
  id,
  title,
  aliases = [],
  children,
}: TermsSectionProps) {
  return (
    <details>
      <summary>
        <h2>{title}</h2>
      </summary>
      {/* Fragment navigation to content opens the enclosing disclosure. */}
      <div id={id}>
        <span id={`terms/${id}`} />
        {aliases.map((alias) => (
          <span key={alias} id={alias}>
            <span id={`terms/${alias}`} />
          </span>
        ))}
        {children}
      </div>
    </details>
  );
}
