// No celular, a abertura aparece só na primeira visita do dia.
try {
  const today = new Date().toDateString();
  if (matchMedia('(max-width:600px)').matches && localStorage.getItem('jv-abertura') === today) document.documentElement.classList.add('sem-abertura');
  localStorage.setItem('jv-abertura', today);
} catch {}
