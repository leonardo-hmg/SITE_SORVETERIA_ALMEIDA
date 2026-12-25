/**
 * Lê cada arquivo visual, mede de verdade e escreve docs/INVENTARIO_ASSETS.md.
 * Arquivo novo sem descrição aparece com "descrever". Uso: npm run inventario
 */
import { existsSync } from 'node:fs';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const fichas = JSON.parse(await readFile('scripts/fichas.json', 'utf8'));
const FORA = '../assets';
async function lista(dir) {
  if (!existsSync(dir)) return [];
  const itens = await readdir(dir, { recursive: true, withFileTypes: true });
  return itens.filter((i) => i.isFile() && /\.(png|jpe?g|webp|avif|svg)$/i.test(i.name)).map((i) => join(i.parentPath, i.name).replaceAll('\\', '/')).sort();
}
const mdc = (a, b) => (b ? mdc(b, a % b) : a);
function proporcao(w, h) {
  const d = mdc(w, h);
  return w / d <= 21 && h / d <= 21 ? `${w / d}:${h / d}` : `${(w / h).toFixed(2)}:1`;
}
async function mede(arq) {
  const kb = `${Math.round((await stat(arq)).size / 1024)} KB`;
  const img = sharp(arq, { density: 72 }), m = await img.metadata();
  if (extname(arq) === '.svg') return { fmt: 'SVG', dim: 'vetor', prop: proporcao(m.width, m.height), kb, alfa: 'sim, vetor' };
  let alfa = 'não';
  if (m.hasAlpha) {
    const { data } = await img.ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
    let vazio = 0;
    for (const v of data) if (v < 8) vazio++;
    const p = Math.round((vazio / data.length) * 100);
    alfa = p ? `sim, ${p}% vazio` : 'não: tem canal alfa, mas está cheio';
  }
  return { fmt: m.format.toUpperCase(), dim: `${m.width} × ${m.height}`, prop: proporcao(m.width, m.height), kb, alfa };
}

const arquivos = [...(await lista(FORA)), ...(await lista('src/assets'))];
const grupos = Object.fromEntries(fichas.categorias.map((c) => [c, []]));
const semFicha = [];
for (const a of arquivos) {
  const chave = a.startsWith(FORA) ? a.slice(3) : a.replace('src/assets/', '');
  const f = fichas.arquivos[chave] ?? [fichas.categorias[0], 'descrever', 'definir', 'sem avaliação'];
  if (!fichas.arquivos[chave]) semFicha.push(chave);
  const m = await mede(a);
  grupos[f[0]].push(`| \`${a.startsWith(FORA) ? chave : `site-atual/${a}`}\` | ${m.fmt} | ${m.dim} | ${m.prop} | ${m.kb} | ${m.alfa} | ${f[1]} | ${f[2]} | ${f[3]} |`);
}
const topo = '| Arquivo | Formato | Dimensões | Proporção | Tamanho | Transparência | Conteúdo | Aplicação | Atenção |\n|---|---|---|---|---|---|---|---|---|';
const corpo = Object.entries(grupos).filter(([, l]) => l.length).map(([c, l], i) => `## ${i + 1}. ${c}\n\n${topo}\n${l.join('\n')}`).join('\n\n');
await writeFile('docs/INVENTARIO_ASSETS.md', `# Inventário de assets\n\nGerado por \`npm run inventario\`: ${arquivos.length} arquivos, medidos direto do arquivo.\n\n${fichas.notas.map((n) => `- ${n}`).join('\n')}\n\n${corpo}\n\n## O que ainda falta\n\n${fichas.faltam.map((n) => `- ${n}`).join('\n')}\n`);
console.log(`Inventário pronto: ${arquivos.length} arquivos.${semFicha.length ? ` Sem descrição: ${semFicha.join(', ')}` : ''}`);
