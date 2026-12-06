import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Project } from '../types/project';
import { projects, sortProjects } from './projects';

describe('dados dos projetos', () => {
  it('tem slugs únicos', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('usa slugs válidos para URL', () => {
    for (const p of projects) expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('nenhum projeto private tem links.repo', () => {
    const privados = projects.filter((p) => p.visibility === 'private');
    expect(privados.length).toBeGreaterThan(0);
    for (const p of privados) {
      expect(p.links ?? {}).not.toHaveProperty('repo');
    }
  });

  it('nenhum projeto private aponta para github.com', () => {
    for (const p of projects.filter((p) => p.visibility === 'private')) {
      expect(JSON.stringify(p)).not.toMatch(/github\.com/i);
    }
  });

  it('toda mídia aponta para um arquivo existente em public/projects/<slug>/', () => {
    for (const p of projects) {
      for (const m of p.media ?? []) {
        expect(m.src.startsWith(`/projects/${p.slug}/`), m.src).toBe(true);
        expect(existsSync(resolve('public', `.${m.src}`)), m.src).toBe(true);
        expect(m.width).toBeGreaterThan(0);
        expect(m.height).toBeGreaterThan(0);
      }
    }
  });

  it('toda mídia declarada tem alt não vazio', () => {
    for (const p of projects) {
      for (const m of p.media ?? []) {
        expect(m.alt.trim(), `${p.slug}: ${m.src}`).not.toBe('');
      }
    }
  });
});

describe('sortProjects', () => {
  const make = (slug: string, featured?: boolean) => ({ slug, featured }) as unknown as Project;

  it('coloca os featured antes dos demais, mantendo a ordem dentro de cada grupo', () => {
    const lista = [make('a'), make('b', true), make('c'), make('d', true)];
    expect(sortProjects(lista).map((p) => p.slug)).toEqual(['b', 'd', 'a', 'c']);
  });

  it('não altera a lista original', () => {
    const lista = [make('a'), make('b', true)];
    sortProjects(lista);
    expect(lista.map((p) => p.slug)).toEqual(['a', 'b']);
  });
});
