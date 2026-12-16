import { findProject } from '../data/projects';
import { ui, type Locale } from './ui';

/** Endereço público do site, para canonical e hreflang. */
export const siteUrl = 'https://jose-baptista-portfolio.vercel.app';

/** Home de cada idioma: o português fica na raiz, o inglês em `/en`. */
export function homePath(locale: Locale): string {
  return locale === 'pt' ? '/' : '/en';
}

/** Página de projeto: `/projetos/:slug` ou `/en/projects/:slug`, com o mesmo slug. */
export function projectPath(slug: string, locale: Locale): string {
  return locale === 'pt' ? `/projetos/${slug}` : `/en/projects/${slug}`;
}

/** Âncora de uma seção da home no idioma dado, ex.: `/#contato`, `/en#contact`. */
export function sectionPath(section: keyof (typeof ui)['pt']['sectionIds'], locale: Locale) {
  return `${homePath(locale)}#${ui[locale].sectionIds[section]}`;
}

export type LocalizedPaths = Record<Locale, string>;

/**
 * Endereços equivalentes nos dois idiomas a partir do caminho atual.
 * Usado pelo botão de idioma: `/projetos/volei` ↔ `/en/projects/volei`.
 * Endereço desconhecido (inclusive slug que não existe) leva à home do outro idioma: assim o 404
 * pré-renderizado é o mesmo para qualquer endereço.
 */
export function localizedPaths(pathname: string): LocalizedPaths {
  const path = pathname.replace(/\/+$/, '') || '/';
  const project = /^(?:\/projetos|\/en\/projects)\/([^/]+)$/.exec(path);
  if (project?.[1] && findProject(project[1])) {
    const slug = project[1];
    return { pt: projectPath(slug, 'pt'), en: projectPath(slug, 'en') };
  }
  return { pt: homePath('pt'), en: homePath('en') };
}
