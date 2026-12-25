import { cai, cena, gsap, ScrollTrigger } from './movimento';

/** Quadriculado: cada peça cresce do canto, em onda. Ligado à rolagem. */
export function xadrez() {
  document.querySelectorAll<HTMLElement>('[data-xadrez]').forEach((x) => cena(({ estreito }) => {
    const n = estreito ? 7 : 14, pecas = [...x.children] as HTMLElement[];
    const tl = gsap.timeline({ scrollTrigger: { trigger: x, start: 'top 100%', end: 'bottom 55%', scrub: 0.4 } });
    pecas.forEach((p, i) => {
      const linha = Math.floor(pecas.length / n) - 1 - Math.floor(i / n), col = i % n;
      tl.fromTo(p, { scale: 0, rotation: 90 }, { scale: 1.01, rotation: 0, duration: 0.3, ease: 'power2.out' }, (linha * 0.22) / (pecas.length / n / 4) + ((col * 5) % n) * (0.35 / n));
    });
  }));
}

export function cardapio() {
  const s = document.querySelector<HTMLElement>('.cardapio')!;
  const abas = [...s.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const paineis = [...s.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  let atual = 0, tl: gsap.core.Timeline | null = null, anima = false;
  xadrez();

  function produtoCai(p: HTMLElement, em: number) {
    const alvo = p.querySelector<HTMLElement>('.ca-produto, .ca-vaga');
    if (alvo && tl) cai(tl, alvo, em, 520, 0.36, -10);
  }

  function troca(i: number, foco = false) {
    if (i === atual) return;
    tl?.progress(1);
    const de = paineis[atual], para = paineis[i];
    abas[atual].setAttribute('aria-selected', 'false'); abas[atual].tabIndex = -1;
    abas[i].setAttribute('aria-selected', 'true'); abas[i].tabIndex = 0;
    if (foco) abas[i].focus({ preventScroll: true });
    const trilho = abas[i].parentElement!;
    if (trilho.scrollWidth > trilho.clientWidth) trilho.scrollTo({ left: abas[i].offsetLeft - (trilho.clientWidth - abas[i].offsetWidth) / 2, behavior: anima ? 'smooth' : 'auto' });
    de.inert = true; para.inert = false;
    paineis.forEach((p) => p.classList.remove('saindo'));
    de.classList.remove('atual'); para.classList.add('atual');
    atual = i;
    if (!anima) return;
    de.classList.add('saindo');
    tl = gsap.timeline({ onComplete: () => { de.classList.remove('saindo'); gsap.set(para.querySelector('.ca-cor'), { clearProps: 'clipPath' }); } });
    tl.fromTo(para.querySelector('.ca-cor'), { clipPath: 'circle(0% at 66% 90%)' }, { clipPath: 'circle(150% at 66% 90%)', duration: 0.55, ease: 'power2.inOut' }, 0)
      .fromTo(para.querySelector('.ca-frase'), { y: 46, rotation: 7 }, { y: 0, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, 0.25)
      .fromTo(para.querySelectorAll('.ca-itens li'), { yPercent: -60, scaleY: 0.2, transformOrigin: '50% 0' }, { yPercent: 0, scaleY: 1, duration: 0.42, ease: 'back.out(1.5)', stagger: 0.06 }, 0.2);
    const forma = para.querySelector('.ca-forma');
    if (forma) tl.fromTo(forma, { rotation: -90, scale: 0.4 }, { rotation: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }, 0.15);
    produtoCai(para, 0.14);
  }

  abas.forEach((a, i) => a.addEventListener('click', () => troca(i)));
  s.querySelector('[role="tablist"]')!.addEventListener('keydown', (ev) => {
    const k = (ev as KeyboardEvent).key;
    const i = { ArrowDown: atual + 1, ArrowRight: atual + 1, ArrowUp: atual - 1, ArrowLeft: atual - 1, Home: 0, End: abas.length - 1 }[k];
    if (i === undefined) return;
    ev.preventDefault();
    troca((i + abas.length) % abas.length, true);
  });

  cena(({ mouse }) => {
    anima = true;
    // Primeira entrada: o produto cai quando o cardápio aparece.
    ScrollTrigger.create({ trigger: s.querySelector('.ca-palco'), start: 'top 62%', once: true, onEnter: () => { if (tl?.isActive()) return; tl = gsap.timeline(); produtoCai(paineis[atual], 0); } });
    if (!mouse) return () => { anima = false; };
    const palco = s.querySelector<HTMLElement>('.ca-palco')!;
    const inclina = (ev: PointerEvent) => {
      const r = palco.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5;
      if (!paineis[atual].querySelector('.ca-produto')) return;
      gsap.to(paineis[atual].querySelectorAll('.ca-produto img'), { rotation: x * 5, x: x * 26, duration: 0.7, ease: 'power3' });
      gsap.to(paineis[atual].querySelectorAll('.ca-forma'), { x: -x * 50, duration: 0.9, ease: 'power3' });
    };
    palco.addEventListener('pointermove', inclina);
    return () => { anima = false; palco.removeEventListener('pointermove', inclina); };
  });
}
