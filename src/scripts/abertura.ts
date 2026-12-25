import { cai, cena, cursor, enquantoVisivel, gsap, separa, sorteio } from './movimento';

export function abertura() {
  const s = document.querySelector<HTMLElement>('.abertura')!;
  const $ = <T extends Element = HTMLElement>(q: string) => s.querySelector<T>(q)!;
  const $$ = (q: string) => [...s.querySelectorAll<HTMLElement>(q)];

  cena(({ estreito, mouse }) => {
    const ultimo = $('.ab-ultimo');
    const H = () => ultimo.offsetHeight;
    const linhas = $$('h1 [data-l]').map(separa);
    const letras = $$(estreito ? '.ab-bloco .ab-letra' : '.ab-linha .ab-letra');
    const soltos = $$('.ab-solto').filter((e) => e.offsetWidth);
    const r = sorteio(41);

    // Entrada: toca uma vez.
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.set('.ab-completo, .ab-casquinha', { autoAlpha: 0 }, 0)
      .fromTo(letras, { yPercent: 130, scaleY: 0.5, transformOrigin: '50% 100%' }, { yPercent: 0, scaleY: 1, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.05 }, 0.05)
      .fromTo('.ab-a', { yPercent: 130 }, { yPercent: 0, duration: 0.7, ease: 'back.out(1.7)' }, 0.35)
      .fromTo(linhas[0], { yPercent: 110, rotation: 24, autoAlpha: 0 }, { yPercent: 0, rotation: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.035 }, 0.25)
      // antecipação e meia volta
      .to('.ab-vira', { rotation: -14, duration: 0.22, ease: 'sine.inOut' }, 1)
      .to('.ab-vira', { rotation: 180, duration: 0.62, ease: 'power3.inOut' }, 1.22)
      .to('.ab-vira', { y: () => -H() * 0.12, duration: 0.31, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.22)
      .set('.ab-casquinha', { rotation: 180, transformOrigin: '50% 61.9%' }, 0)
      .set('.ab-a', { autoAlpha: 0 }, 1.53)
      .set('.ab-casquinha', { autoAlpha: 1 }, 1.53)
      .fromTo('.ab-sol', { scale: 0 }, { scale: 1, duration: 0.8, ease: 'back.out(1.3)' }, 1.4);
    const cede = (em: number, f = 1) => tl.to('.ab-ultimo', { scaleY: 1 - 0.035 * f, scaleX: 1 + 0.018 * f, transformOrigin: '50% 100%', duration: 0.06 }, em).to('.ab-ultimo', { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'elastic.out(1,0.4)' }, em + 0.06);
    cai(tl, '.ab-chocolate', 1.7, H, 0.34, -20, '50% 85%'); cede(2.04);
    cai(tl, '.ab-morango', 2.02, H, 0.32, 16, '50% 85%'); cede(2.34);
    // O impacto de cada bola joga uma palavra para cima.
    const palavra = (alvo: HTMLElement[], em: number) => tl.fromTo(alvo, { y: 110, rotation: () => (r() - 0.5) * 70, autoAlpha: 0 }, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.03 }, em);
    palavra(linhas[1], 2.04); palavra(linhas[2], 2.34);
    // completa e lança os ingredientes
    tl.to('.ab-completo', { autoAlpha: 1, duration: 0.09 }, 2.62)
      .set('.ab-chocolate, .ab-morango, .ab-casquinha', { autoAlpha: 0 }, 2.74);
    cede(2.62, 1.5);
    const centro = () => { const a = ultimo.getBoundingClientRect(), p = $('.ab-palco').getBoundingClientRect(); return { x: a.left - p.left + a.width / 2, y: a.top - p.top + a.height * 0.2 }; };
    const imgs = soltos.map((e) => e.querySelector('img')!);
    soltos.forEach((e, i) => {
      const c = centro();
      tl.fromTo(imgs[i], { x: c.x - e.offsetLeft, y: c.y - e.offsetTop, scale: 0, rotation: (r() - 0.5) * 300 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.1, ease: 'expo.out' }, 2.62 + r() * 0.08);
    });
    tl.fromTo('.ab-estrela', { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2)' }, 2.7)
      .fromTo('.ab-apoio > *', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.09 }, 2.3)
      .fromTo('.ab-etiqueta', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 2.8);
    // Quem chega no meio da página não espera a entrada.
    if (scrollY > innerHeight * 0.5) tl.progress(1);

    // Boiar: cada um no seu ritmo, só com a cena na tela.
    const boia = soltos.map((e) => gsap.to(e.firstElementChild!, { rotation: (r() - 0.5) * 16, yPercent: (r() - 0.5) * 22, xPercent: (r() - 0.5) * 12, duration: 2.6 + r() * 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    boia.push(gsap.to('.ab-estrela', { rotation: '+=360', duration: 26, ease: 'none', repeat: -1, delay: 3.5 }));
    enquantoVisivel(s, boia);

    // Rolagem: a câmera entra no sorvete; quem está perto passa primeiro.
    const cam = gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
    cam.fromTo('.ab-nome', { scale: 1 }, { scale: estreito ? 1.35 : 1.6, transformOrigin: () => { const n = $('.ab-nome'); return `${ultimo.offsetLeft + ultimo.offsetWidth / 2}px ${n.offsetHeight * 0.72}px`; } }, 0)
      .to('.ab-sol', { scale: 2.1 }, 0)
      // a frase sai pela lateral, uma linha depois da outra, sem passar por baixo do menu
      .to('.ab-l1', { x: () => -$('.ab-l1').offsetWidth - innerWidth * 0.12, rotation: -5, transformOrigin: '100% 100%', duration: 0.55, ease: 'power1.in' }, 0.02)
      .to('.ab-l2', { x: () => -$('.ab-l2').offsetWidth - innerWidth * 0.12, rotation: 4, transformOrigin: '100% 0', duration: 0.6, ease: 'power1.in' }, 0.09)
      .to('.ab-apoio', { x: () => -$('.ab-apoio').offsetWidth - innerWidth * 0.12, duration: 0.55, ease: 'power1.in' }, 0.16);
    soltos.forEach((e) => {
      const p = Number((e.firstElementChild as HTMLElement).dataset.prof);
      const c = centro();
      cam.to(e, { x: () => (e.offsetLeft - c.x) * 0.75 * p, y: () => (e.offsetTop - c.y) * 0.9 * p, scale: 1 + p * 0.55, rotation: (e.offsetLeft > c.x ? 1 : -1) * 28 * p }, 0);
    });

    return mouse && !estreito ? cursor(s, s.querySelectorAll<HTMLElement>('.ab-solto > span')) : undefined;
  });
}
