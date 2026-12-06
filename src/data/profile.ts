export interface Profile {
  name: string;
  role: string;
  summary: string;
  github: string;
  linkedin?: string;
  email?: string;
}

export const profile: Profile = {
  name: 'José Baptista Jr',
  role: 'Desenvolvedor Full Stack — TypeScript, Node, React',
  // TODO(José): revisar o resumo (2 linhas).
  summary:
    'Construo sistemas do problema real à produção: dois deles estão em uso real em empresas da construção civil. ' +
    'Trabalho com NestJS, Fastify, React e React Native, com testes, CI e decisões documentadas.',
  github: 'https://github.com/JoseBaptistaSjr',
  linkedin: 'https://www.linkedin.com/in/jos%C3%A9-baptista-574a76277/',
  email: 'jose.baptistasjr@gmail.com',
};
