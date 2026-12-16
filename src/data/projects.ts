import type { Project } from '../types/project';

/**
 * Fonte única de conteúdo do hub. Gerado a partir de `content/fichas/`.
 * Para adicionar um projeto, acrescente um objeto aqui; nenhum componente muda.
 *
 * Cada texto tem `pt` e `en` lado a lado. Glossário da tradução, para manter os termos iguais:
 * obra → job site · diária → daily wage · quinzena → two-week pay period ·
 * construtora → construction company · empreiteira → contractor · pelada → pickup game.
 * Nomes próprios não traduzem; na primeira menção em inglês, uma explicação curta entre parênteses.
 *
 * TODO(José): confirmar a ordem dos projetos e quais ficam em destaque.
 */
export const projects: Project[] = [
  {
    slug: 'pedidos-por-obra',
    name: 'Pedidos por Obra',
    tagline: {
      pt: 'Pedidos de compra para construtoras, em uso diário desde setembro de 2026.',
      en: 'Pedidos por Obra (purchase orders per job site): purchase requests for construction companies, in daily use since September 2026.',
    },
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
    problem: {
      pt: 'Em uma construtora, quem está na obra pedia material ao comprador por WhatsApp. Os pedidos se perdiam na conversa, ninguém sabia o que já tinha sido comprado, todo pedido era urgente e, quando o material não chegava, não havia registro de quem pediu o quê e quando.',
      en: 'At a construction company, people on the job site asked the buyer for materials over WhatsApp. Requests got lost in the chat, nobody knew what had already been bought, every request was urgent, and when the material did not arrive there was no record of who asked for what, and when.',
    },
    solution: {
      pt: 'Um sistema web multiempresa em que o solicitante, pelo celular, cria pedidos com itens, quantidade, urgência e data de necessidade, e o comprador, no escritório, filtra, acompanha o status, pede informação e gera a planilha de cotação no modelo que já usava. Os dois recebem avisos quando o outro lado mexe no pedido, todo evento fica no histórico, e o solicitante tem um diário de obra pessoal e imutável.',
      en: 'A multi-tenant web app. On their phone, the requester creates orders with items, quantity, urgency and the date they are needed. At the office, the buyer filters them, tracks their status, asks for details and generates the quote spreadsheet in the format they already used. Both get notified when the other side changes an order, every event goes into the history, and the requester has a personal, immutable site log.',
    },
    highlights: [
      {
        pt: 'Isolamento multiempresa por construção: o identificador da empresa vem do token, nunca da requisição; guards globais fechados por padrão; recurso de outra empresa responde 404; Row Level Security em todas as tabelas, com teste que falha se uma tabela nova nascer sem RLS.',
        en: "Tenant isolation by design: the company ID comes from the token, never from the request; global guards deny by default; another company's resource returns 404; Row Level Security on every table, with a test that fails if a new table is created without RLS.",
      },
      {
        pt: 'Segurança com dados reais desde o primeiro dia: login em tempo constante, limite de tentativas por IP e por conta, troca de senha derruba as outras sessões, validação de upload pelo conteúdo do arquivo e backup diário cifrado com chave pública, com teste de restauração mensal.',
        en: 'Security for real data from day one: constant-time login, rate limiting per IP and per account, a password change ends all other sessions, uploads validated by file content, and a daily backup encrypted with a public key, with a monthly restore test.',
      },
      {
        pt: 'Paginação por cursor na lista infinita, para que um pedido que muda de status entre duas cargas não faça a lista pular itens.',
        en: 'Cursor pagination in the infinite list, so an order that changes status between two page loads does not make the list skip items.',
      },
      {
        pt: 'Produto guiado pelo uso real: no piloto de 4 semanas, 79% dos pedidos foram direto de "solicitado" para "comprado", e o fluxo foi ajustado a partir disso. Depois do piloto, a empresa trocou o WhatsApp pelo sistema.',
        en: 'Product driven by real use: in the 4-week pilot, 79% of orders went straight from "requested" to "purchased", and the flow was adjusted based on that. After the pilot, the company replaced WhatsApp with the system.',
      },
      {
        pt: 'Cada mudança vinda do uso vira uma decisão de produto escrita e aprovada antes do código.',
        en: 'Every change that comes from real use becomes a written product decision, approved before any code.',
      },
    ],
    quality: [
      {
        pt: '179 testes unitários e 162 e2e (contra PostgreSQL) na API; 102 testes no frontend.',
        en: '179 unit tests and 162 e2e tests (against PostgreSQL) in the API; 102 tests in the frontend.',
      },
      {
        pt: 'Gate antes de todo PR: lint, unitários, e2e, build e auditoria de dependências.',
        en: 'A gate before every PR: lint, unit tests, e2e tests, build and dependency audit.',
      },
      {
        pt: 'Deploy automático a cada merge na main; migrations só de acréscimo por release.',
        en: 'Automatic deploy on every merge to main; additive-only migrations per release.',
      },
      {
        pt: 'Desenvolvido com Claude Code, sem acesso do agente a credenciais ou dados de produção.',
        en: 'Built with Claude Code; the agent has no access to credentials or production data.',
      },
    ],
    media: [],
    // Demo com dados fictícios: Fase 4. Até lá, a página mostra "demonstração disponível sob pedido".
    links: {},
  },
  {
    slug: 'controle-diarias',
    name: 'Controle de Diárias',
    tagline: {
      pt: 'Presença e apuração de diárias de obra, com recibo em PDF, em uso real.',
      en: 'Attendance and daily-wage calculation for construction crews, with PDF receipts, in real use.',
    },
    visibility: 'open',
    status: 'produção',
    featured: true,
    stack: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'Vitest', 'Docker'],
    problem: {
      pt: 'Uma empreiteira com várias frentes de trabalho precisa responder, toda quinzena e sem erro, quem trabalhou quantos dias e em qual obra, quanto cada pessoa tem a receber, e imprimir o recibo que ela vai assinar. Isso vivia em planilha, papel e memória, e o erro só aparecia no recibo depois de assinado.',
      en: 'A contractor with crews on several job sites has to answer, every two-week pay period and without mistakes, who worked how many days and on which site, how much each person is owed, and print the receipt they will sign. This lived in spreadsheets, paper and memory, and mistakes only showed up on the receipt after it was signed.',
    },
    solution: {
      pt: 'Um sistema web que lança só as exceções (falta, abono, atestado, meia diária) em uma grade por obra e quinzena, calcula a remuneração, controla adiantamentos em parcelas, fecha e reabre quinzenas, e gera os documentos em PDF: recibos, folhas de ponto, relatórios de fechamento e de remuneração, fechamento mensal e cesta básica.',
      en: 'A web app where only the exceptions (absence, excused absence, medical leave, half day) are entered in a grid per job site and pay period. It calculates pay, tracks advances paid in installments, closes and reopens pay periods, and generates the PDF documents: receipts, timesheets, closing and pay reports, the monthly closing and the food-basket benefit.',
    },
    highlights: [
      {
        pt: 'Regras de negócio num pacote de domínio puro: o lint proíbe que ele importe banco, HTTP, ambiente ou relógio, e seus testes rodam em segundos sem nada no ar.',
        en: 'Business rules in a pure domain package: lint forbids it from importing the database, HTTP, environment or clock, and its tests run in seconds with nothing else running.',
      },
      {
        pt: 'Dinheiro em centavos inteiros, regra escrita para o meio centavo, datas sem fuso, relógio injetável e valor por extenso derivado do número.',
        en: 'Money in integer cents, a written rule for the half cent, dates without time zones, an injectable clock, and the amount in words derived from the number.',
      },
      {
        pt: 'Regras que se contradizem modeladas explicitamente, cada uma com seu ADR (26 no total): falta zera a gratificação da quinzena salvo se abonada; atestado paga a diária mas não a gratificação; diária ausente não é diária zero.',
        en: "Conflicting rules modeled explicitly, each with its own ADR (26 in total): an absence cancels the period's bonus unless it is excused; medical leave pays the daily wage but not the bonus; a missing day is not a zero day.",
      },
      {
        pt: 'Base de cálculo congelada na abertura do período: um aumento hoje não altera uma quinzena já assinada.',
        en: 'The pay basis is frozen when the period opens: a raise today does not change a pay period that was already signed.',
      },
      {
        pt: 'Nenhum dado real no repositório, e isso é verificado: pre-commit e job de CI barram arquivos de dados e chaves privadas; o seed é gerado por código com semente fixa.',
        en: 'No real data in the repository, and that is enforced: a pre-commit hook and a CI job block data files and private keys; the seed is generated by code with a fixed random seed.',
      },
    ],
    quality: [
      {
        pt: '700 testes em Vitest: 314 no domínio, 206 na API e 180 na web, incluindo integração contra PostgreSQL.',
        en: '700 Vitest tests: 314 in the domain, 206 in the API and 180 in the web app, including integration tests against PostgreSQL.',
      },
      {
        pt: 'CI com typecheck, ESLint e Prettier, testes, build, migração e seed contra Postgres e cobertura.',
        en: 'CI with typecheck, ESLint and Prettier, tests, build, migrations and seed against Postgres, and coverage.',
      },
      {
        pt: 'Backup cifrado restaurado de verdade no CI a cada PR, com os dados comparados tabela por tabela.',
        en: 'The encrypted backup is actually restored in CI on every PR, with the data compared table by table.',
      },
      {
        pt: 'Um PR por mudança, CHANGELOG e registro de retrabalhos com o que impede cada erro de voltar.',
        en: 'One PR per change, a CHANGELOG, and a rework log recording what keeps each mistake from coming back.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/controle-diarias/painel.png',
        width: 1440,
        height: 1000,
        alt: {
          pt: 'Painel da empresa: a quinzena em apuração com os dias úteis até poder fechar, o que pede atenção antes de fechar e as obras em cartões com a presença de cada dia.',
          en: "Company dashboard: the pay period being calculated, with the working days left before it can be closed, what needs attention before closing, and the job sites as cards with each day's attendance.",
        },
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/apuracao.png',
        width: 1440,
        height: 1000,
        alt: {
          pt: 'Apuração de uma obra numa quinzena em aberto: os números da obra no topo, a grade de dias com as exceções em destaque e a coluna lateral com quem pede atenção e os adiantamentos.',
          en: "Calculation for one job site in an open pay period: the site's numbers at the top, the grid of days with exceptions highlighted, and a side column with who needs attention and the advances.",
        },
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/cadastro.png',
        width: 1440,
        height: 1000,
        alt: {
          pt: 'Cadastro de uma obra: os dados dela e, embaixo, quem trabalha nela, com admissão, saída, função, vínculo e remuneração, além do formulário de transferência para outra obra.',
          en: 'Job site record: its details and, below, who works there, with start date, end date, role, employment type and pay, plus the form to transfer someone to another site.',
        },
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/recibo.png',
        width: 900,
        height: 1273,
        alt: {
          pt: 'Recibos da obra em PDF, três por folha, com o valor em destaque e cada parcela escrita por extenso.',
          en: 'Job site receipts in PDF, three per page, with the amount highlighted and each installment written out in words.',
        },
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/folha.png',
        width: 900,
        height: 1273,
        alt: {
          pt: 'Folha de ponto semanal em PDF, com um bloco por pessoa e uma célula por dia para assinar.',
          en: 'Weekly timesheet in PDF, with one block per person and one cell per day to sign.',
        },
      },
      {
        type: 'image',
        src: '/projects/controle-diarias/relatorio.png',
        width: 900,
        height: 1273,
        alt: {
          pt: 'Relatório de fechamento em PDF: o resumo da quinzena, uma tabela por obra e o quadro de atenção com o motivo de cada pessoa.',
          en: 'Closing report in PDF: the pay period summary, one table per job site, and the attention box with the reason for each person.',
        },
      },
    ],
    links: {
      repo: [
        {
          label: { pt: 'Repositório', en: 'Repository' },
          url: 'https://github.com/JoseBaptistaSjr/PortAgenteControle',
        },
      ],
    },
  },
  {
    slug: 'volei',
    name: 'Falta 1',
    tagline: {
      pt: 'App para encontrar peladas de vôlei por perto, preencher vagas e avaliar jogadores.',
      en: 'Falta 1 (pickup volleyball): an app to find pickup volleyball games nearby, fill open spots and rate players.',
    },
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
    problem: {
      pt: 'Jogadores amadores de vôlei organizam peladas por grupos de WhatsApp: faltam jogadores, vagas ficam vazias, ninguém sabe quem vai de fato e quem costuma desistir em cima da hora.',
      en: 'Amateur volleyball players organize pickup games in WhatsApp groups: games are short of players, spots stay empty, and nobody knows who will actually show up or who tends to drop out at the last minute.',
    },
    solution: {
      pt: 'Um app mobile e uma API para encontrar partidas próximas por geolocalização, entrar com um toque ou na lista de espera, organizar partidas (vagas, custo, Pix, grupo) e avaliar habilidade e conduta depois do jogo, com alertas e push quando surge uma partida por perto.',
      en: 'A mobile app and an API to find nearby games by location, join with one tap or get on the waitlist, organize games (spots, cost, Pix payment, group chat) and rate skill and behavior after the game, with alerts and push notifications when a game shows up nearby.',
    },
    highlights: [
      {
        pt: 'Vagas sem condição de corrida: lock pessimista na partida; um e2e dispara 10 entradas simultâneas numa partida de 5 vagas e verifica exatamente 5 confirmações e a lista de espera ordenada.',
        en: 'Spots without race conditions: a pessimistic lock on the game; an e2e test fires 10 simultaneous joins at a 5-spot game and checks for exactly 5 confirmations and an ordered waitlist.',
      },
      {
        pt: 'Busca geoespacial com PostGIS: um índice GiST de expressão levou a consulta de 212 ms para 22 ms com 200 mil partidas, e um teste garante que o índice continua no plano.',
        en: 'Geospatial search with PostGIS: a GiST expression index took the query from 212 ms to 22 ms with 200,000 games, and a test makes sure the index stays in the query plan.',
      },
      {
        pt: 'Lista de espera, quórum e ciclo de vida na mesma transação, com notificações enviadas só depois do commit.',
        en: 'Waitlist, quorum and game lifecycle in the same transaction, with notifications sent only after the commit.',
      },
      {
        pt: 'No app, estado assíncrono previsível: carregamento separado por contexto e descarte de respostas atrasadas; sessão guardada no keychain com um adaptador que contorna o limite de 2 KB do SecureStore.',
        en: "Predictable async state in the app: loading state split by context and late responses discarded; the session is stored in the keychain through an adapter that works around SecureStore's 2 KB limit.",
      },
      {
        pt: 'Modo demo sem nenhuma conta: um comando sobe API, banco e dados de exemplo, e a API se recusa a subir nesse modo em produção.',
        en: 'Demo mode with no accounts needed: one command starts the API, the database and sample data, and the API refuses to start in this mode in production.',
      },
    ],
    quality: [
      {
        pt: 'API: 173 testes unitários (serviços com 88–100% de cobertura) e 43 e2e contra PostgreSQL/PostGIS real.',
        en: 'API: 173 unit tests (services at 88–100% coverage) and 43 e2e tests against a real PostgreSQL/PostGIS.',
      },
      {
        pt: 'App: 65 testes com Jest e React Native Testing Library.',
        en: 'App: 65 tests with Jest and React Native Testing Library.',
      },
      {
        pt: 'CI com lint, typecheck, testes, e2e, build Docker e bundle Android de produção.',
        en: 'CI with lint, typecheck, tests, e2e tests, a Docker build and a production Android bundle.',
      },
      {
        pt: 'Desenvolvimento guiado por spec com Claude Code, decisões registradas antes da implementação e um PR por etapa.',
        en: 'Spec-driven development with Claude Code, decisions recorded before implementation, and one PR per step.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/volei/home.jpg',
        width: 610,
        height: 1356,
        alt: {
          pt: 'Tela inicial: partidas próximas com filtros de nível e raio.',
          en: 'Home screen: nearby games with skill level and distance filters.',
        },
      },
      {
        type: 'image',
        src: '/projects/volei/match.jpg',
        width: 610,
        height: 1356,
        alt: {
          pt: 'Detalhe da partida com chave Pix, grupo do WhatsApp e jogadores confirmados.',
          en: 'Game details with the Pix payment key, the WhatsApp group and confirmed players.',
        },
      },
      {
        type: 'image',
        src: '/projects/volei/create.jpg',
        width: 610,
        height: 1356,
        alt: { pt: 'Formulário de criação de partida.', en: 'Form to create a game.' },
      },
      {
        type: 'image',
        src: '/projects/volei/my-matches.jpg',
        width: 610,
        height: 1356,
        alt: {
          pt: 'Minhas partidas: as que organizo e as de que participo.',
          en: 'My games: the ones I organize and the ones I play in.',
        },
      },
      {
        type: 'image',
        src: '/projects/volei/profile.jpg',
        width: 610,
        height: 1356,
        alt: { pt: 'Perfil do jogador com estatísticas.', en: 'Player profile with stats.' },
      },
    ],
    links: {
      repo: [
        {
          label: { pt: 'API', en: 'API' },
          url: 'https://github.com/JoseBaptistaSjr/lfg-volley-backend',
        },
        {
          label: { pt: 'App mobile', en: 'Mobile app' },
          url: 'https://github.com/JoseBaptistaSjr/lfg-volley-mobile',
        },
      ],
    },
  },
  {
    slug: 'zeh-ofertas',
    name: 'Zeh Ofertas',
    tagline: {
      pt: 'Automação de marketing de afiliados: do garimpo de ofertas ao Instagram e ao app mobile.',
      en: 'Affiliate marketing automation: from finding deals to Instagram and the mobile app.',
    },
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
    problem: {
      pt: 'Divulgar ofertas de afiliado exige garimpar produtos, publicar no Instagram, responder a cada pessoa interessada e levá-la até a oferta, um trabalho manual que se repete a cada produto.',
      en: 'Promoting affiliate deals means hunting for products, posting on Instagram, replying to everyone who is interested and taking them to the deal: manual work that repeats for every product.',
    },
    solution: {
      pt: 'Um backend com dashboard que importa ofertas da Shopee e de CSV, publica Reels no Instagram com legenda gerada por IA, responde automaticamente a comentários de interesse com o link de afiliado e leva o consumidor, por deep link, a um app mobile com vitrine, busca, favoritos na nuvem e modo escuro.',
      en: 'A backend with a dashboard that imports deals from Shopee and from CSV, posts Instagram Reels with AI-generated captions, automatically replies to interested comments with the affiliate link, and takes the shopper, through a deep link, to a mobile app with a storefront, search, cloud-synced favorites and dark mode.',
    },
    highlights: [
      {
        pt: 'Revisão de segurança antes de abrir o código, com cada achado corrigido e provado por teste: papéis negando por padrão, webhook da Meta com assinatura HMAC verificada, scraper protegido contra SSRF e backup separado do bucket público.',
        en: 'A security review before open-sourcing the code, with every finding fixed and proven by a test: roles that deny by default, the Meta webhook with a verified HMAC signature, a scraper protected against SSRF, and backups kept apart from the public bucket.',
      },
      {
        pt: 'Pipeline de Reels em 6 fases, com recuperação de jobs travados e upload por stream, sem carregar o vídeo na memória.',
        en: 'A 6-stage Reels pipeline, with recovery of stuck jobs and streamed uploads that never load the video into memory.',
      },
      {
        pt: 'Modo demo sem chaves de terceiros: cada integração sem configuração fica desligada e responde 503 dizendo o que falta; a configuração é validada no boot.',
        en: 'Demo mode without third-party keys: each unconfigured integration stays off and returns 503 saying what is missing; configuration is validated at startup.',
      },
      {
        pt: 'Escrever os testes que faltavam revelou bugs reais, como jobs que podiam ficar presos para sempre e um app que deslogava o usuário ao abrir sem internet; cada correção entrou com o teste que falhava antes dela.',
        en: 'Writing the missing tests uncovered real bugs, such as jobs that could stay stuck forever and an app that logged the user out when opened offline; each fix came with the test that failed before it.',
      },
    ],
    quality: [
      {
        pt: 'Backend: 103 testes unitários e 47 e2e de segurança e modo demo, com CI em Node 20 e 22.',
        en: 'Backend: 103 unit tests and 47 e2e tests for security and demo mode, with CI on Node 20 and 22.',
      },
      {
        pt: 'App: 28 testes cobrindo autenticação e favoritos, incluindo cenários de falha.',
        en: 'App: 28 tests covering authentication and favorites, including failure scenarios.',
      },
      {
        pt: 'Migrations SQL manuais e idempotentes, cada uma com rollback; branch por mudança e conventional commits.',
        en: 'Hand-written, idempotent SQL migrations, each with a rollback; one branch per change and conventional commits.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/zeh-ofertas/home.jpg',
        width: 610,
        height: 1356,
        alt: {
          pt: 'Tela inicial do app com carrossel de destaques, filtros por categoria e ofertas.',
          en: 'App home screen with a carousel of featured deals, category filters and deals.',
        },
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/detail.jpg',
        width: 610,
        height: 1356,
        alt: { pt: 'Detalhe de uma oferta.', en: 'Deal details.' },
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/dark.jpg',
        width: 610,
        height: 1356,
        alt: { pt: 'Tela inicial no modo escuro.', en: 'Home screen in dark mode.' },
      },
      {
        type: 'image',
        src: '/projects/zeh-ofertas/wishlist.jpg',
        width: 610,
        height: 1356,
        alt: { pt: 'Favoritos no modo escuro.', en: 'Favorites in dark mode.' },
      },
    ],
    links: {
      repo: [
        {
          label: { pt: 'Backend', en: 'Backend' },
          url: 'https://github.com/JoseBaptistaSjr/zeh-ofertas-hub',
        },
        {
          label: { pt: 'App mobile', en: 'Mobile app' },
          url: 'https://github.com/JoseBaptistaSjr/zeh-ofertas-app',
        },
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
