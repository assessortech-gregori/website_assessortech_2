import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './conteudo/site.mjs';
import { SOLUCOES, produtosComModulos } from './src/dados.mjs';
import { home } from './src/home.mjs';
import { paginaSolucao } from './src/solucao.mjs';
import { catalogo, plataformas, paginaProduto, servicos, demos, privacidade, erro404 } from './src/paginas.mjs';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const GERADAS = ['solucoes', 'plataformas'];

for (const pasta of GERADAS) fs.rmSync(path.join(raiz, pasta), { recursive: true, force: true });

const paginas = {
  'index.html': home(),
  'solucoes/index.html': catalogo(),
  'plataformas/index.html': plataformas(),
  'servicos.html': servicos(),
  'demos.html': demos(),
  'privacidade.html': privacidade(),
  '404.html': erro404(),
};
for (const s of SOLUCOES) paginas[s.url] = paginaSolucao(s);
for (const p of produtosComModulos) paginas[`plataformas/${p.id}.html`] = paginaProduto(p);

for (const [caminho, html] of Object.entries(paginas)) {
  const destino = path.join(raiz, caminho);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html);
}

const hoje = new Date().toISOString().slice(0, 10);
const prioridade = (c) => (c === 'index.html' ? '1.0' : c.split('/').length === 1 || c.endsWith('index.html') ? '0.8' : '0.6');
const urls = Object.keys(paginas)
  .filter((c) => c !== '404.html')
  .map((c) => `  <url><loc>${SITE.url}${c.replace(/index\.html$/, '')}</loc><lastmod>${hoje}</lastmod><priority>${prioridade(c)}</priority></url>`);
fs.writeFileSync(path.join(raiz, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(raiz, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}sitemap.xml\n`);
fs.writeFileSync(path.join(raiz, '.nojekyll'), '');

const kb = Object.values(paginas).reduce((t, h) => t + Buffer.byteLength(h), 0) / 1024;
console.log(`${Object.keys(paginas).length} páginas geradas (${kb.toFixed(0)} KB de HTML)`);
