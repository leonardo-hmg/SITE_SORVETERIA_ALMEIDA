import { cena, gsap, ScrollTrigger } from './movimento';

export function historia() {
  cena(() => {
    const s = document.querySelector('.historia')!;
    const faixa = { trigger: s, start: 'top bottom', end: 'bottom top' };
    gsap.fromTo('.hi-selo', { rotation: -120 }, { rotation: 150, ease: 'none', scrollTrigger: { ...faixa, scrub: 0.8 } });
    gsap.fromTo('.hi-janela', { clipPath: 'inset(100% 0 0 0 round 50vw 50vw 10px 10px)' }, { clipPath: 'inset(0% 0 0 0 round 50vw 50vw 10px 10px)', ease: 'power1.out', scrollTrigger: { trigger: '.hi-arco', start: 'top 85%', end: 'top 25%', scrub: 0.5 } });
    // Pêndulo: a velocidade da rolagem empurra a cereja, e ela volta sozinha.
    const pende = gsap.quickTo('.hi-cereja', 'rotation', { duration: 1.4, ease: 'elastic.out(1,0.25)' });
    ScrollTrigger.create({ ...faixa, onUpdate: (t) => pende(gsap.utils.clamp(-38, 38, t.getVelocity() / -55)), onToggle: () => pende(0) });
    ScrollTrigger.addEventListener('scrollEnd', () => pende(0));
    gsap.fromTo('.hi-texto li', { yPercent: -45, scaleY: 0.15, autoAlpha: 0, transformOrigin: '50% 0' }, { yPercent: 0, scaleY: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.5)', stagger: 0.08, scrollTrigger: { trigger: '.hi-texto ol', start: 'top 84%', toggleActions: 'play none none reverse' } });
  });
}

/** Feriados nacionais de data fixa: nesses dias o site não afirma que está aberto. */
const FERIADOS = ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'];

function agora() {
  const p = document.querySelector<HTMLElement>('.vi-agora')!;
  const { abre = '', fecha = '' } = p.dataset;
  const partes = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const hora = `${partes.hour}:${partes.minute}`, feriado = FERIADOS.includes(`${partes.month}-${partes.day}`);
  const aberto = !feriado && hora >= abre && hora < fecha;
  p.classList.toggle('aberto', aberto);
  p.querySelector('span')!.textContent = feriado ? 'Hoje é feriado: confirme o horário' : aberto ? `Aberto agora, até ${fecha}` : `Fechado agora, abre às ${abre}`;
  p.hidden = false;
}

export function visite() {
  agora();
  setInterval(agora, 60_000);
  const mapa = document.querySelector('.vi-mapa')!;
  const semMapa = () => mapa.classList.add('sem-mapa');
  if (!navigator.onLine) semMapa();
  document.addEventListener('securitypolicyviolation', (e) => { if (/^(frame|child|default)-src/.test(e.effectiveDirective)) semMapa(); });
  cena(() => {
    gsap.fromTo('.vi-toldo i', { scaleY: 0 }, { scaleY: 1, ease: 'back.out(1.4)', duration: 0.5, stagger: { each: 0.06, from: 'center' }, scrollTrigger: { trigger: '.vi-toldo', start: 'top 92%', end: 'top 30%', scrub: 0.5 } });
    // O mapa abre a partir do ponto da loja; o A cai na quina, longe dos controles do Google.
    gsap.fromTo('.vi-mapa', { clipPath: 'circle(12% at 50% 50%)' }, { clipPath: 'circle(72% at 50% 50%)', ease: 'power1.out', scrollTrigger: { trigger: '.vi-quadro', start: 'top 88%', end: 'top 32%', scrub: 0.5 } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.vi-quadro', start: 'top 34%', toggleActions: 'play none none reverse' } });
    tl.fromTo('.vi-pino', { y: () => innerHeight * -0.7, rotation: -24, transformOrigin: '50% 100%' }, { y: 0, rotation: 8, duration: 0.5, ease: 'power2.in' })
      .fromTo('.vi-pino', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0)
      .to('.vi-pino', { scaleY: 0.78, scaleX: 1.12, duration: 0.07 })
      .to('.vi-pino', { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1,0.35)' })
      .fromTo('.vi-pino .bola', { y: 0 }, { y: -70, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.55);
  });
}

export function rodape() {
  const s = document.querySelector<HTMLElement>('.rodape')!;
  const bola = s.querySelector('.ro-bola')!, a = s.querySelector('.ro-a')!, botao = s.querySelector<HTMLButtonElement>('.ro-vira')!;
  const cores = ['var(--bola)', 'var(--creme)', 'var(--cereja)', 'var(--baunilha)', '#8a4a35'];
  let i = 0, tl: gsap.core.Timeline | null = null, anima = false;

  const vira = () => {
    if (!anima || tl?.isActive()) return;
    tl = gsap.timeline()
      .set(a, { rotation: 180 }, 0).set(bola, { y: -innerHeight, autoAlpha: 0 }, 0)
      .to(a, { rotation: 194, duration: 0.2, ease: 'sine.inOut' }, 0.35)
      .to(a, { rotation: 0, duration: 0.55, ease: 'power3.inOut' }, 0.55)
      .set(bola, { autoAlpha: 1 }, 1)
      .to(bola, { y: 0, duration: 0.42, ease: 'power2.in' }, 1)
      .to(bola, { scaleY: 0.8, scaleX: 1.1, duration: 0.06 }, 1.42)
      .to(bola, { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1,0.35)' }, 1.48)
      .to('.ro-letra', { scaleY: 0.88, duration: 0.06, stagger: { each: 0.03, from: 'end' } }, 1.42)
      .to('.ro-letra', { scaleY: 1, duration: 0.7, ease: 'elastic.out(1,0.35)', stagger: { each: 0.03, from: 'end' } }, 1.48);
  };
  botao.addEventListener('click', () => {
    if (tl?.isActive()) return;
    i = (i + 1) % cores.length;
    bola.setAttribute('fill', cores[i]);
    vira();
  });
  cena(() => {
    anima = true;
    ScrollTrigger.create({ trigger: s.querySelector('.ro-nome'), start: 'top 78%', once: true, onEnter: vira });
    return () => { anima = false; tl?.progress(1); };
  });
}
