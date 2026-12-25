const barra = document.querySelector<HTMLElement>('.barra')!;
const abre = barra.querySelector<HTMLButtonElement>('.barra-abre')!;
const menu = barra.querySelector<HTMLElement>('.menu')!;
const estreito = matchMedia('(max-width: 47.99rem)');
const resto = [...document.querySelectorAll<HTMLElement>('main, footer')];

function muda(aberto: boolean, devolve = true) {
  abre.setAttribute('aria-expanded', String(aberto));
  abre.querySelector('span')!.textContent = aberto ? 'Fechar' : 'Menu';
  menu.classList.toggle('aberto', aberto);
  document.documentElement.style.overflow = aberto ? 'hidden' : '';
  resto.forEach((e) => (e.inert = aberto));
  if (!aberto && devolve) abre.focus({ preventScroll: true });
}
abre.addEventListener('click', () => muda(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a') && menu.classList.contains('aberto')) muda(false, false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) muda(false);
});
estreito.addEventListener('change', () => menu.classList.contains('aberto') && muda(false, false));

// Some ao descer, volta ao subir.
let antes = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (Math.abs(y - antes) < 6) return;
  barra.classList.toggle('escondida', y > antes && y > innerHeight * 0.6 && !menu.classList.contains('aberto'));
  antes = y;
}, { passive: true });
