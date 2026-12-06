export type ProjectVisibility = 'open' | 'private';

export type ProjectStatus = 'produção' | 'em testes' | 'concluído' | 'em desenvolvimento';

export interface ProjectMedia {
  type: 'image' | 'video';
  /** Caminho a partir de `public/`, ex.: `/projects/<slug>/painel.png`. */
  src: string;
  /** Obrigatório e não vazio (verificado em teste). */
  alt: string;
  /** Dimensões originais em pixels: evitam saltos no carregamento e definem o layout da galeria. */
  width: number;
  height: number;
}

/**
 * Um projeto pode ter mais de um repositório (ex.: API + app mobile),
 * por isso `repo` é uma lista com rótulo.
 */
export interface RepoLink {
  label: string;
  url: string;
}

interface ProjectBase {
  /** Usado na URL `/projetos/:slug`. */
  slug: string;
  name: string;
  /** Uma linha; aparece no card. */
  tagline: string;
  status: ProjectStatus;
  stack: string[];
  /** O problema que o projeto resolve. */
  problem: string;
  /** O que foi construído. */
  solution: string;
  /** Decisões técnicas, incidentes, resultados. */
  highlights: string[];
  /** Testes, CI, lint etc. */
  quality?: string[];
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
