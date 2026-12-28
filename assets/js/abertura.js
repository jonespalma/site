// No celular, a abertura aparece só na primeira visita do dia.
try {
  const today = new Date().toDateString();
  if (matchMedia('(max-width:600px)').matches && localStorage.getItem('jv-abertura') === today) document.documentElement.classList.add('sem-abertura');
  localStorage.setItem('jv-abertura', today);
} catch {}

// Ao atualizar a página, ela volta sempre ao início. O botão de voltar do navegador segue levando ao ponto em que a pessoa estava.
if (performance.getEntriesByType?.('navigation')[0]?.type === 'reload') {
  const page = document.documentElement;
  let moved = false;
  const toTop = () => { if (!moved) scrollTo(0, 0); };
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  // O navegador ainda pode tentar voltar ao ponto antigo enquanto carrega; a página só fica solta depois disso, ou quando a pessoa a toca.
  page.style.scrollBehavior = 'auto';
  const release = () => { removeEventListener('scroll', toTop); page.style.scrollBehavior = ''; };
  for (const name of ['pointerdown', 'touchstart', 'wheel', 'keydown']) addEventListener(name, () => { moved = true; release(); }, { once: true, passive: true });
  addEventListener('scroll', toTop, { passive: true });
  addEventListener('pageshow', () => { toTop(); setTimeout(release, 600); }, { once: true });
  addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
}
