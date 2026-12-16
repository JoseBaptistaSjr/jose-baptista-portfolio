import { Link } from 'react-router';
import { buttonPrimary, label } from '../components/styles';
import { profile } from '../data/profile';
import { useLocale, useUi } from '../i18n/locale';
import { homePath } from '../i18n/paths';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFound() {
  const locale = useLocale();
  const { notFound } = useUi();
  usePageMeta(`${notFound.title} — ${profile.name}`, notFound.description);

  return (
    <div className="bg-dots flex-1">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className={`${label} inline-block bg-ink px-2 py-1 text-white`}>{notFound.tag}</p>
        <p aria-hidden="true" className="mt-6 text-8xl leading-none font-black text-brand-dark">
          404
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-tight uppercase">{notFound.title}</h1>
        <p className="mt-3 text-muted">{notFound.body}</p>
        <div className="mt-8">
          <Link to={homePath(locale)} className={buttonPrimary}>
            {notFound.back}
          </Link>
        </div>
      </div>
    </div>
  );
}
