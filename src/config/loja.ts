/**
 * Dados da unidade Sagrada Família, informados para o projeto em 25/12/2026 e iguais aos do perfil da loja no Google.
 * status "pendente": o site mostra o campo como "a confirmar" e nunca inventa um valor.
 * Quando o proprietário confirmar, preencha valor e troque o status.
 */
export interface Dado { rotulo: string; valor: string; status: 'confirmado' | 'pendente'; nota?: string; href?: string }

export const loja = {
  nome: 'Sorveteria Almeida',
  unidade: 'Sagrada Família',
  cidade: 'Belo Horizonte',
  mapa: 'https://maps.app.goo.gl/EE7mAUaj9nTMSdQ46',
  /** Mapa incorporado do Google, já apontado para o perfil da loja. Precisa de internet. */
  mapaIncorporado: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1400!2d-43.9243704!3d-19.9064493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69b1c5cad2c9f%3A0xd758a286dc468630!2sSorveteria%20Almeida!5e0!3m2!1spt-BR!2sbr!4v1798210000000!5m2!1spt-BR!2sbr',
  rua: 'Rua Conselheiro Lafaiete',
  numero: '650',
  /** Todos os dias, no horário de Brasília. */
  abre: '09:30',
  fecha: '22:00',
  whatsapp: `https://wa.me/5531997441615?text=${encodeURIComponent('Olá! Vim pelo site da Sorveteria Almeida.')}`,
} as const;

export const contato: Dado[] = [
  { rotulo: 'Endereço', valor: `${loja.rua}, ${loja.numero}`, status: 'confirmado', nota: `${loja.unidade}, ${loja.cidade}` },
  { rotulo: 'Horários', valor: `${loja.abre} às ${loja.fecha}`, status: 'confirmado', nota: 'Todos os dias. Em feriados, pode mudar' },
  { rotulo: 'Telefone', valor: '(31) 99744-1615', status: 'confirmado', href: 'tel:+5531997441615' },
  { rotulo: 'WhatsApp', valor: '(31) 99744-1615', status: 'confirmado', href: loja.whatsapp },
];

export const historia = {
  titulo: 'Esta parte só a Almeida sabe contar',
  texto: 'Aqui entra a história verdadeira da sorveteria, nas palavras de quem a construiu. Até lá, o espaço fica guardado.',
  capitulos: [
    { pergunta: 'Quando a porta abriu?', espera: 'Ano e bairro' },
    { pergunta: 'Quem fez a primeira bola?', espera: 'Nome e retrato' },
    { pergunta: 'O que nunca mudou?', espera: 'Uma frase do dono' },
  ],
};
