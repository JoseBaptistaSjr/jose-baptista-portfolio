import { useContext, useEffect } from 'react';
import { useLocale } from '../i18n/locale';
import type { LocalizedPaths } from '../i18n/paths';
import { buildHead, HeadContext, type HeadLink } from './head';

function upsertMeta(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

/** Remove os links de idioma da página anterior (inclusive os do HTML pré-renderizado) e cria os da atual. */
function replaceLangLinks(links: readonly HeadLink[]) {
  for (const el of document.head.querySelectorAll('link[data-page-meta]')) el.remove();
  for (const { rel, hreflang, href } of links) {
    const link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    link.href = href;
    link.dataset.pageMeta = '';
    document.head.appendChild(link);
  }
}

/**
 * Define `<title>`, a meta description, `<html lang>`, canonical e `hreflang` da página atual.
 * Na pré-renderização, entrega o mesmo `<head>` ao coletor; no navegador, aplica-o a cada navegação.
 */
export function usePageMeta(title: string, description: string, paths?: LocalizedPaths): void {
  const locale = useLocale();
  const collector = useContext(HeadContext);
  collector?.(buildHead(title, description, locale, paths));

  const pt = paths?.pt;
  const en = paths?.en;
  useEffect(() => {
    const both = pt !== undefined && en !== undefined ? { pt, en } : undefined;
    const head = buildHead(title, description, locale, both);
    document.title = head.title;
    document.documentElement.lang = head.lang;
    upsertMeta('description', head.description);
    if (head.noindex) upsertMeta('robots', 'noindex');
    else document.querySelector('meta[name="robots"]')?.remove();
    replaceLangLinks(head.links);
  }, [title, description, locale, pt, en]);
}
