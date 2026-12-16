import type { ProjectStatus } from '../types/project';

export type Locale = 'pt' | 'en';

export const locales: readonly Locale[] = ['pt', 'en'];

/** Texto nos dois idiomas, lado a lado. */
export type Localized = Record<Locale, string>;

/** Devolve o texto no idioma pedido. */
export function t(text: Localized, locale: Locale): string {
  return text[locale];
}

/** Valor do atributo `lang` / `hreflang` de cada idioma. */
export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

/**
 * Textos fixos da interface. O tipo vem do português: esquecer uma chave em inglês
 * é erro de compilação, não um buraco na tela.
 */
const pt = {
  role: 'Desenvolvedor Full Stack',
  skipToContent: 'Pular para o conteúdo',
  mainNav: 'Principal',
  projects: 'Projetos',
  contact: 'Contato',
  /** Âncoras das seções da home (`/#projetos`, `/en#projects`). */
  sectionIds: { projects: 'projetos', contact: 'contato' },
  switchLanguage: { label: 'EN', ariaLabel: 'English (EN)' },
  builtWith: 'Feito com React + TypeScript',
  ogImageAlt: 'José Baptista Jr — Desenvolvedor Full Stack. Portfólio com estudos de caso.',
  opensInNewTab: '(abre em nova aba)',
  opensFullImage: '(abre a imagem em tamanho real em nova aba)',
  portfolioCount: (n: number) => `Portfólio · ${n} projetos`,
  email: 'E-mail',
  projectLabel: 'Projeto',
  projectNumber: (n: number) => `Nº ${String(n).padStart(2, '0')}`,
  stackOf: (name: string) => `Stack de ${name}`,
  caseStudy: 'Estudo de caso →',
  caseStudyAria: (name: string) => `Ver estudo de caso: ${name}`,
  openDemo: 'Abrir demo',
  backToProjects: '← Voltar aos projetos',
  sections: {
    problem: 'Problema',
    solution: 'Solução',
    highlights: 'Destaques técnicos',
    quality: 'Qualidade',
    gallery: 'Galeria',
    links: 'Links',
  },
  /** Legenda da galeria; em inglês avisa que as telas estão em português. */
  galleryNote: '',
  privateCode: 'Código privado',
  privateWithDemo: 'Código privado — demo com dados fictícios',
  privateOnRequest: 'demonstração disponível sob pedido.',
  getInTouch: 'Entre em contato',
  viewRepo: 'Ver repositório',
  repoNamed: (label: string) => `Repositório: ${label}`,
  status: {
    produção: 'Em produção',
    'em testes': 'Em testes',
    concluído: 'Concluído',
    'em desenvolvimento': 'Em desenvolvimento',
  } satisfies Record<ProjectStatus, string>,
  notFound: {
    tag: 'Erro 404',
    title: 'Página não encontrada',
    description: 'A página procurada não existe.',
    body: 'O endereço não corresponde a nenhum projeto ou página.',
    back: 'Voltar aos projetos',
  },
};

export type UiStrings = typeof pt;

const en: UiStrings = {
  role: 'Full Stack Developer',
  skipToContent: 'Skip to content',
  mainNav: 'Main',
  projects: 'Projects',
  contact: 'Contact',
  sectionIds: { projects: 'projects', contact: 'contact' },
  switchLanguage: { label: 'PT', ariaLabel: 'Português (PT)' },
  builtWith: 'Built with React + TypeScript',
  ogImageAlt: 'José Baptista Jr — Full Stack Developer. Portfolio with case studies.',
  opensInNewTab: '(opens in a new tab)',
  opensFullImage: '(opens the full-size image in a new tab)',
  portfolioCount: (n) => `Portfolio · ${n} projects`,
  email: 'Email',
  projectLabel: 'Project',
  projectNumber: (n) => `No. ${String(n).padStart(2, '0')}`,
  stackOf: (name) => `${name} stack`,
  caseStudy: 'Case study →',
  caseStudyAria: (name) => `Read the case study: ${name}`,
  openDemo: 'Open demo',
  backToProjects: '← Back to projects',
  sections: {
    problem: 'Problem',
    solution: 'Solution',
    highlights: 'Technical highlights',
    quality: 'Quality',
    gallery: 'Gallery',
    links: 'Links',
  },
  galleryNote: 'Screenshots of the real app: the interface is in Portuguese.',
  privateCode: 'Private code',
  privateWithDemo: 'Private code — demo with fictitious data',
  privateOnRequest: 'demo available on request.',
  getInTouch: 'Get in touch',
  viewRepo: 'View repository',
  repoNamed: (label) => `Repository: ${label}`,
  status: {
    produção: 'In production',
    'em testes': 'In testing',
    concluído: 'Completed',
    'em desenvolvimento': 'In development',
  },
  notFound: {
    tag: 'Error 404',
    title: 'Page not found',
    description: 'The page you are looking for does not exist.',
    body: 'This address does not match any project or page.',
    back: 'Back to projects',
  },
};

export const ui: Record<Locale, UiStrings> = { pt, en };
