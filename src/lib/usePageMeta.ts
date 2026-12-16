import { useContext, useEffect } from 'react';
import { useLocale } from '../i18n/locale';
import type { LocalizedPaths } from '../i18n/paths';
import { buildHead, HeadContext, type HeadTag } from './head';

function upsertMeta(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

/** Remove as tags da página anterior (inclusive as do HTML pré-renderizado) e cria as da atual. */
function replaceTags(tags: readonly HeadTag[]) {
  for (const el of document.head.querySelectorAll('[data-page-meta]')) el.remove();
  for (const { tag, attrs } of tags) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.dataset.pageMeta = '';
    document.head.appendChild(el);
  }
}

/**
 * Define `<title>`, a meta description, `<html lang>`, canonical, `hreflang` e Open Graph da página.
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
    replaceTags(head.tags);
  }, [title, description, locale, pt, en]);
}
