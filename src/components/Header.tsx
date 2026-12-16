import { Link, useLocation } from 'react-router';
import { profile } from '../data/profile';
import { useLocale, useUi } from '../i18n/locale';
import { homePath, localizedPaths, sectionPath } from '../i18n/paths';
import { htmlLang } from '../i18n/ui';

const focusLight =
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand';

const navLink = `px-2 py-1 font-mono text-sm font-bold uppercase tracking-wide text-white hover:text-brand ${focusLight}`;

export function Header() {
  const locale = useLocale();
  const text = useUi();
  const { pathname } = useLocation();
  const other = locale === 'pt' ? 'en' : 'pt';
  const switchTo = localizedPaths(pathname)[other];

  return (
    <header className="border-b-4 border-brand bg-ink text-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:border-2 focus:border-ink focus:bg-brand focus:px-3 focus:py-2 focus:font-mono focus:font-bold focus:text-ink"
      >
        {text.skipToContent}
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link to={homePath(locale)} className={`flex items-center gap-3 ${focusLight}`}>
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center bg-brand font-mono text-sm font-black text-ink"
          >
            JB
          </span>
          <span translate="no" className="hidden font-black tracking-tight uppercase sm:inline">
            {profile.name}
          </span>
          <span translate="no" className="sr-only sm:hidden">
            {profile.name}
          </span>
        </Link>
        <nav aria-label={text.mainNav}>
          <ul className="flex items-center gap-1">
            <li>
              <Link to={sectionPath('projects', locale)} className={navLink}>
                {text.projects}
              </Link>
            </li>
            <li>
              <Link to={sectionPath('contact', locale)} className={navLink}>
                {text.contact}
              </Link>
            </li>
            <li className="ml-2">
              <Link
                to={switchTo}
                hrefLang={htmlLang[other]}
                lang={htmlLang[other]}
                aria-label={text.switchLanguage.ariaLabel}
                className={`border-2 border-white px-2 py-0.5 font-mono text-sm font-bold text-white hover:border-brand hover:text-brand ${focusLight}`}
              >
                {text.switchLanguage.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
