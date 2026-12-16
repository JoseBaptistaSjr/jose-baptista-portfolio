import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { locales, type Localized } from '../i18n/ui';
import type { Project } from '../types/project';
import { profile } from './profile';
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

  it('toda mídia declarada tem alt não vazio nos dois idiomas', () => {
    for (const p of projects) {
      for (const m of p.media ?? []) {
        for (const locale of locales) {
          expect(m.alt[locale].trim(), `${p.slug}: ${m.src} (${locale})`).not.toBe('');
        }
      }
    }
  });

  it('todo texto de projeto existe, não vazio, em português e em inglês', () => {
    for (const p of projects) {
      const texts: [string, Localized][] = [
        ['tagline', p.tagline],
        ['problem', p.problem],
        ['solution', p.solution],
        ...p.highlights.map((h, i) => [`highlights[${i}]`, h] as [string, Localized]),
        ...(p.quality ?? []).map((q, i) => [`quality[${i}]`, q] as [string, Localized]),
        ...(p.media ?? []).map((m) => [`alt ${m.src}`, m.alt] as [string, Localized]),
      ];
      if (p.visibility === 'open') {
        for (const r of p.links?.repo ?? []) texts.push([`repo ${r.url}`, r.label]);
      }
      for (const [field, text] of texts) {
        for (const locale of locales) {
          expect(text[locale]?.trim(), `${p.slug}.${field} (${locale})`).toBeTruthy();
        }
      }
    }
  });

  it('o inglês é de fato outra versão, não uma cópia do português', () => {
    for (const p of projects) {
      expect(p.problem.en, p.slug).not.toBe(p.problem.pt);
      expect(p.solution.en, p.slug).not.toBe(p.solution.pt);
      p.highlights.forEach((h, i) => expect(h.en, `${p.slug}.highlights[${i}]`).not.toBe(h.pt));
    }
  });
});

describe('perfil', () => {
  it('tem cargo e resumo nos dois idiomas', () => {
    for (const locale of locales) {
      expect(profile.role[locale].trim()).not.toBe('');
      expect(profile.summary[locale].trim()).not.toBe('');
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
