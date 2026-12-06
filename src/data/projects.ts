import type { Project } from '../types/project';

/**
 * Fonte única de conteúdo do hub. Gerado a partir de `content/fichas/`.
 * Para adicionar um projeto, acrescente um objeto aqui; nenhum componente muda.
 *
 * TODO(José): confirmar a ordem dos projetos e quais ficam em destaque.
 */
export const projects: Project[] = [
  {
    slug: 'pedidos-por-obra',
    name: 'Pedidos por Obra',
    tagline: 'Pedidos de compra para construtoras, em uso diário desde setembro de 2026.',
    visibility: 'private',
    status: 'produção',
    featured: true,
    stack: [
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'React',
      'Mantine',
      'TanStack Query',
      'TypeScript',
      'GitHub Actions',
    ],
    problem:
      'Em uma construtora, quem está na obra pedia material ao comprador por WhatsApp. Os pedidos se perdiam na conversa, ninguém sabia o que já tinha sido comprado, todo pedido era urgente e, quando o material não chegava, não havia registro de quem pediu o quê e quando.',
    solution:
      'Um sistema web multiempresa em que o solicitante, pelo celular, cria pedidos com itens, quantidade, urgência e data de necessidade, e o comprador, no escritório, filtra, acompanha o status, pede informação e gera a planilha de cotação no modelo que já usava. Os dois recebem avisos quando o outro lado mexe no pedido, todo evento fica no histórico, e o solicitante tem um diário de obra pessoal e imutável.',
    highlights: [
      'Isolamento multiempresa por construção: o identificador da empresa vem do token, nunca da requisição; guards globais fechados por padrão; recurso de outra empresa responde 404; Row Level Security em todas as tabelas, com teste que falha se uma tabela nova nascer sem RLS.',
      'Segurança com dados reais desde o primeiro dia: login em tempo constante, limite de tentativas por IP e por conta, troca de senha derruba as outras sessões, validação de upload pelo conteúdo do arquivo e backup diário cifrado com chave pública, com teste de restauração mensal.',
      'Paginação por cursor na lista infinita, para que um pedido que muda de status entre duas cargas não faça a lista pular itens.',
      'Produto guiado pelo uso real: no piloto de 4 semanas, 79% dos pedidos foram direto de "solicitado" para "comprado", e o fluxo foi ajustado a partir disso. Depois do piloto, a empresa trocou o WhatsApp pelo sistema.',
      'Cada mudança vinda do uso vira uma decisão de produto escrita e aprovada antes do código.',
    ],
    quality: [
      '179 testes unitários e 162 e2e (contra PostgreSQL) na API; 102 testes no frontend.',
      'Gate antes de todo PR: lint, unitários, e2e, build e auditoria de dependências.',
      'Deploy automático a cada merge na main; migrations só de acréscimo por release.',
      'Desenvolvido com Claude Code, sem acesso do agente a credenciais ou dados de produção.',
    ],
    media: [],
    // Demo com dados fictícios: Fase 4. Até lá, a página mostra "demonstração disponível sob pedido".
    links: {},
  },
  {
    slug: 'controle-diarias',
    name: 'Controle de Diárias',
    tagline: 'Presença e apuração de diárias de obra, com recibo em PDF, em uso real.',
    visibility: 'open',
    status: 'produção',
    featured: true,
    stack: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'Vitest', 'Docker'],
    problem:
      'Uma empreiteira com várias frentes de trabalho precisa responder, toda quinzena e sem erro, quem trabalhou quantos dias e em qual obra, quanto cada pessoa tem a receber, e imprimir o recibo que ela vai assinar. Isso vivia em planilha, papel e memória, e o erro só aparecia no recibo depois de assinado.',
    solution:
      'Um sistema web que lança só as exceções (falta, abono, atestado, meia diária) em uma grade por obra e quinzena, calcula a remuneração, controla adiantamentos em parcelas, fecha e reabre quinzenas, e gera os documentos em PDF: recibos, folhas de ponto, relatórios de fechamento e de remuneração, fechamento mensal e cesta básica.',
    highlights: [
      'Regras de negócio num pacote de domínio puro: o lint proíbe que ele importe banco, HTTP, ambiente ou relógio, e seus testes rodam em segundos sem nada no ar.',
      'Dinheiro em centavos inteiros, regra escrita para o meio centavo, datas sem fuso, relógio injetável e valor por extenso derivado do número.',
      'Regras que se contradizem modeladas explicitamente, cada uma com seu ADR (26 no total): falta zera a gratificação da quinzena salvo se abonada; atestado paga a diária mas não a gratificação; diária ausente não é diária zero.',
      'Base de cálculo congelada na abertura do período: um aumento hoje não altera uma quinzena já assinada.',
      'Nenhum dado real no repositório, e isso é verificado: pre-commit e job de CI barram arquivos de dados e chaves privadas; o seed é gerado por código com semente fixa.',
    ],
    quality: [
      '700 testes em Vitest: 314 no domínio, 206 na API e 180 na web, incluindo integração contra PostgreSQL.',
      'CI com typecheck, ESLint e Prettier, testes, build, migração e seed contra Postgres e cobertura.',
      'Backup cifrado restaurado de verdade no CI a cada PR, com os dados comparados tabela por tabela.',
      'Um PR por mudança, CHANGELOG e registro de retrabalhos com o que impede cada erro de voltar.',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/controle-diarias/painel.png',
        width: 1440,
        height: 1000,
        alt: 'Painel da empresa: a quinzena em apuração com os dias úteis até poder fechar, o que pede atenção antes de fechar e as obras em cartões com a presença de cada dia.',
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/apuracao.png',
        width: 1440,
        height: 1000,
        alt: 'Apuração de uma obra numa quinzena em aberto: os números da obra no topo, a grade de dias com as exceções em destaque e a coluna lateral com quem pede atenção e os adiantamentos.',
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/cadastro.png',
        width: 1440,
        height: 1000,
        alt: 'Cadastro de uma obra: os dados dela e, embaixo, quem trabalha nela, com admissão, saída, função, vínculo e remuneração, além do formulário de transferência para outra obra.',
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/recibo.png',
        width: 900,
        height: 1273,
        alt: 'Recibos da obra em PDF, três por folha, com o valor em destaque e cada parcela escrita por extenso.',
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/folha.png',
        width: 900,
        height: 1273,
        alt: 'Folha de ponto semanal em PDF, com um bloco por pessoa e uma célula por dia para assinar.',
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/relatorio.png',
        width: 900,
        height: 1273,
        alt: 'Relatório de fechamento em PDF: o resumo da quinzena, uma tabela por obra e o quadro de atenção com o motivo de cada pessoa.',
      },
    ],
    links: {
      repo: [
        { label: 'Repositório', url: 'https://github.com/JoseBaptistaSjr/PortAgenteControle' },
      ],
    },
  },
  {
    slug: 'volei',
    name: 'Falta 1',
    tagline: 'App para encontrar peladas de vôlei por perto, preencher vagas e avaliar jogadores.',
    visibility: 'open',
    status: 'em desenvolvimento',
    stack: [
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'PostGIS',
      'Supabase Auth',
      'Expo',
      'React Native',
      'Zustand',
      'TypeScript',
    ],
    problem:
      'Jogadores amadores de vôlei organizam peladas por grupos de WhatsApp: faltam jogadores, vagas ficam vazias, ninguém sabe quem vai de fato e quem costuma desistir em cima da hora.',
    solution:
      'Um app mobile e uma API para encontrar partidas próximas por geolocalização, entrar com um toque ou na lista de espera, organizar partidas (vagas, custo, Pix, grupo) e avaliar habilidade e conduta depois do jogo, com alertas e push quando surge uma partida por perto.',
    highlights: [
      'Vagas sem condição de corrida: lock pessimista na partida; um e2e dispara 10 entradas simultâneas numa partida de 5 vagas e verifica exatamente 5 confirmações e a lista de espera ordenada.',
      'Busca geoespacial com PostGIS: um índice GiST de expressão levou a consulta de 212 ms para 22 ms com 200 mil partidas, e um teste garante que o índice continua no plano.',
      'Lista de espera, quórum e ciclo de vida na mesma transação, com notificações enviadas só depois do commit.',
      'No app, estado assíncrono previsível: carregamento separado por contexto e descarte de respostas atrasadas; sessão guardada no keychain com um adaptador que contorna o limite de 2 KB do SecureStore.',
      'Modo demo sem nenhuma conta: um comando sobe API, banco e dados de exemplo, e a API se recusa a subir nesse modo em produção.',
    ],
    quality: [
      'API: 173 testes unitários (serviços com 88–100% de cobertura) e 43 e2e contra PostgreSQL/PostGIS real.',
      'App: 65 testes com Jest e React Native Testing Library.',
      'CI com lint, typecheck, testes, e2e, build Docker e bundle Android de produção.',
      'Desenvolvimento guiado por spec com Claude Code, decisões registradas antes da implementação e um PR por etapa.',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/volei/home.jpg',
        width: 610,
        height: 1356,
        alt: 'Tela inicial: partidas próximas com filtros de nível e raio.',
      },
      {
        type: 'image',
        src: '/projects/volei/match.jpg',
        width: 610,
        height: 1356,
        alt: 'Detalhe da partida com chave Pix, grupo do WhatsApp e jogadores confirmados.',
      },
      {
        type: 'image',
        src: '/projects/volei/create.jpg',
        width: 610,
        height: 1356,
        alt: 'Formulário de criação de partida.',
      },
      {
        type: 'image',
        src: '/projects/volei/my-matches.jpg',
        width: 610,
        height: 1356,
        alt: 'Minhas partidas: as que organizo e as de que participo.',
      },
      {
        type: 'image',
        src: '/projects/volei/profile.jpg',
        width: 610,
        height: 1356,
        alt: 'Perfil do jogador com estatísticas.',
      },
    ],
    links: {
      repo: [
        { label: 'API', url: 'https://github.com/JoseBaptistaSjr/lfg-volley-backend' },
        { label: 'App mobile', url: 'https://github.com/JoseBaptistaSjr/lfg-volley-mobile' },
      ],
    },
  },
  {
    slug: 'zeh-ofertas',
    name: 'Zeh Ofertas',
    tagline:
      'Automação de marketing de afiliados: do garimpo de ofertas ao Instagram e ao app mobile.',
    visibility: 'open',
    status: 'concluído',
    stack: [
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Redis',
      'Cloudflare R2',
      'Meta Graph API',
      'Gemini',
      'Expo',
      'React Native',
      'TanStack Query',
    ],
    problem:
      'Divulgar ofertas de afiliado exige garimpar produtos, publicar no Instagram, responder a cada pessoa interessada e levá-la até a oferta, um trabalho manual que se repete a cada produto.',
    solution:
      'Um backend com dashboard que importa ofertas da Shopee e de CSV, publica Reels no Instagram com legenda gerada por IA, responde automaticamente a comentários de interesse com o link de afiliado e leva o consumidor, por deep link, a um app mobile com vitrine, busca, favoritos na nuvem e modo escuro.',
    highlights: [
      'Revisão de segurança antes de abrir o código, com cada achado corrigido e provado por teste: papéis negando por padrão, webhook da Meta com assinatura HMAC verificada, scraper protegido contra SSRF e backup separado do bucket público.',
      'Pipeline de Reels em 6 fases, com recuperação de jobs travados e upload por stream, sem carregar o vídeo na memória.',
      'Modo demo sem chaves de terceiros: cada integração sem configuração fica desligada e responde 503 dizendo o que falta; a configuração é validada no boot.',
      'Escrever os testes que faltavam revelou bugs reais, como jobs que podiam ficar presos para sempre e um app que deslogava o usuário ao abrir sem internet; cada correção entrou com o teste que falhava antes dela.',
    ],
    quality: [
      'Backend: 103 testes unitários e 47 e2e de segurança e modo demo, com CI em Node 20 e 22.',
      'App: 28 testes cobrindo autenticação e favoritos, incluindo cenários de falha.',
      'Migrations SQL manuais e idempotentes, cada uma com rollback; branch por mudança e conventional commits.',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/zeh-ofertas/home.jpg',
        width: 610,
        height: 1356,
        alt: 'Tela inicial do app com carrossel de destaques, filtros por categoria e ofertas.',
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/detail.jpg',
        width: 610,
        height: 1356,
        alt: 'Detalhe de uma oferta.',
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/dark.jpg',
        width: 610,
        height: 1356,
        alt: 'Tela inicial no modo escuro.',
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/wishlist.jpg',
        width: 610,
        height: 1356,
        alt: 'Favoritos no modo escuro.',
      },
    ],
    links: {
      repo: [
        { label: 'Backend', url: 'https://github.com/JoseBaptistaSjr/zeh-ofertas-hub' },
        { label: 'App mobile', url: 'https://github.com/JoseBaptistaSjr/zeh-ofertas-app' },
      ],
    },
  },
];

/** Projetos em destaque primeiro, mantendo a ordem do arquivo dentro de cada grupo. */
export function sortProjects(list: readonly Project[]): Project[] {
  return [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
}

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
