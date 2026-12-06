import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { openWithLinks, privateWithDemo, privateWithoutDemo } from '../test/fixtures';
import type { Project } from '../types/project';
import { ProjectCard } from './ProjectCard';

function renderCard(project: Project) {
  render(
    <MemoryRouter>
      <ProjectCard project={project} />
    </MemoryRouter>,
  );
}

describe('ProjectCard', () => {
  it('exibe o selo "Código privado" em projeto private', () => {
    renderCard(privateWithoutDemo);
    expect(screen.getByText('Código privado')).toBeInTheDocument();
  });

  it('não exibe o selo em projeto open', () => {
    renderCard(openWithLinks);
    expect(screen.queryByText('Código privado')).not.toBeInTheDocument();
  });

  it('exibe "Abrir demo" quando há links.demo', () => {
    renderCard(privateWithDemo);
    expect(screen.getByRole('link', { name: /Abrir demo/ })).toHaveAttribute(
      'href',
      'https://demo.example.com',
    );
  });

  it('não exibe "Abrir demo" sem links.demo', () => {
    renderCard(privateWithoutDemo);
    expect(screen.queryByRole('link', { name: /Abrir demo/ })).not.toBeInTheDocument();
  });

  it('leva ao estudo de caso', () => {
    renderCard(openWithLinks);
    expect(screen.getByRole('link', { name: /estudo de caso/ })).toHaveAttribute(
      'href',
      '/projetos/aberto',
    );
  });
});
