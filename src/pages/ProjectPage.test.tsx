import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { ProjectCaseStudy } from '../components/ProjectCaseStudy';
import { projects } from '../data/projects';
import { openWithLinks, privateWithDemo, privateWithoutDemo } from '../test/fixtures';
import type { Project } from '../types/project';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

function renderCaseStudy(project: Project) {
  return render(
    <MemoryRouter>
      <ProjectCaseStudy project={project} />
    </MemoryRouter>,
  );
}

function githubLinks(container: HTMLElement) {
  return [...container.querySelectorAll('a')].filter((a) => /github\.com/i.test(a.href));
}

describe('página de projeto', () => {
  it.each(projects.map((p) => [p.slug, p] as const))('renderiza %s', (_slug, project) => {
    renderRoute(`/projetos/${project.slug}`);
    expect(screen.getByRole('heading', { level: 1, name: project.name })).toBeInTheDocument();
    expect(document.title).toContain(project.name);
  });

  describe('projeto private', () => {
    const privados = projects.filter((p) => p.visibility === 'private');

    it.each(privados.map((p) => [p.slug] as const))(
      '%s não renderiza nenhum link para github.com (página inteira)',
      (slug) => {
        const { container } = renderRoute(`/projetos/${slug}`);
        expect(githubLinks(container)).toHaveLength(0);
      },
    );

    it('com links.demo, renderiza "Abrir demo" e o aviso de dados fictícios', () => {
      const { container } = renderCaseStudy(privateWithDemo);
      expect(screen.getByRole('link', { name: /Abrir demo/ })).toHaveAttribute(
        'href',
        'https://demo.example.com',
      );
      expect(screen.getByText('Código privado — demo com dados fictícios')).toBeInTheDocument();
      expect(githubLinks(container)).toHaveLength(0);
    });

    it('sem links.demo, informa "demonstração disponível sob pedido" com link de contato', () => {
      renderCaseStudy(privateWithoutDemo);
      expect(screen.getByText(/demonstração disponível sob pedido/)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Entre em contato' })).toHaveAttribute(
        'href',
        '/#contato',
      );
      expect(screen.queryByRole('link', { name: /Abrir demo/ })).not.toBeInTheDocument();
    });
  });

  describe('projeto open', () => {
    it('renderiza os links de repositório e demo quando existem', () => {
      renderCaseStudy(openWithLinks);
      expect(screen.getByRole('link', { name: /Repositório: API/ })).toHaveAttribute(
        'href',
        'https://github.com/exemplo/api',
      );
      expect(screen.getByRole('link', { name: /Repositório: App/ })).toHaveAttribute(
        'href',
        'https://github.com/exemplo/app',
      );
      expect(screen.getByRole('link', { name: /Abrir demo/ })).toHaveAttribute(
        'href',
        'https://aberto.example.com',
      );
    });

    it('links externos abrem em nova aba com rel seguro', () => {
      renderCaseStudy(openWithLinks);
      const link = screen.getByRole('link', { name: /Repositório: API/ });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('não mostra a seção de links quando não há repo nem demo', () => {
      renderCaseStudy({ ...openWithLinks, links: undefined });
      expect(screen.queryByRole('heading', { name: 'Links' })).not.toBeInTheDocument();
    });
  });

  it.each(projects.filter((p) => p.media?.length).map((p) => [p.slug, p] as const))(
    '%s mostra a galeria com todas as imagens e seus textos alternativos',
    (_slug, project) => {
      renderRoute(`/projetos/${project.slug}`);
      expect(screen.getByRole('heading', { name: 'Galeria' })).toBeInTheDocument();
      for (const m of project.media ?? []) {
        expect(screen.getByAltText(m.alt.pt)).toHaveAttribute('src', m.src);
      }
    },
  );

  it('tem botão "voltar aos projetos"', () => {
    renderCaseStudy(openWithLinks);
    expect(screen.getAllByRole('link', { name: /Voltar aos projetos/ }).length).toBeGreaterThan(0);
  });
});

describe('404', () => {
  it('/projetos/slug-que-nao-existe renderiza a página 404', () => {
    renderRoute('/projetos/slug-que-nao-existe');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página não encontrada' }),
    ).toBeInTheDocument();
  });

  it('rota desconhecida renderiza a página 404', () => {
    renderRoute('/qualquer/coisa');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página não encontrada' }),
    ).toBeInTheDocument();
  });
});
