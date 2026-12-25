import type { ImageMetadata } from 'astro';

/**
 * Registro das imagens. O arquivo novo entra na pasta certa de src/assets e ganha uma linha aqui.
 * origem "conceitual" mostra sozinha a etiqueta "Imagem conceitual"; origem "real" tira a etiqueta.
 */
export interface Imagem { arquivo: string; origem: 'conceitual' | 'real'; alt: string }

export const imagens: Record<string, Imagem> = {
  'foto-morango': { arquivo: 'fotos/morango-calda.png', origem: 'conceitual', alt: 'Bola de sorvete de morango com calda vermelha e morangos no ar' },
  'foto-chocolate': { arquivo: 'fotos/chocolate-calda.png', origem: 'conceitual', alt: 'Bola de sorvete de chocolate com calda e pedaços de chocolate no ar' },
  'foto-baunilha': { arquivo: 'fotos/baunilha-calda.png', origem: 'conceitual', alt: 'Bola de sorvete de baunilha com calda, flores e favas de baunilha' },
  'foto-dupla': { arquivo: 'fotos/casquinha-dupla.png', origem: 'conceitual', alt: 'Casquinha com morango e chocolate cobertos de calda, morangos e chocolate no ar' },
  'casquinha-dupla': { arquivo: 'produtos/casquinha-dupla.png', origem: 'conceitual', alt: 'Casquinha com uma bola de morango e uma de chocolate' },
  'casquinha-tripla': { arquivo: 'produtos/casquinha-tripla.png', origem: 'conceitual', alt: 'Casquinha com três bolas e uma fita de calda' },
  milkshake: { arquivo: 'produtos/milkshake.png', origem: 'conceitual', alt: 'Milkshake com chantilly, calda, castanha e cereja' },
  taca: { arquivo: 'produtos/taca.png', origem: 'conceitual', alt: 'Taça com três bolas de sorvete, chantilly e frutas' },
  'bola-morango': { arquivo: 'produtos/bola-morango.png', origem: 'conceitual', alt: 'Bola de sorvete de morango com pedaços de fruta' },
  'bola-chocolate': { arquivo: 'produtos/bola-chocolate.png', origem: 'conceitual', alt: 'Bola de sorvete de chocolate com pedaços de chocolate' },
};

const arquivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{png,webp,jpg,jpeg}', { eager: true });

/** Aceita um id do registro ou o caminho direto dentro de src/assets, como "ingredientes/cereja-a.png". */
export function imagem(id: string): Imagem & { src: ImageMetadata } {
  const ficha = imagens[id] ?? { arquivo: id, origem: 'conceitual' as const, alt: '' };
  const src = arquivos[`/src/assets/${ficha.arquivo}`]?.default;
  if (!src) throw new Error(`Imagem não encontrada: ${ficha.arquivo}. Confira src/assets e src/config/imagens.ts.`);
  return { ...ficha, src };
}
