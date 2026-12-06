import { ExternalLink } from '../components/ExternalLink';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { buttonPrimary, buttonSecondary, label, textLink } from '../components/styles';
import { profile } from '../data/profile';
import { projects, sortProjects } from '../data/projects';
import { usePageMeta } from '../lib/usePageMeta';

/** URL legível para exibição: sem protocolo, `www.` nem barra final, com acentos decodificados. */
function displayUrl(url: string): string {
  return decodeURI(url)
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');
}

export function Home() {
  usePageMeta(`${profile.name} — Desenvolvedor Full Stack`, profile.summary);
  const ordered = sortProjects(projects);

  return (
    <>
      <section className="bg-dots border-b-2 border-ink">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
          <p className={`${label} inline-block border-2 border-ink bg-white px-2 py-1`}>
            Portfólio · {ordered.length} projetos
          </p>
          <h1 className="mt-5 text-5xl leading-[0.95] font-black tracking-tight uppercase sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 inline-block bg-brand px-2 py-1 text-lg font-bold text-ink sm:text-xl">
            {profile.role}
          </p>
          <p className="mt-5 max-w-2xl text-lg text-muted">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contato" className={buttonPrimary}>
              Contato
            </a>
            <ExternalLink href={profile.github} className={buttonSecondary}>
              GitHub
            </ExternalLink>
            {profile.linkedin && (
              <ExternalLink href={profile.linkedin} className={buttonSecondary}>
                LinkedIn
              </ExternalLink>
            )}
          </div>
        </div>
      </section>

      <section
        id="projetos"
        aria-labelledby="projetos-titulo"
        className="mx-auto max-w-5xl scroll-mt-4 px-4 py-14"
      >
        <SectionHeading id="projetos-titulo" number="01">
          Projetos
        </SectionHeading>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {ordered.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} index={i + 1} />
            </li>
          ))}
        </ul>
      </section>

      <section
        id="contato"
        aria-labelledby="contato-titulo"
        className="mx-auto max-w-5xl scroll-mt-4 px-4 pt-4 pb-16"
      >
        <SectionHeading id="contato-titulo" number="02">
          Contato
        </SectionHeading>
        <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">
          {profile.email && (
            <>
              <dt className={`${label} text-muted sm:pt-1`}>E-mail</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className={textLink}>
                  {profile.email}
                </a>
              </dd>
            </>
          )}
          {profile.linkedin && (
            <>
              <dt className={`${label} text-muted sm:pt-1`}>LinkedIn</dt>
              <dd>
                <ExternalLink href={profile.linkedin} className={textLink}>
                  {displayUrl(profile.linkedin)}
                </ExternalLink>
              </dd>
            </>
          )}
          <dt className={`${label} text-muted sm:pt-1`}>GitHub</dt>
          <dd>
            <ExternalLink href={profile.github} className={textLink}>
              {displayUrl(profile.github)}
            </ExternalLink>
          </dd>
        </dl>
      </section>
    </>
  );
}
