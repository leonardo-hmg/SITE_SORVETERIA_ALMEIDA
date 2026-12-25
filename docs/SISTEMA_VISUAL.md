# Sistema visual

Valores em `src/styles/tokens.css`. A identidade aprovada não mudou.

## Cores
| Nome | Valor | Papel |
|---|---|---|
| mirtilo | `#2b4bd1` | protagonista: abertura, títulos, botões, rodapé |
| baunilha | `#fff3df` | respiro e texto sobre azul |
| creme | `#ffdf5e` | sol, fundos quentes, botão sobre azul |
| morango / bola | `#ffb3cb` / `#ff9dbb` | fundos rosa / a bola do logo |
| cereja | `#e1301e` | pontuação: estrela, cereja, toldo |
| calda | `#3b1210` | texto. Substitui o preto |

Regra: cada tela tem uma cor de fundo dominante, um título em azul ou baunilha e no máximo um detalhe em cereja.
Texto pequeno só em calda ou baunilha. Vermelho sobre rosa foi evitado em títulos, porque o contraste não passa.

## Letras
- Dela Gothic One: títulos e nomes grandes. Entrelinha perto de 1, letras juntas.
- Schibsted Grotesk: leitura, botões, navegação.
- Sansita itálica: recados curtos, um por composição.

Os tamanhos são fluidos (`clamp`), de `--t-nota` a `--t-letreiro`.

## Espaço e forma
- Escala de espaço de 4 a 136 px (`--e1` a `--e8`), margem lateral de 18 a 84 px.
- Raios: bloco 10 px, imagem 28 px, fenda totalmente redonda. O raio diz o que o elemento é.
- Sombra: só o contato de um produto com o fundo. Blocos não têm sombra.

## Componentes
| Componente | Uso |
|---|---|
| `Img` | toda imagem: tamanhos, WebP, carregamento sob demanda |
| `Logo` | versões horizontal, símbolo e selo |
| `Forma` | grafismos |
| `Botao` | azul, creme ou baunilha. A bola preenche no cursor, o toque amassa |
| `Barra` | navegação. Some ao descer, volta ao subir, vira menu no celular |
| `Derrete`, `Xadrez`, `Curva` | as três bordas que ligam seções |

## Nova seção
1. Escolha um fundo diferente do vizinho e uma das bordas de ligação.
2. Uma ideia de layout por seção. Não repita a grade da anterior.
3. Título com `data-titulo="cai"` ou `"vira"`: a animação vem pronta.
4. Imagem conceitual leva `<span class="etiqueta">Imagem conceitual</span>`.
