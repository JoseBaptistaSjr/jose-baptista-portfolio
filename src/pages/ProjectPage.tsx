import { useParams } from 'react-router';
import { ProjectCaseStudy } from '../components/ProjectCaseStudy';
import { profile } from '../data/profile';
import { findProject } from '../data/projects';
import { usePageMeta } from '../lib/usePageMeta';
import type { Project } from '../types/project';
import { NotFound } from './NotFound';

function ProjectView({ project }: { project: Project }) {
  usePageMeta(`${project.name} — ${profile.name}`, project.tagline);
  return <ProjectCaseStudy project={project} />;
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  return project ? <ProjectView project={project} /> : <NotFound />;
}
