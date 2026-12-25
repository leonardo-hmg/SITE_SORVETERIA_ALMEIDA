# Relatório final da sprint

> Relatório da primeira entrega da V2. A revisão visual feita depois, com testes novos, está em `DIRECAO_DE_ARTE.md`.

25/12/2026. Nada foi publicado, enviado ou commitado.

## 1. Auditoria do projeto original
O ZIP não chegou e a pasta estava vazia. A V1 foi recuperada da página publicada e serviu de base para a montagem. Detalhes em `AUDITORIA_PROJETO.md`.

## 2. Estrutura encontrada
V1: uma página com montagem, fachada, loja, cardápio e como chegar. Só a versão publicada, com script compactado.

## 3. Modificações realizadas
A V1 não foi modificada. A V2 é um projeto novo com a identidade aprovada, que reaproveita o motor da montagem.

## 4. Arquivos criados
Todo o conteúdo de `site-atual/`: 8 seções, 8 componentes, 10 scripts, 6 arquivos de configuração, 3 utilitários e 7 documentos. Também `assets/` e `novos-assets/`.

## 5. Arquivos modificados
Nenhum arquivo seu. As imagens recebidas foram copiadas sem alteração.

## 6. Assets utilizados
Suas 10 imagens PNG, 6 recortes de produto e 12 de ingrediente feitos a partir delas, as 7 peças da montagem recuperadas da V1, logos e grafismos da identidade. Lista medida em `INVENTARIO_ASSETS.md`.

## 7. Assets faltantes
- `site-original.zip`
- Originais em alta das 7 peças da montagem
- Fotos reais da loja, da equipe e dos produtos
- Foto da categoria "Próxima"
- Origem das 5 imagens em `assets/fotografias/referencias/`

## 8. Componentes desenvolvidos
Barra, Botao, Curva, Derrete, Forma, Img, Logo, Xadrez. Uso em `SISTEMA_VISUAL.md`.

## 9. Animações implementadas
Abertura, manifesto, montagem em 7 etapas, cardápio, destaques, retratos, história, visite e rodapé, com transições próprias. Descrição em `MOTION_DESIGN.md`.

## 10. Tecnologias
Astro 7, TypeScript, GSAP com ScrollTrigger, canvas 2D, sharp. O script do site tem 54 KB compactado.

## 11. Testes executados
Tudo em Chrome, em ambiente de teste. **Não foi testado em aparelho físico, no Safari nem no Firefox.**

| Teste | Resultado |
|---|---|
| Tipos (`npm run check`) | 0 erros, 0 avisos |
| Build | passou |
| Instalação do zero em pasta limpa | passou |
| `abrir-o-site.html` com dois cliques | abre, sem erro e sem imagem quebrada |
| 360, 375, 390, 414, 768, 1024, 1440 e celular deitado | sem rolagem horizontal, sem erro no console |
| 820 e 1920 | revisão visual da abertura e de cenas principais |
| Reversibilidade, 9 pontos da rolagem | ida e volta com até 0,2% de diferença na imagem |
| Menu, links internos, abas, teclado, Esc, A do rodapé | funcionam |
| Acessibilidade automática (axe), em computador e celular com movimento reduzido e celular com animação | nenhuma falha |
| Lighthouse celular, última medição | desempenho 89, acessibilidade 100, boas práticas 100 |
| Lighthouse computador, última medição | desempenho 100, acessibilidade 100, boas práticas 100 |
| Mudança de layout ao carregar (CLS) | 0 |

- A nota de desempenho no celular varia: as medições foram de 75, antes das melhorias, a 89, depois.
- A nota de SEO é 63 de propósito: a página pede para não aparecer em buscadores enquanto for proposta.
- O link do Google Maps leva ao endereço da Sorveteria Almeida na Sagrada Família. A página final do Maps não abre no ambiente de teste.

## 12. Problemas encontrados
1. Rolagem horizontal no celular e no computador.
2. Frase do manifesto cortada no celular.
3. Telas vazias entre o manifesto e a montagem e antes dos destaques.
4. Palavras da montagem saindo cedo demais, ou debaixo do sorvete.
5. Botão "Escolher no cardápio" fora do lugar.
6. Textos da taça e do milkshake sobrepostos na troca.
7. Abertura apertada em 360 px, tablet em pé e celular deitado.
8. Calda pesada no celular.
9. Textos claros sobre amarelo na versão sem movimento.
10. Contraste baixo no nome "Taça".
11. Sorvete invisível na versão de abrir com dois cliques.

## 13. Problemas corrigidos
Os onze acima. A tarefa mais longa da calda, em celular simulado lento, caiu de 153 para 82 ms.

**Não corrigido:** `npm audit` aponta falhas em bibliotecas que o Astro usa para gerar o site (`svgo`, `domutils`, `css-what`). Elas não vão para o navegador do visitante. A correção automática voltaria o Astro para uma versão antiga, então ficou registrada.

## 14. Pendências
- Itens, sabores, preços e história: a confirmar com a loja.
- Endereço, horários, telefone e WhatsApp: preenchidos em 25/12/2026 com os dados informados para o projeto, que batem com o perfil da loja no Google. O horário de feriado não foi informado.
- Conferir em um celular de verdade e no Safari.
- Publicação: esperando sua autorização.

**Só preparado, não concluído:** foto real na História, foto da categoria "Próxima", itens e preços do cardápio.

## 15. Próximas etapas
1. Abrir `abrir-o-site.html` e anotar o que mudar.
2. Colocar o ZIP e as imagens novas nas pastas.
3. Confirmar com o dono cardápio, preços, história e horário de feriado.
4. Autorizar o link privado para testar no celular.

## Versão de demonstração (25/12/2026, à tarde)

- Mapa do Google incorporado na seção Visite, no lugar do mapa ilustrativo. Precisa de internet.
- Quando o mapa não pode carregar (sem internet ou em página que bloqueia o Google, como o link do Claude), aparece uma placa com o endereço, que abre o Google Maps.
- Horário, endereço, telefone e WhatsApp preenchidos em `src/config/loja.ts`. Botões para chamar no WhatsApp e traçar rota.
- Aviso "Aberto agora" ou "Fechado agora" pelo horário de Brasília. Nos feriados nacionais de data fixa, ele pede para confirmar o horário.
- Rodapé com os dados da loja e o aviso de que é uma demonstração.
- Cardápio com nomes de exemplo no lugar de "Item 1", "Item 2". Nenhum sabor ou preço foi inventado. A aba "Próxima" virou "Novidades".
