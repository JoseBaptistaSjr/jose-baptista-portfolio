# Portfólio — José Baptista Jr

Hub com todos os meus projetos: um card por projeto na home e uma página de estudo de caso em
`/projetos/:slug`, também em inglês em `/en` e `/en/projects/:slug`. Site 100% estático (Vite + React + TypeScript + Tailwind), sem backend, publicado
na Vercel. Cada página é pré-renderizada no build: o HTML já chega com o conteúdo, para robôs,
ferramentas de triagem e prévias de link.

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
npm run build      # typecheck, build e pré-renderização de cada página em dist/
npm run format     # aplica o Prettier
```

Os três primeiros precisam passar antes de qualquer entrega.

## Como adicionar um projeto

Todo o conteúdo fica em [`src/data/projects.ts`](src/data/projects.ts); nenhum componente muda.

1. Acrescente um objeto ao array `projects` seguindo o tipo `Project` de
   [`src/types/project.ts`](src/types/project.ts): `slug` (vira a URL), `name`, `tagline`,
   `visibility`, `status`, `stack`, `problem`, `solution`, `highlights` e, opcionalmente, `quality`,
   `media`, `links` e `featured`. Todo texto (`tagline`, `problem`, `solution`, cada item de
   `highlights` e `quality`, o `alt` da mídia e o `label` do repositório) é `{ pt, en }`; o glossário
   da tradução está no topo de `projects.ts`.
2. Coloque imagens e vídeos em `public/projects/<slug>/` e referencie-os em `media` como
   `/projects/<slug>/arquivo.png`, sempre com `alt` descritivo e `width`/`height` originais. A
   galeria usa a proporção: tela de computador ocupa a largura toda, documento ocupa metade e tela de
   celular, um terço. **Só dados fictícios.**
3. `featured: true` coloca o projeto no topo da home; dentro de cada grupo vale a ordem do arquivo.
4. Rode `npm test`: os testes verificam slugs únicos, texto e `alt` nos dois idiomas e as regras de
   projeto privado.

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
  i18n/          ui.ts (textos fixos pt/en), paths.ts (rotas por idioma), locale.ts (useLocale)
  lib/           usePageMeta (<title>, description, <html lang>, canonical e hreflang)
  test/          setup do Vitest e fixtures
content/fichas/  fichas de cada projeto (local, fora do git)
public/projects/ mídia de cada projeto
public/og/       imagem da prévia de link (1200×630), uma por idioma
scripts/         prerender.ts (grava o HTML de cada rota e o sitemap.xml)
src/entry-server.tsx  render(url) e lista de rotas da pré-renderização
vercel.json      headers e o 404 de cada idioma
```

## Idiomas

- Português na raiz (`/`, `/projetos/:slug`), inglês sob `/en` (`/en`, `/en/projects/:slug`), com o
  mesmo slug. Sem redirecionar pelo idioma do navegador: o idioma muda só pelo botão PT/EN do
  cabeçalho, que leva à página equivalente.
- Textos fixos da interface em `src/i18n/ui.ts`: o tipo vem do português, então esquecer uma
  tradução é erro de compilação.
- As capturas de tela ficam em português; em inglês, a galeria avisa isso numa legenda.

## Segurança

- **Headers** em `vercel.json`: CSP restrita ao próprio domínio (sem script ou estilo inline, sem
  `eval`, sem ser embutido em iframe), HSTS, `nosniff`, `Referrer-Policy` e `Permissions-Policy`.
  Consequência: **nada de script, fonte ou imagem de outro domínio** sem ajustar a CSP.
- **CI** (`.github/workflows/ci.yml`): lint, testes e build a cada push e PR, com actions fixadas por
  SHA e permissão só de leitura.
- **Dependabot** (`.github/dependabot.yml`): atualizações semanais de npm e GitHub Actions.

## Deploy

Vercel, plano gratuito. O `npm run build` faz três passos: o build do cliente, um build SSR de
`src/entry-server.tsx` e `scripts/prerender.ts`, que grava `dist/projetos/<slug>/index.html`,
`dist/en/projects/<slug>/index.html`, as duas homes, os dois 404 e o `sitemap.xml`. No navegador,
`main.tsx` hidrata esse HTML (no `npm run dev` o React monta do zero).

A Vercel serve o arquivo da rota; endereço sem arquivo recebe o 404 do idioma (`/en/...` →
`en/404.html`, o resto → `404.html`), marcado `noindex`. Projeto novo em `projects.ts` ganha a página
automaticamente, e um teste hidrata cada página para garantir que o HTML do build e o React batem.
