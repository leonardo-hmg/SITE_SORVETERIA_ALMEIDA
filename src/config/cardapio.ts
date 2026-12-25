import type { NomeForma } from './formas';

/**
 * Categorias de exemplo, tiradas das imagens fornecidas. Não são o cardápio da loja: ela precisa confirmar.
 * Itens e preços são espaços reservados: para preencher, troque nome/detalhe/preco e apague "reservado".
 * Para ligar uma foto nova a uma categoria, informe "produto" com um id de src/config/imagens.ts.
 */
export interface Item { nome: string; detalhe: string; preco: string; reservado?: boolean }
export interface Categoria { id: string; nome: string; frase: string; fundo: string; tinta: string; detalhe: string; produto?: string[]; forma: NomeForma; itens: Item[] }

const vagas = (...nomes: string[]): Item[] =>
  nomes.map((nome) => ({ nome, detalhe: 'Exemplo: nome e descrição entram aqui', preco: 'R$ 00', reservado: true }));

export const categorias: Categoria[] = [
  { id: 'casquinhas', nome: 'Casquinhas', frase: 'Uma mão ocupada, a outra livre.', fundo: 'var(--creme)', tinta: 'var(--calda)', detalhe: 'var(--bola)', produto: ['casquinha-dupla'], forma: 'cereja', itens: vagas('A mais pedida', 'A clássica da casa', 'A novidade do mês') },
  { id: 'tacas', nome: 'Taças', frase: 'Colher funda e nenhuma pressa.', fundo: 'var(--bola)', tinta: 'var(--calda)', detalhe: 'var(--creme)', produto: ['taca'], forma: 'estrela', itens: vagas('A mais pedida', 'A clássica da casa', 'A novidade do mês') },
  { id: 'milkshakes', nome: 'Milkshakes', frase: 'Sorvete que resolveu ir junto.', fundo: 'var(--mirtilo)', tinta: 'var(--baunilha)', detalhe: 'var(--bola)', produto: ['milkshake'], forma: 'gota', itens: vagas('O mais pedido', 'O clássico da casa', 'A novidade do mês') },
  { id: 'potes', nome: 'Potes', frase: 'Para dividir. Ou não.', fundo: 'var(--cereja)', tinta: '#fff', detalhe: 'var(--creme)', produto: ['bola-chocolate', 'bola-morango'], forma: 'pote', itens: vagas('O mais pedido', 'O clássico da casa', 'A novidade do mês') },
  { id: 'proxima', nome: 'Novidades', frase: 'O que chegar na vitrine aparece aqui.', fundo: 'var(--morango)', tinta: 'var(--calda)', detalhe: 'var(--baunilha)', forma: 'picole', itens: vagas('Acabou de chegar', 'Só nesta estação', 'Edição da semana') },
];
