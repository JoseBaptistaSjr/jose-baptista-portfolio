import { useLocale, useUi } from '../i18n/locale';
import { t } from '../i18n/ui';
import type { ProjectMedia } from '../types/project';
import { card } from './styles';

/**
 * Largura de cada item conforme a proporção:
 * tela de computador ocupa a linha toda, documento ocupa metade e tela de celular, um terço.
 */
function span({ width, height }: ProjectMedia): string {
  const ratio = width / height;
  if (ratio >= 1) return 'col-span-6';
  if (ratio >= 0.6) return 'col-span-6 sm:col-span-3';
  return 'col-span-3 sm:col-span-2';
}

export function Gallery({ media }: { media: readonly ProjectMedia[] }) {
  const locale = useLocale();
  const text = useUi();
  return (
    <>
      {text.galleryNote && <p className="mb-4 text-muted">{text.galleryNote}</p>}
      <ul className="grid grid-cols-6 gap-4 sm:gap-6">
        {media.map((item) => (
          <li key={item.src} className={`${span(item)} self-start overflow-hidden ${card}`}>
            {item.type === 'image' ? (
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand"
              >
                <img
                  src={item.src}
                  alt={t(item.alt, locale)}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <span className="sr-only"> {text.opensFullImage}</span>
              </a>
            ) : (
              <video
                src={item.src}
                controls
                preload="metadata"
                width={item.width}
                height={item.height}
                aria-label={t(item.alt, locale)}
                className="h-auto w-full"
              />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
