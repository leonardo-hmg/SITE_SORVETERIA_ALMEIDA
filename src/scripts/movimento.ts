import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
document.documentElement.dataset.pronto = 'sim';

export { gsap, ScrollTrigger };

export const limita = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Aleatório repetível: a mesma cena sai igual em toda visita e ao rolar para trás. */
export function sorteio(semente: number) {
  let s = semente;
  return () => (s = (s * 16807) % 0x7fffffff) / 0x7fffffff;
}

export interface Condicoes { estreito: boolean; mouse: boolean }

/** Liga a cena só quando há movimento e desfaz tudo quando a tela muda de formato. */
export function cena(monta: (c: Condicoes) => void | (() => void)) {
  gsap.matchMedia().add(
    {
      anima: '(prefers-reduced-motion: no-preference)',
      estreito: '(max-width: 47.99rem), (max-width: 64rem) and (orientation: portrait)',
      mouse: '(hover: hover) and (pointer: fine)',
    },
    (ctx) => {
      const c = ctx.conditions as unknown as Condicoes & { anima: boolean };
      if (!c.anima || !document.documentElement.classList.contains('anima')) return;
      return monta(c);
    },
  );
}

/** Separa em palavras e letras sem estragar a leitura por voz. */
export function separa(el: HTMLElement): HTMLElement[] {
  if (!el.dataset.separado) {
    const texto = el.textContent!.trim();
    const voz = Object.assign(document.createElement('span'), { className: 'sr', textContent: texto });
    const vista = document.createElement('span');
    vista.setAttribute('aria-hidden', 'true');
    texto.split(/\s+/).forEach((p, i) => {
      if (i) vista.append(' ');
      const palavra = Object.assign(document.createElement('span'), { className: 'palavra' });
      for (const l of p) palavra.append(Object.assign(document.createElement('span'), { className: 'letra', textContent: l }));
      vista.append(palavra);
    });
    el.replaceChildren(voz, vista);
    el.dataset.separado = 'sim';
  }
  return [...el.querySelectorAll<HTMLElement>('.letra')];
}

/** Cai, amassa, assenta. O gesto básico da marca, dentro de uma linha do tempo. */
export function cai(tl: gsap.core.Timeline, alvo: gsap.TweenTarget, em: number, altura: number | (() => number), dur = 0.5, giro = -14, origem = '50% 100%') {
  const t = em + dur;
  return tl
    .fromTo(alvo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, em)
    .fromTo(alvo, { y: () => -(typeof altura === 'function' ? altura() : altura), rotation: giro, transformOrigin: origem }, { y: 0, duration: dur, ease: 'power2.in' }, em)
    .to(alvo, { rotation: giro * -0.12, duration: dur, ease: 'sine.in' }, em)
    .to(alvo, { scaleY: 0.9, scaleX: 1.05, duration: dur * 0.12, ease: 'power2.out' }, t)
    .to(alvo, { scaleY: 1.02, scaleX: 0.99, rotation: 0, duration: dur * 0.24, ease: 'power2.out' }, t + dur * 0.12)
    .to(alvo, { scaleY: 1, scaleX: 1, duration: dur * 0.3, ease: 'sine.inOut' }, t + dur * 0.36);
}

/** Títulos: "cai" (pedaço de letreiro que despenca) e "vira" (meia volta, como o A do logo). */
export function titulos() {
  cena(() => {
    document.querySelectorAll<HTMLElement>('[data-titulo]').forEach((el) => {
      const l = separa(el);
      const r = sorteio(el.textContent!.length * 97 + 13);
      const comum = { scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none reverse' } };
      if (el.dataset.titulo === 'vira') {
        gsap.fromTo(l, { rotation: () => (r() > 0.5 ? 180 : -180), scale: 0.3, autoAlpha: 0, transformOrigin: '50% 55%' }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.022, ...comum });
      } else {
        const tl = gsap.timeline(comum);
        l.forEach((e, i) => cai(tl, e, i * 0.035 + r() * 0.05, 260, 0.34, (r() - 0.5) * 70));
      }
    });
  });
}

/** Deslocamento leve com o cursor. Cada elemento informa a profundidade em data-prof. */
export function cursor(area: HTMLElement, alvos: Iterable<HTMLElement>, forca = 26) {
  const lista = [...alvos].map((e) => ({
    p: Number(e.dataset.prof ?? 1),
    x: gsap.quickTo(e, 'x', { duration: 0.9, ease: 'power3' }),
    y: gsap.quickTo(e, 'y', { duration: 0.9, ease: 'power3' }),
  }));
  const move = (ev: PointerEvent) => {
    const x = ev.clientX / innerWidth - 0.5, y = ev.clientY / innerHeight - 0.5;
    for (const a of lista) { a.x(-x * a.p * forca * 2); a.y(-y * a.p * forca * 2); }
  };
  area.addEventListener('pointermove', move);
  return () => area.removeEventListener('pointermove', move);
}

/** Roda uma animação contínua só enquanto a área está na tela. */
export function enquantoVisivel(area: Element, anims: gsap.core.Animation[]) {
  anims.forEach((a) => a.pause());
  ScrollTrigger.create({ trigger: area, start: 'top bottom', end: 'bottom top', onToggle: (s) => anims.forEach((a) => (s.isActive ? a.play() : a.pause())) });
}
