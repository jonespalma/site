// Seleção das 3 leituras: cruza temas em alta no mercado com o feed do O Especialista (Safra)
export const TEMAS = [
  ['Juros e Copom', ['copom','selic','juros ','taxa básica','fed ','federal reserve']],
  ['Pacote fiscal', ['pacote fiscal','contas públicas','meta fiscal','arcabouço','gastos públicos','csll']],
  ['Tributação', ['imposto','tribut','cbs','ibs','alíquota','ir ','irpf','isenção']],
  ['Previdência', ['previdência','aposentadoria','inss','pgbl','vgbl']],
  ['Herança', ['herança','inventário','sucess','patrimônio','beneficiário','testamento']],
  ['Dividendos', ['dividendo','proventos']],
  ['Inflação', ['inflação','ipca','igp-m','preços']],
  ['Dólar e câmbio', ['dólar','câmbio','real ']],
  ['Crédito e consumo', ['crédito','varejo','consumo','inadimpl','financiamento']],
  ['China', ['china','yuan','panda bonds']],
  ['Commodities', ['petróleo','minério','commodit','agro']],
];
// Fora do site: conteúdo sobre ativos específicos ou ofertas
// Temas ligados ao público do site: desempatam quando nada está em alta
const PERFIL = ['Previdência','Herança','Tributação','Juros e Copom','Pacote fiscal','Inflação'];
const BLOQ_CAT = ['renda variável','ações','fundos','fii','oferta','cripto'];
const TICKER = /\b[A-Z]{4}\d{1,2}\b/;
const esc = k => k.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// palavra inteira no início (evita 'fed' casar com 'Federal'); prefixo permitido para radicais como 'tribut'
const casa = (txt,k) => new RegExp('(^|[^\\p{L}])'+esc(k)+(k.endsWith(' ')?'([^\\p{L}]|$)':''),'iu').test(txt);
const temasDe = txt => TEMAS.filter(([,kw]) => kw.some(k => casa(txt,k))).map(([n])=>n);

export function selecionar(safra, manchetesMercado, agora = new Date()) {
  const calor = {};
  for (const h of manchetesMercado) for (const t of temasDe(h)) calor[t] = (calor[t]||0)+1;
  const cand = safra.filter(a => !TICKER.test(a.t) && !a.c.some(c => BLOQ_CAT.includes(c.toLowerCase())))
    .filter(a => (agora - new Date(a.d))/864e5 <= 10)
    .filter(a => a.c.some(c => ['economia','investimentos','análise safra'].includes(c.toLowerCase())))
    .map(a => {
      const doTitulo = temasDe(a.t);
      const ts = [...new Set([...doTitulo, ...temasDe(a.c.join(' | '))])];
      const quente = ts.filter(t=>calor[t]).sort((x,y)=>(doTitulo.includes(y)-doTitulo.includes(x))||(calor[y]-calor[x]));
      const dias = (agora - new Date(a.d))/864e5;
      const perfil = ts.some(t=>PERFIL.includes(t)) ? 2 : 0;
      const score = quente.reduce((s,t)=>s+calor[t],0)*3 + perfil + (a.c.includes('ANÁLISE SAFRA')?2:0) + Math.max(0,3-dias) - Math.max(0,dias-5);
      return {...a, tema: quente[0]||null, chave: quente[0]||ts[0]||a.l, score};
    }).sort((x,y)=>y.score-x.score);
  const usados = new Set(), out = [];
  for (const a of cand) { const k = a.chave; if (usados.has(k)) continue; usados.add(k); out.push(a); if (out.length===3) break; }
  return { atualizado: agora.toISOString(), calor, itens: out.map(a=>({titulo:a.t.trim(), link:a.l, data:a.d, tema:a.tema, analise:a.c.includes('ANÁLISE SAFRA')})) };
}
