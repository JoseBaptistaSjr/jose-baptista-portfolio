import { createContext } from 'react';
import { profile } from '../data/profile';
import { siteUrl, type LocalizedPaths } from '../i18n/paths';
import { htmlLang, locales, ui, type Locale } from '../i18n/ui';

/** Um `<link>` ou `<meta>` do `<head>` que muda de página para página. */
export interface HeadTag {
  tag: 'link' | 'meta';
  attrs: Record<string, string>;
}

/** Imagem da prévia de link (Open Graph), 1200×630, em `public/og/`. */
export const ogImage = { width: 1200, height: 630, path: (l: Locale) => `/og/og-${l}.png` };

const ogLocale: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' };

/** Tudo o que vai no `<head>` de uma página. */
export interface PageHead {
  title: string;
  description: string;
  lang: string;
  /** Canonical, `hreflang`, Open Graph e Twitter. */
  tags: HeadTag[];
  /** Páginas que não devem ser indexadas (404). */
  noindex: boolean;
}

/**
 * Monta o `<head>` de uma página. Com `paths` (os endereços dela nos dois idiomas), inclui canonical,
 * `hreflang` e a prévia de link (Open Graph); sem eles (404), só marca `noindex`.
 */
export function buildHead(
  title: string,
  description: string,
  locale: Locale,
  paths?: LocalizedPaths,
): PageHead {
  const base = { title, description, lang: htmlLang[locale] };
  if (!paths) return { ...base, tags: [], noindex: true };

  const link = (attrs: Record<string, string>): HeadTag => ({ tag: 'link', attrs });
  const og = (property: string, content: string): HeadTag => ({
    tag: 'meta',
    attrs: { property, content },
  });
  const url = siteUrl + paths[locale];
  const tags: HeadTag[] = [
    link({ rel: 'canonical', href: url }),
    link({ rel: 'alternate', hreflang: htmlLang.pt, href: siteUrl + paths.pt }),
    link({ rel: 'alternate', hreflang: htmlLang.en, href: siteUrl + paths.en }),
    link({ rel: 'alternate', hreflang: 'x-default', href: siteUrl + paths.pt }),
    og('og:type', 'website'),
    og('og:site_name', profile.name),
    og('og:title', title),
    og('og:description', description),
    og('og:url', url),
    og('og:locale', ogLocale[locale]),
    ...locales.filter((l) => l !== locale).map((l) => og('og:locale:alternate', ogLocale[l])),
    og('og:image', siteUrl + ogImage.path(locale)),
    og('og:image:width', String(ogImage.width)),
    og('og:image:height', String(ogImage.height)),
    og('og:image:alt', ui[locale].ogImageAlt),
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
  ];
  return { ...base, tags, noindex: false };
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

/** O `<head>` como HTML, para o arquivo estático. As tags levam `data-page-meta` (ver usePageMeta). */
export function renderHead(head: PageHead): string {
  const lines = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
  ];
  if (head.noindex) lines.push('<meta name="robots" content="noindex" />');
  for (const { tag, attrs } of head.tags) {
    const html = Object.entries(attrs)
      .map(([k, v]) => ` ${k}="${escapeHtml(v)}"`)
      .join('');
    lines.push(`<${tag}${html} data-page-meta="" />`);
  }
  return lines.join('\n    ');
}
