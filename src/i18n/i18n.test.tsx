import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { localizedPaths, projectPath, siteUrl } from './paths';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

function languageSwitch(name: RegExp) {
  return screen.getByRole('link', { name });
}

function headLink(selector: string) {
  return document.head.querySelector<HTMLLinkElement>(selector)?.getAttribute('href');
}

describe('localizedPaths', () => {
  it.each([
    ['/', { pt: '/', en: '/en' }],
    ['/en', { pt: '/', en: '/en' }],
    ['/en/', { pt: '/', en: '/en' }],
    ['/projetos/volei', { pt: '/projetos/volei', en: '/en/projects/volei' }],
    ['/en/projects/volei', { pt: '/projetos/volei', en: '/en/projects/volei' }],
    ['/qualquer/coisa', { pt: '/', en: '/en' }],
    ['/projetos/slug-que-nao-existe', { pt: '/', en: '/en' }],
  ])('%s', (pathname, expected) => {
    expect(localizedPaths(pathname)).toEqual(expected);
  });
});

describe('versão em inglês', () => {
  it('/en mostra a home em inglês', () => {
    renderRoute('/en');
    const lista = screen.getByRole('region', { name: 'Projects' });
    expect(within(lista).getAllByRole('article')).toHaveLength(projects.length);
    expect(screen.getByText(profile.summary.en)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Contact' })).toBeInTheDocument();
  });

  it('os cards em inglês levam às páginas /en/projects/:slug', () => {
    renderRoute('/en');
    for (const p of projects) {
      expect(screen.getByRole('link', { name: `Read the case study: ${p.name}` })).toHaveAttribute(
        'href',
        projectPath(p.slug, 'en'),
      );
    }
  });

  it.each(projects.map((p) => [p.slug, p] as const))(
    '/en/projects/%s renderiza o projeto em inglês',
    (_slug, project) => {
      renderRoute(`/en/projects/${project.slug}`);
      expect(screen.getByRole('heading', { level: 1, name: project.name })).toBeInTheDocument();
      expect(screen.getByText(project.problem.en)).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Technical highlights' })).toBeInTheDocument();
      for (const m of project.media ?? []) {
        expect(screen.getByAltText(m.alt.en)).toHaveAttribute('src', m.src);
      }
    },
  );

  it('a galeria em inglês avisa que as telas estão em português', () => {
    const comMidia = projects.find((p) => p.media?.length);
    if (!comMidia) return;
    renderRoute(`/en/projects/${comMidia.slug}`);
    expect(screen.getByText(/interface is in Portuguese/)).toBeInTheDocument();
  });

  it('projeto private em inglês não tem link para github.com', () => {
    for (const p of projects.filter((p) => p.visibility === 'private')) {
      const { container, unmount } = renderRoute(`/en/projects/${p.slug}`);
      const github = [...container.querySelectorAll('a')].filter((a) =>
        /github\.com/i.test(a.href),
      );
      expect(github).toHaveLength(0);
      unmount();
    }
  });

  it('slug inexistente em /en mostra o 404 em inglês', () => {
    renderRoute('/en/projects/slug-que-nao-existe');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });

  it('rota desconhecida sob /en mostra o 404 em inglês', () => {
    renderRoute('/en/qualquer/coisa');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});

describe('botão de idioma', () => {
  it('na home em português leva para /en', () => {
    renderRoute('/');
    const link = languageSwitch(/English/);
    expect(link).toHaveAttribute('href', '/en');
    expect(link).toHaveAttribute('hreflang', 'en');
    expect(link).toHaveAttribute('lang', 'en');
  });

  it('na home em inglês leva para /', () => {
    renderRoute('/en');
    const link = languageSwitch(/Português/);
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveAttribute('hreflang', 'pt-BR');
  });

  it.each(projects.map((p) => [p.slug] as const))('liga as duas versões de %s', (slug) => {
    const pt = renderRoute(`/projetos/${slug}`);
    expect(languageSwitch(/English/)).toHaveAttribute('href', `/en/projects/${slug}`);
    pt.unmount();
    renderRoute(`/en/projects/${slug}`);
    expect(languageSwitch(/Português/)).toHaveAttribute('href', `/projetos/${slug}`);
  });
});

describe('metadados por idioma', () => {
  it('<html lang> acompanha o idioma da página', () => {
    const en = renderRoute('/en');
    expect(document.documentElement.lang).toBe('en');
    en.unmount();
    renderRoute('/');
    expect(document.documentElement.lang).toBe('pt-BR');
  });

  it('título e descrição em inglês', () => {
    renderRoute('/en');
    expect(document.title).toBe(`${profile.name} — Full Stack Developer`);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      profile.summary.en,
    );
  });

  it('página de projeto declara canonical e as alternativas hreflang', () => {
    const slug = projects[0]?.slug ?? '';
    renderRoute(`/en/projects/${slug}`);
    expect(headLink('link[rel="canonical"]')).toBe(`${siteUrl}/en/projects/${slug}`);
    expect(headLink('link[hreflang="pt-BR"]')).toBe(`${siteUrl}/projetos/${slug}`);
    expect(headLink('link[hreflang="en"]')).toBe(`${siteUrl}/en/projects/${slug}`);
    expect(headLink('link[hreflang="x-default"]')).toBe(`${siteUrl}/projetos/${slug}`);
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  });

  it('o 404 não declara canonical', () => {
    const home = renderRoute('/');
    expect(headLink('link[rel="canonical"]')).toBe(`${siteUrl}/`);
    home.unmount();
    renderRoute('/en/nada');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});

describe('tradução automática do navegador', () => {
  it('nomes próprios e stack ficam marcados com translate="no"', () => {
    renderRoute('/projetos/volei');
    expect(screen.getByRole('heading', { level: 1, name: 'Falta 1' })).toHaveAttribute(
      'translate',
      'no',
    );
    expect(screen.getByText('PostGIS')).toHaveAttribute('translate', 'no');
  });

  it('trocar de idioma monta a página de novo, sem reaproveitar os nós de texto', () => {
    renderRoute('/projetos/volei');
    const antes = screen.getByRole('heading', { level: 1, name: 'Falta 1' });
    fireEvent.click(languageSwitch(/English/));
    const depois = screen.getByRole('heading', { level: 1, name: 'Falta 1' });
    expect(depois).not.toBe(antes);
    expect(antes).not.toBeInTheDocument();
  });
});

describe('Open Graph no navegador', () => {
  it('a navegação troca as tags da prévia sem duplicar', () => {
    const slug = projects[0]?.slug ?? '';
    const pt = renderRoute('/');
    pt.unmount();
    renderRoute(`/en/projects/${slug}`);
    const og = document.head.querySelectorAll('meta[property="og:url"]');
    expect(og).toHaveLength(1);
    expect(og[0]).toHaveAttribute('content', `${siteUrl}/en/projects/${slug}`);
    expect(document.head.querySelector('meta[property="og:image"]')).toHaveAttribute(
      'content',
      `${siteUrl}/og/og-en.png`,
    );
  });
});
