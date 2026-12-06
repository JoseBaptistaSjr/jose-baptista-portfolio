import type { ProjectMedia } from '../types/project';
import { card } from './styles';

export function Gallery({ media }: { media: readonly ProjectMedia[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {media.map((item) => (
        <li key={item.src} className={`overflow-hidden ${card}`}>
          {item.type === 'image' ? (
            <img src={item.src} alt={item.alt} loading="lazy" className="w-full" />
          ) : (
            <video
              src={item.src}
              controls
              preload="metadata"
              aria-label={item.alt}
              className="w-full"
            />
          )}
        </li>
      ))}
    </ul>
  );
}
