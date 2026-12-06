import { Link } from 'react-router';
import { buttonPrimary, label } from '../components/styles';
import { profile } from '../data/profile';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFound() {
  usePageMeta(`Página não encontrada — ${profile.name}`, 'A página procurada não existe.');

  return (
    <div className="bg-dots flex-1">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className={`${label} inline-block bg-ink px-2 py-1 text-white`}>Erro 404</p>
        <p aria-hidden="true" className="mt-6 text-8xl leading-none font-black text-brand-dark">
          404
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-tight uppercase">Página não encontrada</h1>
        <p className="mt-3 text-muted">O endereço não corresponde a nenhum projeto ou página.</p>
        <div className="mt-8">
          <Link to="/" className={buttonPrimary}>
            Voltar aos projetos
          </Link>
        </div>
      </div>
    </div>
  );
}
