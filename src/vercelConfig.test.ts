import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

interface VercelConfig {
  rewrites: { source: string; destination: string }[];
  headers: { source: string; headers: { key: string; value: string }[] }[];
}

const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as VercelConfig;
const headers = new Map(
  config.headers
    .filter((h) => h.source === '/(.*)')
    .flatMap((h) => h.headers.map((x) => [x.key.toLowerCase(), x.value] as const)),
);

describe('vercel.json', () => {
  it('serve o 404 pré-renderizado de cada idioma para endereços sem arquivo', () => {
    expect(config.rewrites).toEqual([
      { source: '/en/(.*)', destination: '/en/404.html' },
      { source: '/(.*)', destination: '/404.html' },
    ]);
  });

  it('envia os headers de segurança em todas as rotas', () => {
    for (const key of [
      'content-security-policy',
      'x-frame-options',
      'x-content-type-options',
      'referrer-policy',
      'permissions-policy',
      'strict-transport-security',
    ]) {
      expect(headers.has(key), key).toBe(true);
    }
  });

  it('usa uma CSP restrita: só o próprio site, sem inline, sem eval, sem iframe', () => {
    const csp = headers.get('content-security-policy') ?? '';
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
  });
});
