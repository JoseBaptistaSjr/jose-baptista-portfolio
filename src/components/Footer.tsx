import { profile } from '../data/profile';
import { useUi } from '../i18n/locale';
import { label } from './styles';

export function Footer() {
  const text = useUi();
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div
        className={`mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-6 ${label} text-muted`}
      >
        {/* O ano vem do build no HTML estático; na virada do ano o navegador corrige sem erro. */}
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} <span translate="no">{profile.name}</span>
        </span>
        <span>{text.builtWith}</span>
      </div>
    </footer>
  );
}
