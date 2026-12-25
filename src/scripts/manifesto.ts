import { cena, gsap } from './movimento';

export function manifesto() {
  const s = document.querySelector<HTMLElement>('.manifesto')!;
  const q = gsap.utils.selector(s);
  cena(({ estreito }) => {
    // As palavras estão derretidas no chão da linha e ficam de pé.
    q('.ma-linha').forEach((linha, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: linha, start: 'top 92%', end: 'top 48%', scrub: 0.5 } });
      [...linha.children].forEach((p, j) => {
        if (p.classList.contains('ma-fenda')) {
          tl.fromTo(p, { clipPath: 'inset(0 49% 0 49% round 5em)' }, { clipPath: 'inset(0 0% 0 0% round 5em)', duration: 0.7, ease: 'power2.out' }, j * 0.16)
            .fromTo(p.firstElementChild, { scale: 1.9, rotation: 30 }, { scale: 1, rotation: 0, duration: 0.9, ease: 'power2.out' }, j * 0.16);
        } else {
          tl.fromTo(p, { scaleY: 0.08, scaleX: 1.16 }, { scaleY: 1.08, scaleX: 0.98, duration: 0.42, ease: 'power2.out' }, j * 0.16)
            .to(p, { scaleY: 1, scaleX: 1, duration: 0.18, ease: 'sine.inOut' }, j * 0.16 + 0.42);
        }
      });
      if (!estreito) gsap.fromTo(linha, { x: i % 2 ? 70 : -40 }, { x: i % 2 ? -30 : 40, ease: 'none', scrollTrigger: { trigger: linha, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    gsap.fromTo(q('.ma-cereja'), { rotation: -26 }, { rotation: 26, ease: 'sine.inOut', scrollTrigger: { trigger: '.ma-frase', start: 'top 60%', end: 'bottom 30%', scrub: 1.1 } });

    // Mergulho: a colherada abre, a frase atravessa, a bola creme vira o próximo fundo.
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.ma-mergulho', start: 'top 82%', end: 'bottom bottom+=50%', scrub: 0.6, invalidateOnRefresh: true } });
    const grito = q('.ma-grito')[0] as HTMLElement;
    tl.fromTo('.ma-janela', { clipPath: 'circle(9vmax at 50% 20%)' }, { clipPath: 'circle(75vmax at 50% 50%)', duration: 1.1, ease: 'power2.in' }, 0)
      .fromTo('.ma-janela img', { scale: 1.7, rotation: -9 }, { scale: 1.06, rotation: 0, duration: 1.9, ease: 'power1.out' }, 0)
      .fromTo(grito, { x: () => innerWidth }, { x: () => -grito.offsetWidth - 40, duration: 2 }, 0.75)
      .to('.ma-janela img', { scale: 1.3, duration: 0.8, ease: 'power1.in' }, 1.9)
      .fromTo('.ma-palco .etiqueta', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.9)
      .fromTo('.ma-bola', { scale: 0 }, { scale: 1, duration: 0.75, ease: 'power2.in' }, 2.35);
  });
}
