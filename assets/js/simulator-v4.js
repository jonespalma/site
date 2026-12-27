{
/* ============ PREMISSAS (revisar periodicamente) ============ */
const P = {
  salMin: 1621.00, tetoINSS: 8475.55,
  irTab: [[2428.80,0,0],[2826.65,.075,182.16],[3751.05,.15,394.16],[4664.68,.225,675.49],[Infinity,.275,908.73]],
  descSimplMes: 607.20, depMes: 189.59, issPadrao: 5,
  dividLimiteMes: 50000, dividAliq: .10, irpfmIni: 600000, irpfmFim: 1200000, irpfmMax: .10,
  honorMin: .05, honorMax: .10, custas: .02, custoPlan: .02,
  itcmdUF: {SP:4, MG:5, RJ:8, PR:4, ES:4, AM:2, AL:4, RO:4, RR:4, AP:4, AC:4, TO:8, SC:8, RS:6, GO:8, BA:8, PE:8, CE:8, PB:8, RN:6, SE:8, PI:6, MA:7, PA:6, MT:8, MS:6, DF:6},
  whats: "5519982563476"
};
const UFS = Object.keys(P.itcmdUF).sort();

/* ============ utilidades ============ */
const $ = id => document.getElementById(id);
const brl = v => "R$ "+Math.round(v).toLocaleString("pt-BR");
function mil(v){ const a=Math.abs(v); if(a>=1e6){ const n=v/1e6; return "R$ "+n.toLocaleString("pt-BR",{maximumFractionDigits:1})+(Math.abs(n)>=2?" milhões":" milhão"); } if(a>=1e3) return "R$ "+Math.round(v/1e3).toLocaleString("pt-BR")+" mil"; return brl(v); }
function nice(v){ const a=Math.abs(v), step = a>=1e6?50e3 : a>=2e5?10e3 : a>=5e4?5e3 : a>=1e4?1e3 : 500; return Math.round(v/step)*step; }
function faixa(lo,hi){ lo=nice(lo); hi=nice(hi); if(lo===hi) hi=lo+ (lo>=1e6?50e3:lo>=2e5?10e3:lo>=5e4?5e3:1e3); return `entre ${mil(lo)} e ${mil(hi)}`; }
const pct = (v,d=0) => (v*100).toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d})+"%";
function num(id){ const e=$(id); if(!e) return NaN; let s=(e.value||"").trim(); if(!s) return NaN; s=s.replace(/[^\d,.-]/g,""); if(s.includes(",")) s=s.replace(/\./g,"").replace(",","."); const n=parseFloat(s); return isNaN(n)?NaN:n; }
const val = (id,def=0) => { const n=num(id); return isNaN(n)?def:n; };
const radio = n => (document.querySelector(`input[name=${n}]:checked`)||{}).value;
const fmt = v => v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="flex:none"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>';

/* ============ IR ============ */
function irMensal(base){ if(base<=0) return 0; for(const [lim,a,d] of P.irTab) if(base<=lim) return Math.max(0,base*a-d); }
function redutor2026(rendaTrib, ir){
  if(rendaTrib<=5000) return ir;
  if(rendaTrib<=7350) return Math.min(ir, Math.max(0, 978.62 - 0.133145*rendaTrib));
  return 0;
}
function irComRedutor(rendaTrib, base){ const ir=irMensal(base); return Math.max(0, ir - redutor2026(rendaTrib, ir)); }
function irpfmExtra(rendaAnualTotal, irPagoAnual){
  if(rendaAnualTotal<=P.irpfmIni) return 0;
  const a = rendaAnualTotal>=P.irpfmFim ? P.irpfmMax : P.irpfmMax*(rendaAnualTotal-P.irpfmIni)/(P.irpfmFim-P.irpfmIni);
  return Math.max(0, a*rendaAnualTotal - irPagoAnual);
}

/* ============ Simples ============ */
const AN = {
 III:[[180e3,.06,0],[360e3,.112,9360],[720e3,.135,17640],[1.8e6,.16,35640],[3.6e6,.21,125640],[4.8e6,.33,648000]],
 IV:[[180e3,.045,0],[360e3,.09,8100],[720e3,.102,12420],[1.8e6,.14,39780],[3.6e6,.22,183780],[4.8e6,.33,828000]],
 V:[[180e3,.155,0],[360e3,.18,4500],[720e3,.195,9900],[1.8e6,.205,17100],[3.6e6,.23,62100],[4.8e6,.305,540000]]
};
function aliqEf(anexo, rbt12){ for(const [lim,a,d] of AN[anexo]) if(rbt12<=lim) return (rbt12*a-d)/rbt12; return null; }

/* ============ Tributação ============ */
function proLaboreTax(pl){ const inss=Math.min(pl,P.tetoINSS)*.11; const ir=irComRedutor(pl, pl-inss); return {inss, ir}; }
function pessoaJuridica(fat, desp, regime, ativ, plUser, issPct, credPis, dep){
  const rbt12 = fat*12, iss=fat*issPct/100;
  let pl, imp=0, patronal=0, det={}, anexo=null, ok=true, motivo="";
  if(regime==="SN"){
    if(rbt12>4.8e6){ ok=false; motivo="Faturamento acima do limite do Simples."; }
    if(ativ==="IV"){ anexo="IV"; pl = plUser ?? P.salMin; patronal = pl*.20; }
    else if(ativ==="III"){ anexo="III"; pl = plUser ?? P.salMin; }
    else { pl = plUser ?? Math.max(P.salMin, fat*.28); anexo = (pl/fat)>=.28 ? "III" : "V"; }
    const a = ok ? aliqEf(anexo, Math.max(rbt12,1)) : 0;
    imp = fat*(a||0); det = {anexo, aliq:a};
  } else if(regime==="LP"){
    if(rbt12>78e6){ ok=false; motivo="Faturamento acima do limite do Lucro Presumido."; }
    pl = plUser ?? P.salMin; patronal = pl*.20;
    const presIR = ativ==="MEDH" ? .08 : .32, presCS = ativ==="MEDH" ? .12 : .32;
    const baseIR = fat*presIR, irpj = baseIR*.15 + Math.max(0,baseIR-20000)*.10, csll=fat*presCS*.09, pc=fat*.0365;
    imp = irpj+csll+pc+iss; det={irpj,csll,pc,iss};
  } else {
    pl = plUser ?? P.salMin; patronal = pl*.20;
    const pc = Math.max(0, fat*.0925 - (credPis||0)*.0925);
    const lucro = fat - desp - pc - iss - pl - patronal;
    const irpj = Math.max(0,lucro)*.15 + Math.max(0,lucro-20000)*.10, csll=Math.max(0,lucro)*.09;
    imp = irpj+csll+pc+iss; det={irpj,csll,pc,iss};
  }
  const t = proLaboreTax(pl);
  const divid = Math.max(0, fat - desp - imp - pl - patronal);
  const irDiv = divid>P.dividLimiteMes ? divid*P.dividAliq : 0;
  const rendaAnual = (pl+divid)*12, irPago=(t.ir+irDiv)*12;
  const extra = irpfmExtra(rendaAnual, irPago)/12;
  const liquido = pl - t.inss - t.ir + divid - irDiv - extra;
  const carga = imp + patronal + t.inss + t.ir + irDiv + extra;
  return {ok, motivo, pl, imp, patronal, inss:t.inss, ir:t.ir, divid, irDiv, extra, liquido, carga, det};
}
function pessoaFisica(fat, desp, dep){
  const inss = Math.min(fat-desp, P.tetoINSS)*.20;
  const renda = Math.max(0, fat - desp);
  const baseComp = renda - inss - dep*P.depMes;
  const baseSimp = renda - Math.min(P.descSimplMes, renda*.25);
  const base = Math.min(baseComp, baseSimp);
  const ir = irComRedutor(renda, base);
  const extra = irpfmExtra(renda*12, ir*12)/12;
  const liquido = renda - inss - ir - extra;
  return {ok:true, inss, ir, extra, liquido, carga: inss+ir+extra, imp:0, patronal:0, divid:0, irDiv:0, pl:0};
}

/* ============ análises ============ */
function anaTrib(){
  const fat=val("fat"), desp=val("desp"), ativ=$("ativ").value, atual=$("atual").value;
  const regs = [["PF","Pessoa física"],["SN","Simples Nacional"],["LP","Lucro Presumido"],["LR","Lucro Real"]];
  const res = regs.map(([k,n])=>({k,n,r: k==="PF" ? pessoaFisica(fat,desp,0) : pessoaJuridica(fat,desp,k,ativ,null,P.issPadrao,0,0)})).filter(x=>x.r.ok);
  res.sort((a,b)=>b.r.liquido-a.r.liquido);
  const best=res[0], now=res.find(x=>x.k===atual) || res[res.length-1];
  const ganhoAno = Math.max(0,(best.r.liquido-now.r.liquido)*12);
  const rel = now.r.liquido>0 ? ganhoAno/12/now.r.liquido : 0;
  const score = ganhoAno<=0 ? 90 : rel<.05 ? 75 : rel<.15 ? 55 : 35;
  const head = ganhoAno>1000 ? `Você pode estar deixando ${faixa(ganhoAno*.85, ganhoAno*1.15)} por ano na mesa.` : "A sua estrutura atual está entre as mais eficientes para o seu caso.";
  return {score, head, best, now, res, ganhoAno, nome:"Imposto sobre a renda"};
}
function anaSuc(){
  const pat=val("pat"), prev=Math.min(val("patPrev"),pat), mea=radio("meacao")==="1", uf=$("uf").value, it=(P.itcmdUF[uf]||8)/100;
  const herd=(pat-prev)*(mea?.5:1);
  const lo = herd*(it+P.honorMin+P.custas), hi = herd*(it+P.honorMax+P.custas), plan = herd*(it+P.custoPlan);
  const mid=(lo+hi)/2, rel = pat? mid/pat : 0;
  const score = rel<.05 ? 80 : rel<.10 ? 55 : 35;
  const head = herd>0 ? `Um inventário hoje custaria ${faixa(lo,hi)} à sua família.` : "Pelo informado, quase nada do patrimônio passaria por inventário.";
  return {score, head, lo, hi, plan, herd, it, mea, uf, prev, nome:"Custo de sucessão"};
}

/* ============ fluxo ============ */
const LABEL = {perfil:"Perfil",trib:"Renda",suc:"Patrimônio",previa:"Prévia",contato:"Relatório",relatorio:"Resultado"};
let flow=["perfil","trib","suc","previa","contato","relatorio"], cur=0, A={};
let leadStatusMsg="";
const mods = () => [...document.querySelectorAll("#mods input:checked")].map(i=>i.value);
function buildFlow(){ flow=["perfil",...["trib","suc"].filter(m=>mods().includes(m)),"previa","contato","relatorio"]; }
const st = s => s>=75 ? ["Em bom nível","t-ok"] : s>=50 ? ["Ponto de atenção","t-at"] : ["Ponto crítico","t-cr"];

function render(){
  const s=flow[cur];
  document.querySelectorAll(".step").forEach(el=>el.classList.toggle("hide", el.dataset.step!==s));
  const vis = flow.filter(k=>k!=="relatorio");
  $("steps").innerHTML = vis.map((k,i)=>`<li class="${i<cur?'done':i===cur?'on':''}">${LABEL[k]}</li>`).join("");
  $("stepsHead").classList.toggle("hide", s==="relatorio");
  $("stepCount").textContent = `Etapa ${Math.min(cur+1, vis.length)} de ${vis.length}`;
  $("prev").style.visibility = cur===0 ? "hidden" : "visible";
  const n = $("next");
  n.textContent = s==="previa" ? "Liberar relatório completo" : s==="contato" ? "Ver meu relatório" : flow[cur+1]==="previa" ? "Ver resultado" : "Continuar";
  $("nav").classList.toggle("hide", s==="relatorio");
  if(window.__simReady){
    const tg=document.querySelector(".steps-head")||document.querySelector(".hero");
    window.scrollTo({top: Math.max(0,tg.getBoundingClientRect().top+scrollY-96), behavior:"smooth"});
  }
  window.__simReady=true;
}
function validate(stepEl){
  let ok=true;
  stepEl.querySelectorAll(".f").forEach(f=>{
    const el=f.querySelector("input[type=text],select"); if(!el) return;
    let bad=false; const t=el.dataset.type, v=el.value.trim();
    if(el.required && !v) bad=true;
    else if(v && ["money","int"].includes(t)){ const x=num(el.id); if(isNaN(x)||x<0) bad=true; if(!bad&&el.dataset.min&&x<+el.dataset.min) bad=true; if(!bad&&el.dataset.max&&x>+el.dataset.max) bad=true; }
    else if(v && t==="tel" && !telOk(v)) bad=true;
    else if(v && t==="email" && !mailOk(v)) bad=true;
    else if(v && t==="nome" && !nomeOk(v)) bad=true;
    if(el.id==="fat" && !bad && !(num("fat")>0)) bad=true;
    if(el.id==="pat" && !bad && !(num("pat")>0)) bad=true;
    f.classList.toggle("bad",bad); if(bad) ok=false;
  });
  if(stepEl.dataset.step==="perfil"){ const m=mods().length>0; $("modsErr").style.display=m?"none":"block"; ok=ok&&m; }
  if(stepEl.dataset.step==="contato"){ const c=$("lgpd").checked; $("lgpdBox").classList.toggle("bad",!c); ok=ok&&c; }
  return ok;
}
function prefill(s){ if(s==="trib" && !$("ativ").value && $("atuacao").value==="MEDICO") $("ativ").value="MED"; }

$("form").addEventListener("submit", e=>{
  e.preventDefault();
  const s=flow[cur], el=document.querySelector(`.step[data-step="${s}"]`);
  if(s!=="previa" && !validate(el)){ const b=el.querySelector(".bad input,.bad select"); if(b) b.focus(); return; }
  if(s==="perfil") buildFlow();
  cur++;
  prefill(flow[cur]);
  if(flow[cur]==="previa") previa();
  if(flow[cur]==="relatorio"){ enviarLead(); relatorio(); }
  render();
});
$("prev").addEventListener("click",()=>{ if(cur>0){ cur--; render(); } });
document.querySelectorAll('input[data-type="money"]').forEach(i=>i.addEventListener("blur",()=>{ const n=num(i.id); if(!isNaN(n)) i.value=fmt(n); }));
document.querySelectorAll("input,select").forEach(i=>i.addEventListener("input",()=>{ const f=i.closest(".f"); if(f) f.classList.remove("bad"); }));
$("uf").innerHTML='<option value="">Selecione</option>'+UFS.map(u=>`<option>${u}</option>`).join("");

/* ============ prévia (grátis) ============ */
function scoreBlock(score, titulo){
  const [lab,cls]=st(score), color=score>=75?"var(--azul)":score>=50?"var(--cobre)":"var(--red)";
  return `<div class="score"><div class="ring" style="background:conic-gradient(${color} ${score*3.6}deg, rgba(59,147,214,0.18) 0)"><div><b>${score}</b><small>DE 100</small></div></div>
  <div style="flex:1 1 280px"><p class="eyebrow" style="margin-bottom:8px">${titulo}</p><span class="tag ${cls}">${lab}</span>
  <p style="color:var(--muted);margin:12px 0 0;line-height:1.65">${score>=75?"A sua estrutura está eficiente nos pontos avaliados.":score>=50?"Há espaço para melhorar a eficiência da sua estrutura.":"Há pontos que estão custando caro e merecem atenção."}</p></div></div>`;
}
function previa(){
  A={}; const m=mods();
  if(m.includes("trib")) A.trib=anaTrib();
  if(m.includes("suc")) A.suc=anaSuc();
  const L=Object.values(A), score=Math.round(L.reduce((a,b)=>a+b.score,0)/L.length);
  A.score=score;
  const locked = {trib:["Comparação entre pessoa física, Simples, Presumido e Real","Renda líquida mensal em cada estrutura","Qual estrutura faz mais sentido para o seu caso"], suc:["Custo detalhado: ITCMD, honorários e custas","Quanto uma organização sucessória economizaria","O que já fica fora do inventário"]};
  $("previa").innerHTML = `<h2>Sua prévia está pronta</h2><p class="sub">Veja o que encontramos. O detalhamento fica no relatório completo.</p>
  ${scoreBlock(score,"Eficiência patrimonial")}
  ${Object.entries(A).filter(([k])=>k!=="score").map(([k,a])=>{ const [l,c]=st(a.score); return `<div class="pillar"><span class="tag ${c}">${l}</span><h3>${a.nome}</h3><p style="color:var(--ink);font-size:16px">${a.head}</p>
    <ul style="list-style:none;margin:16px 0 0;padding:0;display:flex;flex-direction:column;gap:8px">${locked[k].map(t=>`<li style="display:flex;gap:10px;align-items:center;color:var(--dim);font-size:14px">${LOCK}${t}</li>`).join("")}</ul></div>`; }).join("")}`;
}

/* ============ relatório (após contato) ============ */
function relatorio(){
  const nome=$("nome").value.trim().split(" ")[0];
  let h=`<h2>${esc(nome)}, aqui está o seu relatório</h2><p class="sub">Valores aproximados, em ordem de grandeza.</p>${scoreBlock(A.score,"Eficiência patrimonial")}`;
  if(A.trib){ const t=A.trib, top=t.res[0].r.liquido;
    h+=`<div class="pillar"><span class="tag ${st(t.score)[1]}">${st(t.score)[0]}</span><h3>Imposto sobre a renda</h3><p style="color:var(--ink);font-size:16px">${t.head}</p>
    <div style="display:flex;flex-direction:column;gap:12px;margin-top:20px">${t.res.map(x=>`<div><div style="display:flex;justify-content:space-between;gap:12px;font-size:14px;margin-bottom:6px"><span>${x.n}${x.k===t.now.k?' <span style="color:var(--dim)">· sua estrutura</span>':''}</span><span style="font-family:var(--font-mono);color:${x===t.res[0]?'var(--azul-claro)':'var(--muted)'}">~${mil(nice(x.r.liquido))}/mês líquidos</span></div><div style="height:8px;border-radius:99px;background:rgba(59,147,214,0.16)"><div style="height:100%;width:${Math.max(4,x.r.liquido/top*100)}%;border-radius:99px;background:${x===t.res[0]?'var(--azul)':x.k===t.now.k?'var(--cobre)':'#496378'}"></div></div></div>`).join("")}</div>
    <p class="prem">Considera IRPF 2026 com a Lei 15.270/2025, pró-labore pela regra de cada regime, ISS de 5% e a tributação de dividendos acima de R$ 50 mil por mês. A escolha da estrutura depende também de custos de contabilidade, da sua atividade e de validação com um contador.</p></div>`; }
  if(A.suc){ const s=A.suc;
    h+=`<div class="pillar"><span class="tag ${st(s.score)[1]}">${st(s.score)[0]}</span><h3>Custo de sucessão</h3><p style="color:var(--ink);font-size:16px">${s.head}</p>
    <div class="kv"><div><small>Sem organização sucessória</small><b>${faixa(s.lo,s.hi).replace("entre ","")}</b></div><div><small>Com organização sucessória</small><b>~${mil(nice(s.plan))}</b></div><div><small>Economia possível</small><b>${faixa(s.lo-s.plan,s.hi-s.plan).replace("entre ","")}</b></div></div>
    <p class="prem">ITCMD de referência de ${pct(s.it)} (${esc(s.uf)}), honorários entre 5% e 10% e custas de cerca de 2%${s.mea?", com 50% do patrimônio como meação":""}. Previdência privada fica fora do inventário. Além do custo, um inventário pode levar anos, com os bens bloqueados.</p></div>`; }
  const msg=`Olá, João Victor! Sou ${$("nome").value.trim()} e fiz o diagnóstico gratuito no seu site. Quero agendar o diagnóstico no Legado.`;
  h+=`<div class="cta"><p class="eyebrow" style="color:var(--cobre-claro)">Próximo passo</p><h3>Isto é só o começo da conversa.</h3>
  <p style="margin-bottom:18px">Na reunião de diagnóstico, montamos no Legado, a plataforma exclusiva da Evyan, o que um diagnóstico rápido não alcança:</p>
  <ul style="margin:0 0 24px;padding-left:18px;color:var(--muted);line-height:1.9;font-size:14.5px"><li>A sua meta de independência financeira, ano a ano</li><li>Proteção da família: seguros, reserva e lacunas</li><li>A carteira comparada ao alvo do seu perfil</li><li>A estrutura sucessória detalhada para o seu caso</li></ul>
  <a class="btn pri" target="_blank" rel="noopener" href="https://wa.me/${P.whats}?text=${encodeURIComponent(msg)}">Agendar diagnóstico gratuito</a>
  <p style="font-size:12.5px;color:var(--dim);margin-top:14px">Conversa de 60 minutos, sem custo e sem compromisso.</p>${leadStatusMsg?`<p class="rate-note">${esc(leadStatusMsg)}</p>`:""}</div>`;
  $("relatorio").innerHTML=h;
}

/* ============ contato: máscaras e validação ============ */
function telOk(v){const d=v.replace(/\D/g,"");if(d.length!==11)return false;const ddd=+d.slice(0,2);if(ddd<11||ddd>99||d[1]==="0")return false;return d[2]==="9";}
function mailOk(v){return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}(\.[a-z]{2})?$/i.test(v.trim())&&!/\.\./.test(v);}
function nomeOk(v){const p=v.trim().split(/\s+/).filter(x=>x.length>=2);return p.length>=2&&/^[A-Za-zÀ-ÿ'´`^~\s.-]+$/.test(v.trim());}
(function(){
  const w=$("whats"),e=$("email"),n=$("nome"),hint=$("emailHint");
  if(w){w.addEventListener("input",()=>{let d=w.value.replace(/\D/g,"");if(d.startsWith("55")&&d.length>11)d=d.slice(2);d=d.slice(0,11);let o=d;if(d.length>2)o="("+d.slice(0,2)+") "+d.slice(2);if(d.length>6&&d.length<=10)o="("+d.slice(0,2)+") "+d.slice(2,6)+"-"+d.slice(6);if(d.length===11)o="("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);w.value=o;w.closest(".f").classList.remove("bad")});}
  const fix={"gmial.com":"gmail.com","gmai.com":"gmail.com","gmail.co":"gmail.com","gmail.con":"gmail.com","gamil.com":"gmail.com","hotmial.com":"hotmail.com","hotmail.con":"hotmail.com","hotmal.com":"hotmail.com","outlok.com":"outlook.com","outlook.con":"outlook.com","yahoo.con":"yahoo.com","yaho.com":"yahoo.com","icloud.con":"icloud.com","uol.com":"uol.com.br","bol.com":"bol.com.br"};
  if(e){e.addEventListener("input",()=>{e.value=e.value.replace(/\s/g,"");e.closest(".f").classList.remove("bad")});
    e.addEventListener("blur",()=>{e.value=e.value.trim().toLowerCase();const dom=(e.value.split("@")[1]||"");if(fix[dom]){const sug=e.value.split("@")[0]+"@"+fix[dom];hint.textContent="Você quis dizer "+sug+"? Toque para corrigir.";hint.style.display="block";hint.onclick=()=>{e.value=sug;hint.style.display="none"};}else hint.style.display="none";});}
  if(n){n.addEventListener("input",()=>{n.value=n.value.replace(/[0-9@#$%&*_=+<>{}\[\]|\\/]/g,"");n.closest(".f").classList.remove("bad")});
    n.addEventListener("blur",()=>{n.value=n.value.trim().replace(/\s+/g," ")});}
})();

// Leads vão para a planilha "Leads do site" (Google Apps Script).
const LEAD_URL="https://script.google.com/macros/s/AKfycbzSgyNKKMiu04vcIZBeF5gtIZBM3ug4h-gzJwlGyz3Xjc6txU_nptl-_7AuQY4ngp3j/exec";
const LEAD_RATE_KEY="jv_sim_last_lead_ts";
const LEAD_COOLDOWN_MS=60000;

function enviarLead(){
  leadStatusMsg="";
  const botVal=($("hpEmpresa")?$("hpEmpresa").value:"").trim();
  if(botVal){ return; }

  const txt=id=>{const e=$(id);return e&&e.selectedIndex>0?e.options[e.selectedIndex].text:""};
  const m=mods(), q=new URLSearchParams(location.search);
  const p={
    nome:$("nome").value.trim(), whatsapp:$("whats").value.trim(), email:$("email").value.trim(),
    idade:val("idade",""), atuacao:txt("atuacao"), faixa:txt("faixa"), uf:$("uf")?$("uf").value:"",
    diagnosticos:[m.includes("trib")?"Renda":"",m.includes("suc")?"Sucessão":""].filter(Boolean).join(" + "),
    faturamento:m.includes("trib")?val("fat",""):"", despesas:m.includes("trib")?val("desp",""):"",
    atividade:m.includes("trib")?txt("ativ"):"", recebimento:m.includes("trib")?txt("atual"):"",
    patrimonio:m.includes("suc")?val("pat",""):"", previdencia:m.includes("suc")?val("patPrev",""):"",
    regime:m.includes("suc")?(radio("meacao")==="1"?"Com meação":"Sem meação"):"",
    score:A.score, renda:A.trib?A.trib.head:"", sucessao:A.suc?A.suc.head:"",
    origem:q.get("utm_source")||(document.referrer?new URL(document.referrer).hostname:"Direto"),
    bot:botVal
  };

  try{
    const last=Number(localStorage.getItem(LEAD_RATE_KEY)||0);
    const now=Date.now();
    if(last && now-last<LEAD_COOLDOWN_MS){
      leadStatusMsg="Nota: um envio já foi registrado neste navegador há menos de 1 minuto.";
      return;
    }
    localStorage.setItem(LEAD_RATE_KEY, String(now));
  }catch(_){}

  if(!LEAD_URL) return;
  try{ fetch(LEAD_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(p)}).catch(()=>{}); }catch(_){}
}
render();
}
document.getElementById('simFields').disabled = false;
