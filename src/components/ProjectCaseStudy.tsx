import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Project } from '../types/project';
import { ExternalLink } from './ExternalLink';
import { Gallery } from './Gallery';
import { PrivateBadge, StatusBadge } from './StatusBadge';
import { buttonPrimary, buttonSecondary, label, textLink } from './styles';
import { TechBadge } from './TechBadge';

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12">
      <div className="flex items-baseline gap-3 border-b-2 border-ink pb-2">
        <span className={`${label} text-brand-dark`} aria-hidden="true">
          {number}
        </span>
        <h2 className="text-2xl font-black tracking-tight uppercase">{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 bg-brand ring-2 ring-ink" />
          <span className="text-muted">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const demo = project.links?.demo;

  if (project.visibility === 'private') {
    return (
      <div className="border-2 border-ink bg-ink p-5 text-white">
        {demo ? (
          <>
            <p className="font-bold">Código privado — demo com dados fictícios</p>
            <div className="mt-4">
              <ExternalLink href={demo} className={buttonPrimary}>
                Abrir demo
              </ExternalLink>
            </div>
          </>
        ) : (
          <p>
            <span className="font-bold">Código privado</span> — demonstração disponível sob pedido.{' '}
            <Link
              to="/#contato"
              className="font-bold text-brand underline decoration-2 underline-offset-3 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand"
            >
              Entre em contato
            </Link>
          </p>
        )}
      </div>
    );
  }

  const repos = project.links?.repo ?? [];
  if (repos.length === 0 && !demo) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {demo && (
        <ExternalLink href={demo} className={buttonPrimary}>
          Abrir demo
        </ExternalLink>
      )}
      {repos.map((repo) => (
        <ExternalLink key={repo.url} href={repo.url} className={buttonSecondary}>
          {repos.length === 1 ? 'Ver repositório' : `Repositório: ${repo.label}`}
        </ExternalLink>
      ))}
    </div>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  const hasLinks =
    project.visibility === 'private' ||
    Boolean(project.links?.demo) ||
    (project.links?.repo?.length ?? 0) > 0;

  const sections: { title: string; content: ReactNode }[] = [
    { title: 'Problema', content: <p className="text-lg text-muted">{project.problem}</p> },
    { title: 'Solução', content: <p className="text-lg text-muted">{project.solution}</p> },
    { title: 'Destaques técnicos', content: <BulletList items={project.highlights} /> },
  ];
  if (project.quality?.length) {
    sections.push({ title: 'Qualidade', content: <BulletList items={project.quality} /> });
  }
  if (project.media?.length) {
    sections.push({ title: 'Galeria', content: <Gallery media={project.media} /> });
  }
  if (hasLinks) {
    sections.push({ title: 'Links', content: <ProjectLinks project={project} /> });
  }

  return (
    <article>
      <header className="bg-dots border-b-2 border-ink">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
          <Link to="/#projetos" className={textLink}>
            ← Voltar aos projetos
          </Link>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.visibility === 'private' && <PrivateBadge />}
            <StatusBadge status={project.status} />
          </div>
          <h1 className="mt-4 text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 text-lg text-muted sm:text-xl">{project.tagline}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
            {project.stack.map((tech) => (
              <li key={tech}>
                <TechBadge name={tech} />
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pb-16">
        {sections.map((s, i) => (
          <Section key={s.title} number={String(i + 1).padStart(2, '0')} title={s.title}>
            {s.content}
          </Section>
        ))}

        <div className="mt-14">
          <Link to="/#projetos" className={buttonSecondary}>
            ← Voltar aos projetos
          </Link>
        </div>
      </div>
    </article>
  );
}
