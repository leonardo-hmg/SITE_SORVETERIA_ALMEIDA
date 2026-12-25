/** Grafismos da marca, tirados dos cortes das letras. Todos em viewBox 0 0 100 100. */
export const formas = {
  "cereja": "<circle cx=\"30\" cy=\"68\" r=\"20\"/><circle cx=\"72\" cy=\"72\" r=\"20\"/><rect x=\"38\" y=\"12\" width=\"6\" height=\"44\" rx=\"3\" transform=\"rotate(24 41 34)\"/><rect x=\"59\" y=\"13\" width=\"6\" height=\"46\" rx=\"3\" transform=\"rotate(-20 62 36)\"/><rect x=\"49\" y=\"9\" width=\"26\" height=\"10\" rx=\"5\" transform=\"rotate(-14 62 14)\"/>",
  "granulado": "<rect x=\"19\" y=\"10\" width=\"14\" height=\"40\" rx=\"7\" transform=\"rotate(-35 26 30)\"/><rect x=\"59\" y=\"6\" width=\"14\" height=\"40\" rx=\"7\" transform=\"rotate(60 66 26)\"/><rect x=\"43\" y=\"46\" width=\"14\" height=\"40\" rx=\"7\" transform=\"rotate(12 50 66)\"/><rect x=\"77\" y=\"53\" width=\"14\" height=\"34\" rx=\"7\" transform=\"rotate(-28 84 70)\"/><rect x=\"11\" y=\"65\" width=\"14\" height=\"30\" rx=\"7\" transform=\"rotate(70 18 80)\"/>",
  "estrela": "<rect x=\"41.5\" y=\"4\" width=\"17\" height=\"92\" rx=\"8.5\"/><rect x=\"41.5\" y=\"4\" width=\"17\" height=\"92\" rx=\"8.5\" transform=\"rotate(45 50 50)\"/><rect x=\"41.5\" y=\"4\" width=\"17\" height=\"92\" rx=\"8.5\" transform=\"rotate(90 50 50)\"/><rect x=\"41.5\" y=\"4\" width=\"17\" height=\"92\" rx=\"8.5\" transform=\"rotate(135 50 50)\"/>",
  "gota": "<path d=\"M50 4C56 24 80 42 80 66A30 30 0 1 1 20 66C20 42 44 24 50 4Z\"/>",
  "picole": "<rect x=\"24\" y=\"2\" width=\"52\" height=\"76\" rx=\"24\"/><rect x=\"44\" y=\"77\" width=\"12\" height=\"22\" rx=\"6\"/>",
  "colher": "<circle cx=\"50\" cy=\"24\" r=\"22\"/><rect x=\"44.5\" y=\"39\" width=\"11\" height=\"58\" rx=\"5.5\"/>",
  "pote": "<path d=\"M17.57 52L82.43 52A7 7 0 0 1 89.1 61.12L79.55 91.12A7 7 0 0 1 72.88 96L27.12 96A7 7 0 0 1 20.45 91.12L10.9 61.12A7 7 0 0 1 17.57 52Z\"/><path d=\"M16 46A34 34 0 0 1 84 46Z\"/>",
  "confere": "<rect x=\"22.5\" y=\"41\" width=\"15\" height=\"42\" rx=\"7.5\" transform=\"rotate(-45 30 62)\"/><rect x=\"54.5\" y=\"11\" width=\"15\" height=\"74\" rx=\"7.5\" transform=\"rotate(40 62 48)\"/>"
} as const;
export type NomeForma = keyof typeof formas;
