import { Link } from 'react-router';
import { useLocale, useUi } from '../i18n/locale';
import { projectPath } from '../i18n/paths';
import { t } from '../i18n/ui';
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
  const locale = useLocale();
  const text = useUi();
  const demo = project.links?.demo;

  return (
    <article className={`flex h-full flex-col ${card}`}>
      <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-paper px-5 py-2">
        <span className={`${label} text-muted`} aria-hidden="true">
          {index !== undefined ? text.projectNumber(index) : text.projectLabel}
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {project.visibility === 'private' && <PrivateBadge />}
          <StatusBadge status={project.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 translate="no" className="text-2xl leading-tight font-black tracking-tight uppercase">
          {project.name}
        </h3>
        <p className="mt-2 text-muted">{t(project.tagline, locale)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={text.stackOf(project.name)}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <TechBadge name={tech} />
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link
            to={projectPath(project.slug, locale)}
            className={buttonPrimary}
            aria-label={text.caseStudyAria(project.name)}
          >
            {text.caseStudy}
          </Link>
          {demo && (
            <ExternalLink href={demo} className={buttonSecondary}>
              {text.openDemo}
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
