import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './AppRoutes';
import { projects } from './data/projects';
import { homePath, projectPath, siteUrl } from './i18n/paths';
import { htmlLang, locales } from './i18n/ui';
import { HeadContext, renderHead, type PageHead } from './lib/head';

/**
 * Entrada da pré-renderização (`scripts/prerender.ts`): roda no build, em Node, e gera o HTML
 * estático de cada rota. No navegador, `main.tsx` hidrata esse HTML.
 */

export interface PrerenderRoute {
  /** URL que o React Router renderiza. */
  url: string;
  /** Arquivo gerado, relativo a `dist/`. */
  file: string;
  /** Entra no sitemap: os endereços nos dois idiomas. */
  sitemap?: { pt: string; en: string };
}

export function prerenderRoutes(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [];
  const pages = [
    { pt: homePath('pt'), en: homePath('en') },
    ...projects.map((p) => ({ pt: projectPath(p.slug, 'pt'), en: projectPath(p.slug, 'en') })),
  ];
  for (const paths of pages) {
    for (const locale of locales) {
      const url = paths[locale];
      const file = url === '/' ? 'index.html' : `${url.slice(1)}/index.html`;
      routes.push({ url, file, sitemap: paths });
    }
  }
  // 404 de cada idioma: o vercel.json serve estes arquivos para endereços desconhecidos.
  routes.push({ url: '/404', file: '404.html' }, { url: '/en/404', file: 'en/404.html' });
  return routes;
}

export interface Rendered {
  /** Conteúdo de `<div id="root">`. */
  html: string;
  /** Título, descrição, canonical e `hreflang`. */
  head: string;
  /** Valor de `<html lang>`. */
  lang: string;
}

export function render(url: string): Rendered {
  let head: PageHead | undefined;
  const html = renderToString(
    <StrictMode>
      <HeadContext value={(h) => (head = h)}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HeadContext>
    </StrictMode>,
  );
  if (!head) throw new Error(`A rota ${url} não definiu o <head> (usePageMeta).`);
  return { html, head: renderHead(head), lang: head.lang };
}

/** `sitemap.xml` com as duas versões de cada página ligadas por `hreflang`. */
export function renderSitemap(): string {
  const entries = prerenderRoutes().flatMap(({ url, sitemap }) => {
    if (!sitemap) return [];
    const alternates = locales
      .map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${siteUrl}${sitemap[l]}" />`,
      )
      .join('\n');
    return [`  <url>\n    <loc>${siteUrl}${url}</loc>\n${alternates}\n  </url>`];
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}
