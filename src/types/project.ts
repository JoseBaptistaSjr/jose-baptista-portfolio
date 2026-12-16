import type { Localized } from '../i18n/ui';

export type ProjectVisibility = 'open' | 'private';

export type ProjectStatus = 'produção' | 'em testes' | 'concluído' | 'em desenvolvimento';

export interface ProjectMedia {
  type: 'image' | 'video';
  /** Caminho a partir de `public/`, ex.: `/projects/<slug>/painel.png`. */
  src: string;
  /** Obrigatório e não vazio nos dois idiomas (verificado em teste). */
  alt: Localized;
  /** Dimensões originais em pixels: evitam saltos no carregamento e definem o layout da galeria. */
  width: number;
  height: number;
}

/**
 * Um projeto pode ter mais de um repositório (ex.: API + app mobile),
 * por isso `repo` é uma lista com rótulo.
 */
export interface RepoLink {
  label: Localized;
  url: string;
}

interface ProjectBase {
  /** Usado na URL `/projetos/:slug` e `/en/projects/:slug`. */
  slug: string;
  /** Nome próprio: não traduz. */
  name: string;
  /** Uma linha; aparece no card. */
  tagline: Localized;
  status: ProjectStatus;
  stack: string[];
  /** O problema que o projeto resolve. */
  problem: Localized;
  /** O que foi construído. */
  solution: Localized;
  /** Decisões técnicas, incidentes, resultados. Cada item com seu par, para a ordem nunca desalinhar. */
  highlights: Localized[];
  /** Testes, CI, lint etc. */
  quality?: Localized[];
  media?: ProjectMedia[];
  /** Aparece primeiro na home. */
  featured?: boolean;
}

export interface OpenProject extends ProjectBase {
  visibility: 'open';
  links?: { repo?: RepoLink[]; demo?: string };
}

export interface PrivateProject extends ProjectBase {
  visibility: 'private';
  /**
   * Código fechado: `repo` não pode existir (garantido pelo tipo e por teste).
   * `demo` aponta para a instância de demonstração, nunca para a produção.
   */
  links?: { repo?: never; demo?: string };
}

export type Project = OpenProject | PrivateProject;
