# Progresso

> A spec (`PORTFOLIO-HUB-SPEC.md`) e as fichas (`content/fichas/`) ficam só na máquina local,
> fora do git, porque contêm material de um repositório privado.

## Estado em 2026-12-05 — Fase 1 concluída

`npm test` (28 testes), `npm run lint` e `npm run build` passando com Node 24.

### Feito

- **Fase 0:** fichas em `content/fichas/` (pedidos-por-obra, agente-controle → hoje `controle-diarias`, volei, zeh-ofertas),
  revisadas por José; decisões registradas em `content/fichas/_decisoes.md`.
- **Fase 1:**
  - Setup Vite 8 + React 19 + TypeScript 6 + Tailwind 4 + React Router 8 + Vitest 5 + ESLint 10 +
    Prettier; `.nvmrc` = 24.
  - Modelo de dados com união discriminada: `PrivateProject` proíbe `links.repo` por tipo.
  - Home (hero, cards com destaque primeiro, contato), estudo de caso por projeto, 404.
  - `<title>` e meta description por página; skip link, foco visível, links externos anunciados.
  - `projects.ts` preenchido a partir das fichas.
  - `vercel.json` com rewrite de SPA; `README.md`.
  - Todos os critérios de aceite da seção 7 da spec cobertos por testes.

### Open Graph (2026-12-16, branch `feat/open-graph`)

Item 3 da revisão. `npm test` (105 testes), `npm run lint` e `npm run build` passando.

- `og:*` e `twitter:card` no HTML de cada página indexável, gerados junto com canonical e `hreflang`
  (`src/lib/head.ts`); o 404 não tem prévia.
- Imagem geral 1200×630 por idioma em `public/og/` (papel pontilhado, nome, cargo na faixa laranja,
  endereço do site), gerada com Pillow e fontes Noto, fora do repositório. Teste confere as dimensões.
- Falta, com José: conferir no Post Inspector do LinkedIn depois do deploy.

### Pré-renderização (2026-12-16, PR #4, publicado)

Item 2 da revisão. `npm test` (92 testes), `npm run lint` e `npm run build` passando.

- Build SSR de `src/entry-server.tsx` + `scripts/prerender.ts` (Node 24 roda TypeScript direto):
  12 páginas em `dist/` com conteúdo, título, descrição, `lang`, canonical e `hreflang` no HTML.
  Nenhuma dependência nova.
- `main.tsx` usa `hydrateRoot` quando o HTML vem pronto; teste hidrata cada página (e endereços de 404) e falha se houver divergência.
- `vercel.json`: o rewrite para `index.html` virou o 404 de cada idioma (`noindex`).
- `sitemap.xml` (gerado com as duas versões de cada página) e `robots.txt`.
- CI confere o conteúdo das páginas geradas e a ausência de inline em todo `dist/**/*.html`.

### Versão em inglês (2026-12-16, PR #3, publicado)

Item 1 da revisão `portfolio-melhorias.pdf`. `npm test` (67 testes), `npm run lint` e
`npm run build` passando.

- Rotas `/en` e `/en/projects/:slug` com o mesmo slug; o português continua em `/` e
  `/projetos/:slug`. Sem redirecionar pelo idioma do navegador.
- `src/i18n/ui.ts`: textos fixos da interface tipados (falta de tradução é erro de compilação);
  `useLocale()` por contexto a partir do `Layout`.
- Tipo `Localized` (`{ pt, en }`) em tagline, problema, solução, destaques, qualidade, `alt` da mídia,
  rótulo do repositório e em `profile.role`/`summary`. Glossário no topo de `projects.ts`.
- Botão PT/EN no cabeçalho para a página equivalente, com `hreflang` e `lang`. No celular o nome
  some do cabeçalho (fica só o "JB") para caber o botão.
- `usePageMeta` ajusta `<html lang>`, canonical e `hreflang` (pt-BR, en, x-default); o 404 não tem
  canonical. Só tem efeito para robôs depois da pré-renderização (item 2).
- Galeria em inglês com a legenda "the interface is in Portuguese".
- Tradução automática do Chrome: nomes próprios e stack com `translate="no"`, e a troca de idioma
  remonta a página (`key` por idioma no `Layout`), para nenhum texto ficar preso no idioma anterior.
- Falta conferir: tradução revisada por José, visual em 360 px nos dois idiomas, e o resumo do
  perfil (TODO) antes de fechar a tradução dele.

### Fase 3 — publicado (2026-12-06)

- Repositório público: https://github.com/JoseBaptistaSjr/jose-baptista-portfolio (spec e fichas
  ficam fora, no `.gitignore`).
- Site: https://jose-baptista-portfolio.vercel.app (Vercel, deploy automático a cada push
  na `main`). Rotas diretas e 404 conferidas por HTTP.
- O primeiro projeto na Vercel tinha sido ligado a uma cópia privada (`jose-baptista-portfolio-deploy`)
  e não recebia os pushes. Foi recriado, importando o repositório certo, e agora publica em
  `jose-baptista-portfolio.vercel.app`.
- LinkedIn e e-mail preenchidos em `profile.ts`; o vôlei se chama "Falta 1".

### Fase 2 — mídia (2026-12-06, parcial)

- Prints copiados dos repositórios públicos (só dados fictícios ou ofertas públicas do app):
  Controle de Diárias (6: painel, apuração, cadastro, recibo, folha de ponto, relatório), Falta 1
  (5 telas do app) e Zeh Ofertas (4 telas do app).
- Galeria com layout por proporção e imagem ampliável em nova aba; testes de arquivo existente e de
  renderização.
- Falta: vídeos curtos e mídia do Pedidos por Obra (com a demo, Fase 4).

### Segurança (2026-12-06)

- 2FA ativo no GitHub e na Vercel (confirmado por José).
- Headers de segurança no `vercel.json` (CSP restrita, HSTS, anti-iframe, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`), com teste.
- CI no GitHub Actions (lint, testes, build, checagem de inline contra a CSP) e Dependabot.
- Secret scanning, push protection e Dependabot alerts ativos nos seis repositórios públicos
  (conferido em 2026-12-06); nenhum alerta de segredo. Dependabot security updates ativo no hub,
  lfg-volley-backend, lfg-volley-mobile e zeh-ofertas-hub.
- PR #1 (TypeScript 7) fechado: o `typescript-eslint` ainda não suporta a nova versão. Versões
  principais do TypeScript são ignoradas no `dependabot.yml` até lá.
- Pendentes, com José:
  - apagar o repositório `jose-baptista-portfolio-deploy`;
  - segredos antigos no histórico do `zeh-ofertas-hub` (senha de admin e `JWT_SECRET` padrão, que o
    secret scanning não reconhece): trocar ou revogar se tiverem sido usados de verdade;
  - corrigir as dependências com alertas, em sessões de cada repositório: primeiro o
    PortAgenteControle (`fastify` e `fast-uri`, em uso real), depois os demais (há PRs do
    Dependabot abertos).

### Visual (2026-12-06)

- Visual retrô "impresso" aprovado por José: papel off-white, preto e laranja, cantos retos, bordas
  grossas, sombra dura, títulos em caixa alta e rótulos monoespaçados numerados.
- As cores e fontes ficam em `@theme` no `src/index.css`, e as classes compartilhadas em
  `src/components/styles.ts`.
- O laranja vivo é usado só como fundo com texto preto; para texto laranja, usa-se `brand-dark`
  (contraste AA).

### Diferenças em relação à spec

- `links.repo` virou uma lista `{ label, url }[]` (vôlei e Zeh Ofertas têm dois repositórios cada).
- Os links do projeto ficam na seção "Links", depois da galeria, na ordem da spec.
- O GitHub do perfil aparece só na home (hero e contato), não no cabeçalho nem no rodapé, para que a
  página de um projeto privado não tenha nenhum link para github.com.
- Dependências além das listadas na seção 2, todas de tooling dos itens já escolhidos:
  `@vitejs/plugin-react`, `@tailwindcss/vite`, `jsdom`, `@testing-library/dom`,
  `@testing-library/jest-dom`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`,
  `eslint-plugin-react-refresh`, `eslint-config-prettier`, `globals`, `@types/*`. Nenhuma
  dependência de runtime além de `react`, `react-dom` e `react-router`.

### Pendente (`TODO(José)`)

- `src/data/profile.ts`: revisão do resumo de 2 linhas (LinkedIn e e-mail já preenchidos).
- `src/data/projects.ts`: ordem dos projetos e destaques (hoje: Pedidos por Obra e Controle de Diárias
  em destaque). O vôlei se chama "Falta 1" (decidido).
- Fichas: hospedagem do Pedidos por Obra.

### Próximos passos

- **Revisão de 15/12 (`portfolio-melhorias.pdf`):** itens 4 a 9.
- **Fase 2 (restante):** vídeos de 30–60 s e mídia do Pedidos por Obra, preenchendo `media`.
- **Fase 3 (restante, com José):** atualizar LinkedIn e currículo com o link.
- **Fase 4:** demo do Pedidos por Obra no `pedidos-obra-api` (seção 10 da spec) e `links.demo`.
