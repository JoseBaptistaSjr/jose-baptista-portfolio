import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

function renderHome() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <AppRoutes />
    </MemoryRouter>,
  );
  const lista = screen.getByRole('region', { name: 'Projetos' });
  return within(lista).getAllByRole('article');
}

describe('Home', () => {
  it('renderiza um card para cada projeto', () => {
    const cards = renderHome();
    expect(cards).toHaveLength(projects.length);
    for (const p of projects) {
      expect(screen.getByRole('heading', { level: 3, name: p.name })).toBeInTheDocument();
    }
  });

  it('mostra os projetos featured antes dos demais', () => {
    const cards = renderHome();
    const nomes = cards.map((c) => within(c).getByRole('heading', { level: 3 }).textContent);
    const featured = (nome: string | null) => projects.find((p) => p.name === nome)?.featured;
    const flags = nomes.map((n) => Boolean(featured(n)));
    const primeiroComum = flags.indexOf(false);
    if (primeiroComum !== -1) {
      expect(flags.slice(primeiroComum)).not.toContain(true);
    }
  });

  it('mostra os contatos do perfil', () => {
    renderHome();
    const contato = screen.getByRole('region', { name: 'Contato' });
    expect(within(contato).getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    );
    expect(within(contato).getByRole('link', { name: /linkedin\.com\/in\// })).toHaveAttribute(
      'href',
      profile.linkedin,
    );
  });

  it('define o título da página', () => {
    renderHome();
    expect(document.title).toContain('José Baptista Jr');
  });
});
