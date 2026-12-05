(function(){
"use strict";
var NUM="5531990929406";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function wl(t){return"https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
$$("[data-w]").forEach(function(a){a.href=wl(a.dataset.w);a.target="_blank";a.rel="noopener"});
$$(".card .ir svg").forEach(function(s){s.outerHTML="<span aria-hidden='true'>→</span>"});

var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var hasG=typeof gsap!=="undefined"&&typeof ScrollTrigger!=="undefined";
var wide=window.matchMedia("(min-width: 981px)");

/* ---------- faixa ---------- */
var tp=["Treinamentos","Prazos à vista","ARPT","PET","Documentos","Equipamentos","Estoque","Reciclagem","Checklist de NR","Empilhadeira","PGR","LTCAT"];
var th=tp.map(function(t){return"<span>"+t+"</span>"}).join("");
$("#tape").innerHTML=th+th+th+th;

/* ---------- preços ---------- */
var F=1,P="m";
var T={1:{c:149,g:297,k:379},2:{c:199,g:497,k:590}};
function brl(n){return"R$ "+Math.round(n).toLocaleString("pt-BR")}
function pr(el,v){var an=P==="a";$("#"+el).innerHTML=brl(an?v*10:v)+"<small>"+(an?"/ano":"/mês")+"</small>"}
function render(){
  var t=T[F],an=P==="a";
  pr("p1",t.c);pr("p2",t.k);pr("p3",t.g);
  $("#s1").textContent=F===1?"Valores de R$ 149 a R$ 199 por mês, conforme o escopo combinado.":"Referência a partir de R$ 199 por mês para esta faixa.";
  $("#s3").textContent=F===1?"Para empresas com até 100 funcionários.":"Para empresas de 101 a 300 funcionários.";
  var eco=t.c+t.g-t.k;
  $("#s2").innerHTML='<span class="save">'+brl(eco)+" a menos por mês que contratar os dois separados.</span>"+(an?" Equivale a "+brl(t.k*10/12)+" por mês.":"");
}
$$("#swF button").forEach(function(b){b.onclick=function(){$$("#swF button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");F=+b.dataset.f;render()}});
$$("#swP button").forEach(function(b){b.onclick=function(){$$("#swP button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");P=b.dataset.p;render()}});
render();

/* ---------- calculadora ---------- */
var shown=20;
function calc(){
  var i=+$("#rI").value,m=+$("#rM").value;
  $("#rE").max=m;if(+$("#rE").value>m)$("#rE").value=m;
  var e=+$("#rE").value;
  $("#vI").textContent=i;$("#vM").textContent=m;$("#vE").textContent=e;
  var h=Math.round(i*e/60);
  $("#oS").textContent="Em um ano são "+(h*12)+" horas para a equipe usar em campo, treinamento e consultoria.";
  if(hasG&&!reduce){var o={v:shown};gsap.to(o,{v:h,duration:.5,ease:"power2.out",overwrite:true,onUpdate:function(){$("#oH").textContent=Math.round(o.v)+" h"}});}
  else $("#oH").textContent=h+" h";
  shown=h;
}
["rI","rM","rE"].forEach(function(id){$("#"+id).oninput=calc});calc();

/* ---------- antes e depois ---------- */
var ba=$("#ba"),sw=$("#sw");
function flip(on){ba.classList.toggle("on",on);sw.setAttribute("aria-checked",on?"true":"false")}
sw.onclick=function(){ba._u=1;flip(!ba.classList.contains("on"))};
sw.onkeydown=function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();sw.click()}};

/* ---------- galeria Checklist ---------- */
$$("#thC button").forEach(function(b){b.onclick=function(){
  $$("#thC button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  var im=$("#mainC");im.style.opacity=0;
  setTimeout(function(){im.src=b.dataset.src;im.alt=b.dataset.alt;im.style.opacity=1},180);
}});

/* galeria Gestão */
$$("#thG button").forEach(function(b){b.onclick=function(){
  $$("#thG button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  var im=$("#mainG");im.style.opacity=0;
  setTimeout(function(){im.src=b.dataset.src;im.alt=b.dataset.alt;im.style.opacity=1},180);
}});

/* ---------- prazos (Gestão) ---------- */
var dl=$("#deadl");
function kpis(){var rows=$$(".drow",dl);var ok=rows.filter(function(r){return r.classList.contains("ok")}).length;$("#kO").textContent=ok;$("#kV").textContent=rows.length-ok}
function quita(r){
  if(r.classList.contains("ok"))return;
  r.classList.add("ok");r.querySelector(".bar3 i").style.setProperty("--w","100%");
  r.querySelector(".d").textContent="em dia";var b=r.querySelector("button");if(b)b.style.display="none";kpis();
}
$$(".drow button",dl).forEach(function(b){b.onclick=function(){quita(b.closest(".drow"))}});
$("#dAll").onclick=function(){$$(".drow:not(.ok)",dl).forEach(function(r,i){setTimeout(function(){quita(r)},i*320)})};
dl.classList.add("go");

/* ---------- FAQ e chat ---------- */
var BOT=[
 {q:"O que é o Gestão SST?",k:["gestão","gestao","painel","prazo","vencimento","treinamento","arpt","pet","documento","aso","epi","cipa","plano de ação","diretoria"],a:"É o painel da segurança do trabalho da empresa: treinamentos por função com alerta 30 dias antes de vencer, documentos com vencimento, ASO e atestados, EPI e estoque, ARPT e PET com número de controle, acidentes, CIPA, plano de ação e dashboard da diretoria. Cada pessoa vê só o que é dela."},
 {q:"Preciso instalar algum programa?",k:["instal","programa","navegador","baixar","app store"],a:"Não. Os sistemas abrem no navegador do computador e do celular. O técnico entra com usuário e senha e já trabalha."},
 {q:"Quanto custa?",k:["quanto","preço","preco","valor","custa","plano","mensal","mensalidade"],a:function(){var t=T[F];return"Gestão SST "+brl(t.g)+" por mês, Checklist a partir de "+brl(t.c)+" e o Completo (os dois juntos) "+brl(t.k)+", na faixa selecionada. A implantação é de R$ 500 a R$ 1.500, paga uma vez. No anual você paga 10 meses e usa 12. O Conclua SST tem proposta própria."}},
 {q:"Posso trazer minhas planilhas?",k:["planilha","importar","importa","excel","dados antigos"],a:"Sim. A importação das suas planilhas faz parte da implantação, para você não começar do zero."},
 {q:"Meus dados ficam seguros?",k:["segur","dados","sigilo","senha","laudo salv","privacidade"],a:"Cada empresa enxerga só os próprios dados, com acesso por perfil e senha individual. O Conclua SST não guarda nenhum laudo."},
 {q:"Minha equipe não manja de tecnologia",k:["dificuldade","tecnologia","equipe","treinamento da equipe","aprender","difícil","dificil"],a:"A implantação inclui treinamento da equipe. As telas de campo foram feitas para o celular, com botões grandes e poucos passos."},
 {q:"Completo ou separado?",k:["completo","separado","diferença","diferenca","juntos"],a:"O Completo reúne Checklist e Gestão SST por um valor menor que a soma dos dois. Você ganha a operação inteira integrada."},
 {q:"Posso começar por um sistema só?",k:["começar","comecar","crescer","upgrade","trocar de plano","mudar"],a:"Pode. Você muda para o Completo quando quiser, sem perder o que já foi registrado."},
 {q:"Sou cliente da consultoria",k:["consultoria","desconto","cliente da duo"],a:"Quem já é cliente da consultoria DuoSST tem condição especial nos sistemas. Fale com a gente e confirmamos o valor."},
 {q:"O que é o Conclua SST?",k:["conclua","laudo","ltcat","pgr","insalubr","periculos"],a:"Você informa o agente e a medição. O sistema diz se é insalubre, periculoso ou especial, indica EPI e treinamentos e entrega o texto pronto para copiar no documento."},
 {q:"Quantos modelos de checklist?",k:["modelo","checklist","empilhadeira","inspe"],a:"São 113 modelos prontos: empilhadeira, extintores, andaimes, trabalho em altura, veículos, máquinas e mais. Cada item aceita foto e criticidade, e o relatório sai em PDF."}
];
var msgs=$("#msgs"),qs=$("#qs"),chat=$("#chat"),chatb=$("#chatb");
BOT.slice(0,5).forEach(function(b){var x=document.createElement("button");x.type="button";x.textContent=b.q;x.onclick=function(){ask(b.q)};qs.appendChild(x)});
function add(c,h){var d=document.createElement("div");d.className="m "+c;d.innerHTML=h;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ask(q){
  add("u",esc(q));var n=q.toLowerCase(),best=null,sc=0;
  BOT.forEach(function(b){var s=0;b.k.forEach(function(k){if(n.indexOf(k)>-1)s++});if(n===b.q.toLowerCase())s+=5;if(s>sc){sc=s;best=b}});
  setTimeout(function(){
    if(best){var a=typeof best.a==="function"?best.a():best.a;add("b",esc(a)+' <br><a target="_blank" rel="noopener" href="'+wl("Olá! Tenho uma dúvida sobre as soluções empresariais da DuoSST: "+q)+'">Falar com a equipe no WhatsApp</a>')}
    else add("b",'Essa eu prefiro responder com a equipe. <a target="_blank" rel="noopener" href="'+wl("Olá! Tenho uma dúvida sobre as soluções empresariais da DuoSST: "+q)+'">Chamar no WhatsApp</a>');
  },380);
}
$("#cf").onsubmit=function(e){e.preventDefault();var v=$("#ci").value.trim();if(!v)return;$("#ci").value="";ask(v)};
function tg(o){chat.classList.toggle("on",o);chatb.setAttribute("aria-expanded",o?"true":"false")}
chatb.onclick=function(){tg(!chat.classList.contains("on"))};$("#chatx").onclick=function(){tg(false)};

/* ---------- barra fixa que some perto de botão ---------- */
var stk=$("#stk"),vset=new Set(),pastHero=false;
function upd(){stk.classList.toggle("on",pastHero);stk.classList.toggle("off",vset.size>0)}
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)vset.add(e.target);else vset.delete(e.target)});upd()},{rootMargin:"0px"});
  $$("a.btn[data-w]").forEach(function(b){if(!b.closest(".stk")&&!b.closest(".top"))io.observe(b)});
  io.observe($("#planos .plans"));io.observe($("#stage"));io.observe($("#checklist"));io.observe($("#gestao"));io.observe($("#conclua"));
}
function onS(){pastHero=(window.scrollY||0)>640;upd();var h=document.documentElement;var p=(window.scrollY)/(h.scrollHeight-innerHeight);$("#prog").style.transform="scaleX("+Math.min(1,Math.max(0,p))+")"}
addEventListener("scroll",onS,{passive:true});onS();

/* ---------- spotlight dos cartões ---------- */
$$(".card").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")})});

/* ---------- simulação do celular (topo) ---------- */
var lis=$$("#phone li"),phb=$("#phb"),go=$("#phgo"),toast=$("#toast");
function resetPh(){lis.forEach(function(l){l.classList.remove("ok","crit");l.querySelector(".st").textContent=l.dataset.p||"PENDENTE"});phb.style.width="0%";go.classList.remove("on");toast.style.opacity=0}
function mark(i){var l=lis[i],s=l.dataset.s;l.classList.add(s);l.querySelector(".st").textContent=s==="ok"?(l.dataset.e||"EM DIA"):"CRÍTICO";phb.style.width=((i+1)/lis.length*100)+"%"}
function finalPh(){lis.forEach(function(_,i){mark(i)});go.classList.add("on")}

/* ---------- movimento ---------- */
if(!hasG||reduce){
  finalPh();flip(true);
  $$(".nums b").forEach(function(b){b.textContent=b.dataset.n});
  $$(".ly").forEach(function(l){l.classList.remove("hot")});
  $$("#lst li").forEach(function(l){l.classList.add("on")});
  $$(".stp").forEach(function(s){s.classList.add("on")});$("#rail").style.transform="scaleX(1)";
  return;
}
gsap.registerPlugin(ScrollTrigger);
var lenis=null;
if(typeof Lenis!=="undefined"){
  lenis=new Lenis({duration:1.05,smoothWheel:true});
  lenis.on("scroll",ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(e){
    var id=a.getAttribute("href");if(id.length<2)return;var t=$(id);if(!t)return;e.preventDefault();
    lenis.scrollTo(t,{offset:-70});
  })});
}

/* entrada do topo */
gsap.from(".hero .tag,.hero h1,.hero .lead,.hero .cta,.hero .selos,.hero .price",{y:24,opacity:0,duration:.9,stagger:.09,ease:"power3.out",delay:.1});
gsap.from("#hlh",{"--u":0,duration:.9,delay:.8,ease:"power3.out"});
gsap.from(".phone",{y:80,opacity:0,duration:1.1,ease:"power3.out",delay:.3});
gsap.from(".scene .ghost",{x:80,opacity:0,duration:1.2,ease:"power3.out",delay:.5});
gsap.from(".chip",{scale:.7,opacity:0,duration:.6,stagger:.15,ease:"back.out(2)",delay:1});
gsap.to(".chip.c1",{y:-10,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
gsap.to(".chip.c2",{y:10,duration:2.9,yoyo:true,repeat:-1,ease:"sine.inOut"});
gsap.to(".chip.c3",{y:-8,duration:2.6,yoyo:true,repeat:-1,ease:"sine.inOut"});
gsap.to(".scene .ghost",{y:-30,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});

/* loop do celular */
var ptl=gsap.timeline({repeat:-1,repeatDelay:2.4,delay:1.4,onRepeat:resetPh});
resetPh();
[0,1,2,3].forEach(function(i){ptl.add(function(){mark(i)},i*1.0+.2)});
ptl.add(function(){go.classList.add("on")},4.3);
ptl.fromTo(toast,{opacity:0,y:16,xPercent:-50},{opacity:1,y:0,xPercent:-50,duration:.4},4.8);
ptl.to(toast,{opacity:0,duration:.3},7.2);
ptl.to({}, {duration:.1},7.6);

/* progresso na barra, números */
$$(".nums b").forEach(function(b){
  var n=+b.dataset.n,o={v:0};b.textContent="0";
  ScrollTrigger.create({trigger:b,start:"top 92%",once:true,onEnter:function(){gsap.to(o,{v:n,duration:1.6,ease:"power2.out",onUpdate:function(){b.textContent=Math.round(o.v)}})}});
});

/* revelar blocos */
var rev=".sec-n+.w .tag,section h2,.lead,.card,.pl,.extra>div,.risk>div,.box,details,.calc>div,.frame:not(.ly),.checks li,.thumbs,.ba-head,.ba-row,.drow,.kpi,.stp,.tag,.deadl .hd";
var els=$$(rev).filter(function(e){return !e.closest(".hero")&&!e.closest("#stage")&&!e.closest(".chat")&&!e.closest(".stk")&&!e.closest(".top")&&!e.closest(".plans .pl .pr")});
gsap.set(els,{opacity:0,y:26});
ScrollTrigger.batch(els,{start:"top 92%",once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.85,stagger:.07,ease:"power3.out",overwrite:true})}});

/* antes e depois: liga sozinho ao chegar, o usuário pode desligar */
ScrollTrigger.create({trigger:"#ba",start:"top 45%",once:true,onEnter:function(){gsap.delayedCall(.9,function(){if(!ba._u)flip(true)})}});

/* app Checklist: moldura se inclina com a rolagem */
/* barras de prazo entram ao ver */
var drs=$$(".drow .bar3 i",dl);
dl.classList.remove("go");
ScrollTrigger.create({trigger:dl,start:"top 75%",once:true,onEnter:function(){dl.classList.add("go")}});

/* camadas do Conclua */
var A=$("#la"),B=$("#lb"),C=$("#lc"),sc=$("#lsc"),stepEls=$$("#lst li"),layEls=[A,B,C];
function setStep(i){stepEls.forEach(function(l,k){l.classList.toggle("on",k===i)});layEls.forEach(function(l,k){l.classList.toggle("hot",k===i)})}
var layMM=gsap.matchMedia();
layMM.add("(max-width: 980px)",function(){stepEls.forEach(function(l){l.classList.add("on")})});

/* passos */
ScrollTrigger.create({trigger:"#s4",start:"top 75%",end:"bottom 60%",scrub:true,onUpdate:function(s){
  gsap.set("#rail",{scaleX:s.progress});
  $$(".stp").forEach(function(e,i){e.classList.toggle("on",s.progress>=i/4+.02)});
}});

/* oferta: cartão do meio se destaca */
gsap.from(".pl.hot",{scale:.94,duration:.9,ease:"power3.out",scrollTrigger:{trigger:".plans",start:"top 80%",once:true}});

/* fechamento acende */
gsap.fromTo(".fin",{backgroundColor:"#0E0E10"},{backgroundColor:"#16110b",ease:"none",scrollTrigger:{trigger:".fin",start:"top 80%",end:"top 20%",scrub:true}});

window.addEventListener("load",function(){ScrollTrigger.refresh()});
})();

/* 04/12: clique numa tela do Conclua abre em tamanho real pra ler */
(function(){
  var bx=document.createElement("div"); bx.className="zoom"; bx.setAttribute("role","dialog"); bx.setAttribute("aria-label","Tela ampliada");
  bx.innerHTML='<button type="button" aria-label="Fechar">×</button><img alt="">'; document.body.appendChild(bx);
  var im=bx.querySelector("img");
  function fecha(){bx.classList.toggle("on",false)}
  bx.addEventListener("click",fecha); document.addEventListener("keydown",function(e){if(e.key==="Escape")fecha()});
  Array.prototype.forEach.call(document.querySelectorAll(".ly img, .frame img"),function(i){i.style.cursor="zoom-in";i.addEventListener("click",function(){im.src=i.currentSrc||i.src;im.alt=i.alt;bx.classList.add("on")})});
})();

/* 04/12: abas do Conclua no computador, uma tela grande por vez */
(function(){
  var st=document.querySelectorAll("#lst li"),ly=document.querySelectorAll("#lsc .ly"),mq=matchMedia("(min-width:981px)");
  if(!st.length||!ly.length)return;
  function set(i){
    Array.prototype.forEach.call(st,function(l,k){l.classList.toggle("on",k===i);l.setAttribute("aria-selected",k===i?"true":"false")});
    Array.prototype.forEach.call(ly,function(l,k){l.classList.toggle("vis",k===i)});
  }
  Array.prototype.forEach.call(st,function(l,k){
    l.setAttribute("role","tab");l.tabIndex=0;
    l.addEventListener("click",function(){if(mq.matches)set(k)});
    l.addEventListener("keydown",function(e){if(mq.matches&&(e.key==="Enter"||e.key===" ")){e.preventDefault();set(k)}});
  });
  function apply(){
    if(mq.matches){set(0)}
    else{Array.prototype.forEach.call(st,function(l){l.classList.add("on")});Array.prototype.forEach.call(ly,function(l){l.classList.remove("vis")})}
  }
  if(mq.addEventListener)mq.addEventListener("change",apply);apply();
})();

/* 04/12: sequencia animada das telas do Gestão (em código, sem vídeo) */
(function(){
  var reel=document.getElementById("reel");if(!reel)return;
  var scs=Array.prototype.slice.call(reel.querySelectorAll(".sc")),btns=Array.prototype.slice.call(reel.querySelectorAll("#rn button")),capt=document.getElementById("capt");
  var CAP=["Alerta 30 dias antes de vencer","Plano de ação com prazo e custo","Saldo de EPI e aviso de pedido","Indicadores prontos para a diretoria"];
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(i){scs.forEach(function(s,k){s.classList.toggle("on",k===i)});btns.forEach(function(b,k){b.classList.toggle("on",k===i)});capt.textContent=CAP[i]}
  if(typeof gsap==="undefined"||typeof ScrollTrigger==="undefined"||reduce){
    btns.forEach(function(b,k){b.onclick=function(){show(k)}});show(0);return;
  }
  gsap.registerPlugin(ScrollTrigger);
  var tl=gsap.timeline({repeat:-1,paused:true}),D=5,labels=[];
  scs.forEach(function(sc,i){
    var cam=sc.querySelector(".cam"),rgs=sc.querySelectorAll(".rg"),t=i*D,z=+sc.dataset.z;
    labels.push(t);tl.addLabel("s"+i,t);
    tl.set(sc,{opacity:0},t);
    tl.add(function(){show(i);scs.forEach(function(s,k){if(k!==i)s.style.opacity=0})},t);
    tl.fromTo(sc,{opacity:0},{opacity:1,duration:.45,ease:"power1.out"},t);
    tl.fromTo(cam,{scale:1,transformOrigin:"50% 50%"},{scale:z,transformOrigin:sc.dataset.ox+"% "+sc.dataset.oy+"%",duration:3.4,ease:"power2.inOut"},t+.35);
    if(rgs.length){
      tl.fromTo(rgs,{opacity:0,scale:1.12},{opacity:1,scale:1,duration:.35,stagger:.22,ease:"back.out(2)"},t+1.2);
      tl.to(rgs,{opacity:.35,duration:.4,yoyo:true,repeat:1,stagger:.1},t+2.3);
    }
    var mk=sc.querySelector(".mk");
    if(mk){tl.fromTo(mk,{scaleY:1},{scaleY:0,duration:1.5,ease:"power2.out"},t+.7)}
    tl.to(sc,{opacity:0,duration:.4,ease:"power1.in"},t+D-.45);
    tl.set(cam,{scale:1},t+D-.02);
  });
  tl.set({}, {}, scs.length*D);
  btns.forEach(function(b,k){b.onclick=function(){tl.play("s"+k)}});
  ScrollTrigger.create({trigger:reel,start:"top 92%",end:"bottom 8%",onToggle:function(self){if(self.isActive)tl.play();else tl.pause()}});
})();
