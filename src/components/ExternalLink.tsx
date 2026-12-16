import type { ReactNode } from 'react';
import { useUi } from '../i18n/locale';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Link que abre em nova aba, avisando leitores de tela. */
export function ExternalLink({ href, className, children }: Props) {
  const text = useUi();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {text.opensInNewTab}</span>
    </a>
  );
}
