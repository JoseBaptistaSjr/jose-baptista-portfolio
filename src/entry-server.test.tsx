import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './AppRoutes';
import { projects } from './data/projects';
import { prerenderRoutes, render, renderSitemap } from './entry-server';
import { siteUrl } from './i18n/paths';

const routes = prerenderRoutes();

describe('rotas pré-renderizadas', () => {
  it('cobrem as duas homes, cada projeto nos dois idiomas e os dois 404', () => {
    const urls = routes.map((r) => r.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        '/',
        '/en',
        '/404',
        '/en/404',
        ...projects.flatMap((p) => [`/projetos/${p.slug}`, `/en/projects/${p.slug}`]),
      ]),
    );
    expect(urls).toHaveLength(2 + projects.length * 2 + 2);
    expect(new Set(routes.map((r) => r.file)).size).toBe(routes.length);
  });

  it('gravam cada página no arquivo que a Vercel serve para o endereço', () => {
    const files = Object.fromEntries(routes.map((r) => [r.url, r.file]));
    expect(files['/']).toBe('index.html');
    expect(files['/en']).toBe('en/index.html');
    expect(files['/projetos/volei']).toBe('projetos/volei/index.html');
    expect(files['/en/projects/volei']).toBe('en/projects/volei/index.html');
  });
});

describe('render', () => {
  it.each(projects.map((p) => [p.slug, p] as const))(
    'o HTML de %s já traz o conteúdo do projeto nos dois idiomas',
    (_slug, project) => {
      const pt = render(`/projetos/${project.slug}`);
      expect(pt.html).toContain(project.name);
      expect(pt.lang).toBe('pt-BR');
      expect(pt.head).toContain(`<link rel="canonical" href="${siteUrl}/projetos/${project.slug}"`);

      const en = render(`/en/projects/${project.slug}`);
      expect(en.html).toContain('Technical highlights');
      expect(en.lang).toBe('en');
      expect(en.head).toContain('hreflang="x-default"');
    },
  );

  it('o 404 é noindex e sem canonical', () => {
    for (const url of ['/404', '/en/404']) {
      const { head } = render(url);
      expect(head).toContain('<meta name="robots" content="noindex" />');
      expect(head).not.toContain('canonical');
    }
  });

  it('escapa o texto do <head>', () => {
    const { head } = render('/');
    expect(head).toMatch(/^<title>[^<]+<\/title>/);
    expect(head).not.toMatch(/<script|style=/);
  });

  it('não gera script nem estilo inline (CSP)', () => {
    for (const { url } of routes) {
      const { html, head } = render(url);
      expect(html + head, url).not.toMatch(/<script|<style|style="/);
    }
  });
});

describe('hidratação', () => {
  const errors: unknown[] = [];
  afterEach(() => {
    errors.length = 0;
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  // Endereço no navegador → rota pré-renderizada servida pela Vercel.
  const cases: [string, string][] = [
    ...routes.filter((r) => !r.url.endsWith('404')).map((r) => [r.url, r.url] as [string, string]),
    ['/qualquer/coisa', '/404'],
    ['/projetos/slug-que-nao-existe', '/404'],
    ['/en/qualquer/coisa', '/en/404'],
    ['/en/projects/slug-que-nao-existe', '/en/404'],
  ];

  it.each(cases)('%s hidrata o HTML de %s sem divergência', async (browserUrl, served) => {
    vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args));
    const container = document.createElement('div');
    container.innerHTML = render(served).html;
    document.body.appendChild(container);

    await act(async () => {
      hydrateRoot(
        container,
        <MemoryRouter initialEntries={[browserUrl]}>
          <AppRoutes />
        </MemoryRouter>,
        { onRecoverableError: (e) => errors.push(e) },
      );
    });
    expect(errors).toEqual([]);
  });
});

describe('sitemap', () => {
  it('lista cada página indexável com as duas versões', () => {
    const xml = renderSitemap();
    expect(xml.match(/<url>/g)).toHaveLength(2 + projects.length * 2);
    expect(xml).not.toContain('404');
    for (const p of projects) {
      expect(xml).toContain(`<loc>${siteUrl}/en/projects/${p.slug}</loc>`);
      expect(xml).toContain(`hreflang="pt-BR" href="${siteUrl}/projetos/${p.slug}"`);
    }
  });
});

describe('prévia de link (Open Graph)', () => {
  const meta = (head: string, property: string) =>
    new RegExp(`<meta property="${property}" content="([^"]*)"`).exec(head)?.[1];

  it.each(routes.filter((r) => r.sitemap).map((r) => [r.url] as const))(
    '%s tem título, descrição, URL, idioma e imagem absoluta',
    (url) => {
      const { head, lang } = render(url);
      const locale = lang === 'en' ? 'en' : 'pt';
      expect(meta(head, 'og:title')).toBeTruthy();
      expect(meta(head, 'og:description')).toBeTruthy();
      expect(meta(head, 'og:url')).toBe(siteUrl + url);
      expect(meta(head, 'og:locale')).toBe(locale === 'en' ? 'en_US' : 'pt_BR');
      expect(meta(head, 'og:image')).toBe(`${siteUrl}/og/og-${locale}.png`);
      expect(meta(head, 'og:image:alt')).toBeTruthy();
      expect(head).toContain('<meta name="twitter:card" content="summary_large_image"');
    },
  );

  it('a imagem existe em public/og/ com 1200×630', () => {
    for (const locale of ['pt', 'en']) {
      const png = readFileSync(resolve('public', `og/og-${locale}.png`));
      // Cabeçalho IHDR do PNG: largura e altura em big-endian nos bytes 16–23.
      expect(png.readUInt32BE(16), locale).toBe(1200);
      expect(png.readUInt32BE(20), locale).toBe(630);
    }
  });

  it('o 404 não tem prévia de link', () => {
    expect(render('/404').head).not.toContain('og:');
  });
});
