/**
 * Pré-renderização: depois do `vite build` (cliente) e do `vite build --ssr` (servidor), grava o HTML
 * de cada rota em `dist/` e o `sitemap.xml`. Roda com `node scripts/prerender.ts` (Node 24 executa
 * TypeScript sem compilar).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

interface Entry {
  prerenderRoutes(): { url: string; file: string }[];
  render(url: string): { html: string; head: string; lang: string };
  renderSitemap(): string;
}

const dist = resolve('dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const entry = (await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)) as Entry;

const headRegion = /<!--app-head-->[\s\S]*?<!--\/app-head-->/;
for (const marker of [headRegion, /<!--app-html-->/, /<html lang="[^"]*">/]) {
  if (!marker.test(template))
    throw new Error(`Marcador ${marker} não encontrado em dist/index.html`);
}

for (const { url, file } of entry.prerenderRoutes()) {
  const { html, head, lang } = entry.render(url);
  const page = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(headRegion, () => head)
    .replace('<!--app-html-->', () => html);
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page);
  console.log(`  ${url.padEnd(36)} → dist/${file}`);
}

writeFileSync(join(dist, 'sitemap.xml'), entry.renderSitemap());
console.log('  sitemap.xml');
