# Sorveteria Almeida V2

Site da unidade Sagrada Família. Direção: playful editorial. Logo: proposta A.

## Ver agora
Rode `npm install` e `npm run pagina`: isso gera o `abrir-o-site.html`, que abre com dois cliques. O arquivo não fica no GitHub e não muda sozinho quando o código muda.

## No ar
https://leonardo-hmg.github.io/SITE_SORVETERIA_ALMEIDA/
Cada envio para a `main` publica de novo, por `.github/workflows/publicar.yml`.

## Editar
Precisa do Node 22.12 ou mais novo.

```
npm install
npm run dev         # abre em http://localhost:4321
npm run check       # confere os tipos
npm run build       # gera dist/, para hospedagem
npm run pagina      # refaz o abrir-o-site.html
npm run inventario  # mede as imagens e refaz docs/INVENTARIO_ASSETS.md
```

## Onde fica cada coisa
| Quero mudar | Arquivo |
|---|---|
| Endereço, horário, telefone, WhatsApp, história | `src/config/loja.ts` |
| Categorias, itens e preços | `src/config/cardapio.ts` |
| Imagens, texto alternativo, etiqueta "conceitual" | `src/config/imagens.ts` |
| Cores, letras, espaços, raios, sombras | `src/styles/tokens.css` |
| Uma seção | `src/secoes/` |
| A animação dela | `src/scripts/`, com o mesmo nome |
| Encaixe das peças do sorvete | `src/config/encaixe.ts` |

## Documentos
- `docs/RELATORIO_FINAL.md`: o que foi feito, testado e o que falta.
- `docs/DIRECAO_DE_ARTE.md`: a revisão visual, o que mudou e por quê, com `docs/antes-e-depois.jpg`.
- `docs/AUDITORIA_PROJETO.md`, `docs/INVENTARIO_ASSETS.md`, `docs/MOTION_DESIGN.md`, `docs/SISTEMA_VISUAL.md`
- `docs/STORYBOARD.md`: o plano aprovado antes de construir.

## Versões anteriores
Os backups (`original/`) não estão neste repositório. Ficam na pasta do projeto no computador.
