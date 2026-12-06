import { profile } from '../data/profile';
import { label } from './styles';

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div
        className={`mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-6 ${label} text-muted`}
      >
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Feito com React + TypeScript</span>
      </div>
    </footer>
  );
}
