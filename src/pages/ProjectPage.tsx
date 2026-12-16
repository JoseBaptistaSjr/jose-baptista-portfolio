import { useParams } from 'react-router';
import { ProjectCaseStudy } from '../components/ProjectCaseStudy';
import { profile } from '../data/profile';
import { findProject } from '../data/projects';
import { useLocale } from '../i18n/locale';
import { projectPath } from '../i18n/paths';
import { t } from '../i18n/ui';
import { usePageMeta } from '../lib/usePageMeta';
import type { Project } from '../types/project';
import { NotFound } from './NotFound';

function ProjectView({ project }: { project: Project }) {
  const locale = useLocale();
  usePageMeta(`${project.name} — ${profile.name}`, t(project.tagline, locale), {
    pt: projectPath(project.slug, 'pt'),
    en: projectPath(project.slug, 'en'),
  });
  return <ProjectCaseStudy project={project} />;
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  return project ? <ProjectView project={project} /> : <NotFound />;
}
