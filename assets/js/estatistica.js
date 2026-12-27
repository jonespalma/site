// Estatística anônima de visitas (Cloudflare Web Analytics), a mesma do site publicado.
// Só liga no endereço oficial: prévias e testes não contam como visita.
if (/^(www\.)?joaovictorpalma\.com\.br$/.test(location.hostname)) {
  const contador = document.createElement('script');
  contador.type = 'module';
  contador.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  contador.dataset.cfBeacon = '{"token": "7eb3ac793d8d404c9c074ed314db26ac"}';
  document.body.append(contador);
}
