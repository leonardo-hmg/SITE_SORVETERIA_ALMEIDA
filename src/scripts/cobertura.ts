import { encaixe } from '../config/encaixe';
import { limita, sorteio } from './movimento';

/** Área do canvas em % do quadro do sorvete. */
const area = { x: -15, y: -45, w: 130, h: 90 };
const r = sorteio(91);
const graos = encaixe.graos.map(([i, x, y, giro, e]) => ({ i, x, y, giro, e, atraso: r() * 0.66, dx: (r() - 0.5) * 16, alto: 34 + r() * 14, gira: (r() - 0.5) * 620 }));

/** Calda e granulado desenhados quadro a quadro a partir das imagens fornecidas. Motor da V1. */
export function cobertura(canvas: HTMLCanvasElement, leve = false) {
  const t = canvas.getContext('2d')!;
  const [calda, fio, sprite] = ['calda', 'fio', 'graos'].map((n) => canvas.querySelector<HTMLImageElement>(`[data-fonte="${n}"]`)!);
  let ultimo = '';

  function mede() {
    const d = Math.min(devicePixelRatio || 1, leve ? 1.6 : 1.75);
    canvas.width = Math.round(canvas.clientWidth * d);
    canvas.height = Math.round(canvas.clientHeight * d);
    ultimo = '';
  }

  function desenha(pc: number, pg: number) {
    const chave = `${pc.toFixed(4)}|${pg.toFixed(4)}`;
    if (chave === ultimo || !calda.naturalWidth || !sprite.naturalWidth || !fio.naturalWidth) return;
    ultimo = chave;
    const L = canvas.width, A = canvas.height;
    const px = (v: number) => ((v - area.x) / area.w) * L, py = (v: number) => ((v - area.y) / area.h) * A;
    t.clearRect(0, 0, L, A);
    if (pc <= 0) return;
    const [cx, cy, cw, ch] = encaixe.calda, topos = encaixe.topoCalda;
    const x = px(cx), y = py(cy), w = px(cx + cw) - x, h = py(cy + ch) - y, topo = py(topos[topos.length >> 1]);

    // o fio: desce, alimenta a poça e afina até acabar
    const desce = limita(pc / 0.16), acaba = limita((pc - 0.52) / 0.13);
    if (acaba < 1) {
      const lf = w * 0.1 * (1 - 0.75 * acaba), af = (lf * fio.naturalHeight) / fio.naturalWidth;
      const base = -af * 0.05 + (topo + h * 0.12 + af * 0.05) * desce * desce;
      const fx = x + w / 2 - lf / 2 + Math.sin(pc * 26) * w * 0.012, corte = acaba * acaba * (topo + h * 0.1);
      t.save(); t.beginPath();
      if (acaba > 0) {
        // o fim do fio sai afilado, como calda que acabou de escorrer
        const m = fx + lf / 2, bico = Math.min(w * 0.5, Math.max(0, topo + h * 0.1 - corte));
        t.moveTo(m, corte); t.quadraticCurveTo(m + lf * 0.6, corte + bico * 0.5, m + lf, corte + bico); t.lineTo(m + lf, A); t.lineTo(m - lf, A); t.lineTo(m - lf, corte + bico); t.quadraticCurveTo(m - lf * 0.6, corte + bico * 0.5, m, corte);
      } else t.rect(0, 0, L, A);
      t.clip();
      const corpo = fio.naturalHeight * 0.76, ponta = af * 0.24;
      t.drawImage(fio, 0, 0, fio.naturalWidth, corpo, fx, Math.min(0, base - af), lf, base - ponta - Math.min(0, base - af) + 1);
      t.drawImage(fio, 0, corpo, fio.naturalWidth, fio.naturalHeight - corpo, fx, base - ponta, lf, ponta);
      t.restore();
    }

    // A cobertura: a imagem inteira nasce achatada sobre a curva da bola e escorre até o tamanho real, do centro para as pontas.
    // Cada faixa é inclinada para emendar na vizinha, então a borda sai lisa e nenhuma gota aparece solta.
    const p = limita((pc - 0.1) / 0.9);
    if (p >= 1) t.drawImage(calda, x, y, w, h);
    else if (p > 0) {
      const ex = calda.naturalWidth / w, n = leve ? 96 : 150, passo = w / n;
      /** Quanto a calda já escorreu na posição u (0 a 1); cada gota tem a sua pressa. */
      const escorre = (u: number) => {
        const lado = Math.abs(u * 2 - 1), q = limita((p - 0.4 * lado ** 1.5) / (1 - 0.4 * lado ** 1.5 - 0.06));
        return limita((1 - (1 - q) ** 1.9) * (1 - 0.16 * Math.sin(u * 23 + 0.6) * (1 - q)));
      };
      const curva = (u: number) => { const f = limita(u) * (topos.length - 3), k = Math.floor(f), a = topos[k], b = topos[Math.min(topos.length - 3, k + 1)]; return py(a + (b - a) * (f - k)) - y; };
      for (let i = 0; i < n; i++) {
        const u = i / n, v = (i + 1) / n, q = escorre((u + v) / 2);
        if (q <= 0.002) continue;
        const a = curva(u) * (1 - escorre(u)), b = curva(v) * (1 - escorre(v)), qa = escorre(u), qb = escorre(v);
        // a inclinação casa as duas bordas na altura média da faixa visível
        const meio = (curva(u) + curva(v)) / 2 + h * 0.12, da = a + meio * qa, db = b + meio * qb;
        // bordas em pixel inteiro: sem fresta e sem sobrepor a sombra das gotas
        const x0 = Math.round(x + i * passo), x1 = Math.round(x + (i + 1) * passo), larg = x1 - x0;
        if (larg < 1) continue;
        t.save();
        t.transform(1, (db - da) / larg, 0, 1, x0, y + da - meio * q);
        t.drawImage(calda, i * passo * ex, 0, passo * ex, calda.naturalHeight, 0, 0, larg, h * q);
        t.restore();
      }
    }

    if (pg <= 0) return;
    const cel = px(encaixe.celula) - px(0);
    for (const g of graos) {
      const v = (pg - g.atraso) / 0.27;
      if (v <= 0) continue;
      const q = limita(v), a = 1 - q * q, quique = Math.sin(limita((v - 1) / 0.25) * Math.PI) * 0.7, l = cel * g.e * (1 + a * 0.25);
      t.save();
      t.globalAlpha = limita(q * 8);
      t.translate(px(g.x + g.dx * a), py(g.y - g.alto * a - quique));
      t.rotate(((g.giro + g.gira * a + quique * 12) * Math.PI) / 180);
      t.drawImage(sprite, (g.i % 8) * 128, Math.floor(g.i / 8) * 128, 128, 128, -l / 2, -l / 2, l, l);
      t.restore();
    }
  }

  const prontas = Promise.all([calda, fio, sprite].map((i) => i.decode().catch(() => {}))).then(() => { ultimo = ''; });
  return { mede, desenha, prontas };
}
