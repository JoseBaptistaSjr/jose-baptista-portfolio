import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { LocaleContext } from '../i18n/locale';
import type { Locale } from '../i18n/ui';
import { Footer } from './Footer';
import { Header } from './Header';

/** Ao navegar, rola até a âncora (`/#contato`) ou volta ao topo. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export function Layout({ locale }: { locale: Locale }) {
  return (
    <LocaleContext value={locale}>
      <div className="flex min-h-screen flex-col bg-paper text-ink">
        <ScrollManager />
        <Header />
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LocaleContext>
  );
}
