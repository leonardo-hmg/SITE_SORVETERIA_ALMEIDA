/**
 * Junta o site inteiro em um arquivo só, abrir-o-site.html, para ver com dois cliques e sem internet.
 * Parte de dist-link/. Uso: npm run pagina
 */
import { readFile, stat, writeFile } from 'node:fs/promises';

const RAIZ = 'dist-link', MAIOR = 1100;
const TIPOS = { webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' };
const embute = async (arq) => `data:${TIPOS[arq.split('.').pop()]};base64,${(await readFile(`${RAIZ}/${arq}`)).toString('base64')}`;
async function troca(texto, regra, fn) {
  const partes = await Promise.all([...texto.matchAll(regra)].map(fn));
  return texto.replace(regra, () => partes.shift());
}

let html = await readFile(`${RAIZ}/index.html`, 'utf8');
// Cada imagem fica com uma única largura: a maior até 1100 px.
html = await troca(html, /<img[^>]*>/g, async ([tag]) => {
  const opcoes = (tag.match(/srcset="([^"]*)"/)?.[1] ?? '').split(',').map((o) => o.trim().split(/\s+/)).filter((o) => o[1]).map(([u, w]) => ({ u, w: parseInt(w) })).sort((a, b) => a.w - b.w);
  const escolhida = opcoes.filter((o) => o.w <= MAIOR).pop()?.u ?? opcoes[0]?.u ?? tag.match(/\ssrc="([^"]*)"/)[1];
  return tag.replace(/\s(srcset|sizes)="[^"]*"/g, '').replace(/\ssrc="[^"]*"/, ` src="${await embute(escolhida)}"`);
});
html = html.replace(/<link rel="preload"[^>]*>/g, '');
html = await troca(html, /<link rel="stylesheet" href="([^"]*)"[^>]*>/g, async ([, arq]) => {
  const css = await troca(await readFile(`${RAIZ}/${arq}`, 'utf8'), /url\(\.\/([^)]*)\)/g, async ([, f]) => `url(${await embute(`_astro/${f}`)})`);
  return `<style>${css}</style>`;
});
html = await troca(html, /<script[^>]* src="([^"]*)"[^>]*><\/script>/g, async ([, arq]) => `<script>${(await readFile(`${RAIZ}/${arq}`, 'utf8')).replaceAll('</script', '<\\/script')}</script>`);
html = html.replace('href="icone.svg"', `href="${await embute('icone.svg')}"`);
if (/["(]\.?\/?_astro\//.test(html)) throw new Error('Sobrou um endereço de arquivo sem embutir.');
await writeFile('abrir-o-site.html', html);
console.log(`abrir-o-site.html pronto: ${((await stat('abrir-o-site.html')).size / 1e6).toFixed(1)} MB.`);
