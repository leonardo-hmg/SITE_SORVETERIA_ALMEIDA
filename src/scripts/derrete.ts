import { cena, limita, ScrollTrigger } from './movimento';

interface Gota { x: number; l: number; c: number; atraso: number }

/** Contorno da borda líquida: curvas côncavas entre as gotas e pontas redondas. */
export function contorno(L: number, A: number, gotas: Gota[], p: number) {
  const teto = 6 + 10 * p;
  let d = `M0 0H${L}V${teto}`;
  for (let i = gotas.length - 1; i >= 0; i--) {
    const g = gotas[i], r = (g.l * L) / 200, cx = (g.x * L) / 100;
    const q = limita((p - g.atraso) / (1 - g.atraso));
    const y = teto + 4 + (A - r - teto) * g.c * (1 - (1 - q) ** 2.2);
    const dir = i < gotas.length - 1 ? ((gotas[i + 1].x - g.x) * L) / 100 - r - (gotas[i + 1].l * L) / 200 : L - cx - r;
    const esq = i ? ((g.x - gotas[i - 1].x) * L) / 100 - r - (gotas[i - 1].l * L) / 200 : cx - r;
    const f = Math.min(y - teto, Math.max(2, dir / 2)), e = Math.min(y - teto, Math.max(2, esq / 2));
    d += `L${cx + r + f} ${teto}Q${cx + r} ${teto} ${cx + r} ${teto + f}V${y}A${r} ${r} 0 0 1 ${cx - r} ${y}V${teto + e}Q${cx - r} ${teto} ${cx - r - e} ${teto}`;
  }
  return `${d}L0 ${teto}Z`;
}

export function derretes() {
  document.querySelectorAll<SVGSVGElement>('[data-derrete]').forEach((svg) => {
    const path = svg.querySelector('path')!;
    let gotas: Gota[] = [], L = 0, A = 0;
    const desenha = (p: number) => path.setAttribute('d', contorno(L, A, gotas, p));
    const mede = () => {
      L = svg.clientWidth || innerWidth; A = svg.clientHeight;
      const n = svg.dataset.derrete!.split(' ').map((s) => s.split(':').map(Number));
      gotas = (L < 700 ? n.filter((_, i) => i % 2 === 0) : n).map(([x, l, c], i) => ({ x, l: L < 700 ? l * 1.7 : l, c, atraso: ((i * 7) % 5) * 0.07 }));
    };
    mede(); desenha(0.75);
    cena(() => {
      const t = ScrollTrigger.create({ trigger: svg, start: 'top 100%', end: 'top 15%', scrub: true, onUpdate: (s) => desenha(s.progress), onRefresh: (s) => { mede(); desenha(s.progress); } });
      return () => { t.kill(); mede(); desenha(0.75); };
    });
  });
}
