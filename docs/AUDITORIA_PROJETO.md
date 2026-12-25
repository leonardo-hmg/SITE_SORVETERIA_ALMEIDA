# Auditoria do projeto

Feita em 25/12/2026.

## Estado inicial
- O ZIP do projeto original **não chegou**. A pasta no computador estava vazia.
- A V1 foi recuperada da página publicada: um HTML único, com o script já compactado. O código-fonte original não foi visto.
- Por isso a V2 é um projeto novo, que aproveita o motor da montagem da V1. Não havia base editável para evoluir.
- Não havia Git no material recebido.

## Tecnologias identificadas na V1
Astro, TypeScript e GSAP com ScrollTrigger, reconhecidos pelo resultado publicado.

## Estrutura encontrada
Montagem do sorvete, fachada, loja, cardápio e como chegar, em uma página.

## Pontos positivos, aproveitados
- Motor da montagem: câmera, calda escorrendo em canvas, granulado peça por peça, impacto que faz a pilha ceder.
- Encaixe das sete peças e sombras de contato.
- Montagem ligada à rolagem e reversível.

## Problemas encontrados
| Problema | O que foi feito na V2 |
|---|---|
| Uma única ideia de animação; o resto era quase parado | cada seção tem movimento próprio |
| Fachada em foto do Google, de terceiros | fora do site, com espaço para foto real |
| Endereço e categorias sem confirmação da loja | viraram campos "a confirmar" |
| Identidade antiga | identidade aprovada, proposta A |
| Script publicado compactado, sem organização visível | uma seção e um script por assunto, dados separados do layout |

## Riscos
- As sete peças da montagem vêm de imagens já comprimidas. Em telas muito grandes, a nitidez tem limite.
- As imagens são conceituais. Publicar como cardápio real, sem fotos da loja, pode enganar o cliente.
- Cinco imagens recebidas parecem fotos de terceiros. Ficaram só como referência.
- A pasta está em um serviço de sincronização na nuvem. `node_modules` tem milhares de arquivos: se for instalar lá, vale excluir essa pasta da sincronização ou trabalhar em uma cópia fora dele.

## Oportunidades
- Fotos reais na História, no Cardápio e nos Destaques. A estrutura já aceita.
- Dados para buscadores (endereço, horário, avaliações) quando forem confirmados.
- Um pedido direto por WhatsApp, quando o número existir.

## Recomendações técnicas
- Manter Astro e GSAP. Não foi preciso nenhuma biblioteca a mais.
- Não atualizar dependências sem repetir os testes da montagem.
- Antes de publicar: confirmar dados, trocar `PUBLIC_DEMO` para `false` (libera buscadores) e definir `SITE_URL`.
