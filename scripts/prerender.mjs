// Gera um HTML pronto para cada página (SEO), mais 404.html, sitemap.xml e robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { DOMINIO, ROTAS, render } from '../dist-ssr/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
if (!template.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado em dist/index.html');

const atributo = (t) => t.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const pagina = (path, { titulo, descricao }) =>
  template
    .replace('<!--app-->', () => render(path))
    .replace(/<title>.*?<\/title>/, () => `<title>${atributo(titulo)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, a) => a + atributo(descricao))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + atributo(titulo))
    .replace('</head>', () => `<link rel="canonical" href="${DOMINIO}${path}">\n<meta property="og:url" content="${DOMINIO}${path}">\n</head>`);

for (const [path, meta] of Object.entries(ROTAS)) {
  const dir = new URL(`.${path}`, dist);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), pagina(path, meta));
}
await writeFile(new URL('404.html', dist), pagina('/404/', { titulo: 'Página não encontrada | Luciano Bravo', descricao: 'Página não encontrada.' }).replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n'));
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(ROTAS).map((p) => `  <url><loc>${DOMINIO}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${DOMINIO}/sitemap.xml\n`);
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log(`Pré-renderização concluída: ${Object.keys(ROTAS).length} páginas.`);
