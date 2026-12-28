// No celular, a abertura aparece só na primeira visita do dia.
try {
  const today = new Date().toDateString();
  if (matchMedia('(max-width:600px)').matches && localStorage.getItem('jv-abertura') === today) document.documentElement.classList.add('sem-abertura');
  localStorage.setItem('jv-abertura', today);
} catch {}

// Ao atualizar a página, ela volta sempre ao início. O botão de voltar do navegador segue levando ao ponto em que a pessoa estava.
if (performance.getEntriesByType?.('navigation')[0]?.type === 'reload') {
  let moved = false;
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  for (const name of ['touchstart', 'wheel', 'keydown']) addEventListener(name, () => { moved = true; }, { once: true, passive: true });
  addEventListener('pageshow', () => { if (!moved) scrollTo({ top: 0, behavior: 'instant' }); }, { once: true });
  addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
}
