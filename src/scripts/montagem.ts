import { cobertura } from './cobertura';
import { cena, gsap, separa, sorteio } from './movimento';

/** Momento em que cada peça entra, em unidades da linha do tempo. */
const T = { casquinha: 0.03, chocolate: 1.15, morango: 2.55, calda: 3.7, graos: 5.1, cereja: 6.25, canudo: 7.75, final: 9.05, fim: 10.6 };
/** A pilha é 1,7 vez maior que o palco, para a câmera poder chegar perto sem perder nitidez. */
const U = 1 / 1.7;

export function montagem() {
  const s = document.querySelector<HTMLElement>('.montagem')!;
  const $ = <E extends Element = HTMLElement>(q: string) => s.querySelector<E>(q)!;
  const $$ = (q: string) => [...s.querySelectorAll<HTMLElement>(q)];

  cena(({ estreito }) => {
    const pilha = $('.mo-pilha'), palco = $('.mo-palco'), nome = $('.mo-nome'), lado = $('.mo-lado');
    const passos = $$('.mo-passos li'), r = sorteio(77);

    // As peças grandes só carregam quando a cena se aproxima.
    const perto = new IntersectionObserver((e) => { if (e.some((i) => i.isIntersecting)) { $$('img').forEach((i) => ((i as HTMLImageElement).loading = 'eager')); perto.disconnect(); } }, { rootMargin: '250% 0px' });
    perto.observe(s);

    const cob = cobertura($<HTMLCanvasElement>('.cobertura'), estreito);
    const est = { calda: 0, graos: 0 };
    const pinta = () => cob.desenha(est.calda, est.graos);
    cob.mede();
    cob.prontas.then(pinta);

    const tl = gsap.timeline({
      defaults: { ease: 'none' }, onUpdate: pinta,
      scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: () => { cob.mede(); pinta(); } },
    });

    // Câmera: escala, ponto do sorvete em foco (0 a 1) e altura desse ponto na tela.
    const util = () => palco.clientHeight - pilha.offsetTop;
    const pose = (e: number, foco: number, alt: number) => ({ scale: e * U, y: () => alt * util() - foco * pilha.offsetHeight * e * U });
    const camera = (em: number, dur: number, e: number, foco: number, alt: number) => tl.to(pilha, { ...pose(e, foco, alt), duration: dur, ease: 'sine.inOut' }, em);
    const pequeno = estreito ? 0.42 : 0.25;
    // Quando o sorvete troca de lado, a marca vai para o canto que ele deixou livre.
    const vai = (em: number, dur: number, x: number) => {
      tl.to(lado, { x: () => (estreito ? 0 : (x - 0.5) * innerWidth), duration: dur, ease: 'power2.inOut' }, em);
      if (!estreito) tl.to(nome, x < 0.5 ? { x: () => innerWidth - 2 * nome.offsetLeft - nome.offsetWidth * pequeno, y: -60, duration: dur, ease: 'power2.inOut' } : { x: 0, y: -26, duration: dur, ease: 'power2.inOut' }, em);
    };
    const z = estreito ? 0.86 : 1, D = 0.73, E = 0.28;

    // A montagem sobe transparente sobre o amarelo do manifesto e só então assume o fundo.
    tl.set(palco, { backgroundColor: 'var(--creme)' }, 0.1).set([nome, $('.mo-palco > .etiqueta')], { visibility: 'visible' }, 0.05);
    tl.set(pilha, pose(1.35, 0.735, 0.53), 0).set(lado, { x: () => (estreito ? 0 : (D - 0.5) * innerWidth) }, 0).set(pilha, { autoAlpha: 1 }, 0.02);
    camera(T.chocolate - 0.1, 0.7, 1.24, 0.62, 0.56);
    camera(T.morango - 0.2, 0.75, 1.06, 0.5, 0.53); vai(T.morango - 0.14, 0.6, E);
    camera(T.calda - 0.15, 0.7, 1.62 * z, 0.25, 0.5); camera(T.calda + 0.65, 0.75, 1.5 * z, 0.27, 0.52);
    camera(T.graos + 0.05, 0.95, 1.42 * z, 0.26, 0.54); vai(T.graos - 0.2, 0.6, D);
    camera(T.cereja - 0.1, 0.8, 1.22, 0.25, 0.48);
    camera(T.canudo - 0.12, 0.7, 1.1, 0.33, 0.47); vai(T.canudo - 0.12, 0.6, E);

    // Quem está embaixo cede.
    const cede = (em: number, f = 1) => tl
      .to('.mo-massa', { scaleY: 1 - 0.024 * f, scaleX: 1 + 0.011 * f, transformOrigin: '50% 100%', duration: 0.07, ease: 'power2.out' }, em)
      .to('.mo-massa', { scaleY: 1, scaleX: 1, duration: 0.32, ease: 'elastic.out(1, 0.45)' }, em + 0.07);

    // Lascas: sobem com o impacto, abrem para os lados e somem para baixo.
    const lascas = (de: string, em: number) => $$(`.mo-lasca[data-de="${de}"]`).forEach((e) => {
      const dir = e.offsetLeft + e.offsetWidth / 2 > pilha.offsetWidth / 2 ? 1 : -1, d = 0.55 + r() * 0.15;
      tl.fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, em)
        .fromTo(e, { x: 0, rotation: r() * 90, scale: 0.4 }, { x: () => dir * pilha.offsetWidth * (0.5 + r() * 0.35), rotation: dir * (240 + r() * 260), scale: 1.2, duration: d }, em)
        .fromTo(e, { y: 0 }, { y: () => -pilha.offsetHeight * (0.16 + r() * 0.08), duration: d * 0.42, ease: 'power2.out' }, em)
        .to(e, { y: () => pilha.offsetHeight * 0.55, duration: d * 0.58, ease: 'power2.in' }, em + d * 0.42)
        .set(e, { autoAlpha: 0 }, em + d);
    });

    const bola = (q: string, em: number, giro: number, quica: number) => {
      const a = `.${q}`, t = em + 0.5;
      tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, em)
        .fromTo(a, { y: () => -0.78 * pilha.offsetHeight, rotation: giro, scale: 1.08, transformOrigin: '50% 82%' }, { y: 0, duration: 0.5, ease: 'power2.in' }, em)
        .to(a, { rotation: giro * -0.12, scale: 1, duration: 0.5, ease: 'sine.in' }, em)
        .to(a, { scaleY: 0.92, scaleX: 1.04, duration: 0.05, ease: 'power2.out' }, t)
        .to(a, { scaleY: 1.015, scaleX: 0.995, y: () => -quica * pilha.offsetHeight, rotation: 0, duration: 0.1, ease: 'power2.out' }, t + 0.05)
        .to(a, { y: 0, duration: 0.09, ease: 'power2.in' }, t + 0.15)
        .to(a, { scaleY: 0.985, scaleX: 1.006, duration: 0.04 }, t + 0.24)
        .to(a, { scaleY: 1, scaleX: 1, duration: 0.12, ease: 'sine.out' }, t + 0.28)
        .fromTo(`.sombra-${q}`, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'power2.in' }, t - 0.12);
      cede(t); lascas(q, t);
    };

    // 1. casquinha: chega em curva, girando, e se apruma
    tl.fromTo('.casquinha', { x: () => innerWidth * 0.5 }, { x: 0, duration: 0.94, ease: 'power3.out' }, T.casquinha)
      .fromTo('.casquinha', { y: () => -0.2 * pilha.offsetHeight }, { y: 0, duration: 0.94, ease: 'sine.inOut' }, T.casquinha)
      .fromTo('.casquinha', { rotation: 196, transformOrigin: '50% 40%' }, { rotation: -6, duration: 0.73, ease: 'sine.out' }, T.casquinha)
      .to('.casquinha', { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, T.casquinha + 0.73);
    // 2 e 3. bolas
    bola('chocolate', T.chocolate, -16, 0.022);
    bola('morango', T.morango, 13, 0.012);
    // 4 e 5. calda e granulado
    tl.to(est, { calda: 1, duration: 1.35 }, T.calda).to(est, { graos: 1, duration: 1.05 }, T.graos);
    // 6. cereja: pousa e balança pelo cabinho
    const c = T.cereja;
    tl.fromTo('.cereja', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, c)
      .fromTo('.cereja', { y: () => -0.5 * pilha.offsetHeight, rotation: -24, transformOrigin: '34% 96%' }, { y: 0, duration: 0.42, ease: 'power1.in' }, c)
      .to('.cereja', { rotation: 9, duration: 0.46, ease: 'sine.inOut' }, c)
      .to('.cereja', { rotation: -5, duration: 0.12, ease: 'sine.inOut' }, c + 0.46)
      .to('.cereja', { rotation: 2, duration: 0.1, ease: 'sine.inOut' }, c + 0.58)
      .to('.cereja', { rotation: 0, duration: 0.08, ease: 'sine.inOut' }, c + 0.68)
      .fromTo('.sombra-cereja', { opacity: 0 }, { opacity: 1, duration: 0.12 }, c + 0.32);
    cede(c + 0.42, 0.35);
    // 7. canudo: gira, para no ar, finca
    const k = T.canudo;
    tl.fromTo('.canudo', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, k)
      .fromTo('.canudo', { x: () => innerWidth * 0.8, y: () => -0.2 * pilha.offsetHeight, rotation: 210 }, { x: () => 0.13 * pilha.offsetWidth, y: () => -0.12 * pilha.offsetHeight, rotation: 6, duration: 0.45, ease: 'power2.out' }, k)
      .to('.canudo', { x: 0, y: 0, rotation: 0, duration: 0.15, ease: 'power3.in' }, k + 0.47)
      .to('.canudo', { rotation: 2, transformOrigin: '10% 95%', duration: 0.06, ease: 'sine.out' }, k + 0.62)
      .to('.canudo', { rotation: 0, duration: 0.12, ease: 'sine.inOut' }, k + 0.68);
    cede(k + 0.62, 0.7);

    // Fundo: a cor nova nasce no ponto do impacto.
    const pousos = [T.chocolate + 0.5, T.morango + 0.5, T.calda + 0.18, T.graos + 0.2, T.cereja + 0.42, T.canudo + 0.62, T.final + 0.42];
    const centros = [D, E, E, D, D, E, D];
    $$('.mo-onda').forEach((o, i) => {
      const p = `${estreito ? 50 : centros[i] * 100}% ${i < 2 ? 52 : 40}%`;
      tl.fromTo(o, { clipPath: `circle(0vmax at ${p})` }, { clipPath: `circle(115vmax at ${p})`, duration: 0.3, ease: 'power1.in' }, pousos[i]);
    });

    // Palavras: chegam junto com o impacto. Se o sorvete vai passar por cima, rolam para fora empurradas por ele; senão, derretem no lugar.
    const entra = [T.casquinha + 0.1, T.chocolate + 0.56, T.morango + 0.62, T.calda + 0.34, T.graos + 0.36, T.cereja + 0.54, T.canudo + 0.76];
    const empurra: Record<number, number> = estreito ? {} : { 1: T.morango - 0.16, 3: T.graos - 0.2, 5: T.canudo - 0.14, 6: T.final };
    const derrete = [T.chocolate + 0.24, T.morango + 0.2, T.calda - 0.04, T.graos - 0.02, T.cereja + 0.14, T.canudo + 0.2, T.final];
    passos.forEach((li, i) => {
      const l = separa(li.querySelector<HTMLElement>('.mo-palavra')!), texto = li.querySelector('p'), dir = li.classList.contains('dir') || estreito ? 1 : -1;
      tl.set(li, { visibility: 'visible' }, entra[i])
        .fromTo(l, { x: dir * 260, y: () => (r() - 0.5) * 240, rotation: () => dir * (30 + r() * 60), scale: 0, transformOrigin: '50% 86%' }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.24, ease: 'back.out(1.5)', stagger: 0.012 }, entra[i])
        .fromTo(texto, { clipPath: 'inset(0 0 100% 0)', y: 24 }, { clipPath: 'inset(0 0 -10% 0)', y: 0, duration: 0.14, ease: 'power2.out' }, entra[i] + 0.2);
      const sai = empurra[i] ?? derrete[i];
      if (empurra[i]) tl.to(l, { x: () => -dir * innerWidth * 0.62, rotation: -dir * 290, duration: 0.38, ease: 'power2.in', stagger: { each: 0.014, from: dir > 0 ? 'start' : 'end' } }, sai);
      else tl.to(l, { scaleY: 0, scaleX: 1.14, duration: 0.2, ease: 'power2.in', stagger: { each: 0.01, from: 'center' } }, sai);
      tl.to(texto, { clipPath: 'inset(100% 0 0 0)', duration: 0.1 }, sai).set(li, { visibility: 'hidden' }, sai + 0.5);
    });

    // Letras do nome: uma acende a cada camada.
    const acende = [T.casquinha + 0.7, T.chocolate + 0.5, T.morango + 0.5, T.calda + 0.5, T.graos + 0.5, T.cereja + 0.42, T.canudo + 0.62];
    tl.set(nome, { scale: pequeno, y: estreito ? 0 : -26 }, 0);
    tl.set($$('.mo-letra'), { opacity: 0.2 }, 0);
    $$('.mo-letra').forEach((e, i) => tl.to(e, { opacity: 1, duration: 0.02 }, acende[i]).fromTo(e, { scaleY: 1 }, { scaleY: 1.35, duration: 0.08, ease: 'power2.out' }, acende[i]).to(e, { scaleY: 1, duration: 0.22, ease: 'elastic.out(1,0.4)' }, acende[i] + 0.08));
    const tinta = ['#2b4bd1', '#fff3df', '#2b4bd1', '#fff3df', '#2b4bd1', '#fff3df', '#2b4bd1'];
    pousos.forEach((t, i) => tl.to(nome, { color: tinta[i], duration: 0.08 }, t + 0.16));

    // Passagens em primeiro plano, bem perto da câmera.
    $$('.mo-passa span').forEach((e, i) => tl.fromTo(e, { y: 0, rotation: -40 }, { y: () => -innerHeight * 2.05, rotation: 80, duration: 0.85, ease: 'sine.inOut' }, [T.morango - 0.3, T.calda - 0.1, T.canudo - 0.4][i]));

    // Final: as letras crescem até a largura da tela e o sorvete pousa no lugar do último A.
    const f = T.final;
    if (estreito) {
      camera(f, 0.7, 0.8, 0.5, 0.47);
      tl.to(nome, { scale: 1, y: () => palco.clientHeight - nome.offsetTop - nome.offsetHeight - 46, duration: 0.5, ease: 'power2.in' }, f + 0.24);
    }
    else {
      const un = () => nome.offsetWidth / 1236;
      const esc = () => (330 * un()) / pilha.offsetWidth;
      tl.to(nome, { scale: 1, x: 0, y: 0, duration: 0.75, ease: 'power2.inOut' }, f)
        .to(lado, { x: () => nome.offsetLeft + 1112 * un() - innerWidth / 2, duration: 0.75, ease: 'power2.inOut' }, f)
        .to(pilha, { scale: esc, duration: 0.75, ease: 'power2.inOut' }, f)
        .to(pilha, { y: () => util() + 4 * un() - pilha.offsetHeight * esc() - innerHeight * 0.1, duration: 0.55, ease: 'power2.out' }, f)
        .to(pilha, { y: () => util() + 4 * un() - pilha.offsetHeight * esc(), duration: 0.2, ease: 'power2.in' }, f + 0.55)
        .set('.mo-setima', { autoAlpha: 0 }, f + 0.72);
    }
    cede(f + 0.75, 1.8);
    tl.to('.mo-massa', { rotation: 1.6, duration: 0.18, ease: 'sine.inOut' }, f + 0.85).to('.mo-massa', { rotation: 0, duration: 0.3, ease: 'elastic.out(1,0.4)' }, f + 1.03);
    if (!estreito) $$('.mo-letra').slice(0, 6).forEach((e, i) => tl.to(e, { scaleY: 0.86, duration: 0.05 }, f + 0.76 + (5 - i) * 0.02).to(e, { scaleY: 1, duration: 0.26, ease: 'elastic.out(1,0.4)' }, f + 0.81 + (5 - i) * 0.02));
    tl.set('.mo-final', { visibility: 'visible' }, f + 0.6)
      .fromTo(separa($('.mo-final h2')), { y: -260, rotation: () => (r() - 0.5) * 90 }, { y: 0, rotation: 0, duration: 0.3, ease: 'bounce.out', stagger: 0.02 }, f + 0.6)
      .fromTo('.mo-final p', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.2 }, f + 0.8)
      .fromTo('.mo-chama', { scale: 0, transformOrigin: '0 50%' }, { scale: 1, duration: 0.24, ease: 'back.out(1.8)' }, f + 0.85)
      .to({}, { duration: 0.01 }, T.fim);
    return () => perto.disconnect();
  });
}
