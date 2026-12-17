
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
/* reveal automático */
$$('main section:not(#topo) .wrap > *, section:not(#topo) .wrap > *, .grid > *, .grid3 > *, .stats > *, .mt > *, .gal > *').forEach(function(el,i){if(el.closest('#topo')||el.closest('footer')||el.classList.contains('lg-app'))return;el.classList.add('rv');var sib=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(sib,5)*90+'ms'});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
$$('.rv,.cta-night').forEach(function(el){ro.observe(el)});
/* vídeos só quando visíveis */
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();p&&p.catch&&p.catch(function(){})}else v.pause()})},{threshold:.2});
$$('video').forEach(function(v){if(!RM)vo.observe(v)});
/* contadores */
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=null,D=RM?1:1600;(function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)})(performance.now())})},{threshold:.6});
$$('.cnt').forEach(function(el){co.observe(el)});
/* enquete */
var R=["É a resposta mais comum — e a mais honesta. Sem a fotografia completa, ninguém consegue dizer. É exatamente por aí que começamos.","Esse é o ponto mais sensível: reserva e proteção vêm antes de qualquer rentabilidade. Dá para resolver com organização.","Uma base razoável. O próximo passo é transformar esse colchão em independência, com aportes, alocação e proteção conversando entre si.","Você já construiu muito. Agora o desafio é outro: eficiência tributária, proteção e uma sucessão que não custe caro para a família."];
$$('.opt').forEach(function(b){b.addEventListener('click',function(){$$('.opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');var box=$('.react');box.classList.remove('show');setTimeout(function(){$('p',box).textContent=R[+b.dataset.r];box.classList.add('show')},RM?0:200)})});
/* celular: uma mensagem por vez */
var MSG=[["Comitê de alocação","Carteiras revisadas nesta semana. Seu resumo já está no Legado."],["João Victor · Evyan","Seu CDB vence dia 15. Já separei duas alternativas para conversarmos."],["Legado","Sua meta de independência foi atualizada com os aportes do mês."],["João Victor · Evyan","Nova regra de dividendos: vale avaliarmos o tema junto com o seu contador."],["Legado","Alerta de proteção: a apólice de vida vence em 30 dias."],["João Victor · Evyan","Reunião de revisão confirmada: sexta, 10h, no Galleria. ☕"]];
var box=$('#ntfs'),idx=0,timer=null,running=false,clk=$('#clk'),min=41;
function add(){if(!running)return;if(idx>=MSG.length){timer=setTimeout(function(){$$('.ntf',box).forEach(function(n){n.classList.add('out')});setTimeout(function(){box.innerHTML='';idx=0;min=41;clk.textContent='09:41';add()},600)},3200);return}
 var m=MSG[idx],n=document.createElement('div');n.className='ntf typing';n.innerHTML='<b>'+m[0]+' <span>agora</span></b><p><i></i><i></i><i></i></p>';box.appendChild(n);
 $$('.ntf',box).forEach(function(x,i,a){if(x!==n){var sp=$('b span',x);var age=a.length-1-i;sp.textContent=age===1?'1 min':age+' min'}});
 timer=setTimeout(function(){if(!running||!n.parentNode)return;n.classList.remove('typing');n.querySelector('p').textContent=m[1];min++;clk.textContent='09:'+min;idx++;timer=setTimeout(add,RM?300:1500)},RM?50:1100)}
var pho=new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!running){running=true;clearTimeout(timer);add()}else if(!v&&running){running=false;clearTimeout(timer);$$('.ntf.typing',box).forEach(function(t){t.remove()})}},{threshold:.3});
if($('#phone'))pho.observe($('#phone'));
/* frase palavra por palavra */
var bq=$('#bigq'),ws=[];
(function(){var out=[];[].slice.call(bq.childNodes).forEach(function(n){var em=n.nodeType===1;n.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;out.push(/^\s+$/.test(t)?t:'<span class="w'+(em?' em':'')+'">'+t+'</span>')})});bq.innerHTML=out.join('');ws=$$('.w',bq)})();
var mt=$('.mt'),mtCards=mt?$$('.card',mt):[];
mtCards.forEach(function(c){
 var sx=0,sy=0,pid=null;
 c.addEventListener('pointerdown',function(ev){if(ev.pointerType==='mouse')return;pid=ev.pointerId;sx=ev.clientX;sy=ev.clientY},{passive:true});
 c.addEventListener('pointercancel',function(){pid=null});
 c.addEventListener('pointerup',function(ev){if(ev.pointerType==='mouse'||pid!==ev.pointerId)return;pid=null;if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>10)return;var was=c.classList.contains('mt-active');mtCards.forEach(function(x){x.classList.remove('mt-active')});if(!was)c.classList.add('mt-active')});
});
document.addEventListener('pointerdown',function(ev){if(ev.pointerType==='mouse')return;if(!ev.target||!ev.target.closest||!ev.target.closest('.mt .card'))mtCards.forEach(function(x){x.classList.remove('mt-active')})},{passive:true});
var atCards=$$('#atuacao .at-cards .card');
atCards.forEach(function(c){
 var sx=0,sy=0,pid=null;
 c.addEventListener('pointerdown',function(ev){if(ev.pointerType==='mouse')return;pid=ev.pointerId;sx=ev.clientX;sy=ev.clientY},{passive:true});
 c.addEventListener('pointercancel',function(){pid=null});
 c.addEventListener('pointerup',function(ev){if(ev.pointerType==='mouse'||pid!==ev.pointerId)return;pid=null;if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>10)return;var was=c.classList.contains('at-active');atCards.forEach(function(x){x.classList.remove('at-active')});if(!was)c.classList.add('at-active')});
});
document.addEventListener('pointerdown',function(ev){if(ev.pointerType==='mouse')return;if(!ev.target||!ev.target.closest||!ev.target.closest('#atuacao .at-cards .card'))atCards.forEach(function(x){x.classList.remove('at-active')})},{passive:true});
function onScroll(){var vh=innerHeight;
 if(bq){var r=bq.getBoundingClientRect(),k=(vh*.85-r.top)/(r.height+vh*.35);k=Math.max(0,Math.min(1,k));var n=Math.round(k*ws.length);ws.forEach(function(w,i){w.classList.toggle('lit',RM||i<n)})}
 var q=$('#qbg');if(q&&!RM){var rq=q.parentNode.getBoundingClientRect();q.style.transform='translateY('+Math.max(-150,Math.min(150,rq.top*-.1))+'px)'}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
/* faq suave */
$$('.faq details').forEach(function(d){var s=$('summary',d),a=$('.ans',d);s.addEventListener('click',function(ev){ev.preventDefault();if(d.open){a.style.height=a.scrollHeight+'px';requestAnimationFrame(function(){a.style.height='0px'});setTimeout(function(){d.open=false;a.style.height=''},RM?0:400)}else{d.open=true;var h=a.scrollHeight;a.style.height='0px';requestAnimationFrame(function(){a.style.height=h+'px'});setTimeout(function(){a.style.height=''},RM?0:400)}})});
/* LEGADO interativo */
var I={age:$('#iAge'),pat:$('#iPat'),apo:$('#iApo'),meta:$('#iMeta'),ren:$('#iRen')};if(!I.age)return onScroll();
var brl=function(v){if(v>=1e6)return'R$ '+(v/1e6).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' M';if(v>=1e3)return'R$ '+Math.round(v/1e3).toLocaleString('pt-BR')+' mil';return'R$ '+Math.round(v)};
var full=function(v){return'R$ '+Math.round(v).toLocaleString('pt-BR')};
var W=640,L=50,Rr=10,T=34,B=240,cur=null,raf=null;
function sim(){var a=+I.age.value,p=+I.pat.value,ap=+I.apo.value,m=Math.max(+I.meta.value,a+1),rd=+I.ren.value,r=.04,need=rd*12/r,ys=[],ages=[],P=p;
 for(var x=a;x<=95;x++){ages.push(x);ys.push(Math.max(0,P));P=x<m?P*(1+r)+ap*12:P*(1+r)-rd*12}
 var e=null,Q=p;for(var y=a;y<=80;y++){if(Q>=need){e=y;break}Q=Q*(1+r)+ap*12}
 var n=m-a,g=Math.pow(1+r,n),req=Math.max(0,(need-p*g)/((g-1)/r)/12);return{a:a,m:m,need:need,ys:ys,ages:ages,at:ys[m-a],e:e,req:req}}
function draw(ys,s){var sv=$('#chart');W=Math.max(360,Math.min(640,sv.clientWidth||640));sv.setAttribute('viewBox','0 0 '+W+' 270');var max=Math.max(s.need*1.25,Math.max.apply(null,ys)*1.08,1),n=ys.length-1,X=function(i){return L+(W-L-Rr)*i/n},Y=function(v){return B-(B-T)*v/max};
 var d=ys.map(function(v,i){return(i?'L':'M')+X(i).toFixed(1)+','+Y(v).toFixed(1)}).join(' ');$('#line').setAttribute('d',d);$('#area').setAttribute('d',d+' L'+X(n)+','+B+' L'+L+','+B+' Z');
 var ny=Y(s.need),nl=$('#need');nl.setAttribute('x1',L);nl.setAttribute('x2',W-Rr);nl.setAttribute('y1',ny);nl.setAttribute('y2',ny);var nt=$('#needT');nt.setAttribute('x',W-Rr);nt.setAttribute('y',ny-7);nt.textContent='Meta · '+brl(s.need);
 var mi=s.m-s.a,mx=X(mi),mk=$('#mk');mk.setAttribute('x1',mx);mk.setAttribute('x2',mx);mk.setAttribute('y1',T-4);mk.setAttribute('y2',B);$('#mkc').setAttribute('cx',mx);$('#mkc').setAttribute('cy',Y(ys[mi]));
 var lb=(W<500?'':'Independência · ')+s.m+' anos',lw=lb.length*6.2+20,lx=Math.min(Math.max(mx,L+lw/2),W-Rr-lw/2),g=$('#mkl'),rc=g.querySelector('rect'),tx=g.querySelector('text');rc.setAttribute('x',lx-lw/2);rc.setAttribute('y',T-28);rc.setAttribute('width',lw);tx.setAttribute('x',lx);tx.setAttribute('y',T-14);tx.textContent=lb;
 var gg='';for(var k=0;k<=4;k++){var v=max*k/4,yy=Y(v);gg+='<line x1="'+L+'" x2="'+(W-Rr)+'" y1="'+yy+'" y2="'+yy+'" stroke="#1f3340" stroke-dasharray="2 5"/><text x="'+(L-8)+'" y="'+(yy+4)+'" text-anchor="end">'+(k?brl(v).replace('R$ ',''):'0')+'</text>'}
 var suf=W<500?'':' anos',gap=W<500?34:58,lastX=-999,endX=X(n);for(var i=0;i<=n;i++){var ag=s.ages[i],xx=X(i);if(i===0||i===n||(ag%10===0&&xx-lastX>gap&&endX-xx>gap)){gg+='<text x="'+xx+'" y="'+(B+20)+'" text-anchor="'+(i===0?'start':i===n?'end':'middle')+'">'+ag+suf+'</text>';lastX=xx}}$('#grid').innerHTML=gg}
function tween(to,s){var from=cur&&cur.length===to.length?cur.slice():to.slice();if(!cur)from=to.map(function(){return 0});cancelAnimationFrame(raf);var t0=null,D=RM?1:450;(function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);cur=to.map(function(v,i){return from[i]+(v-from[i])*e});draw(cur,s);if(k<1)raf=requestAnimationFrame(st)})(performance.now())}
function labels(){[I.age,I.pat,I.apo,I.meta,I.ren].forEach(function(el){el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%')});setV('oAge',I.age.value+' anos');setV('oPat',full(+I.pat.value));setV('oApo',full(+I.apo.value));setV('oMeta',I.meta.value+' anos');setV('oRen',full(+I.ren.value)+'/mês');var on=$$('.chip.on').length;$('#oProt').textContent=on+' de 4';$('#kProt').textContent=on+' de 4';$('#kProt').className=on===4?'g':'o';return on}
function upd(){if(+I.meta.value<=+I.age.value)I.meta.value=+I.age.value+1;var pn=labels(),s=sim(),ok=s.at>=s.need;$('#kProj').textContent=brl(s.at);$('#kProj').className=ok?'g':'o';$('#kNec').textContent=brl(s.need);$('#st').className='st '+(ok?'ok':'warn');
 if(ok){$('#stT').textContent='Independência financeira aos '+s.m+' anos';$('#stS').textContent=(s.e&&s.e<s.m?'No ritmo atual, daria para chegar lá aos '+s.e+'. ':'Folga estimada de '+brl(s.at-s.need)+'. ')+(pn<4?'Atenção: a proteção ainda tem lacunas.':'Proteção completa.')}
 else{$('#stT').textContent='Faltam '+brl(s.need-s.at)+' para a meta';$('#stS').textContent='Para chegar aos '+s.m+', o aporte precisaria ser de cerca de '+full(Math.ceil(s.req/100)*100)+'/mês'+(s.e?' — ou a meta iria para os '+s.e+'.':'.')}
 tween(s.ys,s)}
[I.age,I.pat,I.apo,I.meta,I.ren].forEach(function(el){el.addEventListener('input',upd)});
function setV(id,v){var e=$('#'+id);if(e&&document.activeElement!==e)e.value=v}
var CAP={oAge:[I.age,18,80,0],oPat:[I.pat,0,100000000,1],oApo:[I.apo,0,1000000,1],oMeta:[I.meta,30,90,0],oRen:[I.ren,1000,1000000,1]};
Object.keys(CAP).forEach(function(id){var e=$('#'+id),c=CAP[id],r=c[0];
 function apply(final){var n=parseInt(String(e.value).replace(/\D/g,''),10);if(isNaN(n))return;n=Math.max(c[1],Math.min(c[2],n));
  if(c[3]){if(n>+r.max)r.max=n;if(n<+r.min)r.min=n}else{if(n>+r.max)r.max=n;if(n<+r.min)r.min=n}
  if(id==='oMeta'&&n<=+I.age.value)n=+I.age.value+1;
  r.value=n;upd();if(final){e.blur()}}
 e.addEventListener('focus',function(){e.placeholder=e.value;e.value=''});
 e.addEventListener('input',function(){e.value=e.value.replace(/\D/g,'').slice(0,9);clearTimeout(e._t);e._t=setTimeout(function(){apply(false)},500)});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();apply(true)}});
 e.addEventListener('blur',function(){apply(false);labels()});
});
$$('.chip').forEach(function(c){c.addEventListener('click',function(){c.classList.toggle('on');upd()})});
labels();var s0=sim();draw(s0.ys.map(function(){return 0}),s0);
var lo=new IntersectionObserver(function(es){if(es[0].isIntersecting){lo.disconnect();upd()}},{threshold:.25});lo.observe($('#chart'));addEventListener('resize',function(){if(cur)draw(cur,sim())});
onScroll();
})();
;

(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
/* peças -> plano */
var P=$('#pieces');if(P){var pcs=$$('.pc',P),svg=$('svg',P);
 var scat=[[14,18],[78,14],[88,48],[70,86],[22,84],[8,52],[48,10],[52,90]];
 function place(){var w=P.clientWidth,h=P.clientHeight,j=P.classList.contains('join'),lines='';
  pcs.forEach(function(el,i){var x,y;if(j){var a=-Math.PI/2+i*2*Math.PI/pcs.length;x=w/2+Math.cos(a)*w*.34;y=h/2+Math.sin(a)*h*.36;}else{x=scat[i][0]/100*w;y=scat[i][1]/100*h}
   x=Math.max(el.offsetWidth/2+8,Math.min(w-el.offsetWidth/2-8,x));el.style.left=x+'px';el.style.top=y+'px';lines+='<line x1="'+(w/2)+'" y1="'+(h/2)+'" x2="'+x+'" y2="'+y+'"/>'});svg.innerHTML=lines}
 place();var po=new IntersectionObserver(function(es){if(es[0].isIntersecting){po.disconnect();setTimeout(function(){P.classList.add('join');place()},RM?0:900)}},{threshold:.5});po.observe(P);
 P.addEventListener('click',function(){P.classList.remove('join');place();setTimeout(function(){P.classList.add('join');place()},1500)});addEventListener('resize',place)}
/* cards hoje/comigo: vira para Comigo em amarelo ao passar o mouse (e ao tocar no celular) */
var hover=matchMedia('(hover:hover)').matches;
$$('.flipc').forEach(function(c){
 function setOn(on){c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')}
 if(hover){
  c.addEventListener('mouseenter',function(){setOn(true)});
  c.addEventListener('mouseleave',function(){setOn(false)});
 }
 c.addEventListener('click',function(){if(!hover)setOn(!c.classList.contains('on'))});
 c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();setOn(!c.classList.contains('on'))}});
});
/* pergunta digitada, palavra por palavra (reinicia ao voltar para a tela) */
var q=$('#askq');if(q){var t=q.dataset.t,ask=$('#ask');
 if(RM){q.textContent=t;ask.classList.add('done')}else{
 var W=t.split(' '),tm=0,on=false;
 q.innerHTML='<span></span><i class="cur"></i><span aria-hidden="true" style="color:transparent"></span>';
 var sa=q.firstChild,sb=q.lastChild;q.setAttribute('aria-label',t);
 var put=function(k){sa.textContent=W.slice(0,k).join(' ');sb.textContent=k<W.length?(k?' ':'')+W.slice(k).join(' '):''};
 put(0);
 var run=function(){clearTimeout(tm);var k=0;ask.classList.remove('done');put(0);(function ty(){k++;put(k);var w=W[k-1];if(k<W.length)tm=setTimeout(ty,/[,?]$/.test(w)||w==='—'?420:140+Math.random()*120);else tm=setTimeout(function(){ask.classList.add('done')},350)})()};
 var ao=new IntersectionObserver(function(es){var e=es[0];if(e.isIntersecting&&e.intersectionRatio>=.5){if(!on){on=true;tm=setTimeout(run,300)}}else if(!e.isIntersecting){on=false;clearTimeout(tm);put(0);ask.classList.remove('done')}},{threshold:[0,.5]});ao.observe(ask)}}
})();
;

(function(){var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hdr=document.getElementById('hdr'),pl=['topo','cenario','perguntas'].map(function(i){return document.getElementById(i)}).filter(Boolean);
var ctas=[].slice.call(document.querySelectorAll('#topo .btn[href*="wa.me"], #diagnostico .diag-btn, .cta-night .btn[href*="wa.me"]'));
function f(){hdr&&hdr.classList.toggle('scrolled',scrollY>20);
 var anyCta=ctas.some(function(el){var r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>76&&r.top<innerHeight});
 document.documentElement.classList.toggle('fx-cta-onscreen',anyCta);
 if(RM)return;pl.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;el.style.setProperty('--py',(r.top*-0.15).toFixed(1)+'px')})}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f,{passive:true});f();
var t=document.getElementById('topo'),sp=document.getElementById('spot');
if(t&&sp&&!RM&&matchMedia('(hover:hover)').matches){t.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect();sp.style.left=(e.clientX-r.left)+'px';sp.style.top=(e.clientY-r.top)+'px'})}
})();
;
(function(){var d=document.querySelector('.diag');if(!d)return;var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){d.classList.add('on');o.disconnect()}},{threshold:.4});o.observe(d)})();
;

(function(){
var WA='https://wa.me/5519982563476?text='+encodeURIComponent('Olá, João Victor! Vim pelo assistente do seu site e gostaria de conversar.');
var waBtn='<br><a class="wa" href="'+WA+'" target="_blank" rel="noopener">Falar com o João no WhatsApp →</a>';
var KB=[
{q:'O que faz um assessor?',k:['assessor faz','o que faz','assessoria','assessor de investimento','papel','função'],a:'O assessor de investimentos atua como preposto de uma instituição autorizada — no meu caso, a Safra Corretora de Valores e Câmbio. Eu entendo o seu perfil e os seus objetivos, apresento recomendações adequadas e acompanho a carteira com você. Toda operação depende da sua ordem: a decisão é sempre sua.'},
{q:'Quanto custa?',k:['custa','custo','cobra','pagar','preço','remunera','taxa','comissão','ganha'],a:'Você não me paga nada diretamente. Sou remunerado pela instituição à qual a Evyan é credenciada (Safra Invest), com base nos produtos e serviços contratados — normalmente parte das taxas e comissões já embutidas em cada investimento. Seguindo as regras de transparência da CVM, você pode pedir os detalhes em qualquer recomendação.'},
{q:'Meu dinheiro fica com vocês?',k:['dinheiro fica','custódia','custodia','onde fica','fica com','depositar','transferir para vocês','conta em nome'],a:'Não. Seus recursos ficam em conta no seu próprio nome, na instituição (Safra). O assessor não recebe dinheiro do cliente nem movimenta nada sem a sua autorização — isso é proibido pela regulamentação da CVM. Você acompanha tudo pelo app e pelos extratos da instituição.'},
{q:'É seguro? E o FGC?',k:['seguro','segurança','fgc','garantia','risco','quebrar','perder'],a:'Todo investimento tem algum risco, e parte do meu trabalho é deixar isso claro antes de qualquer decisão. Alguns produtos de renda fixa bancária (como CDB, LCI e LCA) contam com a garantia do FGC, de até R$ 250 mil por CPF e por instituição, com limite global de R$ 1 milhão a cada 4 anos. Outros, como fundos, ações e títulos públicos, têm regras próprias — explico cada caso na conversa.'},
{q:'Tem valor mínimo?',k:['mínimo','minimo','quanto preciso','começar com','pouco dinheiro','valor inicial'],a:'Não existe um valor mínimo fixo para conversarmos. Na primeira reunião entendemos o seu momento e avaliamos juntos se o meu atendimento faz sentido para você.'},
{q:'Preciso tirar do meu banco?',k:['outro banco','transferir','portabilidade','tirar do banco','mudar de banco','trazer meus investimentos'],a:'Não é obrigatório. Muitos investimentos podem ser transferidos sem resgate, por transferência de custódia ou portabilidade, e cada caso é avaliado considerando custos, prazos e impostos. Às vezes, o melhor é manter parte onde está — o importante é enxergar tudo junto num plano só.'},
{q:'Qual o melhor investimento?',k:['melhor investimento','onde investir','o que comprar','recomenda','indica','qual investimento','rende mais','cdi','tesouro','ação','ações','fii','fundo'],a:'Depende de você: objetivos, prazo, necessidade de liquidez e tolerância a risco. Por regra, qualquer recomendação precisa considerar o seu perfil de investidor (suitability) — por isso não indico produtos por aqui. Na conversa, montamos isso com base nos seus números.'},
{q:'Como funciona a primeira conversa?',k:['primeira conversa','reunião','reuniao','agendar','marcar','como funciona','encontro'],a:'É uma conversa sem custo e sem compromisso, no escritório do Galleria Office Park ou online. Falamos sobre onde você está, onde quer chegar e se faz sentido seguirmos juntos. Se fizer, o próximo passo é o diagnóstico completo no Legado.'},
{q:'Investimentos no exterior',k:['exterior','offshore','dólar','dolar','fora do brasil','internacional','eua'],a:'Sim. Trabalho a diversificação em dólar com investimentos no exterior, considerando também a tributação e a sucessão desse patrimônio fora do Brasil.'},
{q:'Sucessão e holding',k:['sucessão','sucessao','herança','heranca','inventário','inventario','holding','testamento','itcmd','previdência','previdencia'],a:'Esse é um dos pontos centrais do meu trabalho. Usamos ferramentas como previdência privada e seguros, e — com advogados e contadores parceiros — avaliamos estruturas como a holding, para que a transmissão do patrimônio seja mais simples e menos custosa. Faça também o diagnóstico gratuito aqui do site para ver uma estimativa do custo de inventário hoje.'},
{q:'O que é o Legado?',k:['legado','plataforma','sistema','app'],a:'É a plataforma exclusiva da Evyan que reúne investimentos, metas, proteção e sucessão numa visão só. É nela que testamos cenários durante as reuniões e acompanhamos a evolução do plano. Você pode ter um gostinho na seção Legado aqui da página.'},
{q:'Onde fica o escritório?',k:['onde fica','endereço','endereco','escritório','escritorio','localização','galleria','campinas'],a:'A Evyan fica na Av. Bailarina Selma Parada, 201 — Bloco 3, Sala 303, Galleria Office Park, em Campinas (SP). Também atendo online. <a href="https://maps.google.com/?q=Av.+Bailarina+Selma+Parada,+201,+Campinas+SP" target="_blank" rel="noopener">Ver no mapa</a>'},
{q:'Falar com o João',k:['falar','contato','whatsapp','telefone','ligar','humano','pessoa','joão','joao'],a:'Claro! Você pode falar diretamente comigo pelo WhatsApp (19) 98256-3476 ou pelo e-mail joao.palma@evyaninvest.com.br.',wa:true}
];
var $=function(i){return document.getElementById(i)},box=$('jvbot'),fab=$('jvbFab'),panel=$('jvbPanel'),msgs=$('jvbMsgs'),chips=$('jvbChips'),form=$('jvbForm'),inp=$('jvbIn'),teaser=$('jvbTeaser'),started=false;
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function add(html,who){var d=document.createElement('div');d.className='jvb-m '+who;d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function botSay(html,cb){var t=add('<i></i><i></i><i></i>','bot jvb-typing');setTimeout(function(){t.remove();add(html,'bot');cb&&cb()},Math.min(1400,500+html.length*4))}
function renderChips(){chips.innerHTML='';KB.forEach(function(it){var b=document.createElement('button');b.type='button';b.textContent=it.q;b.onclick=function(){ask(it.q,it)};chips.appendChild(b)})}
function find(text){var n=norm(text),best=null,score=0;KB.forEach(function(it){var sc=0;it.k.forEach(function(k){if(n.indexOf(norm(k))>-1)sc+=k.length});if(norm(it.q)===n)sc+=100;if(sc>score){score=sc;best=it}});return score?best:null}
function ask(text,it){add(text.replace(/</g,'&lt;'),'me');it=it||find(text);
 if(it)botSay(it.a+(it.wa?waBtn:''));
 else botSay('Boa pergunta! Essa eu prefiro responder pessoalmente, com calma e considerando o seu caso.'+waBtn)}
function open(){box.classList.add('open');panel.hidden=false;fab.setAttribute('aria-expanded','true');teaser.classList.remove('show');try{sessionStorage.setItem('jvb','1')}catch(e){}
 if(!started){started=true;botSay('Olá! 👋 Sou o assistente do João Victor. Escolha uma das dúvidas mais comuns abaixo ou escreva a sua.',renderChips)}setTimeout(function(){inp.focus()},300)}
function close(){box.classList.remove('open');panel.hidden=true;fab.setAttribute('aria-expanded','false')}
fab.onclick=function(){panel.hidden?open():close()};$('jvbClose').onclick=close;teaser.onclick=open;
form.onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value='';ask(v)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close()});
var seen=false;try{seen=sessionStorage.getItem('jvb')}catch(e){}
if(!seen)setTimeout(function(){if(panel.hidden)teaser.classList.add('show');setTimeout(function(){teaser.classList.remove('show')},9000)},7000);
})();
;

(function(){
var vids=[].slice.call(document.querySelectorAll('video'));
vids.forEach(function(v){v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.removeAttribute('controls');v.disablePictureInPicture=true;
  if(v.getAttribute('preload')!=='auto')v.setAttribute('preload','auto');});
function vis(v){var r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
function tryPlay(v){if(!v.paused)return;var p=v.play();if(p&&p.catch)p.catch(function(){})}
function kick(){vids.forEach(function(v){if(vis(v))tryPlay(v)})}
vids.forEach(function(v){v.addEventListener('canplay',function(){if(vis(v))tryPlay(v)});v.addEventListener('loadeddata',function(){if(vis(v))tryPlay(v)})});
/* modo economia de energia / bloqueio de autoplay: o primeiro toque ou rolagem libera o vídeo */
['touchstart','pointerdown','scroll','click'].forEach(function(ev){window.addEventListener(ev,kick,{passive:true})});
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
setTimeout(kick,400);setTimeout(kick,1500);
})();
;

(function(){var g=document.getElementById('nwGrid');if(!g)return;
var M=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function e(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
fetch('noticias.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
 if(d&&d.itens)d.itens=d.itens.filter(function(i){return /^https:\/\/oespecialista\.safra\.com\.br\//.test(String(i.link||''))});
 if(!d||!d.itens||d.itens.length<3)return; // mantém os cards estáticos
 g.innerHTML=d.itens.map(function(i){var t=new Date(i.data),dd=('0'+t.getDate()).slice(-2)+' '+M[t.getMonth()]+' '+t.getFullYear();
  var tag=i.tema?'<span class="nw-tag hot"><i></i>Em alta · '+e(i.tema)+'</span>':'<span class="nw-tag">Destaque Safra</span>';
  return '<a class="nw-card" href="'+e(i.link)+'" target="_blank" rel="noopener"><span class="nw-top">'+tag+'<span class="nw-date">'+dd+'</span></span>'+(i.analise?'<span class="nw-an">Análise Safra</span>':'')+'<h3>'+e(i.titulo)+'</h3><span class="nw-go">Ler no O Especialista <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>'}).join('');
 var u=new Date(d.atualizado);document.getElementById('nwUpd').textContent='Atualizado em '+('0'+u.getDate()).slice(-2)+'/'+('0'+(u.getMonth()+1)).slice(-2)+' às '+('0'+u.getHours()).slice(-2)+'h'+('0'+u.getMinutes()).slice(-2);
}).catch(function(){});})();
;

/* ==========================================================================
   FX MOTION ENGINE — Linguagem: Cinema Elegante para Finanças (Escuro)
   Motor automático por papel de DOM, 100% prefixado com "fx-", zero conflito.
   ========================================================================== */
const FX_CONFIG = {
  intensidade: 'cinematográfica', // 'suave' | 'média' | 'cinematográfica'
  velocidade: 1,                  // multiplicador (0.8 mais rápido, 1 padrão, 1.25 mais lento)
  grupos: {
    abertura: true,       // cortina letterbox (<= 1,15s, não bloqueante) + coreografia do topo
    rolagem: true,        // revelações tipadas, máscaras, linhas e texto palavra a palavra
    barraProgresso: false, // removida para layout limpo
    parallax: true,        // profundidade suave em mídia/molduras (pausado fora da tela)
    menu: true,            // indicador deslizante e destaque da seção atual no menu
    mouse: false,           // tilt 3D sutil nos cards, spotlight e botões magnéticos
    cliqueEFoco: true,     // ripple no clique, foco luminoso e feedback de formulários
    componentes: true,     // accordion WAAPI, diálogos abrir/fechar, abas, tooltips e KPIs
    ambiente: false        // vinheta e halo desativados para visual limpo
  }
};

(function () {
  'use strict';

  const root = document.documentElement;

  const normKey = String(FX_CONFIG.intensidade || 'cinematográfica')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const PRESETS = {
    suave: {
      tiltMax: 2.2,
      magMax: 3.5,
      parallaxMax: 10,
      heroMouseParallax: 4,
      travel: 12,
      spotAlpha: 0.035,
      spotGold: 0,
      stagger: 65,
      curtainMs: 740
    },
    media: {
      tiltMax: 3.3,
      magMax: 5,
      parallaxMax: 16,
      heroMouseParallax: 6,
      travel: 16,
      spotAlpha: 0.045,
      spotGold: 0,
      stagger: 80,
      curtainMs: 860
    },
    cinematografica: {
      tiltMax: 4.5,
      magMax: 6.5,
      parallaxMax: 22,
      heroMouseParallax: 8,
      travel: 20,
      spotAlpha: 0.055,
      spotGold: 0,
      stagger: 95,
      curtainMs: 960
    }
  };

  const preset = PRESETS[normKey] || PRESETS.cinematografica;
  const speed = Math.max(0.4, Math.min(2, Number(FX_CONFIG.velocidade) || 1));
  const groups = FX_CONFIG.grupos || {};

  // Aplica tokens de intensidade, velocidade e grupos ativos no :root
  root.style.setProperty('--fx-speed', String(speed));
  root.style.setProperty('--fx-travel', preset.travel + 'px');
  root.style.setProperty('--fx-spot-alpha', String(preset.spotAlpha));
  root.style.setProperty('--fx-spot-gold', String(preset.spotGold));
  root.setAttribute('data-fx-intensity', normKey);
  root.setAttribute('data-fx-scroll', groups.rolagem ? 'on' : 'off');
  root.setAttribute('data-fx-mouse', groups.mouse ? 'on' : 'off');
  root.setAttribute('data-fx-click', groups.cliqueEFoco ? 'on' : 'off');
  root.setAttribute('data-fx-comp', groups.componentes ? 'on' : 'off');
  root.setAttribute('data-fx-ambient', groups.ambiente ? 'on' : 'off');
  root.setAttribute('data-fx-menu', groups.menu ? 'on' : 'off');

  const mqFineHover = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  const hasFineHover = () => Boolean(mqFineHover && mqFineHover.matches);
  const sysPrefersReduce = () => false;
  const canWAAPI = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';

  const motionOn = true;
  const isMotionOn = () => true;
  root.setAttribute('data-fx-motion', 'on');

  const activeWAAPI = new Set();
  function trackAnim(anim) {
    if (!anim) return null;
    activeWAAPI.add(anim);
    const cleanup = () => activeWAAPI.delete(anim);
    anim.addEventListener('finish', cleanup, { once: true });
    anim.addEventListener('cancel', cleanup, { once: true });
    return anim;
  }

  const parallaxItems = [];
  const visibleParallax = new Set();
  const wordBlocks = [];
  const visibleWordBlocks = new Set();
  const revealTargets = [];
  const surfaceCards = [];
  const magneticButtons = [];
  const numberTargets = [];
  let heroPhotoEl = null;
  let navController = null;
  let navigateToSection = null;
  let legadoSyncIndicator = null;
  let lastClickOrigin = null;

  document.addEventListener('pointerdown', (ev) => {
    const t = ev.target && ev.target.closest ? ev.target.closest('a, button, summary, [tabindex]') : null;
    if (t) lastClickOrigin = t.getBoundingClientRect();
  }, { passive: true, capture: true });

  /* ========================================================================
     1. ESTADO FIXO DE ANIMAÇÕES (sempre ligadas, sem botão nem aviso)
     ======================================================================== */
  function syncVideos(playAllowed) {
    const videos = document.querySelectorAll('video');
    const vh = window.innerHeight || 800;
    videos.forEach((v) => {
      if (!playAllowed) {
        try { v.pause(); } catch (e) {}
      } else {
        const r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          try {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (e) {}
        }
      }
    });
  }

  function syncHeaderLayout() {
    const hdr = document.querySelector('header');
    if (!hdr) return;
    const hr = hdr.getBoundingClientRect();
    if (hr.height > 20) root.style.setProperty('--fx-hdr-h', Math.round(hr.height) + 'px');
    if (navController) navController.sync();
  }

  function buildAccessibilityUI() {
    root.setAttribute('data-fx-motion', 'on');
    syncHeaderLayout();
  }

  /* ========================================================================
     2. SCANNER AUTOMÁTICO DE DOM POR PAPEL
     ======================================================================== */
  function isInsideProtectedUI(el) {
    return Boolean(el.closest('.fx-curtain, .fx-tooltip, .fx-pieces-readout, .fx-phone-banner, .fx-lg-tabs, .fx-lg-view, .lg-app, .pieces'));
  }

  function hasBackdropFilter(el) {
    const cs = getComputedStyle(el);
    const bf = cs.backdropFilter || cs.webkitBackdropFilter || '';
    return Boolean(bf && bf !== 'none');
  }

  function scanDOM() {
    const header = document.querySelector('header');
    const nav = document.querySelector('header nav, nav');
    const h1 = document.querySelector('h1');
    const hero = (h1 && h1.closest('section')) || document.querySelector('section');
    const footer = document.querySelector('footer');

    if (header) header.classList.add('fx-hdr');

    // A) Eyebrows (rótulos pequenos acima de títulos)
    const eyebrowSet = new Set(Array.from(document.querySelectorAll('.eyebrow, [class*="eyebrow"], [class*="kicker"]')));
    document.querySelectorAll('section p, main p').forEach((p) => {
      if (eyebrowSet.has(p) || isInsideProtectedUI(p) || p.closest('.card, footer, .jvb')) return;
      const next = p.nextElementSibling;
      if (next && /^H[1-3]$/.test(next.tagName)) {
        const cs = getComputedStyle(p);
        const isSmallUpper = cs.textTransform === 'uppercase' && parseFloat(cs.fontSize) <= 14 && parseFloat(cs.borderTopWidth) === 0;
        if (isSmallUpper) eyebrowSet.add(p);
      }
    });
    eyebrowSet.forEach((el) => {
      if (isInsideProtectedUI(el)) return;
      el.classList.add('fx-eyebrow');
      const align = getComputedStyle(el).textAlign;
      if (align === 'center') el.classList.add('fx-eyebrow-center');
      if (!hero || !hero.contains(el)) {
        markReveal(el, 'eyebrow', 0);
      }
    });

    // B) Títulos principais de seção (máscara clip-path)
    const headings = Array.from(document.querySelectorAll('h2, section h3')).filter((el) => {
      if (isInsideProtectedUI(el)) return false;
      if (hero && hero.contains(el)) return false;
      if (el.closest('.card, footer, .jvb, .lg-app')) return false;
      return true;
    });
    headings.forEach((el) => markReveal(el, 'mask', 60));

    // C) Leads / parágrafos introdutórios de seção
    const leadSet = new Set(Array.from(document.querySelectorAll('.lead')));
    document.querySelectorAll('section h2 + p, main h2 + p').forEach((p) => {
      if (!p.classList.contains('eyebrow') && !p.classList.contains('fx-eyebrow')) leadSet.add(p);
    });
    leadSet.forEach((el) => {
      if (isInsideProtectedUI(el)) return;
      if (hero && hero.contains(el)) return;
      if (el.closest('.card, footer, .jvb')) return;
      markReveal(el, 'text', 130);
    });

    // D) Cards de superfície e grades/fileiras de irmãos repetidos (grid e flex)
    const detectedSurfaceCards = new Set();
    document.querySelectorAll('.card').forEach((card) => {
      if (isInsideProtectedUI(card) || card.closest('.jvb, footer')) return;
      detectedSurfaceCards.add(card);
    });

    document.querySelectorAll('section, main').forEach((sec) => {
      if (hero && sec === hero) return;
      sec.querySelectorAll('div, ul').forEach((container) => {
        if (isInsideProtectedUI(container) || container.closest('.jvb, footer, .lg-app, .faq, .opts, .chips')) return;
        const kids = Array.from(container.children).filter((k) => k.nodeType === 1 && !k.matches('script, style, svg'));
        if (kids.length < 2 || kids.length > 12) return;
        const cs = getComputedStyle(container);
        const isGridOrFlex = cs.display === 'grid' || cs.display === 'inline-grid' || cs.display === 'flex';
        if (!isGridOrFlex) return;
        if (cs.display === 'flex' && kids.length < 3) return;
        const firstTag = kids[0].tagName;
        const uniform = kids.every((k) => k.tagName === firstTag && !k.matches('input, button, p, a, span'));
        if (!uniform) return;
        if (kids.some((k) => k.classList.contains('card') || k.querySelector('h3, .eyebrow, svg, img'))) {
          kids.forEach((kid, idx) => {
            if (kid.classList.contains('card')) {
              detectedSurfaceCards.add(kid);
            } else if (!kid.closest('.diag') && !kid.classList.contains('diag-card')) {
              markReveal(kid, 'card', Math.min(idx, 5) * preset.stagger);
              if (kid.querySelector('svg')) kid.classList.add('fx-icon-host');
            }
          });
        }
      });
    });

    detectedSurfaceCards.forEach((card) => {
      card.classList.add('fx-card');
      const parent = card.parentElement;
      if (parent && !parent.classList.contains('fx-tilt-stage')) {
        // Nunca aplicar perspective em ancestral de cards com backdrop-filter (cria backdrop root e quebra blur)
        const hasGlassChild = Array.from(parent.children).some((c) => c.classList.contains('card') && hasBackdropFilter(c));
        if (!hasGlassChild) {
          parent.classList.add('fx-tilt-stage');
        }
      }
      const siblings = parent ? Array.from(parent.children).filter((c) => c.classList.contains('card')) : [card];
      const idx = Math.max(0, siblings.indexOf(card));
      markReveal(card, 'card', Math.min(idx, 5) * preset.stagger);
      if (card.querySelector('svg') && !card.classList.contains('flipc')) {
        card.classList.add('fx-icon-host');
      }
      surfaceCards.push(card);
    });

    // E) Molduras de mídia, fotos avulsas e mockups interativos
    const mediaCandidates = Array.from(document.querySelectorAll('figure, .phone')).filter((el) => {
      if (isInsideProtectedUI(el) || el.closest('footer, .jvb')) return false;
      return true;
    });
    mediaCandidates.forEach((el) => {
      const hasInteractiveApp = Boolean(el.querySelector('.lg-app, input, button, .screen'));
      const hasHeroPhoto = Boolean(hero && hero.contains(el));
      const hasImg = Boolean(el.querySelector('img')) && !hasInteractiveApp;

      if (hasImg) el.classList.add('fx-media-frame');
      if (!hasHeroPhoto) {
        // Mockups com sombra externa ampla (.phone, #legado figure) usam revelação sem clip-path
        markReveal(el, hasInteractiveApp ? 'mockup' : 'media', 90);
      }
      if (groups.parallax && (hasHeroPhoto || el.classList.contains('phone') || el.matches('#legado figure'))) {
        el.classList.add('fx-parallax');
        parallaxItems.push({
          el,
          factor: hasHeroPhoto ? 0.55 : (el.classList.contains('phone') ? 0.85 : 0.45),
          max: preset.parallaxMax
        });
      }
    });

    // Imagens soltas fora de <figure> (funciona em qualquer site)
    document.querySelectorAll('section img, main img').forEach((img) => {
      if (isInsideProtectedUI(img) || img.closest('figure, header, footer, .jvb, .card, .lg-app, .lockup')) return;
      img.classList.add('fx-img-zoom');
      if (!hero || !hero.contains(img)) {
        markReveal(img, 'media', 90);
      }
    });

    // Moldura preview do diagnóstico (sem overflow:hidden para preservar .dc-lock)
    const diagCard = document.querySelector('.diag-card');
    if (diagCard && groups.parallax) {
      diagCard.classList.add('fx-parallax');
      parallaxItems.push({ el: diagCard, factor: 0.65, max: Math.round(preset.parallaxMax * 0.75) });
    }

    // F) Botões e pílulas interativas
    const buttons = Array.from(document.querySelectorAll('.btn, button, input[type="submit"]')).filter((el) => {
      if (el.classList.contains('jvb-fab') || el.classList.contains('jvb-close')) return false;
      return true;
    });
    buttons.forEach((btn) => {
      btn.classList.add('fx-btn');
      if (btn.classList.contains('btn')) {
        magneticButtons.push(btn);
      }
    });

    // G) Links de texto fora da navegação principal (evita sublinhado quebrado em links inline que dobram linha)
    const links = Array.from(document.querySelectorAll('a[href]:not(.btn)')).filter((a) => {
      if (nav && nav.contains(a)) return false;
      if (a.classList.contains('wa')) return false;
      if (header && header.contains(a) && a.querySelectorAll('span').length >= 2) return false;
      if (!a.textContent || !a.textContent.trim()) return false;
      return true;
    });
    links.forEach((a) => {
      const txt = a.textContent.trim();
      const hasBreak = Boolean(a.querySelector('br'));
      const parentP = a.closest('p, li');
      const isInlineInProse = Boolean(
        parentP &&
        parentP.textContent.trim().length > txt.length + 12 &&
        !a.closest('#contato')
      );
      const isMultiRect = a.getClientRects && a.getClientRects().length > 1;
      const isShortSingleLine = !hasBreak && !isInlineInProse && !isMultiRect && txt.length <= 34;
      a.classList.add(isShortSingleLine ? 'fx-link' : 'fx-link-wrap');
      if (a.querySelector('svg')) a.classList.add('fx-icon-host');
    });

    // H) Ícones SVG e badges (evita dupla rotação em .flipc .ic que já anima no CSS original)
    document.querySelectorAll('#legado .grid svg, #contato svg, .diag-list li i').forEach((ic) => {
      ic.classList.add('fx-icon');
      const host = ic.closest('.fx-icon-host, .card, a, li') || ic.parentElement;
      if (host) host.classList.add('fx-icon-host');
    });

    // I) Itens de lista (exceto .ask li que já possui animação própria .ask.done)
    document.querySelectorAll('ul > li, ol > li').forEach((li) => {
      if (isInsideProtectedUI(li) || li.closest('.ask, .jvb, footer')) return;
      const idx = Array.prototype.indexOf.call(li.parentElement.children, li);
      li.classList.add('fx-list-hover');
      if (!hero || !hero.contains(li)) {
        markReveal(li, 'list-item', Math.min(idx, 6) * 75);
      }
    });

    // J) Linhas divisórias que se desenham (somente quando rolagem está ativa)
    if (groups.rolagem) {
      document.querySelectorAll('.ctx-sub').forEach((el) => {
        el.classList.add('fx-line-h');
        markReveal(el, 'line', 40);
      });
      document.querySelectorAll('.lk-sep').forEach((el) => {
        el.classList.add('fx-line-v');
        markReveal(el, 'line', 80);
      });
      document.querySelectorAll('hr').forEach((hr) => {
        hr.classList.add('fx-line-v');
        markReveal(hr, 'line', 40);
      });
    }

    // K) Números e contadores
    document.querySelectorAll('.stat .n').forEach((el) => {
      el.classList.add('fx-num-bloom');
      numberTargets.push(el);
    });

    // L) Faixas do rodapé
    if (footer) {
      Array.from(footer.children).forEach((band, idx) => {
        markReveal(band, 'footer-band', Math.min(idx, 4) * 90);
      });
    }

    return { header, nav, hero, h1, footer };
  }

  function markReveal(el, type, delayMs) {
    if (!groups.rolagem || !el || el.hasAttribute('data-fx-reveal')) return;
    el.setAttribute('data-fx-reveal', type);
    if (delayMs) el.style.setProperty('--fx-delay', delayMs + 'ms');
    revealTargets.push(el);
  }

  /* ========================================================================
     3. ABERTURA CINEMATOGRÁFICA (cortina <= 1,15s, pointer-events:none + topo)
     ======================================================================== */
  function initOpening(refs) {
    if (refs.hero && groups.mouse) {
      const heroPhoto = refs.hero.querySelector('figure');
      if (heroPhoto) {
        heroPhotoEl = heroPhoto;
        if (heroPhoto.parentElement) heroPhoto.parentElement.classList.add('fx-tilt-stage');
        let rafHero = 0;
        let tx = 0;
        let ty = 0;
        refs.hero.addEventListener('pointermove', (ev) => {
          if (!isMotionOn() || !hasFineHover()) return;
          const r = refs.hero.getBoundingClientRect();
          const nx = ((ev.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
          const ny = ((ev.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
          tx = -(nx * preset.heroMouseParallax);
          ty = -(ny * preset.heroMouseParallax * 0.7);
          if (!rafHero) {
            rafHero = requestAnimationFrame(() => {
              rafHero = 0;
              if (!isMotionOn()) return;
              heroPhoto.style.rotate = (ty * -0.18).toFixed(2) + ' ' + (tx * 0.22).toFixed(2) + ' 0 ' + (Math.hypot(tx, ty) * 0.24).toFixed(2) + 'deg';
            });
          }
        }, { passive: true });
        refs.hero.addEventListener('pointerleave', () => {
          heroPhoto.style.rotate = '0 0 1 0deg';
        });
      }
    }

    const capSpeed = Math.min(speed, 1.15);
    const existingCurtain = document.getElementById('fx-curtain');

    if (!groups.abertura || !isMotionOn() || (window.scrollY || 0) > 150) {
      if (existingCurtain && existingCurtain.parentNode) {
        existingCurtain.parentNode.removeChild(existingCurtain);
      }
      root.classList.add('fx-go', 'fx-open-done');
      return;
    }

    const curtain = existingCurtain || document.createElement('div');
    if (!existingCurtain) {
      curtain.className = 'fx-curtain';
      curtain.id = 'fx-curtain';
      curtain.setAttribute('aria-hidden', 'true');
      curtain.innerHTML =
        '<div class="fx-curtain-bar fx-curtain-top"></div>' +
        '<div class="fx-curtain-bar fx-curtain-bot"></div>' +
        '<div class="fx-curtain-line"></div>';
      document.body.insertBefore(curtain, document.body.firstChild);
    }

    const topBar = curtain.querySelector('.fx-curtain-top');
    const removeCurtain = () => {
      if (curtain.parentNode) curtain.parentNode.removeChild(curtain);
    };

    if (topBar) {
      topBar.addEventListener('transitionend', (ev) => {
        if (ev.propertyName === 'translate') removeCurtain();
      }, { once: true });
    }

    setTimeout(() => {
      root.classList.add('fx-go');
    }, Math.round(220 * capSpeed));

    setTimeout(removeCurtain, Math.round(1500 * capSpeed));

    setTimeout(() => {
      if (navController) navController.sync();
    }, Math.round(950 * capSpeed));

    setTimeout(() => {
      root.classList.add('fx-open-done');
      if (navController) navController.sync();
    }, Math.round(2350 * capSpeed));
  }

  /* ========================================================================
     5. MENU COM INDICADOR DESLIZANTE (leitura/escrita separadas, suporta wrap)
     ======================================================================== */
  function initNav(nav) {
    if (!groups.menu || !nav) return;
    const sobreLink = nav.querySelector('a[href="#topo"]');
    if (sobreLink && nav.firstElementChild !== sobreLink) {
      nav.insertBefore(sobreLink, nav.firstElementChild);
    }
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;

    nav.classList.add('fx-nav');
    const ind = document.createElement('span');
    ind.className = 'fx-nav-ind';
    ind.setAttribute('aria-hidden', 'true');
    nav.appendChild(ind);

    const pairs = links
      .map((a) => {
        const id = a.getAttribute('href').slice(1);
        const target = id ? document.getElementById(id) : null;
        return { link: a, id, target };
      })
      .filter((p) => p.target);

    let activeLink = null;
    let hoveredLink = null;
    let pinnedLink = null;
    let pinTimer = 0;
    let scrollAnimId = 0;
    let activeArriveAnims = [];
    let activeTraceEl = null;
    let stopScroll = null;

    function measureLink(linkEl) {
      if (!linkEl || nav.offsetParent === null) return null;
      const navRect = nav.getBoundingClientRect();
      const linkRect = linkEl.getBoundingClientRect();
      return {
        x: linkRect.left - navRect.left,
        y: linkRect.bottom - navRect.top + 2,
        w: linkRect.width
      };
    }

    function applyIndicator(geom) {
      if (!geom) {
        ind.classList.remove('fx-ind-show');
        return;
      }
      ind.style.translate = geom.x.toFixed(1) + 'px ' + geom.y.toFixed(1) + 'px';
      ind.style.scale = (Math.max(1, geom.w) / 100).toFixed(4) + ' 1';
      ind.classList.add('fx-ind-show');
    }

    function clearArrivalFX() {
      activeArriveAnims.forEach((anim) => {
        try { anim.cancel(); } catch (e) {}
      });
      activeArriveAnims = [];
      if (activeTraceEl && activeTraceEl.parentNode) {
        activeTraceEl.parentNode.removeChild(activeTraceEl);
      }
      activeTraceEl = null;
    }

    function playArrival(target) {
      if (!target) return;
      clearArrivalFX();

      // Garante conteúdo 100% revelado no destino antes da animação de chegada
      target.querySelectorAll('[data-fx-reveal]').forEach((el) => {
        revealElement(el);
        el.classList.add('fx-settled');
      });
      target.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      const diagBox = target.matches('.diag') ? target : target.querySelector('.diag');
      if (diagBox) diagBox.classList.add('on');

      if (!canWAAPI) return;

      const isTopo = target.id === 'topo';
      const nodes = [];
      const seen = new Set();
      const pushNode = (el) => {
        if (!el || seen.has(el)) return;
        seen.add(el);
        nodes.push(el);
      };

      if (isTopo) {
        pushNode(target.querySelector('.eyebrow'));
        pushNode(target.querySelector('h1'));
        pushNode(target.querySelector('.lead'));
        pushNode(target.querySelector('.creds'));
        pushNode(target.querySelector('.hphoto'));
      } else {
        pushNode(target.querySelector('.eyebrow, .wrap > div:first-child > p:first-child'));
        pushNode(target.querySelector('h2, .h2, .diag h3'));
        pushNode(target.querySelector('.at-head .lead, .wrap > div:first-child > .lead, .diag-list'));
        pushNode(target.querySelector('.at-tag'));
        pushNode(target.querySelector('.mt-bar, figure, .diag-card'));
        Array.from(target.querySelectorAll('.grid > .card, .grid3 > .card, .mt > .card, #contato .wrap > div'))
          .slice(0, 6)
          .forEach(pushNode);
      }

      nodes.forEach((el, idx) => {
        const anim = trackAnim(el.animate(
          isTopo
            ? [
                { opacity: 0.58, translate: '0 14px' },
                { opacity: 1, translate: '0 0' }
              ]
            : [
                { opacity: 0.24, translate: '0 22px' },
                { opacity: 1, translate: '0 0' }
              ],
          {
            duration: Math.round((isTopo ? 480 : 620) * Math.min(speed, 1.1)),
            delay: idx * (isTopo ? 45 : 55),
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
          }
        ));
        if (anim) activeArriveAnims.push(anim);
      });

      const wrap = target.querySelector('.wrap');
      if (wrap && !isTopo) {
        wrap.classList.add('fx-arrive-wrap');
        const trace = document.createElement('span');
        trace.className = 'fx-sec-trace';
        trace.setAttribute('aria-hidden', 'true');
        wrap.insertBefore(trace, wrap.firstChild);
        activeTraceEl = trace;
        const traceAnim = trackAnim(trace.animate(
          [
            { scale: '0 1', opacity: 0 },
            { scale: '1 1', opacity: 0.92, offset: 0.42 },
            { scale: '1 1', opacity: 0 }
          ],
          {
            duration: Math.round(920 * Math.min(speed, 1.1)),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
          }
        ));
        if (traceAnim) {
          activeArriveAnims.push(traceAnim);
          const rmTrace = () => {
            if (trace.parentNode) trace.parentNode.removeChild(trace);
            if (activeTraceEl === trace) activeTraceEl = null;
          };
          traceAnim.addEventListener('finish', rmTrace, { once: true });
          traceAnim.addEventListener('cancel', rmTrace, { once: true });
        }
      }
    }

    function scrollToSection(target, sourceLink) {
      if (!target) return;
      if (stopScroll) stopScroll(false);
      clearTimeout(pinTimer);

      const navMatch = pairs.find((p) => p.target === target);
      const targetNavLink = (sourceLink && nav.contains(sourceLink))
        ? sourceLink
        : (navMatch ? navMatch.link : null);

      if (targetNavLink) {
        pinnedLink = targetNavLink;
        links.forEach((a) => a.classList.toggle('fx-nav-active', a === targetNavLink));
        activeLink = targetNavLink;
        applyIndicator(measureLink(targetNavLink));
        if (canWAAPI) {
          trackAnim(targetNavLink.animate(
            [
              { scale: '1' },
              { scale: '0.92', offset: 0.28 },
              { scale: '1.05', offset: 0.65 },
              { scale: '1' }
            ],
            {
              duration: Math.round(360 * Math.min(speed, 1.1)),
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
            }
          ));
        }
      }

      if (target.id && window.history && typeof window.history.pushState === 'function') {
        try {
          window.history.pushState(null, '', '#' + target.id);
        } catch (e) {}
      }

      const startY = window.scrollY || 0;
      const hdr = document.getElementById('hdr');
      const hdrH = hdr ? hdr.getBoundingClientRect().height : 76;
      const offset = Math.max(82, Math.round(hdrH) + 8);
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const targetY = target.id === 'topo'
        ? 0
        : Math.max(0, Math.min(maxScroll, Math.round(startY + target.getBoundingClientRect().top - offset)));
      const diff = targetY - startY;

      const finishPin = (delayMs) => {
        clearTimeout(pinTimer);
        pinTimer = setTimeout(() => {
          pinnedLink = null;
          if (navController) navController.sync();
        }, delayMs);
      };

      if (Math.abs(diff) < 28) {
        try {
          window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
        } catch (e) {
          window.scrollTo(0, targetY);
        }
        playArrival(target);
        finishPin(260);
        scheduleScrollUpdate();
        return;
      }

      if (window.matchMedia && window.matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)').matches) {
        /* Celular: rolagem nativa do navegador (fluida no iPhone) e sem puxar o conteudo na chegada */
        let settled = false;
        const settle = () => {
          if (settled) return;
          settled = true;
          window.removeEventListener('scrollend', settle);
          const nowY = window.scrollY || 0;
          const fixY = target.id === 'topo' ? 0 : Math.max(0, Math.round(nowY + target.getBoundingClientRect().top - offset));
          if (Math.abs(fixY - nowY) > 3) {
            try { window.scrollTo({ top: fixY, left: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, fixY); }
          }
          finishPin(420);
          scheduleScrollUpdate();
        };
        stopScroll = () => {};
        window.addEventListener('scrollend', settle, { once: true });
        setTimeout(settle, 1500);
        try { window.scrollTo({ top: targetY, left: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, targetY); settle(); }
        return;
      }

      const duration = Math.round(Math.min(1080, Math.max(620, 520 + Math.abs(diff) * 0.14)) * Math.min(speed, 1.1));
      let arrivePlayed = false;
      root.classList.add('fx-scrolling');

      const cleanupListeners = () => {
        window.removeEventListener('wheel', onInterrupt);
        window.removeEventListener('touchmove', onInterrupt);
        window.removeEventListener('keydown', onKeyInterrupt);
      };

      stopScroll = (releasePin) => {
        if (scrollAnimId) {
          cancelAnimationFrame(scrollAnimId);
          scrollAnimId = 0;
        }
        root.classList.remove('fx-scrolling');
        cleanupListeners();
        if (releasePin) {
          clearTimeout(pinTimer);
          pinnedLink = null;
          scheduleScrollUpdate();
        }
      };

      function onInterrupt() {
        stopScroll(true);
      }

      function onKeyInterrupt(ev) {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].indexOf(ev.key) !== -1) {
          stopScroll(true);
        }
      }

      window.addEventListener('wheel', onInterrupt, { passive: true });
      window.addEventListener('touchmove', onInterrupt, { passive: true });
      window.addEventListener('keydown', onKeyInterrupt, { passive: true });

      const t0 = performance.now();
      function tick(now) {
        if (!scrollAnimId) return;
        const p = Math.min(1, (now - t0) / duration);
        const eased = p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2;
        const nextY = Math.round(startY + diff * eased);
        try {
          window.scrollTo({ top: nextY, left: 0, behavior: 'instant' });
        } catch (e) {
          window.scrollTo(0, nextY);
        }

        if (!arrivePlayed && p >= 0.72) {
          arrivePlayed = true;
          playArrival(target);
        }

        if (p < 1) {
          scrollAnimId = requestAnimationFrame(tick);
        } else {
          scrollAnimId = 0;
          root.classList.remove('fx-scrolling');
          cleanupListeners();
          try {
            window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
          } catch (e) {
            window.scrollTo(0, targetY);
          }
          if (!arrivePlayed) {
            arrivePlayed = true;
            playArrival(target);
          }
          finishPin(200);
          scheduleScrollUpdate();
        }
      }

      scrollAnimId = requestAnimationFrame(tick);
    }

    navigateToSection = scrollToSection;

    document.addEventListener('click', (ev) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      const link = ev.target && ev.target.closest ? ev.target.closest('#hdr a[href^="#"], #topo a[href^="#"], .cta-night a[href^="#"], #contato a[href^="#"]') : null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      ev.preventDefault();
      scrollToSection(target, link);
    });

    links.forEach((a) => {
      a.addEventListener('pointerenter', () => {
        if (!hasFineHover()) return;
        hoveredLink = a;
        applyIndicator(measureLink(a));
      });
      a.addEventListener('focus', () => {
        hoveredLink = a;
        applyIndicator(measureLink(a));
      });
      a.addEventListener('blur', () => {
        if (hoveredLink === a) hoveredLink = null;
        applyIndicator(measureLink(pinnedLink || activeLink));
      });
    });

    nav.addEventListener('pointerleave', () => {
      hoveredLink = null;
      applyIndicator(measureLink(pinnedLink || activeLink));
    });

    function readScrollState(vh, scrollY, scrollH) {
      if (!pairs.length) return null;
      if (pinnedLink) {
        return { chosen: pinnedLink, geom: measureLink(hoveredLink || pinnedLink) };
      }
      const nearBottom = scrollY + vh >= scrollH - 120;
      let chosen;
      if (nearBottom) {
        chosen = pairs[pairs.length - 1].link;
      } else {
        const probeY = vh * 0.35;
        const sorted = pairs
          .map((p) => ({ link: p.link, top: p.target.getBoundingClientRect().top }))
          .sort((a, b) => a.top - b.top);
        chosen = sorted[0].link;
        for (let i = 0; i < sorted.length; i++) {
          if (sorted[i].top <= probeY) chosen = sorted[i].link;
        }
      }
      const targetForInd = hoveredLink || chosen;
      return { chosen, geom: measureLink(targetForInd) };
    }

    function writeScrollState(state) {
      if (!state) return;
      if (activeLink !== state.chosen) {
        links.forEach((a) => a.classList.toggle('fx-nav-active', a === state.chosen));
        activeLink = state.chosen;
      }
      applyIndicator(state.geom);
    }

    navController = {
      read: readScrollState,
      write: writeScrollState,
      sync: () => {
        const state = readScrollState(window.innerHeight || 800, window.scrollY || 0, document.documentElement.scrollHeight);
        writeScrollState(state);
      }
    };
  }

  /* ========================================================================
     6. REVELAÇÕES NA ROLAGEM (observando o pai para clip-path + liberação settled)
     ======================================================================== */
  function revealElement(el) {
    if (!el || el.classList.contains('fx-vis')) return;
    el.classList.add('fx-vis');
    if (el.classList.contains('rv') && !el.classList.contains('in')) {
      el.classList.add('in');
    }

    const type = el.getAttribute('data-fx-reveal');
    if (type === 'mask' || type === 'media') {
      const settle = () => el.classList.add('fx-settled');
      const onEnd = (ev) => {
        if (ev.target === el && ev.propertyName === 'clip-path') {
          el.removeEventListener('transitionend', onEnd);
          settle();
        }
      };
      el.addEventListener('transitionend', onEnd);
      setTimeout(settle, Math.round(1350 * speed));
    }

    const num = el.querySelector && el.querySelector('.fx-num-bloom');
    if (num) {
      setTimeout(() => num.classList.add('fx-lit-num'), Math.round(700 * speed));
    }
  }

  function initScrollReveals() {
    if (!groups.rolagem || !revealTargets.length) return;

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach(revealElement);
      return;
    }

    const observedMap = new Map();
    revealTargets.forEach((el) => {
      const type = el.getAttribute('data-fx-reveal');
      const useParent = (type === 'mask' || type === 'media') && el.parentElement;
      const watchNode = useParent ? el.parentElement : el;
      if (!observedMap.has(watchNode)) observedMap.set(watchNode, []);
      observedMap.get(watchNode).push(el);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const list = observedMap.get(entry.target);
          if (list) {
            list.forEach(revealElement);
            observedMap.delete(entry.target);
          }
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -4% 0px' }
    );

    observedMap.forEach((_, node) => io.observe(node));
  }

  /* ========================================================================
     7. TEXTO QUE SE ACENDE PALAVRA POR PALAVRA (zero flicker com #bigq original)
     ======================================================================== */
  function splitIntoWords(el) {
    if (el.querySelector('.w, .fx-w')) return [];
    const words = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim()) textNodes.push(node);
    }
    textNodes.forEach((tn) => {
      const frag = document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const sp = document.createElement('span');
          sp.className = 'fx-w';
          sp.textContent = part;
          frag.appendChild(sp);
          words.push(sp);
        }
      });
      if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
    });
    return words;
  }

  function initWordReveal() {
    if (!groups.rolagem) return;

    const statementSelectors = [
      '#metodo .wrap > p:last-of-type',
      '#paraquem .wrap > div:last-child > p:first-child',
      'blockquote'
    ];
    statementSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.closest('.jvb, footer, .card')) return;
        const words = splitIntoWords(el);
        if (words.length >= 4) {
          wordBlocks.push({ el, words, cls: 'fx-w-lit' });
        }
      });
    });

    // Se OS pediu reduced-motion mas usuário ativa animações, controla #bigq via classe própria fx-w-lit (sem brigar por .lit)
    const bigq = document.getElementById('bigq');
    if (bigq && sysPrefersReduce()) {
      const existingW = Array.from(bigq.querySelectorAll('.w'));
      if (existingW.length) {
        bigq.classList.add('fx-bigq-managed');
        wordBlocks.push({ el: bigq, words: existingW, cls: 'fx-w-lit' });
      }
    }

    if (!wordBlocks.length) return;

    if ('IntersectionObserver' in window) {
      const wio = new IntersectionObserver(
        (entries) => {
          let changed = false;
          entries.forEach((e) => {
            const blk = wordBlocks.find((b) => b.el === e.target);
            if (!blk) return;
            if (e.isIntersecting) {
              visibleWordBlocks.add(blk);
              changed = true;
            } else {
              visibleWordBlocks.delete(blk);
            }
          });
          if (changed) scheduleScrollUpdate();
        },
        { rootMargin: '120px 0px 120px 0px', threshold: 0 }
      );
      wordBlocks.forEach((b) => wio.observe(b.el));
    } else {
      wordBlocks.forEach((b) => visibleWordBlocks.add(b));
    }
  }

  /* ========================================================================
     8. PARALLAX PAUSADO FORA DA TELA
     ======================================================================== */
  function initParallaxObserver() {
    if (!groups.parallax || !parallaxItems.length) return;
    if ('IntersectionObserver' in window) {
      const pio = new IntersectionObserver(
        (entries) => {
          let changed = false;
          entries.forEach((e) => {
            const item = parallaxItems.find((p) => p.el === e.target);
            if (!item) return;
            if (e.isIntersecting) {
              visibleParallax.add(item);
              changed = true;
            } else {
              visibleParallax.delete(item);
            }
          });
          if (changed) scheduleScrollUpdate();
        },
        { rootMargin: '140px 0px 140px 0px', threshold: 0 }
      );
      parallaxItems.forEach((p) => pio.observe(p.el));
    } else {
      parallaxItems.forEach((p) => visibleParallax.add(p));
    }
  }

  /* ========================================================================
     9. CARDS: TILT 3D (rotate individual) + SPOTLIGHT + EQUIVALENTE TOQUE
     ======================================================================== */
  function initCards() {
    if (!surfaceCards.length || !groups.mouse) return;

    surfaceCards.forEach((card) => {
      let cardRaf = 0;
      let lastX = 0;
      let lastY = 0;

      card.addEventListener('pointermove', (ev) => {
        if (!isMotionOn() || !hasFineHover()) return;
        lastX = ev.clientX;
        lastY = ev.clientY;
        if (!cardRaf) {
          cardRaf = requestAnimationFrame(() => {
            cardRaf = 0;
            if (!isMotionOn()) return;
            const r = card.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const px = lastX - r.left;
            const py = lastY - r.top;
            const nx = Math.max(-1, Math.min(1, (px / r.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, (py / r.height) * 2 - 1));

            card.style.setProperty('--fx-mx', px.toFixed(1) + 'px');
            card.style.setProperty('--fx-my', py.toFixed(1) + 'px');

            const rx = -ny * preset.tiltMax;
            const ry = nx * preset.tiltMax;
            const angle = Math.hypot(rx, ry);
            card.classList.add('fx-tilting');
            card.style.rotate = angle > 0.05
              ? rx.toFixed(2) + ' ' + ry.toFixed(2) + ' 0 ' + angle.toFixed(2) + 'deg'
              : '0 0 1 0deg';
          });
        }
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        card.classList.remove('fx-tilting');
        card.style.rotate = '0 0 1 0deg';
      });

      card.addEventListener('pointerdown', (ev) => {
        if (!isMotionOn() || hasFineHover()) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--fx-mx', (ev.clientX - r.left).toFixed(1) + 'px');
        card.style.setProperty('--fx-my', (ev.clientY - r.top).toFixed(1) + 'px');
        if (canWAAPI) {
          trackAnim(card.animate(
            [{ scale: '1' }, { scale: '0.985' }, { scale: '1' }],
            { duration: 280, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)' }
          ));
        }
      }, { passive: true });
    });
  }

  /* ========================================================================
     10. BOTÕES: MAGNÉTICO (translate individual) + RIPPLE VIA WAAPI
     ======================================================================== */
  function spawnRipple(el, ev) {
    if (!isMotionOn() || !canWAAPI || !el) return;
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 1.35;
    const hasCoords = ev && typeof ev.clientX === 'number' && (ev.clientX !== 0 || ev.clientY !== 0);
    const cx = hasCoords ? ev.clientX - r.left : r.width / 2;
    const cy = hasCoords ? ev.clientY - r.top : r.height / 2;

    const rip = document.createElement('span');
    rip.className = 'fx-ripple';
    rip.setAttribute('aria-hidden', 'true');
    rip.style.width = size + 'px';
    rip.style.height = size + 'px';
    rip.style.left = (cx - size / 2) + 'px';
    rip.style.top = (cy - size / 2) + 'px';
    el.appendChild(rip);

    const anim = trackAnim(rip.animate(
      [
        { transform: 'scale(0)', opacity: 0.45 },
        { transform: 'scale(1.6)', opacity: 0 }
      ],
      { duration: Math.round(560 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    ));
    anim.addEventListener('finish', () => rip.remove(), { once: true });
    anim.addEventListener('cancel', () => rip.remove(), { once: true });
  }

  function initButtons() {
    if (groups.mouse) {
      magneticButtons.forEach((btn) => {
        let magRaf = 0;
        let mx = 0;
        let my = 0;

        btn.addEventListener('pointermove', (ev) => {
          if (!isMotionOn() || !hasFineHover()) return;
          const r = btn.getBoundingClientRect();
          const nx = ((ev.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
          const ny = ((ev.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
          mx = nx * preset.magMax;
          my = ny * preset.magMax * 0.75;
          if (!magRaf) {
            magRaf = requestAnimationFrame(() => {
              magRaf = 0;
              if (!isMotionOn()) return;
              btn.classList.add('fx-mag-active');
              btn.style.translate = mx.toFixed(1) + 'px ' + my.toFixed(1) + 'px';
            });
          }
        }, { passive: true });

        btn.addEventListener('pointerleave', () => {
          btn.classList.remove('fx-mag-active');
          btn.style.translate = '0 0';
        });
      });
    }

    if (groups.cliqueEFoco) {
      document.addEventListener('click', (ev) => {
        if (!isMotionOn()) return;
        const btn = ev.target && ev.target.closest ? ev.target.closest('.fx-btn') : null;
        if (btn) spawnRipple(btn, ev);
      });
    }
  }

  /* ========================================================================
     11. FORMULÁRIOS, SLIDERS, PULSO NOS KPIs E CONTADORES GENÉRICOS
     ======================================================================== */
  function initFormsAndNumbers() {
    if (groups.cliqueEFoco) {
      document.querySelectorAll('.ctl, form').forEach((field) => {
        field.classList.add('fx-field');
        field.addEventListener('focusin', () => field.classList.add('fx-field-focus'));
        field.addEventListener('focusout', () => {
          requestAnimationFrame(() => {
            if (!field.contains(document.activeElement)) field.classList.remove('fx-field-focus');
          });
        });
      });

      document.querySelectorAll('form').forEach((f) => {
        f.addEventListener('submit', () => {
          if (!isMotionOn() || !canWAAPI) return;
          const btn = f.querySelector('button, input[type="submit"]');
          if (btn) {
            trackAnim(btn.animate(
              [{ scale: '1' }, { scale: '0.88' }, { scale: '1.08' }, { scale: '1' }],
              { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            ));
          }
          trackAnim(f.animate(
            [
              { boxShadow: '0 0 0 0 rgba(59, 147, 214, 0.35)' },
              { boxShadow: '0 0 0 4px rgba(59, 147, 214, 0)' }
            ],
            { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
        });
      });
    }

    if (groups.componentes && 'MutationObserver' in window) {
      const kpis = ['#kProj', '#kNec', '#kProt']
        .map((sel) => document.querySelector(sel))
        .filter(Boolean);

      kpis.forEach((kp) => {
        let lastText = kp.textContent;
        let lastPulse = 0;
        const mo = new MutationObserver(() => {
          if (!isMotionOn() || !canWAAPI) return;
          if (kp.textContent === lastText || kp.textContent === '—') return;
          lastText = kp.textContent;
          const now = performance.now();
          if (now - lastPulse < 160) return;
          lastPulse = now;
          trackAnim(kp.animate(
            [
              { scale: '1', opacity: 0.82 },
              { scale: '1.055', opacity: 1, offset: 0.4 },
              { scale: '1', opacity: 1 }
            ],
            { duration: Math.round(320 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
        });
        mo.observe(kp, { childList: true, characterData: true, subtree: true });
      });
    }

    if (groups.rolagem && 'IntersectionObserver' in window) {
      const genericNums = Array.from(document.querySelectorAll('[data-fx-count], .stat .n')).filter((el) => {
        if (el.querySelector('.cnt') || el.closest('.lg-app, .phone, footer, .jvb')) return false;
        const m = el.textContent.trim().match(/^([^\d]*)(\d+(?:[.,]\d+)?)([^\d]*)$/);
        return Boolean(m && Number(m[2].replace(',', '.')) > 1);
      });
      if (genericNums.length) {
        const cio = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            cio.unobserve(e.target);
            if (!isMotionOn()) return;
            const el = e.target;
            const m = el.textContent.trim().match(/^([^\d]*)(\d+(?:[.,]\d+)?)([^\d]*)$/);
            if (!m) return;
            const prefix = m[1];
            const raw = m[2];
            const suffix = m[3];
            const decimals = raw.indexOf(',') > -1 ? raw.split(',')[1].length : (raw.indexOf('.') > -1 ? raw.split('.')[1].length : 0);
            const sep = raw.indexOf(',') > -1 ? ',' : '.';
            const target = Number(raw.replace(',', '.'));
            const dur = Math.round(1300 * speed);
            let t0 = 0;
            function step(now) {
              if (!isMotionOn()) { el.textContent = prefix + raw + suffix; return; }
              if (!t0) t0 = now;
              const k = Math.min(1, (now - t0) / dur);
              const val = target * (1 - Math.pow(1 - k, 3));
              el.textContent = prefix + (decimals ? val.toFixed(decimals).replace('.', sep) : String(Math.round(val))) + suffix;
              if (k < 1) requestAnimationFrame(step);
              else el.classList.add('fx-lit-num');
            }
            requestAnimationFrame(step);
          });
        }, { threshold: 0.5 });
        genericNums.forEach((el) => cio.observe(el));
      }
    }
  }

  /* ========================================================================
     12. ACCORDIONS (<details>) VIA WAAPI — INTERROMPÍVEL E SEM CONFLITO
     ======================================================================== */
  function initAccordions() {
    if (!groups.componentes) return;
    const allDetails = Array.from(document.querySelectorAll('details'));
    if (!allDetails.length) return;

    allDetails.forEach((details) => {
      details.classList.add('fx-acc');
      const summary = details.querySelector(':scope > summary');
      const panel = details.querySelector(':scope > .ans') || (summary ? summary.nextElementSibling : null);
      if (!summary || !panel) return;

      let state = details.open ? 'open' : 'closed';
      let animToken = 0;
      let curHeightAnim = null;
      let curTextAnim = null;

      function cancelCurrent() {
        if (curHeightAnim) { try { curHeightAnim.cancel(); } catch (e) {} curHeightAnim = null; }
        if (curTextAnim) { try { curTextAnim.cancel(); } catch (e) {} curTextAnim = null; }
      }

      details.addEventListener('click', (ev) => {
        const hitSummary = ev.target && ev.target.closest ? ev.target.closest('summary') : null;
        if (hitSummary !== summary) return;
        if (!isMotionOn() || !canWAAPI) {
          cancelCurrent();
          panel.style.height = '';
          panel.style.overflow = '';
          state = details.open ? 'closed' : 'open';
          return;
        }

        ev.preventDefault();
        ev.stopPropagation();

        const token = ++animToken;
        const inner = panel.firstElementChild;
        const shouldClose = state === 'open' || state === 'opening';

        if (shouldClose) {
          const startH = panel.getBoundingClientRect().height || panel.scrollHeight;
          cancelCurrent();
          state = 'closing';
          panel.style.overflow = 'hidden';

          const closeDur = Math.round(340 * speed);
          curHeightAnim = trackAnim(panel.animate(
            [
              { height: startH.toFixed(1) + 'px', opacity: 1 },
              { height: '0px', opacity: 0 }
            ],
            { duration: closeDur, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
          ));
          if (inner) {
            curTextAnim = trackAnim(inner.animate(
              [
                { opacity: 1, translate: '0 0' },
                { opacity: 0, translate: '0 -6px' }
              ],
              { duration: Math.round(closeDur * 0.65), easing: 'ease-out', fill: 'forwards' }
            ));
          }
          curHeightAnim.addEventListener('finish', () => {
            if (token !== animToken) return;
            cancelCurrent();
            details.open = false;
            panel.style.overflow = '';
            panel.style.height = '';
            state = 'closed';
          }, { once: true });
        } else {
          const wasClosing = state === 'closing';
          const startH = wasClosing ? panel.getBoundingClientRect().height : 0;
          cancelCurrent();
          details.open = true;
          state = 'opening';
          panel.style.overflow = 'hidden';
          const targetH = panel.scrollHeight;

          const openDur = Math.round(400 * speed);
          curHeightAnim = trackAnim(panel.animate(
            [
              { height: startH.toFixed(1) + 'px', opacity: wasClosing ? 0.5 : 0.15 },
              { height: targetH.toFixed(1) + 'px', opacity: 1 }
            ],
            { duration: openDur, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
          if (inner) {
            curTextAnim = trackAnim(inner.animate(
              [
                { opacity: 0, translate: '0 10px' },
                { opacity: 1, translate: '0 0' }
              ],
              { duration: Math.round(openDur * 1.08), delay: Math.round(45 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }
            ));
          }
          curHeightAnim.addEventListener('finish', () => {
            if (token !== animToken) return;
            cancelCurrent();
            panel.style.overflow = '';
            panel.style.height = '';
            state = 'open';
          }, { once: true });
        }
      }, { capture: true });
    });
  }

  /* ========================================================================
     13. DIÁLOGOS / MODAIS (abre a partir do clique E fecha de volta)
     ======================================================================== */
  function initDialogs() {
    if (!groups.componentes || !canWAAPI || !('MutationObserver' in window)) return;

    const dialogs = Array.from(document.querySelectorAll('dialog, [role="dialog"]'));
    dialogs.forEach((dlg) => {
      dlg.classList.add('fx-dlg');
      let wasOpen = dlg.tagName === 'DIALOG' ? dlg.open : !dlg.hidden;
      let storedTriggerRect = null;
      let activeAnim = null;
      let token = 0;

      function getOriginVector(rect) {
        const dr = dlg.getBoundingClientRect();
        if (!dr.width || !dr.height) return { dx: 0, dy: 18 };
        let src = rect || lastClickOrigin;
        if (!src && dlg.id === 'jvbPanel') {
          const fab = document.getElementById('jvbFab');
          if (fab) src = fab.getBoundingClientRect();
        }
        if (!src) return { dx: 0, dy: 18 };
        const ox = src.left + src.width / 2;
        const oy = src.top + src.height / 2;
        const cx = dr.left + dr.width / 2;
        const cy = dr.top + dr.height / 2;
        return {
          dx: Math.max(-60, Math.min(60, (ox - cx) * 0.22)),
          dy: Math.max(-60, Math.min(60, (oy - cy) * 0.22))
        };
      }

      const mo = new MutationObserver(() => {
        const isOpen = dlg.tagName === 'DIALOG' ? dlg.open : !dlg.hidden;
        if (isOpen === wasOpen) return;
        wasOpen = isOpen;

        if (!isMotionOn()) {
          dlg.classList.remove('fx-dlg-closing');
          return;
        }

        const myToken = ++token;
        if (activeAnim) { try { activeAnim.cancel(); } catch (e) {} activeAnim = null; }

        if (isOpen) {
          dlg.classList.remove('fx-dlg-closing');
          storedTriggerRect = lastClickOrigin || (dlg.id === 'jvbPanel' && document.getElementById('jvbFab') ? document.getElementById('jvbFab').getBoundingClientRect() : null);
          const v = getOriginVector(storedTriggerRect);
          activeAnim = trackAnim(dlg.animate(
            [
              { opacity: 0, translate: v.dx.toFixed(1) + 'px ' + v.dy.toFixed(1) + 'px', scale: '0.92' },
              { opacity: 1, translate: '0 0', scale: '1' }
            ],
            { duration: Math.round(340 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
        } else {
          dlg.classList.add('fx-dlg-closing');
          const v = getOriginVector(storedTriggerRect);
          activeAnim = trackAnim(dlg.animate(
            [
              { opacity: 1, translate: '0 0', scale: '1' },
              { opacity: 0, translate: v.dx.toFixed(1) + 'px ' + v.dy.toFixed(1) + 'px', scale: '0.92' }
            ],
            { duration: Math.round(230 * speed), easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
          ));
          const done = () => {
            if (myToken !== token) return;
            dlg.classList.remove('fx-dlg-closing');
            if (activeAnim) { try { activeAnim.cancel(); } catch (e) {} activeAnim = null; }
          };
          activeAnim.addEventListener('finish', done, { once: true });
          activeAnim.addEventListener('cancel', done, { once: true });
        }
      });
      mo.observe(dlg, { attributes: true, attributeFilter: ['open', 'hidden'] });
    });
  }

  /* ========================================================================
     14. ABAS ([role="tablist"]) E TOOLTIPS SUAVES ([data-fx-tooltip])
     ======================================================================== */
  function initTabsAndTooltips() {
    if (!groups.componentes) return;

    if (canWAAPI && 'MutationObserver' in window) {
      document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
        if (panel.getAttribute('data-fx-tab-managed') === '1') return;
        let wasVisible = !panel.hidden && panel.getAttribute('aria-hidden') !== 'true';
        const mo = new MutationObserver(() => {
          const isVisible = !panel.hidden && panel.getAttribute('aria-hidden') !== 'true';
          if (isVisible && !wasVisible && isMotionOn()) {
            trackAnim(panel.animate(
              [
                { opacity: 0, translate: '0 10px' },
                { opacity: 1, translate: '0 0' }
              ],
              { duration: Math.round(320 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
            ));
          }
          wasVisible = isVisible;
        });
        mo.observe(panel, { attributes: true, attributeFilter: ['hidden', 'aria-hidden'] });
      });
    }

    let tipEl = null;
    function getTip() {
      if (!tipEl) {
        tipEl = document.createElement('div');
        tipEl.className = 'fx-tooltip';
        tipEl.setAttribute('role', 'tooltip');
        document.body.appendChild(tipEl);
      }
      return tipEl;
    }
    function showTip(host) {
      const text = host && host.getAttribute('data-fx-tooltip');
      if (!text) return;
      const tip = getTip();
      tip.textContent = text;
      const r = host.getBoundingClientRect();
      const left = Math.max(12, Math.min(window.innerWidth - 272, r.left + r.width / 2 - tip.offsetWidth / 2));
      const top = Math.max(12, r.top - tip.offsetHeight - 10);
      tip.style.left = left.toFixed(1) + 'px';
      tip.style.top = top.toFixed(1) + 'px';
      tip.classList.add('fx-tip-show');
    }
    function hideTip() {
      if (tipEl) tipEl.classList.remove('fx-tip-show');
    }
    document.addEventListener('pointerenter', (ev) => {
      if (!hasFineHover() || !ev.target || !ev.target.closest) return;
      const host = ev.target.closest('[data-fx-tooltip]');
      if (host) showTip(host);
    }, true);
    document.addEventListener('pointerleave', (ev) => {
      if (!ev.target || !ev.target.closest) return;
      if (ev.target.closest('[data-fx-tooltip]')) hideTip();
    }, true);
    document.addEventListener('focusin', (ev) => {
      const host = ev.target && ev.target.closest ? ev.target.closest('[data-fx-tooltip]') : null;
      if (host) showTip(host);
    });
    document.addEventListener('focusout', hideTip);
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') hideTip();
    });
  }

  /* ========================================================================
     14B. MICRO-IDENTIDADE DA MARCA NO CABEÇALHO
     ======================================================================== */
  function initBrandMicroCraft(header) {
    if (!header) return;
    const brand = header.querySelector('a[href="#topo"]');
    if (!brand || brand.classList.contains('fx-brand')) return;
    brand.classList.add('fx-brand');
  }

  /* Simulador oculto (SHOW_SIMULATOR = false no <script id="fx-boot">):
     o CSS esconde seção, botões e links; aqui só limpamos a frase do chat que cita o diagnóstico do site. */
  function initSimulatorHidden() {
    const msgs = document.getElementById('jvbMsgs');
    if (!msgs || typeof MutationObserver === 'undefined') return;
    const re = /\s*Faça também o diagnóstico gratuito aqui do site[^.]*\./;
    new MutationObserver((list) => {
      list.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1 && re.test(node.innerHTML)) {
            node.innerHTML = node.innerHTML.replace(re, '');
          }
        });
      });
    }).observe(msgs, { childList: true });
  }

  /* ========================================================================
     14C. LEGADO — 5 ABAS REAIS CONECTADAS AOS SLIDERS + CROSSHAIR NO GRÁFICO
     ======================================================================== */
  function initLegadoWorkspace() {
    if (!groups.componentes) return;
    const app = document.querySelector('#legado .lg-app');
    if (!app) return;
    const tabsBar = app.querySelector('.lg-tabs');
    const main = app.querySelector('.lg-main');
    const iAge = document.getElementById('iAge');
    const iPat = document.getElementById('iPat');
    const iApo = document.getElementById('iApo');
    const iMeta = document.getElementById('iMeta');
    const iRen = document.getElementById('iRen');
    if (!tabsBar || !main || !iAge || !iPat || !iApo || !iMeta || !iRen) return;

    const overviewBlocks = Array.from(main.children);
    const panelChips = Array.from(app.querySelectorAll('.lg-panel .chip'));

    const brl = (v) => {
      const n = Math.max(0, Number(v) || 0);
      if (n >= 1e6) return 'R$ ' + (n / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M';
      if (n >= 1e3) return 'R$ ' + Math.round(n / 1e3).toLocaleString('pt-BR') + ' mil';
      return 'R$ ' + Math.round(n).toLocaleString('pt-BR');
    };
    const fullBrl = (v) => 'R$ ' + Math.round(Math.max(0, Number(v) || 0)).toLocaleString('pt-BR');

    function readState() {
      const a = Math.max(18, Number(iAge.value) || 40);
      const p = Math.max(0, Number(iPat.value) || 0);
      const ap = Math.max(0, Number(iApo.value) || 0);
      const m = Math.max(a + 1, Number(iMeta.value) || a + 10);
      const rd = Math.max(1000, Number(iRen.value) || 25000);
      const protList = panelChips.map((c) => ({ label: c.textContent.trim(), on: c.classList.contains('on'), el: c }));
      const protOn = protList.filter((x) => x.on).length;
      return { a, p, ap, m, rd, horizon: m - a, protList, protOn };
    }

    function simulateRate(st, rate, apoMult) {
      const r = rate;
      const ap = st.ap * (apoMult || 1);
      const need = (st.rd * 12) / r;
      const ys = [];
      const ages = [];
      let P = st.p;
      for (let x = st.a; x <= 95; x++) {
        ages.push(x);
        ys.push(Math.max(0, P));
        P = x < st.m ? P * (1 + r) + ap * 12 : P * (1 + r) - st.rd * 12;
      }
      let reach = null;
      let Q = st.p;
      for (let y = st.a; y <= 85; y++) {
        if (Q >= need) { reach = y; break; }
        Q = Q * (1 + r) + ap * 12;
      }
      const n = Math.max(1, st.m - st.a);
      const g = Math.pow(1 + r, n);
      const req = Math.max(0, (need - st.p * g) / ((g - 1) / r) / 12);
      return { need, ys, ages, at: ys[n] || 0, reach, req, at85: ys[Math.min(ys.length - 1, Math.max(0, 85 - st.a))] || 0 };
    }

    const TAB_DEFS = [
      { id: 'geral', label: 'Visão geral' },
      { id: 'projecao', label: 'Projeção' },
      { id: 'carteira', label: 'Carteira' },
      { id: 'protecao', label: 'Proteção & sucessão' }
    ];

    let activeTab = 'geral';
    let riskMode = 'moderado'; // 'ultraconservador' | 'conservador' | 'moderado' | 'dinamico'
    let hoveredAlloc = -1;
    let itcmdRate = 0.04; // 0.04 (SP atual) | 0.08 (teto progressivo)

    // Reconstrói .lg-tabs como tablist acessível com indicador deslizante
    tabsBar.classList.add('fx-lg-tabs');
    tabsBar.setAttribute('role', 'tablist');
    tabsBar.setAttribute('aria-label', 'Visões do simulador Legado');
    tabsBar.innerHTML = '';

    const tabInd = document.createElement('span');
    tabInd.className = 'fx-lg-tab-ind';
    tabInd.setAttribute('aria-hidden', 'true');
    tabsBar.appendChild(tabInd);

    const tabBtns = TAB_DEFS.map((def, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fx-lg-tab';
      btn.id = 'fx-lg-tab-' + def.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      btn.setAttribute('data-fx-tab', def.id);
      btn.textContent = def.label;
      btn.addEventListener('click', () => selectTab(def.id, true));
      btn.addEventListener('keydown', (ev) => {
        let nextIdx = idx;
        if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_DEFS.length;
        else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + TAB_DEFS.length) % TAB_DEFS.length;
        else if (ev.key === 'Home') nextIdx = 0;
        else if (ev.key === 'End') nextIdx = TAB_DEFS.length - 1;
        else return;
        ev.preventDefault();
        selectTab(TAB_DEFS[nextIdx].id, true);
        tabBtns[nextIdx].focus();
      });
      tabsBar.appendChild(btn);
      return btn;
    });

    const viewEl = document.createElement('div');
    viewEl.className = 'fx-lg-view';
    viewEl.id = 'fx-lg-view';
    viewEl.setAttribute('role', 'tabpanel');
    viewEl.setAttribute('data-fx-tab-managed', '1');
    viewEl.hidden = true;
    main.appendChild(viewEl);

    function syncTabIndicator() {
      const activeBtn = tabBtns.find((b) => b.getAttribute('data-fx-tab') === activeTab) || tabBtns[0];
      if (!activeBtn) return;
      const x = activeBtn.offsetLeft;
      const w = activeBtn.offsetWidth;
      if (w > 0) {
        const y = activeBtn.offsetTop - tabBtns[0].offsetTop;
        tabInd.style.translate = x.toFixed(1) + 'px ' + y + 'px';
        tabInd.style.height = activeBtn.offsetHeight + 'px';
        tabInd.style.width = w.toFixed(1) + 'px';
      }
    }
    legadoSyncIndicator = syncTabIndicator;
    if ('ResizeObserver' in window) {
      const tro = new ResizeObserver(syncTabIndicator);
      tro.observe(tabsBar);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncTabIndicator);
    }

    function getAllocation(st) {
      const mode = riskMode;
      const highPat = st.p >= 1500000;
      const presets = {
        ultraconservador: highPat ? [58, 34, 2, 6] : [62, 34, 2, 2],
        conservador: highPat ? [38, 36, 10, 16] : [44, 36, 10, 10],
        moderado: highPat ? [20, 34, 24, 22] : [25, 35, 24, 16],
        dinamico: highPat ? [10, 22, 38, 30] : [12, 24, 40, 24]
      };
      const w = presets[mode] || presets.moderado;
      return {
        mode,
        items: [
          { name: 'Liquidez & Reserva (Pós-fixado)', role: 'Colchão imediato para evitar resgates fora de hora', pct: w[0], color: '#7fc8a9' },
          { name: 'Inflação & Longo Prazo (IPCA+)', role: 'Proteção do poder de compra até a independência', pct: w[1], color: '#3b93d6' },
          { name: 'Multimercado & Renda Variável', role: 'Motor de crescimento real no horizonte de longo prazo', pct: w[2], color: '#8f9eb3' },
          { name: 'Internacional / Offshore (USD)', role: 'Diversificação cambial, tributária e sucessória em dólar', pct: w[3], color: '#e0a952' }
        ]
      };
    }

    const PROT_META = [
      { key: 'vida', desc: 'Garante liquidez imediata fora do inventário para a família.' },
      { key: 'invalidez', desc: 'Protege o padrão de vida caso a capacidade de gerar renda seja interrompida.' },
      { key: 'doencas', desc: 'Custeia tratamentos complexos sem precisar desmontar investimentos.' },
      { key: 'reserva', desc: 'Evita vender ativos em momentos de baixa diante de imprevistos.' }
    ];

    let pinnedAlloc = -1;

    function getFocusSelectorInView() {
      const ae = document.activeElement;
      if (!ae || !viewEl.contains(ae)) return null;
      if (ae.hasAttribute('data-fx-risk')) return '[data-fx-risk="' + ae.getAttribute('data-fx-risk') + '"]';
      if (ae.hasAttribute('data-fx-prot-idx')) return '[data-fx-prot-idx="' + ae.getAttribute('data-fx-prot-idx') + '"]';
      if (ae.hasAttribute('data-fx-itcmd')) return '[data-fx-itcmd="' + ae.getAttribute('data-fx-itcmd') + '"]';
      if (ae.hasAttribute('data-fx-alloc')) return '[data-fx-alloc="' + ae.getAttribute('data-fx-alloc') + '"]';
      if (ae.hasAttribute('data-fx-go-diag')) return '[data-fx-go-diag]';
      return null;
    }

    function restoreFocusInView(sel) {
      if (!sel) return;
      const target = viewEl.querySelector(sel);
      if (target && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    }

    function buildMilestones(st, base) {
      const maxIdx = Math.max(0, base.ys.length - 1);
      const goalIdx = Math.min(maxIdx, Math.max(1, st.m - st.a));
      let specs;
      if (st.horizon <= 3) {
        const post1 = Math.min(maxIdx, goalIdx + 5);
        const post2 = Math.min(maxIdx, goalIdx + 10);
        specs = [
          { label: 'Hoje (' + st.a + ' a)', idx: 0 },
          { label: 'Meta (' + st.m + ' a)', idx: goalIdx, goal: true }
        ];
        if (post1 > goalIdx) specs.push({ label: 'Pós-meta (' + (st.a + post1) + ' a)', idx: post1 });
        if (post2 > post1) specs.push({ label: 'Longo prazo (' + (st.a + post2) + ' a)', idx: post2 });
      } else if (st.horizon < 12) {
        const m1 = Math.max(1, Math.min(goalIdx - 2, Math.round(st.horizon / 3)));
        const m2 = Math.max(m1 + 1, Math.min(goalIdx - 1, Math.round((st.horizon * 2) / 3)));
        specs = [
          { label: 'Hoje (' + st.a + ' a)', idx: 0 },
          { label: 'Em ' + m1 + (m1 === 1 ? ' ano' : ' anos') + ' (' + (st.a + m1) + ' a)', idx: m1 },
          { label: 'Meio (' + (st.a + m2) + ' a)', idx: m2 },
          { label: 'Meta (' + st.m + ' a)', idx: goalIdx, goal: true }
        ];
      } else {
        const midIdx = Math.min(goalIdx - 1, Math.max(6, Math.round(st.horizon / 2)));
        specs = [
          { label: 'Hoje (' + st.a + ' a)', idx: 0 },
          { label: 'Em 5 anos (' + (st.a + 5) + ' a)', idx: Math.min(maxIdx, 5) },
          { label: 'Meio (' + (st.a + midIdx) + ' a)', idx: midIdx },
          { label: 'Meta (' + st.m + ' a)', idx: goalIdx, goal: true }
        ];
      }
      return specs.map((sp) => {
        const val = base.ys[sp.idx] || 0;
        return '<div class="fx-lg-ms' + (sp.goal ? ' fx-ms-goal' : '') + '"><small>' + sp.label + '</small><strong>' + brl(val) + '</strong><span>' + fullBrl(val * 0.04 / 12) + '/mês</span></div>';
      }).join('');
    }

    function renderActiveView(explicitFocusSel) {
      if (activeTab === 'geral') return;
      const focusSel = explicitFocusSel || getFocusSelectorInView();
      const st = readState();
      const base = simulateRate(st, 0.04, 1);

      if (activeTab === 'projecao') {
        const cons = simulateRate(st, 0.03, 1);
        const hasApo = st.ap > 0;
        const altApo = hasApo ? st.ap * 1.15 : Math.max(1000, Math.round((st.rd * 0.15) / 500) * 500);
        const optApo = hasApo
          ? simulateRate(st, 0.04, 1.15)
          : simulateRate({ a: st.a, p: st.p, ap: altApo, m: st.m, rd: st.rd, horizon: st.horizon }, 0.04, 1);
        const optLabel = hasApo
          ? 'Disciplina +15% no aporte (' + fullBrl(altApo) + '/mês)'
          : 'Com aporte inicial de ' + fullBrl(altApo) + '/mês';
        const maxVal = Math.max(1, cons.at, base.at, optApo.at, base.need);
        const ok = base.at >= base.need;
        const deltaApo = Math.max(0, Math.ceil((base.req - st.ap) / 100) * 100);
        const horLabel = st.horizon === 1 ? '1 ano de acumulação' : st.horizon + ' anos de acumulação';

        viewEl.innerHTML =
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-head">' +
              '<div><h4>Sensibilidade da projeção aos ' + st.m + ' anos</h4><p>Comparativo ilustrativo em valores de hoje (' + horLabel + ')</p></div>' +
              '<span class="fx-lg-badge ' + (ok ? '' : 'fx-warn') + '">' + (ok ? 'Meta superada no cenário base' : 'Ajuste sugerido: +' + fullBrl(deltaApo) + '/mês') + '</span>' +
            '</div>' +
            '<div class="fx-lg-rows">' +
              '<div class="fx-lg-row">' +
                '<div class="fx-lg-row-top"><span>Conservador (3% real a.a.)</span><strong>' + brl(cons.at) + '</strong></div>' +
                '<div class="fx-lg-bar"><span class="fx-lg-bar-fill fx-bar-muted" style="width:' + Math.max(4, Math.round(cons.at / maxVal * 100)) + '%"></span></div>' +
                '<div class="fx-lg-row-sub">' + (cons.reach ? 'Meta estimada aos ' + cons.reach + ' anos' : 'Abaixo da meta até os 85 anos neste ritmo') + '</div>' +
              '</div>' +
              '<div class="fx-lg-row">' +
                '<div class="fx-lg-row-top"><span>Base Legado (4% real a.a.)</span><strong>' + brl(base.at) + '</strong></div>' +
                '<div class="fx-lg-bar"><span class="fx-lg-bar-fill" style="width:' + Math.max(4, Math.round(base.at / maxVal * 100)) + '%"></span></div>' +
                '<div class="fx-lg-row-sub">Meta necessária: ' + brl(base.need) + (base.reach ? ' · Independência estimada aos ' + base.reach + ' anos' : '') + '</div>' +
              '</div>' +
              '<div class="fx-lg-row">' +
                '<div class="fx-lg-row-top"><span>' + optLabel + '</span><strong>' + brl(optApo.at) + '</strong></div>' +
                '<div class="fx-lg-bar"><span class="fx-lg-bar-fill fx-bar-gold" style="width:' + Math.max(4, Math.round(optApo.at / maxVal * 100)) + '%"></span></div>' +
                '<div class="fx-lg-row-sub">Ganho adicional na meta: +' + brl(Math.max(0, optApo.at - base.at)) + (optApo.reach ? ' · Meta aos ' + optApo.reach + ' anos' : '') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-head"><div><h4>Marcos de patrimônio e renda mensal equivalente</h4><p>Renda perpétua estimada à taxa real de 4% a.a. em cada marco</p></div></div>' +
            '<div class="fx-lg-milestones">' + buildMilestones(st, base) + '</div>' +
          '</div>';
        restoreFocusInView(focusSel);
        return;
      }

      if (activeTab === 'carteira') {
        const alloc = getAllocation(st);
        const modeLabels = { ultraconservador: 'Ultraconservador', conservador: 'Conservador', moderado: 'Moderado', dinamico: 'Dinâmico' };
        const segBtns = ['ultraconservador', 'conservador', 'moderado', 'dinamico'].map((k) => {
          const lbl = modeLabels[k];
          return '<button type="button" class="fx-lg-seg-btn" data-fx-risk="' + k + '" aria-pressed="' + (riskMode === k ? 'true' : 'false') + '">' + lbl + '</button>';
        }).join('');

        const curAlloc = hoveredAlloc !== -1 ? hoveredAlloc : pinnedAlloc;
        const slices = alloc.items.map((it, idx) =>
          '<span class="fx-lg-seg-slice" data-fx-slice="' + idx + '" style="width:' + it.pct + '%;background:' + it.color + ';opacity:' + (curAlloc === -1 || curAlloc === idx ? '1' : '0.32') + '"></span>'
        ).join('');

        const rows = alloc.items.map((it, idx) => {
          const val = st.p * (it.pct / 100);
          return (
            '<div class="fx-lg-alloc-item' + (curAlloc === idx ? ' fx-active' : '') + '" data-fx-alloc="' + idx + '" role="button" tabindex="0" aria-pressed="' + (pinnedAlloc === idx ? 'true' : 'false') + '">' +
              '<span class="fx-lg-dot" style="background:' + it.color + '"></span>' +
              '<div><b>' + it.name + '</b><small>' + it.role + '</small></div>' +
              '<div class="fx-lg-alloc-val"><strong>' + brl(val) + '</strong><span>' + it.pct + '%</span></div>' +
            '</div>'
          );
        }).join('');

        viewEl.innerHTML =
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-head">' +
              '<div><h4>Alocação ilustrativa · ' + modeLabels[alloc.mode] + '</h4><p>Distribuição didática sobre ' + brl(st.p) + ' hoje (revisada pelo comitê conforme suitability)</p></div>' +
              '<div class="fx-lg-seg" role="group" aria-label="Perfil ilustrativo da carteira">' + segBtns + '</div>' +
            '</div>' +
            '<div class="fx-lg-segbar" aria-hidden="true">' + slices + '</div>' +
            '<div class="fx-lg-alloc-list">' + rows + '</div>' +
            '<p class="fx-lg-note" style="margin-top:12px">Exemplo educativo conforme o perfil escolhido. Qualquer recomendação real exige análise de perfil de investidor (suitability).</p>' +
          '</div>';

        const applyAllocHighlight = () => {
          const act = hoveredAlloc !== -1 ? hoveredAlloc : pinnedAlloc;
          viewEl.querySelectorAll('.fx-lg-seg-slice').forEach((sl, sIdx) => {
            sl.style.opacity = act === -1 || act === sIdx ? '1' : '0.32';
          });
          viewEl.querySelectorAll('.fx-lg-alloc-item').forEach((itEl, iIdx) => {
            itEl.classList.toggle('fx-active', iIdx === act);
            itEl.setAttribute('aria-pressed', iIdx === pinnedAlloc ? 'true' : 'false');
          });
        };

        viewEl.querySelectorAll('[data-fx-risk]').forEach((b) => {
          b.addEventListener('click', () => {
            const key = b.getAttribute('data-fx-risk');
            riskMode = key;
            hoveredAlloc = -1;
            pinnedAlloc = -1;
            renderActiveView('[data-fx-risk="' + key + '"]');
          });
        });
        viewEl.querySelectorAll('[data-fx-alloc]').forEach((item) => {
          const idx = Number(item.getAttribute('data-fx-alloc'));
          item.addEventListener('pointerenter', () => {
            if (!hasFineHover()) return;
            hoveredAlloc = idx;
            applyAllocHighlight();
          });
          item.addEventListener('pointerleave', () => {
            if (hoveredAlloc === idx) hoveredAlloc = -1;
            applyAllocHighlight();
          });
          item.addEventListener('focus', () => {
            hoveredAlloc = idx;
            applyAllocHighlight();
          });
          item.addEventListener('blur', () => {
            if (hoveredAlloc === idx) hoveredAlloc = -1;
            applyAllocHighlight();
          });
          item.addEventListener('click', () => {
            pinnedAlloc = pinnedAlloc === idx ? -1 : idx;
            hoveredAlloc = -1;
            applyAllocHighlight();
          });
          item.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              pinnedAlloc = pinnedAlloc === idx ? -1 : idx;
              applyAllocHighlight();
            }
          });
        });
        restoreFocusInView(focusSel);
        return;
      }

      if (activeTab === 'protecao') {
        const pct = Math.round((st.protOn / Math.max(1, st.protList.length)) * 100);
        const circ = 2 * Math.PI * 33;
        const dashOffset = circ * (1 - pct / 100);
        const res6 = st.rd * 6;
        const res12 = st.rd * 12;
        const ringColor = pct === 100 ? '#3b93d6' : '#e0a952';

        const cards = st.protList.map((item, idx) => {
          const meta = PROT_META[idx] || { desc: 'Camada essencial de blindagem patrimonial.' };
          return (
            '<button type="button" class="fx-lg-prot-btn" data-fx-prot-idx="' + idx + '" aria-pressed="' + (item.on ? 'true' : 'false') + '">' +
              '<span class="fx-lg-prot-head"><span>' + item.label + '</span><span class="fx-lg-prot-tag">' + (item.on ? 'Ativo' : 'Lacuna') + '</span></span>' +
              '<small>' + meta.desc + '</small>' +
            '</button>'
          );
        }).join('');

        const sucItcmd = st.p * itcmdRate;
        const sucLegal = st.p * 0.06;
        const sucTotalPct = Math.round((itcmdRate + 0.06) * 100);
        const sucVida = Boolean(st.protList[0] && st.protList[0].on);
        const sucHtml =
          '<div class="fx-lg-suc-block">' +
            '<div class="fx-lg-head">' +
              '<div><h4>Sucessão e liquidez</h4><p>Impacto ilustrativo de inventário sobre ' + brl(st.p) + ' hoje (EC nº 132/2023)</p></div>' +
              '<div class="fx-lg-seg" role="group" aria-label="Alíquota ilustrativa de ITCMD">' +
                '<button type="button" class="fx-lg-seg-btn fx-seg-gold" data-fx-itcmd="0.04" aria-pressed="' + (itcmdRate === 0.04 ? 'true' : 'false') + '">SP atual · 4%</button>' +
                '<button type="button" class="fx-lg-seg-btn fx-seg-gold" data-fx-itcmd="0.08" aria-pressed="' + (itcmdRate === 0.08 ? 'true' : 'false') + '">Teto progressivo · 8%</button>' +
              '</div>' +
            '</div>' +
            '<div class="fx-lg-suc-grid">' +
              '<div class="fx-lg-suc-kpi"><small>ITCMD estimado (' + Math.round(itcmdRate * 100) + '%)</small><strong>' + brl(sucItcmd) + '</strong></div>' +
              '<div class="fx-lg-suc-kpi"><small>Custas e honorários (~6%)</small><strong>' + brl(sucLegal) + '</strong></div>' +
              '<div class="fx-lg-suc-kpi fx-gold-kpi"><small>Liquidez p/ inventário (' + sucTotalPct + '%)</small><strong>' + brl(sucItcmd + sucLegal) + '</strong></div>' +
            '</div>' +
            '<p class="fx-lg-note" style="margin-top:12px">' + (sucVida ? 'Seguro de vida ativo ajuda a prover liquidez rápida fora do inventário.' : 'Sem seguro de vida: herdeiros podem precisar vender bens para custear o inventário.') + ' Estimativa educativa, avaliada com advogados e contadores parceiros.</p>' +
          '</div>';

        viewEl.innerHTML =
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-prot-top">' +
              '<div class="fx-lg-ring" aria-label="Índice de blindagem ' + pct + '%">' +
                '<svg viewBox="0 0 80 80" aria-hidden="true">' +
                  '<circle cx="40" cy="40" r="33" fill="none" stroke="#0c1822" stroke-width="7"/>' +
                  '<circle cx="40" cy="40" r="33" fill="none" stroke="' + ringColor + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOffset.toFixed(1) + '"/>' +
                '</svg>' +
                '<strong>' + pct + '%</strong>' +
              '</div>' +
              '<div>' +
                '<div class="fx-lg-head" style="margin-bottom:6px">' +
                  '<div><h4>Radar de proteção da família</h4><p>Toque nos pilares abaixo para testar a cobertura em tempo real</p></div>' +
                  '<span class="fx-lg-badge ' + (pct === 100 ? '' : 'fx-warn') + '">' + st.protOn + ' de ' + st.protList.length + ' pilares cobertos</span>' +
                '</div>' +
                '<p class="fx-lg-note">Para manter o padrão de <b style="color:var(--fx-ink)">' + fullBrl(st.rd) + '/mês</b>: reserva recomendada de 6 meses em <b style="color:var(--fx-teal-bright)">' + brl(res6) + '</b> (ou <b style="color:var(--fx-ink)">' + brl(res12) + '</b> para 12 meses de autonomia).</p>' +
              '</div>' +
            '</div>' +
            '<div class="fx-lg-prot-grid" style="margin-top:18px">' + cards + '</div>' +
            sucHtml +
          '</div>';

        viewEl.querySelectorAll('[data-fx-prot-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-fx-prot-idx'));
            if (panelChips[idx]) {
              pendingFocusSel = '[data-fx-prot-idx="' + idx + '"]';
              panelChips[idx].click();
              scheduleViewRender();
            }
          });
        });
        viewEl.querySelectorAll('[data-fx-itcmd]').forEach((b) => {
          b.addEventListener('click', () => {
            const raw = b.getAttribute('data-fx-itcmd');
            itcmdRate = Number(raw) || 0.04;
            renderActiveView('[data-fx-itcmd="' + raw + '"]');
          });
        });
        restoreFocusInView(focusSel);
        return;
      }

      if (activeTab === 'sucessao') {
        const itcmdNow = st.p * itcmdRate;
        const legalRate = 0.06;
        const legalNow = st.p * legalRate;
        const totalFriction = itcmdNow + legalNow;
        const totalPct = Math.round((itcmdRate + legalRate) * 100);
        const projFriction = base.at * (itcmdRate + legalRate);
        const vidaOn = Boolean(st.protList[0] && st.protList[0].on);

        viewEl.innerHTML =
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-head">' +
              '<div><h4>Estimativa ilustrativa de sucessão e liquidez</h4><p>Impacto de inventário sobre ' + brl(st.p) + ' hoje (EC nº 132/2023)</p></div>' +
              '<div class="fx-lg-seg" role="group" aria-label="Alíquota ilustrativa de ITCMD">' +
                '<button type="button" class="fx-lg-seg-btn fx-seg-gold" data-fx-itcmd="0.04" aria-pressed="' + (itcmdRate === 0.04 ? 'true' : 'false') + '">SP atual · 4%</button>' +
                '<button type="button" class="fx-lg-seg-btn fx-seg-gold" data-fx-itcmd="0.08" aria-pressed="' + (itcmdRate === 0.08 ? 'true' : 'false') + '">Teto progressivo · 8%</button>' +
              '</div>' +
            '</div>' +
            '<div class="fx-lg-suc-grid">' +
              '<div class="fx-lg-suc-kpi"><small>ITCMD estimado (' + Math.round(itcmdRate * 100) + '%)</small><strong>' + brl(itcmdNow) + '</strong></div>' +
              '<div class="fx-lg-suc-kpi"><small>Custas e honorários (~6%)</small><strong>' + brl(legalNow) + '</strong></div>' +
              '<div class="fx-lg-suc-kpi fx-gold-kpi"><small>Liquidez p/ inventário (' + totalPct + '%)</small><strong>' + brl(totalFriction) + '</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="fx-lg-card">' +
            '<div class="fx-lg-rows" style="margin-bottom:14px">' +
              '<div class="fx-lg-row">' +
                '<div class="fx-lg-row-top"><span>Fricção estimada sobre o patrimônio projetado aos ' + st.m + ' anos</span><strong>' + brl(projFriction) + '</strong></div>' +
                '<div class="fx-lg-bar"><span class="fx-lg-bar-fill fx-bar-gold" style="width:' + Math.min(100, Math.round((itcmdRate + legalRate) * 420)) + '%"></span></div>' +
                '<div class="fx-lg-row-sub">' + (vidaOn ? 'Seguro de vida ativo ajuda a prover liquidez rápida fora do inventário.' : 'Sem seguro de vida selecionado: herdeiros podem precisar vender bens para custear o inventário.') + '</div>' +
              '</div>' +
            '</div>' +
            '<p class="fx-lg-note" style="margin-top:12px">Estimativa educativa. Estrutura sucessória é avaliada com advogados e contadores parceiros.</p>' +
          '</div>';

        viewEl.querySelectorAll('[data-fx-itcmd]').forEach((b) => {
          b.addEventListener('click', () => {
            const raw = b.getAttribute('data-fx-itcmd');
            itcmdRate = Number(raw) || 0.04;
            renderActiveView('[data-fx-itcmd="' + raw + '"]');
          });
        });
        const goDiag = viewEl.querySelector('[data-fx-go-diag]');
        if (goDiag) {
          goDiag.addEventListener('click', () => {
            const target = document.getElementById('diagnostico');
            if (target) {
              if (navigateToSection) navigateToSection(target, null);
              else target.scrollIntoView({ behavior: isMotionOn() ? 'smooth' : 'auto', block: 'start' });
            }
          });
        }
        restoreFocusInView(focusSel);
      }
    }

    let pendingFocusSel = null;
    let renderQueued = false;
    let syncingMetaMax = false;
    let resetScrub = null;

    function ensureAgeMetaRange() {
      if (syncingMetaMax) return false;
      const ageVal = Number(iAge.value) || 40;
      const minMeta = Math.min(90, ageVal + 1);
      if (Number(iMeta.max) < minMeta || Number(iMeta.value) < minMeta) {
        syncingMetaMax = true;
        if (Number(iMeta.max) < minMeta) iMeta.max = String(minMeta);
        if (Number(iMeta.value) < minMeta) {
          iMeta.value = String(minMeta);
          iMeta.dispatchEvent(new Event('input', { bubbles: true }));
        }
        syncingMetaMax = false;
        return true;
      }
      return false;
    }

    function scheduleViewRender() {
      if (renderQueued) return;
      renderQueued = true;
      queueMicrotask(() => {
        renderQueued = false;
        const focusToRestore = pendingFocusSel;
        pendingFocusSel = null;
        ensureAgeMetaRange();
        if (activeTab !== 'geral') renderActiveView(focusToRestore);
        else if (resetScrub) resetScrub();
      });
    }

    function selectTab(nextId, animatePanel) {
      if (!TAB_DEFS.some((t) => t.id === nextId)) return;
      activeTab = nextId;
      main.setAttribute('data-fx-tab', nextId);
      tabBtns.forEach((b) => {
        const isSel = b.getAttribute('data-fx-tab') === nextId;
        b.setAttribute('aria-selected', isSel ? 'true' : 'false');
        b.setAttribute('tabindex', isSel ? '0' : '-1');
      });
      syncTabIndicator();

      const activeBtn = tabBtns.find((b) => b.getAttribute('data-fx-tab') === nextId);
      if (activeBtn && tabsBar.scrollWidth > tabsBar.clientWidth) {
        const targetScroll = Math.max(0, activeBtn.offsetLeft - (tabsBar.clientWidth - activeBtn.offsetWidth) / 2);
        tabsBar.scrollTo({ left: targetScroll, behavior: isMotionOn() ? 'smooth' : 'auto' });
      }

      const isGeral = nextId === 'geral';
      overviewBlocks.forEach((el) => el.classList.toggle('fx-lg-hidden', !isGeral));
      viewEl.hidden = isGeral;
      viewEl.setAttribute('aria-labelledby', 'fx-lg-tab-' + nextId);

      if (isGeral) {
        if (resetScrub) resetScrub();
        const kp = document.getElementById('kProj');
        if (kp && kp.textContent.trim() === '—') {
          iAge.dispatchEvent(new Event('input', { bubbles: true }));
        }
        requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
        if (animatePanel && isMotionOn() && canWAAPI) {
          overviewBlocks.forEach((el, idx) => {
            trackAnim(el.animate(
              [{ opacity: 0.4, translate: '0 8px' }, { opacity: 1, translate: '0 0' }],
              { duration: Math.round(280 * speed), delay: idx * 35, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
            ));
          });
        }
      } else {
        if (resetScrub) resetScrub();
        renderActiveView();
        if (animatePanel && isMotionOn() && canWAAPI) {
          trackAnim(viewEl.animate(
            [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
            { duration: Math.round(300 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
        }
      }
    }

    main.setAttribute('data-fx-tab', 'geral');

    // Garante que KPIs e status do Legado já estejam populados assim que a seção aparece
    const legSec = document.getElementById('legado');
    if (legSec && 'IntersectionObserver' in window) {
      const lio = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        lio.disconnect();
        const kp = document.getElementById('kProj');
        if (kp && kp.textContent.trim() === '—') {
          iAge.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, { threshold: 0.04 });
      lio.observe(legSec);
    }

    // Fonte única de verdade: observa alterações reais do upd() original + sliders + .cv (zero corrida)
    [iAge, iPat, iApo, iMeta, iRen].forEach((el) => {
      el.addEventListener('input', scheduleViewRender);
      el.addEventListener('change', scheduleViewRender);
    });
    app.querySelectorAll('.ctl .cv').forEach((cv) => {
      let cvTimer = 0;
      cv.addEventListener('input', () => {
        clearTimeout(cvTimer);
        cvTimer = setTimeout(scheduleViewRender, 530);
      });
      cv.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          clearTimeout(cvTimer);
          setTimeout(scheduleViewRender, 10);
        }
      });
      cv.addEventListener('blur', () => {
        clearTimeout(cvTimer);
        setTimeout(scheduleViewRender, 10);
      });
    });
    if ('MutationObserver' in window) {
      const syncNodes = ['#kProj', '#kNec', '#kProt', '#stT', '#stS']
        .map((sel) => document.querySelector(sel))
        .filter(Boolean);
      const smo = new MutationObserver(scheduleViewRender);
      syncNodes.forEach((n) => smo.observe(n, { childList: true, characterData: true, subtree: true }));
    }

    // Crosshair interativo no gráfico SVG da Visão geral (mouse + toque, sem sobrepor título no mobile)
    const chartSvg = document.getElementById('chart');
    const chartHost = chartSvg ? chartSvg.closest('.lg-chart') : null;
    if (chartSvg && chartHost) {
      const NS = 'http://www.w3.org/2000/svg';
      const scrubG = document.createElementNS(NS, 'g');
      scrubG.setAttribute('id', 'fx-chart-scrub');
      scrubG.setAttribute('visibility', 'hidden');
      scrubG.setAttribute('pointer-events', 'none');

      const vLine = document.createElementNS(NS, 'line');
      vLine.setAttribute('stroke', 'rgba(188, 214, 232, 0.45)');
      vLine.setAttribute('stroke-width', '1');
      vLine.setAttribute('stroke-dasharray', '3 3');
      vLine.setAttribute('y1', '34');
      vLine.setAttribute('y2', '240');

      const halo = document.createElementNS(NS, 'circle');
      halo.setAttribute('r', '9');
      halo.setAttribute('fill', 'rgba(59, 147, 214, 0.22)');

      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', '4.5');
      dot.setAttribute('fill', '#0c1822');
      dot.setAttribute('stroke', '#66b3ef');
      dot.setAttribute('stroke-width', '2.2');

      scrubG.appendChild(vLine);
      scrubG.appendChild(halo);
      scrubG.appendChild(dot);
      chartSvg.appendChild(scrubG);

      const DEFAULT_TIP = 'Toque ou arraste no gráfico para inspecionar cada idade';
      const chartTip = document.createElement('div');
      chartTip.className = 'fx-chart-tip';
      chartTip.setAttribute('aria-live', 'polite');
      chartTip.textContent = DEFAULT_TIP;
      const chartSub = chartHost.querySelector('.sub');
      if (chartSub && chartSub.nextSibling) {
        chartHost.insertBefore(chartTip, chartSub.nextSibling);
      } else {
        chartHost.insertBefore(chartTip, chartSvg);
      }

      function updateScrub(clientX) {
        const rect = chartSvg.getBoundingClientRect();
        if (!rect.width) return;
        const vbW = (chartSvg.viewBox && chartSvg.viewBox.baseVal && chartSvg.viewBox.baseVal.width) || 640;
        const svgX = ((clientX - rect.left) / rect.width) * vbW;
        const L = 50;
        const Rr = 10;
        const T = 34;
        const B = 240;
        const ratioX = Math.max(0, Math.min(1, (svgX - L) / Math.max(1, vbW - L - Rr)));

        const st = readState();
        const s = simulateRate(st, 0.04, 1);
        const n = Math.max(1, s.ys.length - 1);
        const idx = Math.round(ratioX * n);
        const age = s.ages[idx];
        const val = s.ys[idx];
        const max = Math.max(s.need * 1.25, Math.max.apply(null, s.ys) * 1.08, 1);
        const cx = L + ((vbW - L - Rr) * idx) / n;
        const cy = B - ((B - T) * val) / max;

        vLine.setAttribute('x1', cx.toFixed(1));
        vLine.setAttribute('x2', cx.toFixed(1));
        halo.setAttribute('cx', cx.toFixed(1));
        halo.setAttribute('cy', cy.toFixed(1));
        dot.setAttribute('cx', cx.toFixed(1));
        dot.setAttribute('cy', cy.toFixed(1));
        scrubG.setAttribute('visibility', 'visible');

        const status = val >= s.need ? 'acima da meta' : 'em acumulação';
        chartTip.innerHTML = '<b>' + age + ' anos</b> · ' + brl(val) + ' <span style="color:var(--fx-muted)">(' + status + ')</span>';
        chartTip.classList.add('fx-show');
      }

      function hideScrub() {
        scrubG.setAttribute('visibility', 'hidden');
        chartTip.classList.remove('fx-show');
        chartTip.textContent = DEFAULT_TIP;
      }
      resetScrub = hideScrub;

      chartSvg.addEventListener('pointerdown', (ev) => {
        if (activeTab !== 'geral') return;
        updateScrub(ev.clientX);
      }, { passive: true });
      chartSvg.addEventListener('pointermove', (ev) => {
        if (activeTab !== 'geral') return;
        updateScrub(ev.clientX);
      }, { passive: true });
      chartSvg.addEventListener('pointerleave', (ev) => {
        if (ev.pointerType === 'mouse') hideScrub();
      });
      document.addEventListener('pointerdown', (ev) => {
        if (!chartHost.contains(ev.target) && chartTip.classList.contains('fx-show')) {
          hideScrub();
        }
      }, { passive: true });
    }

    requestAnimationFrame(syncTabIndicator);
  }

  /* ========================================================================
     14D. CONSTELAÇÃO INTERATIVA #pieces (nó + conexão + insight patrimonial)
     ======================================================================== */
  function initPiecesConstellation() {
    if (!groups.componentes) return;
    const pieces = document.getElementById('pieces');
    if (!pieces) return;
    const pcs = Array.from(pieces.querySelectorAll('.pc'));
    const svg = pieces.querySelector(':scope > svg');
    if (!pcs.length || !svg) return;

    // Atualiza role="img" para "region" para que os botões internos sejam válidos em ARIA
    if (pieces.getAttribute('role') === 'img') {
      pieces.setAttribute('role', 'region');
    }

    const core = pieces.querySelector('.core');
    if (core) {
      core.setAttribute('tabindex', '0');
      core.setAttribute('role', 'button');
      core.setAttribute('aria-label', 'Seu plano — reorganizar peças do patrimônio');
      core.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          pieces.click();
        }
      });
    }

    const INSIGHTS = {
      banco: 'Liquidez diária e caixa coordenados com o restante do patrimônio.',
      corretora: 'Alocação revisada semanalmente pelo comitê de investimentos.',
      seguros: 'Blindagem de renda e liquidez imediata para proteger a família.',
      empresa: 'Separação inteligente entre caixa PJ, dividendos e patrimônio PF.',
      imoveis: 'Equilíbrio entre ativos imobilizados, renda e liquidez.',
      exterior: 'Diversificação cambial e sucessória com ativos em dólar.',
      previdencia: 'Eficiência tributária e transmissão ágil fora do inventário.',
      familia: 'Regras claras para o patrimônio atravessar gerações.'
    };

    const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

    const DEFAULT_READOUT = '<i aria-hidden="true"></i><span>Passe o mouse ou toque em uma peça.</span>';
    const readout = document.createElement('div');
    readout.className = 'fx-pieces-readout';
    readout.setAttribute('aria-live', 'polite');
    readout.innerHTML = DEFAULT_READOUT;
    pieces.appendChild(readout);

    let hoverIdx = -1;
    let pinnedIdx = -1;

    function applyFocus() {
      const activeIdx = hoverIdx !== -1 ? hoverIdx : pinnedIdx;
      const lines = Array.from(svg.querySelectorAll('line'));
      pieces.classList.toggle('fx-pieces-focus', activeIdx !== -1);

      pcs.forEach((pc, idx) => {
        const isAct = idx === activeIdx;
        pc.classList.toggle('fx-pc-active', isAct);
        pc.setAttribute('aria-pressed', idx === pinnedIdx ? 'true' : 'false');
      });

      lines.forEach((ln, idx) => {
        ln.classList.toggle('fx-pc-line-active', activeIdx !== -1 && idx === activeIdx);
        ln.classList.toggle('fx-pc-line-dim', activeIdx !== -1 && idx !== activeIdx);
      });

      if (activeIdx !== -1) {
        const label = pcs[activeIdx].textContent.trim();
        const key = norm(label);
        const msg = INSIGHTS[key] || 'Conectado ao seu plano patrimonial integrado.';
        readout.innerHTML = '<i aria-hidden="true"></i><span><b>' + label + ': </b>' + msg + '</span>';
        readout.classList.add('fx-show');
      } else {
        readout.innerHTML = DEFAULT_READOUT;
        readout.classList.remove('fx-show');
      }
    }

    pcs.forEach((pc, idx) => {
      const label = pc.textContent.trim();
      pc.setAttribute('tabindex', '0');
      pc.setAttribute('role', 'button');
      pc.setAttribute('aria-pressed', 'false');
      pc.setAttribute('aria-label', label + ' — destacar conexão com o plano');

      pc.addEventListener('pointerenter', () => {
        if (!hasFineHover()) return;
        hoverIdx = idx;
        applyFocus();
      });
      pc.addEventListener('pointerleave', () => {
        if (hoverIdx === idx) hoverIdx = -1;
        applyFocus();
      });
      pc.addEventListener('focus', () => {
        hoverIdx = idx;
        applyFocus();
      });
      pc.addEventListener('blur', () => {
        if (hoverIdx === idx) hoverIdx = -1;
        applyFocus();
      });
      pc.addEventListener('click', (ev) => {
        ev.stopPropagation();
        pinnedIdx = pinnedIdx === idx ? -1 : idx;
        hoverIdx = -1;
        applyFocus();
      });
      pc.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          pinnedIdx = pinnedIdx === idx ? -1 : idx;
          applyFocus();
        } else if (ev.key === 'Escape') {
          pinnedIdx = -1;
          hoverIdx = -1;
          applyFocus();
        }
      });
    });

    // Clicar no fundo, no centro ou na dica limpa a fixação e deixa o efeito original de reunir agir
    pieces.addEventListener('click', () => {
      if (pinnedIdx !== -1 || hoverIdx !== -1) {
        pinnedIdx = -1;
        hoverIdx = -1;
        applyFocus();
      }
    });

    if ('MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (hoverIdx !== -1 || pinnedIdx !== -1) applyFocus();
      });
      mo.observe(svg, { childList: true });
    }

    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }

  /* ========================================================================
     14E. REAÇÃO CRUZADA NA ENQUETE #teste -> DESTAQUE LIVE NO CELULAR #phone
     ======================================================================== */
  function initPollPhoneCrossReaction() {
    if (!groups.componentes) return;
    const sec = document.getElementById('teste');
    const phone = document.getElementById('phone');
    if (!sec || !phone) return;
    const opts = Array.from(sec.querySelectorAll('.opt'));
    const reactBox = sec.querySelector('.react');
    const screen = phone.querySelector('.screen');
    const dateEl = screen ? screen.querySelector('.date') : null;
    if (!opts.length || !screen) return;

    const RESPONSES = [
      { tone: 'warn', badge: 'Prioridade · Diagnóstico', text: 'Sem mapa completo: o primeiro passo é consolidar ativos, caixa e passivos no Legado.' },
      { tone: 'warn', badge: 'Alerta · Blindagem', text: 'Colchão abaixo de 1 ano: priorizar reserva de liquidez e proteção de renda antes de risco.' },
      { tone: 'ok', badge: 'Próximo passo · Plano', text: 'Boa base formada: hora de conectar aportes, alocação e prazo de independência.' },
      { tone: 'ok', badge: 'Patrimônio · Eficiência', text: 'Foco em eficiência tributária 2026, diversificação em dólar e planejamento sucessório.' }
    ];

    let banner = null;

    opts.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.classList.contains('sel') ? 'true' : 'false');
      btn.addEventListener('click', () => {
        opts.forEach((x) => x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'));
        const idx = Number(btn.getAttribute('data-r'));
        const info = RESPONSES[idx] || RESPONSES[0];

        if (reactBox) {
          reactBox.setAttribute('data-fx-tone', info.tone);
        }

        if (!banner) {
          banner = document.createElement('div');
          banner.className = 'fx-phone-banner';
          banner.setAttribute('aria-live', 'polite');
          if (dateEl && dateEl.nextSibling) {
            screen.insertBefore(banner, dateEl.nextSibling);
          } else {
            screen.prepend(banner);
          }
        }

        banner.setAttribute('data-fx-tone', info.tone);
        banner.innerHTML =
          '<div class="fx-phone-banner-top">' +
            '<span>' + info.badge + '</span>' +
            '<span class="fx-phone-banner-dot" aria-hidden="true"></span>' +
          '</div>' +
          '<p>' + info.text + '</p>';

        if (isMotionOn() && canWAAPI) {
          trackAnim(btn.animate(
            [{ scale: '1' }, { scale: '0.96' }, { scale: '1.03' }, { scale: '1' }],
            { duration: Math.round(280 * speed), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          ));
          trackAnim(banner.animate(
            [{ opacity: 0, translate: '0 -10px', scale: '0.97' }, { opacity: 1, translate: '0 0', scale: '1' }],
            { duration: Math.round(340 * speed), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          ));
          trackAnim(phone.animate(
            [{ scale: '1' }, { scale: '1.014' }, { scale: '1' }],
            { duration: Math.round(360 * speed), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          ));
        }
      });
    });
  }

  /* ========================================================================
     15. LOOP ÚNICO DE ROLAGEM (rAF — 100% leitura antes de escrita, 0 thrashing)
     ======================================================================== */
  let scrollRaf = 0;

  function runScrollFrame() {
    scrollRaf = 0;
    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY || 0;
    const scrollH = document.documentElement.scrollHeight;

    // --- FASE 1: SOMENTE LEITURAS DE LAYOUT ---
    const parallaxReads = [];
    if (isMotionOn() && groups.parallax && visibleParallax.size) {
      visibleParallax.forEach((item) => {
        if (item.el === heroPhotoEl && (!root.classList.contains('fx-open-done') || scrollY <= 4)) {
          return;
        }
        const r = item.el.getBoundingClientRect();
        const centerOffset = (r.top + r.height / 2 - vh / 2) / vh;
        const shift = Math.max(-item.max, Math.min(item.max, centerOffset * -item.max * 2 * item.factor));
        parallaxReads.push([item.el, shift]);
      });
    }

    const wordReads = [];
    if (visibleWordBlocks.size) {
      visibleWordBlocks.forEach((blk) => {
        const r = blk.el.getBoundingClientRect();
        const isPunchline = r.height < 100 && blk.el.id !== 'bigq';
        const progress = isPunchline
          ? Math.max(0, Math.min(1, (vh * 1.02 - r.top) / Math.max(48, r.height + vh * 0.08)))
          : Math.max(0, Math.min(1, (vh * 0.88 - r.top) / Math.max(120, r.height + vh * 0.32)));
        wordReads.push([blk, progress]);
      });
    }

    let touchFocusCard = null;
    if (isMotionOn() && groups.mouse && !hasFineHover() && surfaceCards.length) {
      let bestDist = Infinity;
      const mid = vh * 0.5;
      for (let i = 0; i < surfaceCards.length; i++) {
        const r = surfaceCards[i].getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist && d < vh * 0.32) {
          bestDist = d;
          touchFocusCard = surfaceCards[i];
        }
      }
    }

    const toReveal = [];
    for (let i = 0; i < revealTargets.length; i++) {
      const el = revealTargets[i];
      if (el.classList.contains('fx-vis')) continue;
      const type = el.getAttribute('data-fx-reveal');
      const boxNode = (type === 'mask' || type === 'media') && el.parentElement ? el.parentElement : el;
      const r = boxNode.getBoundingClientRect();
      if (r.top < vh * 0.96 || r.bottom < vh) {
        toReveal.push(el);
      }
    }

    const nativeRvToReveal = [];
    const nativeRv = document.querySelectorAll('.rv:not(.in)');
    for (let j = 0; j < nativeRv.length; j++) {
      const el = nativeRv[j];
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 || r.bottom < vh) {
        nativeRvToReveal.push(el);
      }
    }

    const navState = navController ? navController.read(vh, scrollY, scrollH) : null;

    // --- FASE 2: SOMENTE ESCRITAS NO DOM ---
    root.classList.toggle('fx-scrolled', scrollY > 120);

    for (let i = 0; i < parallaxReads.length; i++) {
      parallaxReads[i][0].style.translate = '0 ' + parallaxReads[i][1].toFixed(1) + 'px';
    }
    if (heroPhotoEl && scrollY <= 4 && heroPhotoEl.style.translate) {
      heroPhotoEl.style.translate = '';
    }

    for (let i = 0; i < wordReads.length; i++) {
      const blk = wordReads[i][0];
      const prog = wordReads[i][1];
      const litCount = isMotionOn() ? Math.round(prog * blk.words.length) : blk.words.length;
      for (let w = 0; w < blk.words.length; w++) {
        blk.words[w].classList.toggle(blk.cls, w < litCount);
      }
    }

    if (groups.mouse && !hasFineHover() && surfaceCards.length) {
      for (let i = 0; i < surfaceCards.length; i++) {
        surfaceCards[i].classList.toggle('fx-touch-focus', surfaceCards[i] === touchFocusCard);
      }
    }

    for (let i = 0; i < toReveal.length; i++) {
      revealElement(toReveal[i]);
    }
    for (let j = 0; j < nativeRvToReveal.length; j++) {
      nativeRvToReveal[j].classList.add('in');
    }

    if (navController && navState) {
      navController.write(navState);
    }
  }

  function scheduleScrollUpdate() {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(runScrollFrame);
    }
  }

  /* ========================================================================
     16. INICIALIZAÇÃO SEGURA
     ======================================================================== */
  function boot() {
    const refs = scanDOM();
    const T = window.__fxT = [];
    const steps = [
      ['brand', () => initBrandMicroCraft(refs.header)],
      ['nav', () => initNav(refs.nav)],
      ['opening', () => initOpening(refs)],
      ['reveals', () => initScrollReveals()],
      ['words', () => initWordReveal()],
      ['a11y', () => buildAccessibilityUI()],
      ['sim', () => { if (root.classList.contains('fx-no-sim')) initSimulatorHidden(); }],
      ['legado', () => initLegadoWorkspace()],
      ['pieces', () => initPiecesConstellation()],
      ['poll', () => initPollPhoneCrossReaction()],
      ['parallax', () => initParallaxObserver()],
      ['cards', () => initCards()],
      ['buttons', () => initButtons()],
      ['forms', () => initFormsAndNumbers()],
      ['accordions', () => initAccordions()],
      ['dialogs', () => initDialogs()],
      ['tabs', () => initTabsAndTooltips()]
    ];
    let i = 0;
    const yieldNext = (fn) => (window.scheduler && scheduler.postTask) ? scheduler.postTask(fn, { priority: 'user-visible' }) : setTimeout(fn, 0);
    (function run() {
      const t0 = performance.now();
      /* faz pedacos de ate ~12ms e devolve a vez */
      while (i < steps.length && performance.now() - t0 < 12) {
        const st = steps[i++]; const a = performance.now();
        try { st[1](); } catch (err) { root.classList.add('fx-failsafe'); if (console && console.warn) console.warn('[FX] ' + st[0], err); }
        T.push([st[0], Math.round(performance.now() - a)]);
      }
      if (i < steps.length) { yieldNext(run); return; }
      finishBoot();
    })();
  }

  function finishBoot() {
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', () => {
      syncHeaderLayout();
      if (legadoSyncIndicator) legadoSyncIndicator();
      scheduleScrollUpdate();
    }, { passive: true });

    scheduleScrollUpdate();
    window.addEventListener('load', () => {
      syncHeaderLayout();
      if (legadoSyncIndicator) legadoSyncIndicator();
      scheduleScrollUpdate();
    }, { once: true });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(() => {
        syncHeaderLayout();
        if (legadoSyncIndicator) legadoSyncIndicator();
        scheduleScrollUpdate();
      });
    }

    syncVideos(true);

    window.__fxBooted = true;
  }

  try {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  } catch (err) {
    root.classList.add('fx-failsafe');
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[FX Motion Engine] Fallback ativado:', err);
    }
  }
})();
;

/* Seu plano - Fichario 9b (secao Para quem) */
(function () {
  var ITEMS = [
    { label: 'Banco',       d: 'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18' },
    { label: 'Corretora',   d: 'M3 17l5-5 4 3 7-8M15 7h4v4' },
    { label: 'Seguros',     d: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z' },
    { label: 'Empresa',     d: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18' },
    { label: 'Imóveis',     d: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5' },
    { label: 'Exterior',    d: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18' },
    { label: 'Previdência', d: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6' },
    { label: 'Família',     d: 'M9 11a3 3 0 1 0 0-6a3 3 0 1 0 0 6zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5.5a2.5 2.5 0 0 1 0 5M17 14c2.4.3 4 2.4 4 5' }
  ];
  var INTERVAL = window.matchMedia('(max-width:760px)').matches ? 2600 : 1900;

  document.querySelectorAll('[data-sp-fichario]').forEach(function (root) {
    var tabsEl = root.querySelector('[data-sp-tabs]');
    var progEl = root.querySelector('[data-sp-progress]');
    var current = root.querySelector('[data-sp-current]');
    var iconEl = root.querySelector('[data-sp-icon]');
    var labelEl = root.querySelector('[data-sp-label]');
    var countEl = root.querySelector('[data-sp-count]');
    var active = -1, paused = false, timer = null;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var tabs = [], bars = [];
    var hoverTimer = null, swapTimer = null, shown = -1;

    var glider = document.createElement('span');
    glider.className = 'sp-fichario__glider no-anim';
    glider.setAttribute('aria-hidden', 'true');
    tabsEl.appendChild(glider);

    ITEMS.forEach(function (item, i) {
      var num = String(i + 1).padStart(2, '0');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sp-fichario__tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'sp-fichario-panel');
      b.innerHTML = '<span class="sp-fichario__num">' + num + '</span><span>' + item.label + '</span>';
      b.addEventListener('mouseenter', function () {
        paused = true; clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { show(i); }, 70);
      });
      b.addEventListener('mouseleave', function () { clearTimeout(hoverTimer); });
      b.addEventListener('focus', function () { paused = true; show(i); });
      b.addEventListener('click', function () { paused = true; show(i); });
      tabsEl.appendChild(b); tabs.push(b);
      var s = document.createElement('span'); progEl.appendChild(s); bars.push(s);
    });

    tabsEl.addEventListener('mouseleave', function () { paused = false; });
    tabsEl.addEventListener('focusout', function (e) { if (!tabsEl.contains(e.relatedTarget)) paused = false; });

    function show(i) {
      if (i === active) return;
      active = i;
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
        t.tabIndex = k === i ? 0 : -1;
      });
      bars.forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
      root.setAttribute('data-active', i === 0 ? '0' : (i === ITEMS.length - 1 ? 'last' : 'mid'));
      countEl.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(ITEMS.length).padStart(2, '0');
      moveGlider();
      swapContent();
      if (tabsEl.scrollWidth > tabsEl.clientWidth) {
        var t = tabs[i];
        tabsEl.scrollTo({ left: t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    }

    function moveGlider() {
      var t = tabs[active];
      glider.style.height = t.offsetHeight + 'px';
      glider.style.transform = 'translateY(' + t.offsetTop + 'px)';
    }

    function swapContent() {
      if (shown === -1 || reduce) { render(); return; }
      if (swapTimer) return;
      current.classList.add('is-out');
      swapTimer = setTimeout(function () {
        swapTimer = null;
        render();
        current.classList.remove('is-out');
        current.classList.add('is-in');
        void current.offsetWidth;
        current.classList.remove('is-in');
      }, 160);
    }
    function render() {
      shown = active;
      iconEl.setAttribute('d', ITEMS[active].d);
      labelEl.textContent = ITEMS[active].label;
    }

    window.addEventListener('resize', function () {
      glider.classList.add('no-anim'); moveGlider();
      requestAnimationFrame(function () { glider.classList.remove('no-anim'); });
    });

    tabsEl.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      tabs[(active + d + ITEMS.length) % ITEMS.length].focus();
    });

    function start() {
      clearInterval(timer);
      if (reduce) return;
      timer = setInterval(function () { if (!paused && !document.hidden) show((active + 1) % ITEMS.length); }, INTERVAL);
    }

    show(0);
    if ('IntersectionObserver' in window) {
      var fSeen = false;
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { if (!fSeen) { fSeen = true; show(0); } start(); }
        else clearInterval(timer);
      }, { threshold: 0.4 }).observe(root);
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) return;
        paused = false; show(0);
        try { tabsEl.scrollTo({ left: 0, behavior: 'instant' }); } catch (e) { tabsEl.scrollLeft = 0; }
      }, { threshold: 0 }).observe(root);
    } else start();
    requestAnimationFrame(function () { requestAnimationFrame(function () { glider.classList.remove('no-anim'); }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      glider.classList.add('no-anim'); moveGlider();
      requestAnimationFrame(function () { glider.classList.remove('no-anim'); });
    });
  });
})();
;

/* Para quem - cards Hoje x Comigo (opcao A) */
(function () {
  document.querySelectorAll('[data-sp-perfis]').forEach(function (root) {
    var cards = Array.prototype.slice.call(root.querySelectorAll('.sp-perfis__card'));
    var active = -1, paused = false;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
      if (i === active) return;
      active = i;
      cards.forEach(function (c, k) {
        c.classList.toggle('is-on', k === i);
        c.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      });
    }
    cards.forEach(function (c, i) {
      c.addEventListener('mouseenter', function () { paused = true; show(i); });
      c.addEventListener('focus', function () { paused = true; show(i); });
      c.addEventListener('click', function () { paused = true; show(i); });
    });
    root.addEventListener('mouseleave', function () { paused = false; });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) paused = false; });
    show(0);
    var pVis = !('IntersectionObserver' in window), pDesk = window.matchMedia('(min-width:761px)');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { pVis = es[0].isIntersecting; }, { threshold: 0.3 }).observe(root);
      new IntersectionObserver(function (es) { if (!es[0].isIntersecting && pDesk.matches) { paused = false; show(0); } }, { threshold: 0 }).observe(root);
    }
    if (!reduce) setInterval(function () { if (pVis && !paused && !document.hidden) show((active + 1) % cards.length); }, 2800);
  });
})();
;

/* Legado: esfumaca idades e valores dentro das linhas de apoio */
(function () {
  var root = document.getElementById('legado');
  if (!root) return;
  var RE = /\+?R\$\s?[\d.,]+(?:\s?(?:M|mil))?(?:\/mês)?|\d{2}(?=\s?anos)/g;
  function wrap(el) {
    if (el.querySelector('.sp-oculto')) return;
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var s = t.nodeValue; RE.lastIndex = 0;
      if (!RE.test(s)) return;
      RE.lastIndex = 0;
      var f = document.createDocumentFragment(), last = 0, m;
      while ((m = RE.exec(s))) {
        f.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement('span'); sp.className = 'sp-oculto'; sp.textContent = m[0];
        f.appendChild(sp); last = m.index + m[0].length;
      }
      f.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(f, t);
    });
  }
  function run() { root.querySelectorAll('.fx-lg-row-sub').forEach(wrap); }
  run();
  new MutationObserver(run).observe(root, { childList: true, subtree: true });
})();
;

/* Fichario: fotos de fundo por frente */
(function () {
  var BASE = '/assets/fichario/' + encodeURIComponent('WhatsApp Image 2026-12-16 at ');
  var PHOTOS = ['/assets/fichario/fichario-banco.jpg', '15.31.14', '15.32.16', '15.32.52', '15.33.28', '15.34.12', '15.34.51', '15.35.25'];
  document.querySelectorAll('[data-sp-fichario]').forEach(function (root) {
    var sheet = root.querySelector('.sp-fichario__sheet');
    var countEl = root.querySelector('[data-sp-count]');
    if (!sheet || !countEl) return;
    var wrap = document.createElement('div');
    wrap.className = 'sp-fichario__photos';
    wrap.setAttribute('aria-hidden', 'true');
    var layers = PHOTOS.map(function (p) {
      if (!p) return null;
      var d = document.createElement('div');
      d.className = 'sp-fichario__photo';
      d.setAttribute('data-bg', 'url("' + (p.charAt(0) === '/' ? p : BASE + encodeURIComponent(p) + '.jpeg') + '")');
      wrap.appendChild(d);
      return d;
    });
    sheet.insertBefore(wrap, sheet.firstChild);
    var near = !('IntersectionObserver' in window);
    function sync() {
      var i = parseInt(countEl.textContent, 10) - 1;
      if (isNaN(i)) return;
      layers.forEach(function (l, k) { if (!l) return; if (near && (k === i || k === (i + 1) % layers.length) && l.hasAttribute('data-bg')) { l.style.backgroundImage = l.getAttribute('data-bg'); l.removeAttribute('data-bg'); } l.classList.toggle('is-on', k === i); });
      sheet.classList.toggle('has-photo', !!layers[i]);
    }
    sync();
    if (!near) { var ioF = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { near = true; ioF.disconnect(); sync(); } }, { rootMargin: '300px 0px' }); ioF.observe(root); }
    new MutationObserver(sync).observe(countEl, { childList: true, characterData: true, subtree: true });
  });
})();
;

/* Fichario no celular: o quadro e a foto ficam parados; so o icone e o titulo acompanham o dedo, e a proxima frente entra pelo outro lado */
(function () {
  document.querySelectorAll('[data-sp-fichario]').forEach(function (root) {
    var sheet = root.querySelector('.sp-fichario__sheet');
    var countEl = root.querySelector('[data-sp-count]');
    var cur = root.querySelector('[data-sp-current]');
    if (!sheet || !countEl || !cur) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var x0 = 0, y0 = 0, dx = 0, t0 = 0, axis = null, active = false, w = 1, timers = [];
    function tabs() { return root.querySelectorAll('.sp-fichario__tab'); }
    function idx() { return parseInt(countEl.textContent, 10) - 1; }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function place(x, op, tr) {
      cur.style.transition = tr || 'none';
      cur.style.translate = x ? x + 'px 0' : '';
      cur.style.opacity = op == null || op >= 1 ? '' : String(op);
    }
    function reset() {
      timers.forEach(clearTimeout); timers = [];
      cur.style.transition = ''; cur.style.translate = ''; cur.style.opacity = ''; cur.style.willChange = '';
      sheet.style.translate = ''; sheet.style.opacity = ''; sheet.style.transition = ''; sheet.style.willChange = '';
    }
    reset();
    sheet.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      reset();
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; axis = null; active = true;
      t0 = performance.now(); w = sheet.offsetWidth || 1;
      cur.style.willChange = 'translate, opacity';
      var c = tabs()[idx()];
      if (c) c.dispatchEvent(new Event('focus'));
    }, { passive: true });
    sheet.addEventListener('touchmove', function (e) {
      if (!active) return;
      var mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
      if (!axis) { if (Math.abs(mx) < 6 && Math.abs(my) < 6) return; axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'; }
      if (axis !== 'x') { active = false; reset(); return; }
      if (e.cancelable) e.preventDefault();
      dx = mx;
      if (reduce) return;
      var i = idx(), n = tabs().length;
      var edge = (dx > 0 && i === 0) || (dx < 0 && i === n - 1);
      var x = edge ? dx * 0.22 : Math.max(-w * 0.45, Math.min(w * 0.45, dx * 0.7));
      place(Math.round(x), edge ? 1 : 1 - Math.min(0.7, Math.abs(x) / w * 1.6));
    }, { passive: false });
    function end() {
      if (!active) return;
      active = false;
      if (axis !== 'x') { reset(); return; }
      var i = idx(), list = tabs(), n = list.length, go = i;
      var speed = Math.abs(dx) / Math.max(1, performance.now() - t0);
      var trig = Math.abs(dx) >= 40 || (Math.abs(dx) >= 16 && speed > 0.3);
      if (trig && dx < 0 && i < n - 1) go = i + 1;
      else if (trig && dx > 0 && i > 0) go = i - 1;
      if (go === i) { place(0, 1, 'translate .3s cubic-bezier(.2,.8,.2,1), opacity .25s ease'); later(reset, 340); return; }
      if (reduce) { list[go].click(); reset(); return; }
      var dir = go > i ? -1 : 1;
      place(dir * Math.round(w * 0.4), 0, 'translate .16s ease-in, opacity .16s ease-in');
      list[go].click();
      later(function () {
        place(-dir * 40, 0, 'none');
        void cur.offsetWidth;
        place(0, 1, 'translate .45s cubic-bezier(.2,.8,.2,1), opacity .32s ease');
      }, 175);
      later(reset, 680);
    }
    sheet.addEventListener('touchend', end);
    sheet.addEventListener('touchcancel', end);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { active = false; reset(); } });
  });
})();
/* Fichario no celular: depois de um toque, volta a passar sozinho; esmaecimento das abas conforme a posicao */
(function () {
  var mq = window.matchMedia('(max-width:760px)');
  document.querySelectorAll('[data-sp-fichario]').forEach(function (root) {
    var tabsEl = root.querySelector('[data-sp-tabs]');
    if (!tabsEl) return;
    var rt = null;
    function resume() {
      if (!mq.matches) return;
      clearTimeout(rt);
      rt = setTimeout(function () { tabsEl.dispatchEvent(new Event('mouseleave')); }, 4000);
    }
    root.addEventListener('touchend', resume, { passive: true });
    root.addEventListener('touchcancel', resume, { passive: true });
    function edges() {
      var max = tabsEl.scrollWidth - tabsEl.clientWidth;
      tabsEl.classList.toggle('fade-l', tabsEl.scrollLeft > 2);
      tabsEl.classList.toggle('fade-r', tabsEl.scrollLeft < max - 2);
    }
    tabsEl.addEventListener('scroll', edges, { passive: true });
    window.addEventListener('resize', edges);
    edges();
  });
})();
/* Celular: bolinhas de posicao nas fileiras de deslizar */
(function () {
  ['#paraquem .sp-perfis', '#atuacao .sp-perfis--at', '#leituras .nw-grid'].forEach(function (q) {
    var row = document.querySelector(q);
    if (!row || !row.children.length) return;
    var n = row.children.length, d = document.createElement('div');
    d.className = 'mob-dots'; d.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < n; k++) d.appendChild(document.createElement('i'));
    row.parentNode.insertBefore(d, row.nextSibling);
    var pend = false;
    function upd() {
      pend = false;
      var w = row.children[0].offsetWidth + 12, k = Math.min(n - 1, Math.round(row.scrollLeft / (w || 1)));
      for (var j = 0; j < n; j++) d.children[j].classList.toggle('on', j === k);
    }
    row.addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  });
})();
/* Celular: cada fileira passa sozinha, na ordem: o card chega, a folha COMIGO sobe, tempo de leitura, proximo card */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mq = window.matchMedia('(max-width:760px)');
  ['#paraquem .sp-perfis', '#atuacao .sp-perfis--at', '#leituras .nw-grid'].forEach(function (q) {
    var row = document.querySelector(q);
    if (!row || row.children.length < 2) return;
    var cards = Array.prototype.slice.call(row.children);
    var flip = !!row.querySelector('.sp-perfis__sheet');
    var vis = false, touching = false, extra = 0, tReveal = null, tNext = null, tSettle = null;
    function idx() {
      var w = cards[0].offsetWidth + 12;
      return Math.max(0, Math.min(cards.length - 1, Math.round(row.scrollLeft / (w || 1))));
    }
    function setOn(i) {
      if (!flip) return;
      cards.forEach(function (c, k) { c.classList.toggle('is-on', k === i); c.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    }
    function clear() { clearTimeout(tReveal); clearTimeout(tNext); tNext = null; }
    function plan() {
      clear();
      if (!mq.matches || !vis || touching) return;
      var i = idx();
      cards.forEach(function (c, k) { if (k !== i) delete c.dataset.fechado; });
      if (flip && !cards[i].classList.contains('is-on') && !cards[i].dataset.fechado) tReveal = setTimeout(function () { setOn(i); }, 600);
      if (reduce) return;
      var wait = (flip ? 4600 : 3800) + extra; extra = 0;
      tNext = setTimeout(next, wait);
    }
    function next() {
      tNext = null;
      if (!mq.matches || !vis || touching) return;
      if (document.hidden) { tNext = setTimeout(next, 1500); return; }
      var to = idx() + 1 >= cards.length ? 0 : idx() + 1;
      var left = cards[to].offsetLeft - cards[0].offsetLeft;
      try { row.scrollTo({ left: left, behavior: 'smooth' }); } catch (e) { row.scrollLeft = left; }
      tSettle = setTimeout(plan, 900);
    }
    if (flip && mq.matches) {
      /* no celular esta sequencia comanda os cards: o rodizio proprio dos cards fica parado */
      cards[0].dispatchEvent(new Event('mouseenter'));
      setOn(-1);
      ['mouseleave', 'focusout'].forEach(function (ev) {
        document.addEventListener(ev, function (e) { if (e.target === row && mq.matches) e.stopImmediatePropagation(); }, true);
      });
    }
    row.addEventListener('scroll', function () {
      clearTimeout(tSettle);
      tSettle = setTimeout(plan, 160);
    }, { passive: true });
    row.addEventListener('touchstart', function () { touching = true; clear(); }, { passive: true });
    function release() { touching = false; extra = 2500; clearTimeout(tSettle); tSettle = setTimeout(plan, 260); }
    row.addEventListener('touchend', release, { passive: true });
    row.addEventListener('touchcancel', release, { passive: true });
    new IntersectionObserver(function (es) {
      var was = vis; vis = es[0].isIntersecting;
      if (vis && !was) plan(); else if (!vis) clear();
    }, { threshold: 0.5 }).observe(row);
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting || !mq.matches) return;
      clear(); clearTimeout(tSettle);
      cards.forEach(function (c) { delete c.dataset.fechado; });
      if (row.scrollLeft > 0) { try { row.scrollTo({ left: 0, behavior: 'instant' }); } catch (e) { row.scrollLeft = 0; } }
      setOn(-1);
    }, { threshold: 0 }).observe(row);
  });
})();
/* Cards Hoje x Comigo: tocar no card aberto volta para o conteudo anterior (ida e volta) */
(function () {
  document.querySelectorAll('.sp-perfis').forEach(function (group) {
    if (!group.querySelector('.sp-perfis__sheet')) return;
    var cards = Array.prototype.slice.call(group.querySelectorAll('.sp-perfis__card'));
    function cardOf(e) { var c = e.target.closest ? e.target.closest('.sp-perfis__card') : null; return c && group.contains(c) ? c : null; }
    /* guarda o estado antes do toque, porque o toque tambem dispara o "passar o mouse" que abre o card */
    group.addEventListener('pointerdown', function (e) { var c = cardOf(e); if (c) { c._downOn = c.classList.contains('is-on'); c._downAt = Date.now(); } }, true);
    group.addEventListener('click', function (e) { var c = cardOf(e); if (c) c._clickOn = c.classList.contains('is-on'); }, true);
    group.addEventListener('click', function (e) {
      var c = cardOf(e); if (!c) return;
      var wasOn = c._downAt && Date.now() - c._downAt < 1500 ? c._downOn : c._clickOn;
      c._downAt = 0;
      if (wasOn) {
        c.classList.remove('is-on'); c.setAttribute('aria-pressed', 'false'); c.dataset.fechado = '1';
      } else {
        delete c.dataset.fechado;
        cards.forEach(function (k) { var on = k === c; k.classList.toggle('is-on', on); k.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      }
    });
  });
})();
;

/* =====================================================================
   TESTE DE MELHORIAS NO CELULAR (teste.html)
   ===================================================================== */
(function () {
  var mob = window.matchMedia('(max-width:760px)');
  var root = document.documentElement;

  /* 1. Videos carregam depois: o do topo depois que a pagina abriu (no celular), o da Atuacao so perto da tela */
  (function () {
    function start(v) {
      if (!v || v.getAttribute('src')) return;
      v.setAttribute('src', v.getAttribute('data-src'));
      try { v.load(); if (!v._tOff) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    }
    /* video fora da tela fica pausado (no celular, decodificar video escondido trava a rolagem) */
    if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          v._tOff = !e.isIntersecting;
          if (v._tOff) { if (!v.paused) { v._tWas = true; v.pause(); } }
          else if (v._tWas && v.getAttribute('src')) { v._tWas = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        });
      }, { threshold: 0 });
      [].forEach.call(document.querySelectorAll('video[autoplay], video.hero-bgv, video.bgv'), function (v) { vio.observe(v); });
    }
    var hero = document.querySelector('video.hero-bgv[data-src]');
    if (hero) {
      if (!mob.matches) start(hero);
      else {
        var go = function () { setTimeout(function () { start(hero); }, 1500); };
        if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
      }
    }
    var others = [].slice.call(document.querySelectorAll('video[data-src]:not(.hero-bgv)'));
    if (!('IntersectionObserver' in window)) { others.forEach(start); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { start(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '400px 0px' });
    others.forEach(function (v) { io.observe(v); });
  })();

  /* 1. Fundos grandes (predio, Evyan a noite) so quando a secao chega perto */
  (function () {
    var els = [].slice.call(document.querySelectorAll('section.quote, .cta-night'));
    if (!('IntersectionObserver' in window)) { els.forEach(function (s) { s.classList.add('t-near'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('t-near'); io.unobserve(e.target); } });
    }, { rootMargin: '600px 0px' });
    els.forEach(function (s) { io.observe(s); });
  })();

  /* 3. Topo some ao rolar para baixo e volta ao rolar para cima */
  (function () {
    var lastY = window.scrollY || 0, hidden = false, navLock = 0, ticking = false, settle = 0;
    var hdr = document.getElementById('hdr');
    function measure() {
      if (!hdr || hidden) return;
      var nav = hdr.querySelector('.nav');
      if (!nav) return;
      var cut = Math.round(hdr.getBoundingClientRect().bottom - nav.getBoundingClientRect().top);
      if (cut > 0 && cut < hdr.offsetHeight) root.style.setProperty('--t-navh', cut + 'px');
    }
    function set(h) {
      if (h === hidden) return;
      if (h) measure();
      hidden = h; root.classList.toggle('t-hdr-hide', h);
      settle = Date.now() + 320; /* espera a animacao antes de decidir de novo */
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a[href^="#"]')) { navLock = Date.now() + 1600; set(false); }
    }, true);
    function upd() {
      ticking = false;
      var y = window.scrollY || 0, dy = y - lastY;
      var maxY = document.documentElement.scrollHeight - window.innerHeight;
      if (!mob.matches || y < 140 || Date.now() < navLock) { set(false); lastY = y; return; }
      /* quique do iPhone no topo/fim da pagina: ignora */
      if (y < 0 || y > maxY - 2) { lastY = Math.min(Math.max(y, 0), maxY); return; }
      if (Date.now() < settle) { lastY = y; return; }
      if (dy > 12) set(true); else if (dy < -12) set(false);
      if (Math.abs(dy) > 12) lastY = y;
    }
    window.addEventListener('resize', function () { if (!hidden) measure(); });
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  })();

  /* 4. Chat so depois da primeira tela e escondido enquanto a pessoa rola */
  (function () {
    var box = document.getElementById('jvbot');
    if (!box) return;
    var t = 0;
    function upd() {
      if (!mob.matches) { box.classList.remove('t-away'); return; }
      var past = (window.scrollY || 0) > window.innerHeight * 0.85;
      clearTimeout(t);
      box.classList.add('t-away');
      if (!past) return;
      t = setTimeout(function () {
        if ((window.scrollY || 0) <= window.innerHeight * 0.85) return;
        /* na area de Contato e no rodape os mesmos botoes ja estao na tela: o chat fica escondido */
        var c = document.getElementById('contato');
        if (c && c.getBoundingClientRect().top < window.innerHeight) return;
        box.classList.remove('t-away');
      }, 1200);
    }
    if (mob.matches) box.classList.add('t-away');
    window.addEventListener('scroll', upd, { passive: true });
  })();

  /* 5. Dica "deslize" nas fileiras; some depois do primeiro deslize */
  (function () {
    ['#paraquem .sp-perfis', '#atuacao .sp-perfis--at', '#leituras .nw-grid'].forEach(function (q) {
      var row = document.querySelector(q);
      if (!row || row.children.length < 2) return;
      var hint = document.createElement('p');
      hint.className = 't-swipe';
      hint.setAttribute('aria-hidden', 'true');
      hint.innerHTML = 'Deslize para ver mais <b>→</b>';
      var dots = row.nextElementSibling && row.nextElementSibling.classList.contains('mob-dots') ? row.nextElementSibling : row;
      dots.parentNode.insertBefore(hint, dots.nextSibling);
      var onTouch = function () { hint.classList.add('t-gone'); row.removeEventListener('touchstart', onTouch); };
      row.addEventListener('touchstart', onTouch, { passive: true });
    });
  })();

  /* 6. Legado: so 2 ajustes visiveis; os outros 3 com um toque. Diagnostico desce para depois do resultado */
  (function () {
    var panel = document.querySelector('#legado .lg-panel');
    if (!panel) return;
    var ctls = [].slice.call(panel.querySelectorAll('.ctl')).filter(function (c) { return c.style.display !== 'none'; });
    if (ctls.length > 2) {
      ctls.slice(2).forEach(function (c) { c.classList.add('t-extra'); });
      var b = document.createElement('button');
      b.type = 'button'; b.className = 't-more';
      b.innerHTML = '<span>Mais 3 ajustes</span><i aria-hidden="true">▾</i>';
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () {
        var on = panel.classList.toggle('t-all');
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
        b.firstChild.textContent = on ? 'Menos ajustes' : 'Mais 3 ajustes';
      });
      ctls[1].parentNode.insertBefore(b, ctls[2]);
    }
    var diag = document.getElementById('diagnostico');
    var main = document.querySelector('#legado .lg-main');
    var home = diag && diag.parentNode, homeNext = diag && diag.nextSibling;
    function place() {
      if (!diag || !main) return;
      if (mob.matches) { if (diag.parentNode !== main.parentNode) { main.parentNode.insertBefore(diag, main.nextSibling); diag.classList.add('t-diag-moved'); } }
      else if (diag.parentNode !== home) { home.insertBefore(diag, homeNext); diag.classList.remove('t-diag-moved'); }
    }
    place();
    if (mob.addEventListener) mob.addEventListener('change', place);
  })();

  /* 8. Texto legal: aberto no computador, recolhido no celular */
  (function () {
    var d = document.querySelector('details.t-legal');
    if (d && !mob.matches) d.open = true;
  })();

  /* 9. Legado: ao sair da tela volta para a primeira aba */
  (function () {
    var lg = document.getElementById('legado');
    if (!lg || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) return;
      var t = lg.querySelector('.fx-lg-tab');
      if (t && t.getAttribute('aria-selected') !== 'true') t.click();
    }, { threshold: 0 }).observe(lg);
  })();
})();
