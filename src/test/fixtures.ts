import type { OpenProject, PrivateProject } from '../types/project';

const base = {
  tagline: 'Tagline de teste',
  status: 'produção' as const,
  stack: ['TypeScript'],
  problem: 'Problema de teste',
  solution: 'Solução de teste',
  highlights: ['Destaque de teste'],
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
      { label: 'API', url: 'https://github.com/exemplo/api' },
      { label: 'App', url: 'https://github.com/exemplo/app' },
    ],
    demo: 'https://aberto.example.com',
  },
};
