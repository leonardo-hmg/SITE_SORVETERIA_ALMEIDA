# Motion design

Este documento descreve só o que está implementado. O plano original está em `STORYBOARD.md`.

## Princípios
Tudo se move como sorvete: **cai, amassa, assenta**.

- **Cai:** acelera (`power2.in`), inclinado, como quem saiu da colher.
- **Amassa:** achatamento curto no contato. Quem está embaixo cede junto.
- **Assenta:** um quique pequeno e a volta ao tamanho.
- **Escorre:** só a calda. Sem quique, rápida no começo e lenta no fim.
- **Vira:** meia volta, o gesto do logo. Só quando algo se transforma.

Opacidade nunca é a animação. Ela só esconde a peça antes da entrada.

## Tecnologias
GSAP 3.15 com ScrollTrigger, canvas 2D para a calda e o granulado, CSS para botões e menu. As cenas presas usam `position: sticky`, sem mexer no comportamento da rolagem.

## Sequências
| Cena | O que acontece | Disparo |
|---|---|---|
| Abertura, entrada (cerca de 4 s) | As letras sobem. O último A recua, dá meia volta e vira a casquinha. Caem chocolate e morango, e cada impacto joga uma palavra para cima. O sorvete se completa e lança os ingredientes | ao carregar |
| Abertura, saída | A câmera entra no sorvete. O que está na frente passa primeiro. As linhas da frase saem pela lateral, uma depois da outra | rolagem |
| Ingredientes | Cada um boia em ritmo próprio e se afasta do cursor conforme a profundidade | contínuo, só com a cena na tela |
| Manifesto | Palavras achatadas na linha ficam de pé. Duas fotos abrem dentro da frase. Uma colherada abre a foto em tela cheia e a frase atravessa | rolagem |
| Montagem | Veja abaixo | rolagem, reversível |
| Cardápio | O quadriculado fecha a cena anterior. Trocar de categoria abre a cor em círculo e solta o produto | rolagem e toque |
| Destaques | Uma bola rola e deixa a cor nova no rastro. O produto vem do fundo e, ao pousar, parte o nome em dois (Ta/ça, Milk/shake). Os ingredientes orbitam, na frente e atrás | rolagem, reversível |
| Três bolas | "Uma, duas, três" caem enquanto a casquinha sobe | rolagem, reversível |
| De perto | Três fotos abrem com os cortes do logo: círculo, cunha e fenda | rolagem e cursor |
| História | Letras dão meia volta. A cereja é um pêndulo empurrado pela velocidade da rolagem. O selo gira | rolagem |
| Visite | O toldo desce em faixas. O mapa do Google abre em círculo a partir do ponto da loja. O A cai na quina do mapa e amassa | rolagem |
| Rodapé | O A vira e a bola cai. Tocar no A repete e troca a cor | entrada e toque |

## Montagem
Uma linha do tempo só, em `src/scripts/montagem.ts`. O objeto `T` guarda o momento de cada peça.

| Etapa | Movimento | Câmera |
|---|---|---|
| 1. Casquinha | entra em curva, girando, e se apruma | perto da borda |
| 2. Chocolate | cai inclinada, amassa, quica. Lascas saltam | recua |
| 3. Morango | cai, a pilha inteira cede | troca de lado |
| 4. Calda | o fio desce e alimenta o topo. A calda escorre como uma película contínua, do centro para as pontas, e o fio termina afilado | close |
| 5. Granulado e castanha | cada pedaço com atraso, giro e quique próprios | abre |
| 6. Cereja | pousa e balança pelo cabinho | sobe |
| 7. Canudo | vem girando, para no ar e finca atrás | recua |
| Final | o sorvete pousa no lugar do último A e fecha o logo | aberta |

Cada camada acende uma letra de ALMEIDA e a cor do fundo nasce no ponto do impacto. O nome fica sempre no lado livre da tela.
As palavras entram com o impacto. Na saída, rolam empurradas pelo sorvete quando ele troca de lado, ou derretem no lugar.
O sorteio é fixo: a cena sai igual em toda visita e ao rolar para trás.

## Microinterações
Botão (bola preenche, toque amassa), links, menu do celular, abas do cardápio por clique, toque e teclado, produto que inclina com o cursor, retratos que inclinam, A do rodapé.

## Celular
- Menos ingredientes e montagem mais curta (925% da altura da tela, contra 1190% no computador).
- Nome e texto em cima, sorvete no centro, sem troca de lado.
- Sem efeito de cursor. Nada depende de passar o mouse.
- Calda com menos colunas e resolução menor, e sem a sombra que era refeita a cada quadro.

## Desempenho
- As animações usam `transform`, `clip-path` e canvas. As medidas da página são lidas ao montar a cena, não a cada quadro.
- A abertura liga primeiro; as outras cenas entram em tarefas curtas.
- As peças da montagem só carregam quando a cena se aproxima.

## Quem não quer movimento
Com `prefers-reduced-motion`, ou se o script não carregar, a página vira uma sequência parada: sorvete pronto, todos os textos visíveis, nenhuma cena presa.

## Referências consultadas
- Documentação oficial do GSAP e do Astro, e as skills oficiais do GSAP no GitHub (ScrollTrigger e desempenho).
- Estudo de caso do SPYLT, da Tubik Studio, e artigo da Codrops sobre transições com máscara SVG.
- Páginas do projeto Gelato La Boca (Webby) e do hero da NOPE Ice Cream (Awwwards).

Não foi possível navegar pelas galerias do Awwwards, SiteInspire e Godly, e o Mobbin pede plano pago. Behance e Dribbble não foram abertos. Motion (biblioteca) não foi adotada: o GSAP da V1 já resolve tudo.
