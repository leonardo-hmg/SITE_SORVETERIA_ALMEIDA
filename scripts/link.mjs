/**
 * Prepara a versão que abre sem servidor: copia dist/ para dist-link/ trocando
 * endereços absolutos (/_astro/...) por relativos, para funcionar dentro de qualquer pasta.
 * Uso: npm run link
 */
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';

const DE = 'dist', PARA = 'dist-link';
await rm(PARA, { recursive: true, force: true });
await cp(DE, PARA, { recursive: true });

// O módulo vira script comum: navegadores bloqueiam módulos em páginas abertas com dois cliques.
let html = await readFile(`${PARA}/index.html`, 'utf8');
html = html.replaceAll('/_astro/', '_astro/').replaceAll('href="/icone.svg"', 'href="icone.svg"').replace(/ crossorigin/g, '');
// Vai para o fim do corpo, porque ali o navegador espera o CSS: as cenas medem a página já montada.
const fim = [];
html = html.replace(/<script type="module"([^>]*)>([\s\S]*?)<\/script>/g, (_, atributos, corpo) => {
  if (/\b(import|export)\b\s*[{*"'`]/.test(corpo)) throw new Error('Há um script embutido que importa outro arquivo.');
  fim.push(corpo ? `<script>(()=>{${corpo}})()</script>` : `<script${atributos}></script>`);
  return '';
});
html = html.replace('</body>', () => `${fim.join('\n')}\n</body>`);
await writeFile(`${PARA}/index.html`, html);

for (const f of await readdir(`${PARA}/_astro`)) {
  if (f.endsWith('.css')) await writeFile(`${PARA}/_astro/${f}`, (await readFile(`${PARA}/_astro/${f}`, 'utf8')).replaceAll('/_astro/', './'));
  if (!f.endsWith('.js')) continue;
  const js = await readFile(`${PARA}/_astro/${f}`, 'utf8');
  if ( /\b(import|export)\b\s*[{*"']/.test(js)) throw new Error(`${f} ainda é módulo: junte os scripts em um só arquivo.`);
  await writeFile(`${PARA}/_astro/${f}`, `(async()=>{${js}\n})()`);
}
const total = (await readdir(`${PARA}/_astro`)).length + 2;
console.log(`dist-link pronto: ${total} arquivos.`);
