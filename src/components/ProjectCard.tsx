import { Link } from 'react-router';
import type { Project } from '../types/project';
import { ExternalLink } from './ExternalLink';
import { PrivateBadge, StatusBadge } from './StatusBadge';
import { buttonPrimary, buttonSecondary, card, label } from './styles';
import { TechBadge } from './TechBadge';

interface Props {
  project: Project;
  /** Número exibido no canto do card (01, 02...). */
  index?: number;
}

export function ProjectCard({ project, index }: Props) {
  const demo = project.links?.demo;

  return (
    <article className={`flex h-full flex-col ${card}`}>
      <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-paper px-5 py-2">
        <span className={`${label} text-muted`} aria-hidden="true">
          {index !== undefined ? `Nº ${String(index).padStart(2, '0')}` : 'Projeto'}
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {project.visibility === 'private' && <PrivateBadge />}
          <StatusBadge status={project.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl leading-tight font-black tracking-tight uppercase">
          {project.name}
        </h3>
        <p className="mt-2 text-muted">{project.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Stack de ${project.name}`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <TechBadge name={tech} />
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link
            to={`/projetos/${project.slug}`}
            className={buttonPrimary}
            aria-label={`Ver estudo de caso: ${project.name}`}
          >
            Estudo de caso →
          </Link>
          {demo && (
            <ExternalLink href={demo} className={buttonSecondary}>
              Abrir demo
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
