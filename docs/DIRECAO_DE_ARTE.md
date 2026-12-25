# Direção de arte e refinamento

25/12/2026. Avaliação feita com o site aberto no Chrome, rolando do início ao fim no computador (1440 × 900) e no celular (390 × 844), antes de qualquer mudança. Os outros tamanhos de tela foram vistos durante o refinamento. Imagem comparativa: `antes-e-depois.jpg`.

A identidade aprovada não mudou: logo A, cores, letras, frase da abertura, ordem da montagem e imagens fornecidas são os mesmos.

## O que estava abaixo, por impacto
| # | Problema visto na tela | O que mudou |
|---|---|---|
| 1 | **Calda serrilhada**, com gotas soltas nas laterais da bola | A calda agora nasce como uma película contínua no topo e escorre inteira até o tamanho real. O fio termina afilado |
| 2 | **O sorvete cobria o nome ALMEIDA** em três das sete etapas, e a ideia "cada camada acende uma letra" se perdia | O nome vai para o lado livre quando o sorvete troca de lugar. No celular fica no alto da tela |
| 3 | **"Taça" e "Milkshake" não se liam**: passavam atrás do produto, cortados | O pouso do produto parte o nome em dois: Ta/ça e Milk/shake. No celular, o nome fica inteiro acima dele |
| 4 | **Telas vazias na montagem** entre uma palavra e outra | A palavra fica até a próxima peça chegar. Se o sorvete vai passar, ele empurra as letras para fora; se não vai, elas derretem |
| 5 | **Cardápio desmontado**: aviso caído sob o título, itens fora da tela, forma cinza suja atrás do produto | Categoria, produto e itens cabem juntos na tela. A lista acompanha a rolagem. A forma virou cor da paleta |
| 6 | **Abertura com ruído**: morango encostado na palavra "sorvete.", outro borrado ao lado do botão, frase passando por baixo do menu | Ingredientes reposicionados, um a menos, frase um pouco maior e saindo pela lateral |
| 7 | "Uma, duas, três" coberta pelo sorvete e pela seção seguinte | Palavras livres e tempo de leitura antes da passagem |
| 8 | Palavras claras aparecendo antes da troca de fundo; morango desfocado em cima de "Morango" | Fundo mais rápido, palavra depois dele. O que passa perto da câmera cruza a tela só na troca de cena |
| 9 | Borrão rosa parado no canto inferior durante quase toda a montagem | Removido: era um ingrediente que ainda não tinha entrado |
| 10 | Textos de apoio pequenos perto dos títulos; linhas da História quebrando de formas diferentes; letras se tocando no rodapé; bola caindo sobre os links | Escala de apoio maior, linhas iguais, entrelinha corrigida, links fora do caminho da bola |
| 11 | Frases repetidas no Cardápio e nos Destaques | Frases novas nos Destaques |
| 12 | Com movimento reduzido, "Pronto." e o botão ficavam escondidos pelo quadriculado | Espaço corrigido |

## O que já estava bom e ficou como estava
Virada do A na entrada, manifesto, mergulho na foto, "De perto é outra história", bordas que derretem, toldo e mapa, menu do celular.

## O que não foi mexido de propósito
- **Mesmos produtos no Cardápio e nos Destaques.** Só há uma foto de cada. Trocar exige fotos novas.
- **Cabinho da cereja cortado** na casquinha dupla: o corte vem da imagem fornecida.
- **Aba "Próxima" (depois "Novidades"), itens e preços**: são espaços reservados até a loja confirmar.
- **Arco da História vazio**: espera a foto real da loja.
- **Peças da montagem**: vieram da V1 publicada, em resolução limitada. Em telas grandes, os originais dariam mais textura.

## Testes desta versão
Chrome, 25/12/2026.

- Tipos e build sem erro.
- 360, 375, 390, 414, 768, 1024, 1440, 1920 e 844 × 390 (deitado): sem rolagem lateral e sem erro no console.
- Ida e volta da rolagem em 9 pontos: diferença de até 0,1% da imagem, sem contar a faixa do menu.
- Menu, links, abas, teclado, Esc e A do rodapé funcionando.
- Acessibilidade automática (axe): nenhuma falha em três configurações.
- Lighthouse: celular 93, computador 100 em desempenho; 100 em acessibilidade e boas práticas nos dois. SEO 63 de propósito, porque a página pede para não ser indexada.
- Custo por quadro parecido com o da versão anterior.

Não testado: celular físico, Safari e Firefox.

## Voltar atrás
`original/v2-antes-do-refinamento/` guarda a versão anterior: `abrir-o-site.html` para ver e `codigo.zip` com o código. As imagens não mudaram, então não estão no zip.
