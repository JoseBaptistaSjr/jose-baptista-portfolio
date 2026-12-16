import type { OpenProject, PrivateProject } from '../types/project';

const base = {
  tagline: { pt: 'Tagline de teste', en: 'Test tagline' },
  status: 'produção' as const,
  stack: ['TypeScript'],
  problem: { pt: 'Problema de teste', en: 'Test problem' },
  solution: { pt: 'Solução de teste', en: 'Test solution' },
  highlights: [{ pt: 'Destaque de teste', en: 'Test highlight' }],
};

export const privateWithDemo: PrivateProject = {
  ...base,
  slug: 'privado-com-demo',
  name: 'Privado com demo',
  visibility: 'private',
  links: { demo: 'https://demo.example.com' },
};

export const privateWithoutDemo: PrivateProject = {
  ...base,
  slug: 'privado-sem-demo',
  name: 'Privado sem demo',
  visibility: 'private',
};

export const openWithLinks: OpenProject = {
  ...base,
  slug: 'aberto',
  name: 'Aberto',
  visibility: 'open',
  links: {
    repo: [
      { label: { pt: 'API', en: 'API' }, url: 'https://github.com/exemplo/api' },
      { label: { pt: 'App', en: 'App' }, url: 'https://github.com/exemplo/app' },
    ],
    demo: 'https://aberto.example.com',
  },
};
