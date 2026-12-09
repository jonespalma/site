// Roda todo dia útil de manhã (GitHub Actions): lê os feeds, escolhe 3 leituras e grava noticias.json
import { writeFileSync, readFileSync } from 'node:fs';
import { selecionar } from './core.mjs';

const UA = { 'user-agent': 'Mozilla/5.0 (joaovictorpalma.com.br; leituras do dia)' };
const dec = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))
  .replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? dec(m[1]) : ''; };

async function feed(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const xml = await r.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, x]) => ({
    t: tag(x, 'title'), l: tag(x, 'link'), d: tag(x, 'pubDate'),
    c: [...x.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(m => dec(m[1])),
  }));
}

// O feed só traz as 10 últimas; guardamos as dos últimos 10 dias para não perder boas matérias
let pool = [];
try { pool = JSON.parse(readFileSync('scripts/safra-pool.json', 'utf8')); } catch {}
const novos = await feed('https://oespecialista.safra.com.br/feed/');
const vistos = new Set(novos.map(a => a.l));
const safra = [...novos, ...pool.filter(a => !vistos.has(a.l))]
  .filter(a => (Date.now() - new Date(a.d)) / 864e5 <= 10);
writeFileSync('scripts/safra-pool.json', JSON.stringify(safra, null, 1) + '\n');

// Termômetro do mercado: só as manchetes, usadas para medir os temas (não aparecem no site)
const mercado = [];
for (const u of ['https://www.infomoney.com.br/feed/', 'https://www.moneytimes.com.br/feed/', 'https://www.seudinheiro.com/feed/']) {
  try { mercado.push(...(await feed(u)).map(i => i.t)); }
  catch (e) { console.log('fonte indisponível:', e.message); }
}

const r = selecionar(safra, mercado);
console.log('manchetes de mercado:', mercado.length, '| calor:', JSON.stringify(r.calor));
r.itens.forEach(i => console.log('-', i.tema || '(destaque)', '|', i.titulo));

if (r.itens.length < 3) { console.log('menos de 3 itens: mantendo o arquivo anterior'); process.exit(0); }
let antigo = null;
try { antigo = JSON.parse(readFileSync('noticias.json', 'utf8')); } catch {}
if (antigo && JSON.stringify(antigo.itens) === JSON.stringify(r.itens)) { console.log('sem mudanças'); process.exit(0); }
writeFileSync('noticias.json', JSON.stringify(r, null, 1) + '\n');
