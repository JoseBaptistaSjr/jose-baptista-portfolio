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
  return (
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
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-auto w-full"
              />
              <span className="sr-only"> (abre a imagem em tamanho real em nova aba)</span>
            </a>
          ) : (
            <video
              src={item.src}
              controls
              preload="metadata"
              width={item.width}
              height={item.height}
              aria-label={item.alt}
              className="h-auto w-full"
            />
          )}
        </li>
      ))}
    </ul>
  );
}
