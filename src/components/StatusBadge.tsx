import type { ProjectStatus } from '../types/project';
import { label } from './styles';

const colors: Record<ProjectStatus, string> = {
  produção: 'bg-brand text-ink',
  'em testes': 'bg-white text-ink',
  concluído: 'bg-white text-ink',
  'em desenvolvimento': 'bg-white text-ink',
};

const labels: Record<ProjectStatus, string> = {
  produção: 'Em produção',
  'em testes': 'Em testes',
  concluído: 'Concluído',
  'em desenvolvimento': 'Em desenvolvimento',
};

const base = `inline-block border-2 border-ink px-2 py-0.5 ${label}`;

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`${base} ${colors[status]}`}>{labels[status]}</span>;
}

export function PrivateBadge() {
  return <span className={`${base} bg-ink text-white`}>Código privado</span>;
}
