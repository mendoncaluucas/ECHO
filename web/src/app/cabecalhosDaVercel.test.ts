import { describe, expect, it } from 'vitest';
import config from '../../vercel.json';

// Os cabeçalhos do site ficam no vercel.json, longe do código, e um erro ali só aparece
// em produção: a política de segurança recusa em silêncio, e a tela fica sem dados ou
// sem QR Code. Ver docs/DEPLOY.md, seção 3.

const cabecalhos: Record<string, string> = Object.fromEntries(
  config.headers[0].headers.map((h) => [h.key, h.value])
);
const diretivas: Record<string, string[]> = Object.fromEntries(
  cabecalhos['Content-Security-Policy'].split(';').map((d) => {
    const [nome, ...valores] = d.trim().split(/\s+/);
    return [nome, valores];
  })
);

describe('cabeçalhos do site na Vercel', () => {
  it('valem para todas as páginas e arquivos, e as rotas do React continuam caindo no index.html', () => {
    expect(config.headers[0].source).toBe('/(.*)');
    expect(config.rewrites).toEqual([{ source: '/(.*)', destination: '/index.html' }]);
  });

  it('script só do próprio site: é o que limita o estrago de um XSS, com o token legível pelo JavaScript', () => {
    expect(diretivas['script-src']).toEqual(["'self'"]);
    expect(cabecalhos['Content-Security-Policy']).not.toContain('unsafe-eval');
  });

  it('a API é liberada para os dados e para a imagem do QR, e no mesmo endereço', () => {
    const api = diretivas['connect-src'].filter((v) => v.startsWith('https://'));
    expect(api).toHaveLength(1);
    expect(diretivas['img-src']).toContain(api[0]);
  });

  it('fonte embutida no CSS (data:) é liberada: o build embute os pedaços pequenos da Manrope', () => {
    expect(diretivas['font-src']).toEqual(["'self'", 'data:']);
  });

  it('não deixa embutir o site, plugin, nem trocar a base dos endereços', () => {
    expect(diretivas['frame-ancestors']).toEqual(["'none'"]);
    expect(diretivas['object-src']).toEqual(["'none'"]);
    expect(diretivas['base-uri']).toEqual(["'self'"]);
    expect(cabecalhos['X-Frame-Options']).toBe('DENY');
  });

  it('o resto dos cabeçalhos', () => {
    expect(cabecalhos['X-Content-Type-Options']).toBe('nosniff');
    expect(cabecalhos['Referrer-Policy']).toBe('no-referrer');
    expect(cabecalhos['Permissions-Policy']).toContain('camera=()');
    expect(cabecalhos['Permissions-Policy']).toContain('microphone=()');
  });
});
