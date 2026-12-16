import { useUi } from '../i18n/locale';
import type { ProjectStatus } from '../types/project';
import { label } from './styles';

const colors: Record<ProjectStatus, string> = {
  produção: 'bg-brand text-ink',
  'em testes': 'bg-white text-ink',
  concluído: 'bg-white text-ink',
  'em desenvolvimento': 'bg-white text-ink',
};

const base = `inline-block border-2 border-ink px-2 py-0.5 ${label}`;

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const text = useUi();
  return <span className={`${base} ${colors[status]}`}>{text.status[status]}</span>;
}

export function PrivateBadge() {
  const text = useUi();
  return <span className={`${base} bg-ink text-white`}>{text.privateCode}</span>;
}
