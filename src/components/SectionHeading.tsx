import { label } from './styles';

interface Props {
  id: string;
  number: string;
  children: string;
}

/** Título de seção com numeração de índice ("01 / Projetos"). */
export function SectionHeading({ id, number, children }: Props) {
  return (
    <div className="flex items-end gap-4 border-b-4 border-ink pb-2">
      <span className={`${label} bg-ink px-2 py-1 text-white`} aria-hidden="true">
        {number}
      </span>
      <h2 id={id} className="text-3xl leading-none font-black tracking-tight uppercase sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}
