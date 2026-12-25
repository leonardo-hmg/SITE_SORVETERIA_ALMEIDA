# Almeida V2: storyboard de motion

## A regra de movimento
Tudo na marca se move como sorvete: **cai, amassa, assenta**. Nada aparece só com transparência.

- **Cai:** acelera (`power2.in`), com a inclinação de quem foi solto da colher.
- **Amassa:** 50 ms de achatamento no contato. Quem está embaixo cede junto.
- **Assenta:** um quique curto e a volta ao tamanho.
- **Escorre:** só a calda. Sem quique, começa rápida e termina lenta.
- **Vira:** meia volta. É o gesto do logo e só aparece quando algo se transforma.

Tempos: 180 ms para resposta ao toque, 420 ms para abrir ou fechar, 900 ms para cena. Cenas ligadas à rolagem são reversíveis.

## 1. Abertura
Assets: letras do logo, casquinha, bolas, sorvete completo, 9 ingredientes recortados.

| Tempo | O que acontece |
|---|---|
| 0,0 s | Fundo azul. As letras A L M E I D sobem e assentam. O último A chega de pé. "Vire o A." entra letra a letra. |
| 0,8 s | O último A recua 14 graus (antecipação) e dá meia volta. No meio do giro ele vira a casquinha de verdade. O sol creme cresce atrás. |
| 1,4 s | Cai a bola de chocolate. A casquinha cede. Entra "Virou". |
| 1,7 s | Cai a de morango. Entra "sorvete.". |
| 2,0 s | O sorvete se completa e o impacto lança os ingredientes para os lados. Eles ficam boiando, cada um no seu ritmo. |
| Cursor | Os ingredientes se afastam conforme a profundidade; o sorvete quase não se move. |
| Rolagem | A câmera entra no sorvete. Os ingredientes da frente passam pela câmera antes dos de trás. As duas linhas da frase se separam. |

**Saída:** o azul derrete sobre a seção clara.

## 2. Manifesto
Assets: bolas recortadas, calda, foto da casquinha dupla.

- As palavras estão derretidas no chão da linha e ficam de pé conforme a rolagem.
- Três fotos se abrem dentro da frase, no formato da fenda do logo.
- **Saída:** uma colherada redonda se abre sobre a foto da casquinha até ocupar a tela, com a frase atravessando na frente. No fim, um círculo creme cresce e já é o fundo da próxima cena.

## 3. Montagem (cena central)
Assets: as sete peças fornecidas, sombras de contato, 27 grãos recortados, lascas de chocolate e morango.

Sete camadas acendem as sete letras de ALMEIDA. O fundo muda em círculo a partir do ponto de impacto.

| Etapa | Fundo | Peça | Câmera |
|---|---|---|---|
| 1 Casquinha | creme | entra em curva, girando, e se apruma | próxima da borda |
| 2 Chocolate | morango | cai inclinada, amassa, quica; lascas saltam | recua |
| 3 Morango | mirtilo | cai mais devagar; a pilha inteira cede | troca de lado |
| 4 Calda | creme | um fio desce, espalha no topo e escorre em pontas | close |
| 5 Granulado | cereja | 55 pedaços, cada um com seu atraso, giro e quique | abre um pouco |
| 6 Cereja | morango | cai, balança pelo cabinho e para | sobe |
| 7 Canudo | mirtilo | vem girando, para no ar e finca atrás da bola | recua |

**Final:** a câmera recua, as letras crescem até a largura da tela e o sorvete pousa no lugar do último A. A cena termina formando o logo. No celular o sorvete fica no centro e as letras embaixo.

**Saída:** quadriculado em três fileiras, que se fecha de baixo para cima.

## 4. Cardápio
- O título cai letra por letra.
- Trocar de categoria abre a cor nova em círculo e solta o produto de cima, com amassada.
- O selo de preço gira com a rolagem. Teclado, toque e cursor fazem a mesma coisa.

## 5. Destaques
Assets: taça, milkshake, casquinha tripla, bolas, ingredientes.

- **Troca de cena:** uma bola de sorvete rola pela tela e deixa a cor nova no rastro. Primeiro a de morango, para a taça; depois a de chocolate, para o milkshake.
- O produto vem do fundo para a frente. O nome dele atravessa por trás.
- Os ingredientes orbitam em elipse: crescem e passam na frente, encolhem e passam atrás.
- **Três fotos de perto:** cada uma se abre com um corte do logo (colherada, cunha, fenda).

**Saída:** a calda escorre sobre a seção seguinte.

## 6. História
- As letras do título dão meia volta, como o A.
- O arco reservado para a foto real sobe e uma cereja balança nele como pêndulo.

**Saída:** o toldo desce, faixa por faixa.

## 7. Visite
- O marcador (casquinha do logo) cai na quina do mapa do Google, amassa e assenta.

**Saída:** uma bola azul sobe e vira o rodapé.

## 8. Rodapé
- O nome entra com o último A de pé. Ele vira e a bola cai no vão. Tocar no A repete e troca a cor da bola.

## Celular
Menos ingredientes, rolagem mais curta na montagem, texto em cima e sorvete embaixo, sem parallax de cursor. A troca de categoria funciona por toque.

## Movimento reduzido ou sem JavaScript
Nenhuma cena presa. A página vira uma sequência editorial parada, com o sorvete pronto e todos os textos visíveis.
