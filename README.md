# Portfólio — José Baptista Jr

Hub com todos os meus projetos: um card por projeto na home e uma página de estudo de caso em
`/projetos/:slug`. Site 100% estático (Vite + React + TypeScript + Tailwind), sem backend, publicado
na Vercel.

**No ar:** https://jose-baptista-portfolio.vercel.app

## Como rodar

Requer Node 24 (`.nvmrc`).

```bash
nvm use
npm install
npm run dev        # http://localhost:5173
```

## Como testar

```bash
npm test           # Vitest + Testing Library
npm run lint       # ESLint + Prettier (--check)
npm run build      # typecheck + build de produção em dist/
npm run format     # aplica o Prettier
```

Os três primeiros precisam passar antes de qualquer entrega.

## Como adicionar um projeto

Todo o conteúdo fica em [`src/data/projects.ts`](src/data/projects.ts); nenhum componente muda.

1. Acrescente um objeto ao array `projects` seguindo o tipo `Project` de
   [`src/types/project.ts`](src/types/project.ts): `slug` (vira a URL), `name`, `tagline`,
   `visibility`, `status`, `stack`, `problem`, `solution`, `highlights` e, opcionalmente, `quality`,
   `media`, `links` e `featured`.
2. Coloque imagens e vídeos em `public/projects/<slug>/` e referencie-os em `media` como
   `/projects/<slug>/arquivo.png`, sempre com `alt` descritivo e `width`/`height` originais. A
   galeria usa a proporção: tela de computador ocupa a largura toda, documento ocupa metade e tela de
   celular, um terço. **Só dados fictícios.**
3. `featured: true` coloca o projeto no topo da home; dentro de cada grupo vale a ordem do arquivo.
4. Rode `npm test`: os testes verificam slugs únicos, `alt` em toda mídia e as regras de projeto
   privado.

### Projeto com código privado (`visibility: 'private'`)

- `links.repo` não pode existir: o tipo `PrivateProject` proíbe, e um teste sobre os dados confirma.
- `links.demo` é opcional e aponta para a **instância de demonstração**, nunca para a produção.
- O card mostra o selo "Código privado". A página mostra "Código privado — demo com dados fictícios"
  e o botão "Abrir demo" ou, sem demo, "demonstração disponível sob pedido" com link para o contato.

### Projeto aberto (`visibility: 'open'`)

`links.repo` é uma lista `{ label, url }`, porque um projeto pode ter mais de um repositório (ex.:
API + app mobile).

## Estrutura

```
src/
  data/          projects.ts (conteúdo), profile.ts (nome, resumo, links)
  types/         modelo de dados
  components/    ProjectCard, ProjectCaseStudy, Gallery, Header, Footer, badges
  pages/         Home, ProjectPage, NotFound
  lib/           usePageMeta (<title> e meta description por página)
  test/          setup do Vitest e fixtures
content/fichas/  fichas de cada projeto (local, fora do git)
public/projects/ mídia de cada projeto
vercel.json      rewrite de SPA para index.html
```

## Segurança

- **Headers** em `vercel.json`: CSP restrita ao próprio domínio (sem script ou estilo inline, sem
  `eval`, sem ser embutido em iframe), HSTS, `nosniff`, `Referrer-Policy` e `Permissions-Policy`.
  Consequência: **nada de script, fonte ou imagem de outro domínio** sem ajustar a CSP.
- **CI** (`.github/workflows/ci.yml`): lint, testes e build a cada push e PR, com actions fixadas por
  SHA e permissão só de leitura.
- **Dependabot** (`.github/dependabot.yml`): atualizações semanais de npm e GitHub Actions.

## Deploy

Vercel, plano gratuito. O `vercel.json` reescreve todas as rotas para `index.html`, para que
`/projetos/:slug` funcione ao recarregar ou abrir um link direto.
