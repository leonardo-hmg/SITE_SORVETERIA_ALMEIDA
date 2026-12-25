import { cena, gsap, limita } from './movimento';

export function destaques() {
  const s = document.querySelector<HTMLElement>('.destaques')!;
  cena(({ estreito, mouse }) => {
    const palco = s.querySelector<HTMLElement>('.de-palco')!;
    const cenas = [...s.querySelectorAll<HTMLElement>('.de-cena')];

    const orbitas = cenas.map((c) => {
      const pecas = [...c.querySelectorAll<HTMLElement>('.de-orbita span')].map((e) => ({ e, a: (Number(e.dataset.a) * Math.PI) / 180, poe: gsap.quickSetter(e, 'css') as (v: object) => void }));
      /** Elipse vista de lado: seno positivo passa na frente do produto, negativo passa atrás. */
      return (giro: number, abre: number) => {
        const rx = palco.clientWidth * (estreito ? 0.41 : 0.34) * abre, ry = palco.clientHeight * (estreito ? 0.24 : 0.3) * abre;
        for (const p of pecas) {
          const a = p.a + giro, prof = Math.sin(a);
          p.poe({ x: Math.cos(a) * rx, y: prof * ry * 0.45 + Math.sin(a * 2 + p.a) * ry * 0.5, scale: (0.82 + prof * 0.38) * limita(abre * 1.5), rotation: a * 95, zIndex: prof > 0 ? 8 : 2 });
        }
      };
    });

    const estado = cenas.map(() => ({ giro: 0, abre: 0 }));
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      onUpdate: () => orbitas.forEach((o, i) => o(estado[i].giro, estado[i].abre)),
      scrollTrigger: { trigger: s.querySelector('.de-giro'), start: 'top 70%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    });
    const DUR = 2.5;
    cenas.forEach((c, i) => {
      const t = i * DUR, dir = i % 2 ? -1 : 1, q = (n: string) => c.querySelector<HTMLElement>(n)!;
      const bola = q('.de-bola'), raio = () => bola.offsetWidth / 2, partes = [...c.querySelectorAll<HTMLElement>('.de-nome span')];
      // A bola rola e deixa a cor nova no rastro.
      const de = () => (dir > 0 ? -raio() : innerWidth + raio()), ate = () => (dir > 0 ? innerWidth + raio() : -raio());
      tl.set(c, { visibility: 'visible' }, t + 0.001)
        .fromTo(bola, { x: de, rotation: 0 }, { x: ate, rotation: () => (dir * (innerWidth + 2 * raio()) * 180) / (Math.PI * raio()), duration: 0.95 }, t)
        .set(bola, { autoAlpha: 0 }, t + 0.96);
      // O corte da cor segue o centro da bola a cada quadro, então nunca descola dela.
      tl.fromTo(q('.de-fundo'), { '--rastro': 0 }, { '--rastro': 1, duration: 0.95 }, t);
      gsap.set(q('.de-texto .recado'), { y: 30, clipPath: 'inset(0 -20% 100% -20%)' });
      // O produto vem do fundo e assenta.
      tl.fromTo(q('.de-produto'), { scale: 0.1, y: () => innerHeight * 0.2, rotation: dir * -28, autoAlpha: 0 }, { scale: 1.06, y: () => -innerHeight * 0.04, rotation: dir * 3, autoAlpha: 1, duration: 0.62, ease: 'power2.out' }, t + 0.55)
        .to(q('.de-produto'), { y: 0, scaleX: 1.03, scaleY: 0.96, rotation: 0, duration: 0.14, ease: 'power2.in' }, t + 1.17)
        .to(q('.de-produto'), { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'back.out(3)' }, t + 1.31)
        .to(q('.de-produto'), { scale: 1.09, rotation: dir * -2, duration: 0.95, ease: 'sine.inOut' }, t + 1.52)
        .fromTo(estado[i], { abre: 0 }, { abre: 1, duration: 0.5, ease: 'back.out(1.5)' }, t + 1.1)
        .fromTo(estado[i], { giro: 0 }, { giro: dir * Math.PI * 1.15, duration: 1.6 }, t + 0.95)
        .fromTo(q('.de-texto .recado'), { y: 30, clipPath: 'inset(0 -20% 100% -20%)' }, { y: 0, clipPath: 'inset(0 -20% -20% -20%)', duration: 0.22, ease: 'back.out(1.6)' }, t + 1.2)
        .fromTo(q('.etiqueta'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, t + 1.2);
      // O pouso do produto parte o nome em dois: cada metade sai de trás dele.
      partes.forEach((p, k) => {
        const l = k ? 1 : -1;
        tl.fromTo(p, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, t + 1.12)
          .fromTo(p, { x: () => -l * innerWidth * 0.24, scaleX: 0.3, scaleY: 0.7, rotation: l * 14, transformOrigin: k ? '0 80%' : '100% 80%' }, { x: 0, scaleX: 1, scaleY: 1, rotation: 0, duration: 0.42, ease: 'back.out(1.5)' }, t + 1.12)
          .to(p, { x: () => l * innerWidth * (estreito ? 0 : 0.008), duration: 0.9 }, t + 1.56);
      });
    });

    // Três bolas: a contagem acompanha a casquinha que sobe com a fita de calda.
    const tr = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: s.querySelector('.de-tripla'), start: 'top 75%', end: 'bottom bottom+=25%', scrub: 0.6, invalidateOnRefresh: true } });
    tr.fromTo('.de-tripla-img', { yPercent: 55, rotation: 24, scale: 0.7 }, { yPercent: 0, rotation: 0, scale: 1, duration: 0.75, ease: 'power2.out' }, 0)
      .to('.de-tripla-img', { scale: 1.05, rotation: -2.5, duration: 0.9, ease: 'sine.inOut' }, 0.9);
    s.querySelectorAll('.de-tres span').forEach((e, i) => tr.fromTo(e, { y: () => -innerHeight * 1.15, rotation: i % 2 ? 22 : -22, scaleY: 1.3 }, { y: 0, rotation: 0, scaleY: 1, duration: 0.38, ease: 'back.out(1.6)' }, 0.62 + i * 0.27));
    tr.fromTo('.de-tripla-texto', { yPercent: 60, clipPath: 'inset(0 -20% 100% -20%)' }, { yPercent: 0, clipPath: 'inset(0 -20% -10% -20%)', duration: 0.2, ease: 'power2.out' }, 1.15);

    // Três cortes do logo abrem três retratos.
    const cortes: Record<string, [string, string]> = {
      colherada: ['circle(16% at 50% 50%)', 'circle(82% at 50% 50%)'],
      cunha: ['polygon(38% 22%, 62% 22%, 55% 82%, 45% 82%)', 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'],
      fenda: ['inset(16% 40% 16% 40% round 200px)', 'inset(0% 0% 0% 0% round 28px)'],
    };
    s.querySelectorAll<HTMLElement>('.de-retrato').forEach((f, i) => {
      const corte = f.querySelector<HTMLElement>('.de-corte')!, img = f.querySelector('img')!;
      const [de, ate] = cortes[[...f.classList].find((k) => k in cortes)!];
      gsap.timeline({ scrollTrigger: { trigger: corte, start: 'top 92%', end: 'top 42%', scrub: 0.6 } })
        .fromTo(corte, { clipPath: de }, { clipPath: ate, ease: 'power1.inOut', duration: 1 }, 0)
        .fromTo(img, { scale: 1.75, rotation: i % 2 ? 12 : -12 }, { scale: 1.12, rotation: 0, ease: 'power2.out', duration: 1 }, 0)
        .fromTo(f.querySelector('figcaption'), { yPercent: 130, rotation: 5, clipPath: 'inset(0 0 100% 0)' }, { yPercent: 0, rotation: 0, clipPath: 'inset(0 0 -20% 0)', ease: 'back.out(1.7)', duration: 0.4 }, 0.6);
      if (!mouse) return;
      const rx = gsap.quickTo(corte, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(corte, 'rotationY', { duration: 0.6, ease: 'power3' });
      const ix = gsap.quickTo(img, 'x', { duration: 0.7, ease: 'power3' }), iy = gsap.quickTo(img, 'y', { duration: 0.7, ease: 'power3' });
      f.addEventListener('pointermove', (e) => {
        const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        rx(-y * 9); ry(x * 11); ix(-x * 26); iy(-y * 26);
      });
      f.addEventListener('pointerleave', () => { rx(0); ry(0); ix(0); iy(0); });
    });
  });
  document.querySelectorAll<HTMLElement>('[data-curva]').forEach((c) => cena(() => { gsap.fromTo(c, { scaleY: 1 }, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top 85%', end: 'bottom 5%', scrub: true } }); }));
}
