import { createContext } from 'react';
import { siteUrl, type LocalizedPaths } from '../i18n/paths';
import { htmlLang, type Locale } from '../i18n/ui';

export interface HeadLink {
  rel: 'canonical' | 'alternate';
  hreflang?: string;
  href: string;
}

/** Tudo o que vai no `<head>` de uma página. */
export interface PageHead {
  title: string;
  description: string;
  lang: string;
  links: HeadLink[];
  /** Páginas que não devem ser indexadas (404). */
  noindex: boolean;
}

/**
 * Monta o `<head>` de uma página. Com `paths` (os endereços dela nos dois idiomas), inclui canonical
 * e `hreflang`; sem eles (404), marca `noindex`.
 */
export function buildHead(
  title: string,
  description: string,
  locale: Locale,
  paths?: LocalizedPaths,
): PageHead {
  const links: HeadLink[] = paths
    ? [
        { rel: 'canonical', href: siteUrl + paths[locale] },
        { rel: 'alternate', hreflang: htmlLang.pt, href: siteUrl + paths.pt },
        { rel: 'alternate', hreflang: htmlLang.en, href: siteUrl + paths.en },
        { rel: 'alternate', hreflang: 'x-default', href: siteUrl + paths.pt },
      ]
    : [];
  return { title, description, lang: htmlLang[locale], links, noindex: !paths };
}

/**
 * Coletor usado só na pré-renderização: a página entrega aqui o seu `<head>` durante o
 * `renderToString`, já que efeitos não rodam no servidor. No navegador não há coletor.
 */
export type HeadCollector = (head: PageHead) => void;

export const HeadContext = createContext<HeadCollector | null>(null);

const escapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => escapes[c] ?? c);
}

/** O `<head>` como HTML, para o arquivo estático. Os links levam `data-page-meta` (ver usePageMeta). */
export function renderHead(head: PageHead): string {
  const lines = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
  ];
  if (head.noindex) lines.push('<meta name="robots" content="noindex" />');
  for (const link of head.links) {
    const hreflang = link.hreflang ? ` hreflang="${escapeHtml(link.hreflang)}"` : '';
    lines.push(
      `<link rel="${link.rel}"${hreflang} href="${escapeHtml(link.href)}" data-page-meta="" />`,
    );
  }
  return lines.join('\n    ');
}
