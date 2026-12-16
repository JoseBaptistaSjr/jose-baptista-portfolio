import { useEffect } from 'react';
import { useLocale } from '../i18n/locale';
import { siteUrl, type LocalizedPaths } from '../i18n/paths';
import { htmlLang } from '../i18n/ui';

function upsertMeta(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

/** Remove os links de idioma da página anterior e cria os da atual. */
function replaceLangLinks(links: { rel: string; hreflang?: string; href: string }[]) {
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
 * Define `<title>`, a meta description e `<html lang>` da página atual.
 * Com `paths` (os endereços da página nos dois idiomas), também escreve o canonical e os
 * `hreflang`; sem eles (ex.: 404), remove os da página anterior.
 */
export function usePageMeta(title: string, description: string, paths?: LocalizedPaths): void {
  const locale = useLocale();
  const pt = paths?.pt;
  const en = paths?.en;

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = htmlLang[locale];
    upsertMeta('description', description);

    if (pt === undefined || en === undefined) {
      replaceLangLinks([]);
      return;
    }
    const own = locale === 'pt' ? pt : en;
    replaceLangLinks([
      { rel: 'canonical', href: siteUrl + own },
      { rel: 'alternate', hreflang: htmlLang.pt, href: siteUrl + pt },
      { rel: 'alternate', hreflang: htmlLang.en, href: siteUrl + en },
      { rel: 'alternate', hreflang: 'x-default', href: siteUrl + pt },
    ]);
  }, [title, description, locale, pt, en]);
}
