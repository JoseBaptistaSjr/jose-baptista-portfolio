import type { Localized } from '../i18n/ui';

export interface Profile {
  name: string;
  role: Localized;
  summary: Localized;
  github: string;
  linkedin?: string;
  email?: string;
}

export const profile: Profile = {
  name: 'José Baptista Jr',
  role: {
    pt: 'Desenvolvedor Full Stack — TypeScript, Node, React',
    en: 'Full Stack Developer — TypeScript, Node, React',
  },
  // TODO(José): revisar o resumo (2 linhas) e, depois, a tradução.
  summary: {
    pt:
      'Construo sistemas do problema real à produção: dois deles estão em uso real em empresas da construção civil. ' +
      'Trabalho com NestJS, Fastify, React e React Native, com testes, CI e decisões documentadas.',
    en:
      'I build software from the real problem to production: two of my systems are in daily use at construction companies. ' +
      'I work with NestJS, Fastify, React and React Native, with tests, CI and documented decisions.',
  },
  github: 'https://github.com/JoseBaptistaSjr',
  linkedin: 'https://www.linkedin.com/in/jos%C3%A9-baptista-574a76277/',
  email: 'jose.baptistasjr@gmail.com',
};
