import { Link } from 'react-router';
import { profile } from '../data/profile';

const focusLight =
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand';

const navLink = `px-2 py-1 font-mono text-sm font-bold uppercase tracking-wide text-white hover:text-brand ${focusLight}`;

export function Header() {
  return (
    <header className="border-b-4 border-brand bg-ink text-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:border-2 focus:border-ink focus:bg-brand focus:px-3 focus:py-2 focus:font-mono focus:font-bold focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className={`flex items-center gap-3 ${focusLight}`}>
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center bg-brand font-mono text-sm font-black text-ink"
          >
            JB
          </span>
          <span className="font-black tracking-tight uppercase">{profile.name}</span>
        </Link>
        <nav aria-label="Principal">
          <ul className="flex gap-1">
            <li>
              <Link to="/#projetos" className={navLink}>
                Projetos
              </Link>
            </li>
            <li>
              <Link to="/#contato" className={navLink}>
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
