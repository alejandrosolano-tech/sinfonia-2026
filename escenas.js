/* Las historias del Wrapped. Cada una arma su DOM y una línea de tiempo en pausa;
   la página (reproductor.js) y el video (video/index.html) usan exactamente estas. */
(function(){
const D=window.DATOS, f=n=>Math.round(n).toLocaleString("es-CO"), NS="http://www.w3.org/2000/svg";
const max=a=>Math.max(...a), pico=a=>a.indexOf(max(a));
// «*palabra*» sale en dorado; cada palabra sube desde su propia máscara
const W=t=>t.split(" ").map(w=>{const o=/^\*(.+)\*([.,:]?)$/.exec(w);
  return `<span class="w"><span${o?' class="oro"':""}>${o?o[1]+o[2]:w}</span></span>`}).join(" ");
const mozart=(w,luna,gorro=true)=>`<div class="mozart" style="--w:${w};--luna:${luna}" aria-hidden="true">
 <div class="cuerpo"><div class="img"></div></div>
 <div class="cabeza"><div class="img"></div>
  <i class="parpado" style="left:25.4%;top:16.8%"></i><i class="parpado" style="left:54%;top:13.3%"></i>
  ${gorro?`<svg class="gorro" viewBox="0 0 200 140"><g transform="rotate(-9 100 120)">
   <path d="M24 112C34 52 78 8 128 14c34 4 54 26 58 52-14-12-28-14-38-8 14 16 22 34 24 54Z" fill="#c8372f"/>
   <path d="M148 58c14 16 22 34 24 54h-22c0-22-6-40-16-52 4-3 9-4 14-2Z" fill="#9f2822"/>
   <rect x="10" y="100" width="176" height="30" rx="15" fill="#fff"/><circle class="pompon" cx="187" cy="70" r="15" fill="#fff"/></g></svg>`:""}
 </div></div>`;
const LETRAS=D.meses.map(m=>m[0].toUpperCase());

function pentagrama(valores,{tinta="#fff",acento="#f4c45e",alto=46}={}){
  const x=i=>7+i*9.55, y=v=>alto-10-(v/max(valores))*(alto-20), p=pico(valores); let s=`<svg viewBox="0 0 100 ${alto+8}" aria-hidden="true">`;
  for(let i=0;i<5;i++)s+=`<line class="raya" x1="0" x2="100" y1="${alto-10-i*6.4}" y2="${alto-10-i*6.4}" stroke="${tinta}" stroke-opacity=".38" stroke-width=".35"/>`;
  valores.forEach((v,i)=>{const c=i===p?acento:tinta, up=y(v)>alto*.36;
    s+=`<g class="nota" data-i="${i}"><line x1="${x(i)+(up?2.3:-2.3)}" x2="${x(i)+(up?2.3:-2.3)}" y1="${y(v)}" y2="${y(v)+(up?-13:13)}" stroke="${c}" stroke-width=".75" stroke-linecap="round"/>
     <ellipse cx="${x(i)}" cy="${y(v)}" rx="2.8" ry="2.05" transform="rotate(-22 ${x(i)} ${y(v)})" fill="${c}"/></g>
     <text class="letra" x="${x(i)}" y="${alto+5}" text-anchor="middle" font-size="4" font-weight="${i===p?800:600}" fill="${c}">${LETRAS[i]}</text>`});
  return `<div class="penta">${s}</svg></div>`;
}
const esfera=(r,c)=>`<circle r="${r}" fill="${c}"/><circle cx="${-r*.32}" cy="${-r*.36}" r="${r*.22}" fill="#fff" opacity=".6"/><rect x="${-r*.2}" y="${-r-1.5}" width="${r*.4}" height="2" rx=".5" fill="#f4c45e"/>`;

/* ayudantes de animación */
const sube=(tl,el,t,o={})=>tl.fromTo(el.querySelectorAll(".w>span"),{yPercent:112},{yPercent:0,duration:.75,ease:"expo.out",stagger:.045,...o},t);
const asoma=(tl,q,t,o={})=>tl.fromTo(q,{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:.6,ease:"power3.out",...o},t);
function cuenta(tl,el,hasta,t,dur=1.5){const o={v:0};el.textContent=f(0);
  tl.fromTo(o,{v:0},{v:hasta,duration:dur,ease:"expo.out",onUpdate(){el.textContent=f(o.v)}},t);
  tl.fromTo(el,{scale:.72,autoAlpha:0,transformOrigin:"0 60%"},{scale:1,autoAlpha:1,duration:.9,ease:"back.out(1.5)"},t);}
function suena(tl,el,t){ // las rayas se tienden y las notas caen una a una
  tl.fromTo(el.querySelectorAll(".raya"),{scaleX:0,transformOrigin:"0 50%"},{scaleX:1,duration:.8,ease:"expo.out",stagger:.05},t);
  tl.fromTo(el.querySelectorAll(".letra"),{autoAlpha:0},{autoAlpha:1,duration:.3,stagger:.06},t+.3);
  tl.fromTo(el.querySelectorAll(".nota"),{autoAlpha:0,y:-22,scale:.4,transformOrigin:"50% 100%"},{autoAlpha:1,y:0,scale:1,duration:.55,ease:"back.out(2.2)",stagger:.09},t+.35);
  tl.to(el.querySelectorAll(".nota"),{y:-1.6,duration:.25,ease:"sine.inOut",stagger:{each:.07},yoyo:true,repeat:7},t+2);}
function canta(tl,el){ // compás de 118 bpm
  const b=60/118*2, n=10;
  tl.fromTo(el.querySelector(".cabeza"),{rotation:-5},{rotation:5,duration:b,ease:"sine.inOut",yoyo:true,repeat:n},0);
  tl.fromTo(el.querySelector(".cuerpo"),{y:"1.2%"},{y:"-1.2%",duration:b/2,ease:"sine.inOut",yoyo:true,repeat:n*2},0);
  if(el.querySelector(".pompon"))tl.fromTo(el.querySelector(".pompon"),{x:-3,y:2},{x:4,y:-3,duration:b,ease:"sine.inOut",yoyo:true,repeat:n},.12);
  [1.5,3.9,4.2,6.4].forEach(t=>tl.to(el.querySelectorAll(".parpado"),{scaleY:1,duration:.07,yoyo:true,repeat:1},t));}

const T=[
{id:"portada",dur:4.4,fondo:"var(--noche)",nieve:1,firma:0,alt:"La sinfonía de 2026, Mozart BPO",
 html:()=>`<div class="luna" style="position:absolute;left:50%;top:39%;width:calc(var(--u)*82);aspect-ratio:1;margin:calc(var(--u)*-41) 0 0 calc(var(--u)*-41);border-radius:50%;background:#f3f8fb;box-shadow:0 0 calc(var(--u)*24) #6ca8c066"></div>
  <div class="robot" style="position:absolute;left:50%;top:41%;transform:translate(-50%,-50%)">${mozart(52,"#f3f8fb")}</div>
  <div class="caja" style="align-items:center;text-align:center;bottom:calc(var(--u)*24)"><h1 class="t t1 empuja">${W("La sinfonía de *2026*")}</h1></div>`,
 anima(tl,e){tl.fromTo(e.querySelector(".luna"),{scale:0},{scale:1,duration:1.1,ease:"back.out(1.3)"},0);
  tl.fromTo(e.querySelector(".mozart"),{y:"115%",autoAlpha:0},{y:"0%",autoAlpha:1,duration:1,ease:"back.out(1.2)"},.3);
  sube(tl,e.querySelector("h1"),.75,{stagger:.09});canta(tl,e);}},

{id:"orquesta",dur:5.4,fondo:"var(--niebla)",letra:"var(--hondo)",alt:`Arrancamos en marzo con ${D.operaciones[0]} operaciones; en octubre ya sonaban ${max(D.operaciones)} a la vez`,
 html:()=>{let s="";for(let i=0;i<14;i++){const c=i%4,r=i/4|0;s+=`<g transform="translate(${12+c*25+(r===3?25:0)} ${16+r*24})"><g class="mus ${i<4?"ini":""}"><path d="M4-11v15M4-11c1 4 7 4 6 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="0" cy="5" rx="5" ry="3.7" transform="rotate(-20 0 5)" fill="currentColor"/></g></g>`}
  return `<div class="caja"><h2 class="t t2">${W(`Arrancamos en marzo con ${D.operaciones[0]} operaciones.`)}</h2>
   <svg class="mus-s empuja" viewBox="0 0 100 102" style="width:100%;max-height:52cqh;overflow:visible" aria-hidden="true">${s}</svg>
   <h2 class="t t2 dos empuja">${W(`En octubre ya sonaban ${max(D.operaciones)} a la vez.`)}</h2></div>`},
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);const m=e.querySelectorAll(".mus"),ini=[...m].slice(0,4),res=[...m].slice(4);
  tl.fromTo(ini,{autoAlpha:0,y:-30,scale:.3,transformOrigin:"50% 80%"},{autoAlpha:1,y:0,scale:1,duration:.6,ease:"back.out(2)",stagger:.12},.8);
  tl.fromTo(res,{autoAlpha:0,y:-30,scale:.3,color:"#c8372f",transformOrigin:"50% 80%"},{autoAlpha:1,y:0,scale:1,duration:.55,ease:"back.out(2.4)",stagger:.09},2.1);
  sube(tl,e.querySelector(".dos"),2.5);
  tl.to(m,{y:-4,duration:.25,ease:"sine.inOut",yoyo:true,repeat:9,stagger:{each:.03}},3.5);}},

{id:"personas",dur:5.4,fondo:"var(--hondo)",alt:`Tocamos para ${f(D.personas)} personas`,
 html:()=>`<div class="caja"><h2 class="t t2">${W("Y el público respondió. Llegamos a")}</h2>
  <div class="n oro cifra" style="font-size:calc(var(--u)*21.5);margin-top:calc(var(--u)*7)"></div>
  <p class="p" style="margin-top:calc(var(--u)*4)">personas en diez meses.</p>
  <div class="empuja">${pentagrama(D.personasMes)}</div><p class="p nota-p" style="margin-top:calc(var(--u)*3);font-size:calc(var(--u)*4.3)">Personas alcanzadas, mes a mes. Octubre: <b>${f(D.personasMes[7])}</b>.</p></div>`,
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);cuenta(tl,e.querySelector(".cifra"),D.personas,.8);asoma(tl,e.querySelector(".p"),1.4);suena(tl,e.querySelector(".penta"),1.7);asoma(tl,e.querySelector(".nota-p"),2.7);}},

{id:"mensajes",dur:5.6,fondo:"var(--rojo)",alt:`${f(D.enviados)} mensajes enviados por SMS, correo y WhatsApp`,
 html:()=>`<div class="teclas" style="position:absolute;left:calc(var(--u)*3);right:calc(var(--u)*3);top:calc(var(--u)*17);bottom:53%;overflow:hidden;display:flex;align-items:flex-start">${D.enviadosMes.map((v,i)=>{const p=i===pico(D.enviadosMes);
   return `<div class="tecla" style="flex:1;height:${24+v/max(D.enviadosMes)*76}%;background:${p?"var(--oro)":"#fff"};border-radius:0 0 calc(var(--u)*2.2) calc(var(--u)*2.2);box-shadow:0 calc(var(--u)*-6) 0 ${p?"var(--oro)":"#fff"};margin:0 calc(var(--u)*.35);display:flex;align-items:flex-end;justify-content:center;padding-bottom:calc(var(--u)*2.6);color:#5a1511;font-weight:750;font-size:calc(var(--u)*4.4)">${LETRAS[i]}</div>`}).join("")}</div>
  <div class="caja" style="top:51%"><div class="n cifra" style="font-size:calc(var(--u)*18.4)"></div>
  <h2 class="t t3" style="margin-top:calc(var(--u)*3)">${W("mensajes salieron de aquí. Casi 9 mil cada día.")}</h2>
  <p class="p empuja canales"><b>${f(D.sms)}</b> SMS<br><b>${f(D.correos)}</b> correos<br><b>${f(D.whatsapp)}</b> por WhatsApp</p></div>`,
 anima(tl,e){const k=e.querySelectorAll(".tecla");tl.fromTo(k,{yPercent:-102},{yPercent:0,duration:.8,ease:"back.out(1.15)",stagger:.08},.3);
  cuenta(tl,e.querySelector(".cifra"),D.enviados,1);sube(tl,e.querySelector("h2"),1.5);asoma(tl,e.querySelector(".canales"),2.3);
  [0,2,4,7,4,2,5,7,9,7].forEach((i,j)=>tl.to(k[i],{yPercent:4,duration:.12,yoyo:true,repeat:1,ease:"power2.out"},2.9+j*.254));}},

{id:"leidos",dur:5.4,fondo:"var(--niebla)",letra:"var(--hondo)",alt:`${f(D.leidos)} mensajes de WhatsApp leídos, casi 7 de cada 10`,
 html:()=>`<div class="caja"><h2 class="t t2">${W("Y no cayeron al vacío. Se leyeron")}</h2>
  <div class="n cifra" style="font-size:calc(var(--u)*25);margin-top:calc(var(--u)*6);color:var(--rojo)"></div><p class="p" style="margin-top:calc(var(--u)*3)">de nuestros mensajes de WhatsApp.</p>
  <svg class="empuja" viewBox="0 0 100 62" style="width:100%;max-height:36cqh;overflow:visible" aria-hidden="true">${[...Array(10)].map((_,i)=>{const s=i<7,x=(i%2)*51,y=(i/2|0)*12.6;
   return `<g class="glo"><rect x="${x}" y="${y}" width="49" height="10.4" rx="5.2" fill="${s?"#175680":"#c5d6e1"}"/><rect x="${x+5}" y="${y+4.1}" width="${17+i*7%11}" height="2.2" rx="1.1" fill="#fff" opacity="${s?.55:.8}"/>${s?`<path class="chulo" pathLength="100" d="M${x+34} ${y+5.4}l2.4 2.4 5-5.2M${x+38.6} ${y+7}l.8.8 5-5.2" fill="none" stroke="#f4c45e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`:""}</g>`}).join("")}</svg>
  <h2 class="t t2 dos empuja">${W("Casi 7 de cada 10.")}</h2></div>`,
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);cuenta(tl,e.querySelector(".cifra"),D.leidos,.8);asoma(tl,e.querySelector(".p"),1.3);
  tl.fromTo(e.querySelectorAll(".glo"),{autoAlpha:0,scale:.3,y:14,transformOrigin:"50% 100%"},{autoAlpha:1,scale:1,y:0,duration:.5,ease:"back.out(1.9)",stagger:.08},1.2);
  tl.fromTo(e.querySelectorAll(".chulo"),{strokeDasharray:"100 120",strokeDashoffset:104},{strokeDashoffset:0,duration:.4,ease:"power2.out",stagger:.13},2);sube(tl,e.querySelector(".dos"),2.7);}},

{id:"llamadas",dur:5.8,fondo:"var(--pino)",alt:`${f(D.llamadas)} llamadas; 94 de cada 100 las atendió un agente de IA`,
 html:()=>{let s="";for(let i=0;i<100;i++)s+=`<circle class="pt" cx="${5+i%10*10}" cy="${5+(i/10|0)*10}" r="3.5" fill="${i<Math.floor(D.llamadasIA/D.llamadas*100)?"#f4c45e":"#fff"}"/>`;
  return `<div class="caja"><div class="n cifra" style="font-size:calc(var(--u)*22)"></div><h2 class="t t2" style="margin-top:calc(var(--u)*3)">${W("llamadas al aire.")}</h2>
  <svg class="empuja puntos" viewBox="0 0 100 100" style="width:min(100%,44cqh);align-self:center" aria-hidden="true">${s}</svg>
  <h2 class="t t3 dos empuja">${W(`*${Math.floor(D.llamadasIA/D.llamadas*100)}* de cada 100 las atendió un agente de IA que ustedes afinaron.`)}</h2></div>`},
 anima(tl,e){cuenta(tl,e.querySelector(".cifra"),D.llamadas,.35);sube(tl,e.querySelector("h2"),.8);
  tl.fromTo(e.querySelectorAll(".pt"),{scale:0,transformOrigin:"50% 50%"},{scale:1,duration:.5,ease:"back.out(2.5)",stagger:{each:.014,from:"center",grid:[10,10]}},1.3);
  sube(tl,e.querySelector(".dos"),2.6);
  tl.to(e.querySelectorAll(".pt"),{scale:.62,duration:.4,ease:"sine.inOut",yoyo:true,repeat:5,stagger:{each:.05,from:"center",grid:[10,10]}},3.2);}},

{id:"madrugada",dur:5.6,firma:0,fondo:"#0a1b2e",alt:`${f(D.noche)} mensajes de chat entre las 10 de la noche y las 6 de la mañana`,
 html:()=>{const r=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};let s="",k=0;
  [[0,17,40],[15,14,58],[28,19,34],[45,15,70],[59,17,46],[75,13,62],[87,14,38]].forEach(([x,w,h],b)=>{s+=`<g class="torre"><rect x="${x}" y="${84-h}" width="${w}" height="${h+30}" fill="${b%2?"#17405f":"#12334d"}"/>`;
   for(let yy=84-h+5;yy<80;yy+=7.2)for(let xx=x+2.6;xx<x+w-3;xx+=4.2)s+=`<rect class="${r(++k)>.42?"luz":""}" x="${xx}" y="${yy}" width="2.3" height="3.4" rx=".4" fill="${r(k)>.42?"#f4c45e":"#0c2438"}"/>`;s+="</g>"});
  let st="";for(let i=0;i<34;i++)st+=`<i class="est" style="position:absolute;left:${r(i+300)*100}%;top:${r(i+500)*58}%;width:calc(var(--u)*${.5+r(i+40)*.7});aspect-ratio:1;border-radius:50%;background:#fff"></i>`;
  return `${st}<svg viewBox="0 0 101 84" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:auto" aria-hidden="true">${s}</svg>
  <div class="caja"><h2 class="t t2">${W("Mientras la ciudad dormía, seguíamos sonando.")}</h2><div class="n oro cifra" style="font-size:calc(var(--u)*30);margin-top:calc(var(--u)*7)"></div>
  <p class="p" style="margin-top:calc(var(--u)*3)">mensajes de chat entre las 10 de la noche y las 6 de la mañana.</p></div>`},
 anima(tl,e){tl.fromTo(e.querySelectorAll(".est"),{autoAlpha:0,scale:0},{autoAlpha:1,scale:1,duration:.5,stagger:.03},.4);
  tl.fromTo(e.querySelectorAll(".torre"),{yPercent:110},{yPercent:0,duration:.9,ease:"expo.out",stagger:{each:.07,from:"center"}},.3);
  sube(tl,e.querySelector("h2"),.45);cuenta(tl,e.querySelector(".cifra"),D.noche,1);asoma(tl,e.querySelector(".p"),1.6);
  tl.fromTo(e.querySelectorAll(".luz"),{opacity:.08},{opacity:1,duration:.25,stagger:{amount:2.2,from:"random"}},1.3);
  tl.to(e.querySelectorAll(".est"),{opacity:.3,duration:.6,ease:"sine.inOut",yoyo:true,repeat:5,stagger:{each:.05}},2.2);}},

{id:"crescendo",dur:5.4,fondo:"var(--oro)",letra:"#3a2603",alt:`Los mensajes de chat crecieron de ${f(D.chatMes[1])} en abril a ${f(D.chatMes[8])} en noviembre`,
 html:()=>{const v=D.chatMes.slice(1),X=i=>i*12.5,h=i=>Math.max(1.2,v[i]/max(v)*30);
  const cur=(q)=>q.slice(1).map((b,i)=>{const a=q[i],m=(a[0]+b[0])/2;return`C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`}).join(""),A=v.map((_,i)=>[X(i),34-h(i)]),B=v.map((_,i)=>[X(i),34+h(i)]).reverse();
  return `<div class="caja"><h2 class="t t1" style="font-size:calc(var(--u)*13.4)">${W("Los chats: puro crescendo.")}</h2>
  <svg class="empuja cres" viewBox="0 0 100 76" style="width:100%;overflow:visible" aria-hidden="true"><defs><clipPath id="cresc"><rect class="corte" x="-1" y="-2" width="102" height="72"/></clipPath></defs>
   <g clip-path="url(#cresc)"><path class="onda" d="M${A[0]}${cur(A)}L${B[0]}${cur(B)}Z" fill="#c8372f"/></g>
   ${v.map((_,i)=>`<text class="letra" x="${Math.min(98,Math.max(2,X(i)))}" y="75" text-anchor="middle" font-size="4" font-weight="700" fill="#3a2603">${LETRAS[i+1]}</text>`).join("")}</svg>
  <p class="p empuja" style="font-size:calc(var(--u)*6)"><b>${f(v[0])}</b> mensajes en abril.<br><b>${f(v[7])}</b> en noviembre.</p>
  <h2 class="t t2 dos" style="margin-top:calc(var(--u)*4)">${W(`${Math.floor(v[7]/v[0])} veces más.`)}</h2></div>`},
 anima(tl,e){sube(tl,e.querySelector("h2"),.35,{stagger:.08});tl.fromTo(e.querySelector(".corte"),{scaleX:0,transformOrigin:"0 50%"},{scaleX:1,duration:2,ease:"power2.inOut"},.9);
  tl.fromTo(e.querySelectorAll(".letra"),{autoAlpha:0},{autoAlpha:1,duration:.3,stagger:.17},1);
  tl.to(e.querySelector(".onda"),{scaleY:1.09,transformOrigin:"50% 50%",duration:.254,ease:"sine.inOut",yoyo:true,repeat:13},2.9);
  asoma(tl,e.querySelector(".p"),2.1);sube(tl,e.querySelector(".dos"),2.8);}},

{id:"fortissimo",dur:5.2,fondo:"var(--noche)",alt:`Octubre fue el mes más fuerte: ${f(D.enviadosMes[7])} mensajes en 31 días`,
 html:()=>`<div class="efes t oro" aria-hidden="true" style="position:absolute;left:calc(var(--u)*10);top:13%;font-size:calc(var(--u)*74);line-height:.8;font-weight:900;font-style:italic;transform:skewX(-12deg);letter-spacing:-.16em"><span style="display:inline-block">f</span><span style="display:inline-block">f</span></div>
  <div class="caja"><div class="empuja"><p class="p">El fortissimo del año</p><h2 class="t t1" style="margin-top:calc(var(--u)*2)">${W("Octubre")}</h2>
  <div class="n cifra" style="font-size:calc(var(--u)*17);margin-top:calc(var(--u)*6)"></div><p class="p dos" style="margin-top:calc(var(--u)*3)">mensajes en 31 días. Casi un millón, y nadie perdió el compás.</p></div></div>`,
 anima(tl,e){const s=e.querySelectorAll(".efes span");tl.fromTo(s,{scale:2.2,autoAlpha:0,rotation:12,transformOrigin:"50% 70%"},{scale:1,autoAlpha:1,rotation:0,duration:.55,ease:"power4.out",stagger:.28},.4);
  tl.fromTo(e.querySelector(".caja"),{x:0},{keyframes:{x:[0,-9,8,-5,3,0]},duration:.45},.75);
  tl.to(s,{scale:1.045,duration:.254,ease:"sine.inOut",yoyo:true,repeat:15,stagger:.127},1.5);
  asoma(tl,e.querySelector(".p"),.9);sube(tl,e.querySelector("h2"),1);cuenta(tl,e.querySelector(".cifra"),D.enviadosMes[7],1.4);asoma(tl,e.querySelector(".dos"),2.2);}},

{id:"record",dur:5.4,fondo:"var(--niebla)",letra:"var(--hondo)",alt:`Día récord de chat: 18 de diciembre, ${f(D.record)} mensajes. La hora más movida, las 4 de la tarde`,
 html:()=>{const p=pico(D.horas);let s="";D.horas.forEach((v,h)=>{const L=5+v/max(D.horas)*24;s+=`<g transform="rotate(${h*15} 60 60)"><line class="hr" x1="60" x2="60" y1="34" y2="${34-L}" stroke="${h===p?"#c8372f":"#2c7fa8"}" stroke-width="4.6" stroke-linecap="round"/></g>`});
  return `<div class="caja"><p class="p">El día que más conversamos</p><h2 class="t t2" style="margin-top:calc(var(--u)*2)">${W(`18 de diciembre: ${f(D.record)} mensajes de chat.`)}</h2>
  <svg class="empuja" viewBox="0 0 120 120" style="width:min(100%,46cqh);align-self:center;overflow:visible" aria-hidden="true">${s}<text class="hora" x="60" y="59" text-anchor="middle" font-family="Fraunces W" font-weight="800" font-size="12.5" letter-spacing="-.4" fill="#c8372f">4 p.m.</text><text class="hora" x="60" y="67" text-anchor="middle" font-size="5" font-weight="650" fill="#175680">hora pico</text></svg>
  <h2 class="t t3 dos empuja">${W("El récord llegó en plena novena.")}</h2></div>`},
 anima(tl,e){asoma(tl,e.querySelector(".p"),.35);sube(tl,e.querySelector("h2"),.5);
  tl.fromTo(e.querySelectorAll(".hr"),{scaleY:0,autoAlpha:0,transformOrigin:"50% 100%"},{scaleY:1,autoAlpha:1,duration:.7,ease:"back.out(1.7)",stagger:.045},1.1);
  tl.fromTo(e.querySelectorAll(".hora"),{autoAlpha:0,scale:.5,transformOrigin:"50% 50%"},{autoAlpha:1,scale:1,duration:.6,ease:"back.out(2)",stagger:.1},2);sube(tl,e.querySelector(".dos"),2.6);}},

{id:"funciones",dur:5.4,fondo:"var(--rojo)",alt:`${f(D.campanas)} campañas, más de seis al día`,
 html:()=>`<div class="caja"><h2 class="t t2">${W("Cada campaña fue una función. Y hubo")}</h2>
  <div class="bols empuja" style="position:relative;width:100%;height:calc(var(--u)*78)" aria-hidden="true">${[-13,9,-6,5,-2].map((g,i)=>`<div class="bol" data-g="${g}" style="position:absolute;inset:calc(var(--u)*14) 0 auto 0;height:calc(var(--u)*46);border-radius:calc(var(--u)*4);background:${["#f4c45e","#e6eff5","#6ca8c0","#1d5644","#fff"][i]};-webkit-mask:radial-gradient(circle calc(var(--u)*4) at 0 50%,#0000 98%,#000) 0 0/51% 100% no-repeat,radial-gradient(circle calc(var(--u)*4) at 100% 50%,#0000 98%,#000) 100% 0/51% 100% no-repeat;mask:radial-gradient(circle calc(var(--u)*4) at 0 50%,#0000 98%,#000) 0 0/51% 100% no-repeat,radial-gradient(circle calc(var(--u)*4) at 100% 50%,#0000 98%,#000) 100% 0/51% 100% no-repeat;color:var(--rojo);display:grid;place-items:center">${i===4?`<div style="text-align:center"><div class="n cifra" style="font-size:calc(var(--u)*24)"></div><div style="font-weight:700;font-size:calc(var(--u)*4.4);color:#5a1511;margin-top:calc(var(--u)*2.5)">campañas en escena</div></div>`:""}</div>`).join("")}</div>
  <h2 class="t t2 dos empuja">${W("Más de seis estrenos al día.")}</h2></div>`,
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);e.querySelectorAll(".bol").forEach((b,i)=>tl.fromTo(b,{y:"120cqh",rotation:(i%2?40:-40)},{y:0,rotation:+b.dataset.g,duration:.85,ease:"back.out(1.1)"},.6+i*.16));
  cuenta(tl,e.querySelector(".cifra"),D.campanas,1.5);sube(tl,e.querySelector(".dos"),2.5);
  e.querySelectorAll(".bol").forEach((b,i)=>tl.to(b,{rotation:+b.dataset.g*1.35,duration:.5,ease:"sine.inOut",yoyo:true,repeat:7},2.9));}},

{id:"elenco",dur:5.4,fondo:"var(--oro)",letra:"#3a2603",alt:`${f(D.nuevos)} personas nuevas se sumaron a la plataforma`,
 html:()=>{const F=11,rad=i=>15+i*3.55,tot=[...Array(F)].reduce((a,_,i)=>a+rad(i),0);let q=D.nuevos,s="";
  for(let i=0;i<F;i++){const n=i===F-1?q:Math.round(D.nuevos*rad(i)/tot);q-=n;s+=`<g class="fila">`;for(let j=0;j<n;j++){const a=Math.PI*(.02+.96*j/(n-1));s+=`<circle cx="${(50-Math.cos(a)*rad(i)*.98).toFixed(2)}" cy="${(54-Math.sin(a)*rad(i)).toFixed(2)}" r=".98" fill="${(i*7+j*3)%5?"#c8372f":"#175680"}"/>`}s+="</g>"}
  return `<div class="caja"><h2 class="t t2">${W("La orquesta también creció por dentro.")}</h2>
  <svg class="empuja" viewBox="0 0 100 58" style="width:100%;overflow:visible" aria-hidden="true">${s}<path class="tarima" d="M39 55a11 11 0 0 1 22 0Z" fill="#3a2603"/></svg>
  <div class="n cifra empuja" style="font-size:calc(var(--u)*36)"></div><h2 class="t t3 dos" style="margin-top:calc(var(--u)*3)">${W("personas nuevas tomaron su lugar en la plataforma.")}</h2></div>`},
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);tl.fromTo(e.querySelector(".tarima"),{scale:0,transformOrigin:"50% 100%"},{scale:1,duration:.6,ease:"back.out(1.6)"},.7);
  tl.fromTo(e.querySelectorAll(".fila"),{autoAlpha:0,scale:.55,svgOrigin:"50 54"},{autoAlpha:1,scale:1,duration:.7,ease:"back.out(1.6)",stagger:.11},.9);
  cuenta(tl,e.querySelector(".cifra"),D.nuevos,1.5);sube(tl,e.querySelector(".dos"),2.1);
  tl.to(e.querySelectorAll(".fila"),{scale:1.035,svgOrigin:"50 54",duration:.254,ease:"sine.inOut",yoyo:true,repeat:9,stagger:.05},2.9);}},

{id:"equipo",dur:5.4,fondo:"var(--azul)",alt:`${f(D.cambios)} cambios publicados en la plataforma`,
 html:()=>`<div class="caja"><h2 class="t t2">${W("Mientras sonaba, ustedes seguían componiendo.")}</h2>
  <div class="n cifra" style="font-size:calc(var(--u)*30);margin-top:calc(var(--u)*8)"></div><p class="p" style="margin-top:calc(var(--u)*3)">cambios publicados en la plataforma.<br><b>Más de siete al día.</b></p>
  <div class="empuja">${pentagrama(D.cambiosMes,{acento:"#ffd98a"})}</div></div>`,
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);cuenta(tl,e.querySelector(".cifra"),D.cambios,1);asoma(tl,e.querySelector(".p"),1.6);suena(tl,e.querySelector(".penta"),1.9);}},

{id:"arbol",dur:8,quieta:10,fondo:"#0d2f2a",nieve:1,alt:"El año en un árbol: una esfera por mes",
 html:()=>{const P=[[50,30],[38,45],[61,48],[30,64],[50,66],[70,69],[22,86],[41,88],[60,90],[79,92]],C=["#c8372f","#6ca8c0","#f4c45e","#fff"];
  let g="";[24,40,58,78,100].forEach((y,i)=>{const a=8+i*9;g+=`<path class="guir" pathLength="100" d="M${50-a} ${y}C${50-a*.4} ${y+9+i} ${50+a*.4} ${y+9+i} ${50+a} ${y+2}" fill="none" stroke="#f4c45e" stroke-width=".7" stroke-linecap="round"/>`});
  return `<div class="caja" style="text-align:center"><h2 class="t t2">${W("Un año, *una* *esfera* por mes.")}</h2>
  <svg class="empuja" viewBox="0 -7 100 131" style="width:min(100%,45cqh);align-self:center;overflow:visible" role="group" aria-label="Árbol con los meses del año"><path class="copa" d="M50 9C54 28 68 34 70 42 64 43 62 42 62 42 68 56 82 62 85 70 78 72 74 71 74 71 80 86 93 94 97 105 66 113 34 113 3 105 7 94 20 86 26 71 26 71 22 72 15 70 18 62 32 56 38 42 38 42 36 43 30 42 32 34 46 28 50 9Z" fill="#1d6a52"/>
   <rect class="tronco" x="45" y="110" width="10" height="12" rx="2" fill="#7b4a2b"/>${g}
   ${P.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="esfera" data-mes="${i}">${esfera(4+D.enviadosMes[i]/max(D.enviadosMes)*3.4,C[i%4])}<text y="1.7" text-anchor="middle" font-size="4.6" font-weight="800" fill="${i%4===0?"#fff":"#12313f"}">${LETRAS[i]}</text></g></g>`).join("")}
   <path class="estrella" d="M50-3l3.4 7.6 8.2.8-6.2 5.5 1.8 8.1L50 14.8 42.8 19l1.8-8.1-6.2-5.5 8.2-.8Z" fill="#f4c45e"/></svg>
  <p class="p empuja pie">Entre más grande la esfera, más mensajes enviados.</p></div>`},
 anima(tl,e){sube(tl,e.querySelector("h2"),.35);tl.fromTo(e.querySelector(".copa"),{scale:0,transformOrigin:"50% 100%"},{scale:1,duration:.9,ease:"back.out(1.3)"},.6);
  tl.fromTo(e.querySelector(".tronco"),{scaleY:0,transformOrigin:"50% 100%"},{scaleY:1,duration:.3},.5);
  tl.fromTo(e.querySelectorAll(".guir"),{strokeDasharray:"100 120",strokeDashoffset:101},{strokeDashoffset:0,duration:.6,stagger:.12,ease:"power2.inOut"},1.3);
  tl.fromTo(e.querySelectorAll(".esfera"),{scale:0,transformOrigin:"50% 0%"},{scale:1,duration:.6,ease:"back.out(2.6)",stagger:.1},1.8);
  tl.fromTo(e.querySelector(".estrella"),{scale:0,rotation:-200,transformOrigin:"50% 50%"},{scale:1,rotation:0,duration:.9,ease:"back.out(1.8)"},2.9);
  tl.fromTo(e.querySelectorAll(".esfera"),{rotation:0},{rotation:7,duration:.5,ease:"sine.inOut",yoyo:true,repeat:33,stagger:.05},3.2);asoma(tl,e.querySelector(".pie"),3);}},

{id:"cierre",dur:5.4,fondo:"var(--hondo)",nieve:1,firma:0,alt:"Gracias, equipo. Feliz Navidad y próspero 2027",
 html:()=>`<div class="luna" style="position:absolute;left:50%;top:27%;width:calc(var(--u)*62);aspect-ratio:1;margin:calc(var(--u)*-31) 0 0 calc(var(--u)*-31);border-radius:50%;background:#f3f8fb;box-shadow:0 0 calc(var(--u)*24) #6ca8c088"></div>
  <div class="robot" style="position:absolute;left:50%;top:29%;transform:translate(-50%,-50%)">${mozart(39,"#f3f8fb")}</div>
  ${[[12,17],[83,14],[88,33],[9,36],[77,42]].map(([x,y],i)=>`<svg class="vuela" viewBox="-6 -14 18 24" style="position:absolute;left:${x}%;top:${y}%;width:calc(var(--u)*${7+i%3})" aria-hidden="true"><path d="M4-11v15M4-11c1 4 7 4 6 10" fill="none" stroke="#f4c45e" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="0" cy="5" rx="5" ry="3.7" transform="rotate(-20 0 5)" fill="#f4c45e"/></svg>`).join("")}
  <div class="caja" style="top:50%;bottom:calc(var(--u)*14);text-align:center"><h2 class="t t1" style="font-size:calc(var(--u)*13)">${W("Gracias, equipo.")}</h2>
  <p class="t t3 dos" style="margin-top:calc(var(--u)*4);font-weight:560">${W("Feliz Navidad y un *2027* que suene todavía mejor.")}</p><div class="hueco empuja"></div></div>
  <p class="credito" style="position:absolute;left:0;right:0;bottom:calc(var(--u)*4.5);text-align:center;font-size:calc(var(--u)*2.7);line-height:1.4;opacity:.75">Datos de marzo al ${D.corte}<br>Música: We Wish you a Merry Christmas,<br>Kevin MacLeod (incompetech.com), CC BY 4.0</p>`,
 anima(tl,e){tl.fromTo(e.querySelector(".luna"),{scale:0},{scale:1,duration:.9,ease:"back.out(1.3)"},.2);tl.fromTo(e.querySelector(".mozart"),{scale:0,transformOrigin:"50% 100%"},{scale:1,duration:.9,ease:"back.out(1.6)"},.5);
  sube(tl,e.querySelector("h2"),.9,{stagger:.1});sube(tl,e.querySelector(".dos"),1.4);
  e.querySelectorAll(".vuela").forEach((v,i)=>{tl.fromTo(v,{autoAlpha:0,scale:0},{autoAlpha:1,scale:1,duration:.5,ease:"back.out(2.4)"},1.2+i*.14);tl.fromTo(v,{y:0,rotation:-8},{y:-22,rotation:10,duration:1,ease:"sine.inOut",yoyo:true,repeat:6},1.2+i*.14)});canta(tl,e);}}
];

window.crearEscenas=function(cont){return T.map((s,i)=>{const e=document.createElement("section");e.className="escena";e.id="e-"+s.id;e.dataset.nieve=s.nieve||0;
  e.setAttribute("aria-label",s.alt);e.style.cssText=`--fondo:${s.fondo};z-index:${i+1};`+(s.letra?`--letra:${s.letra}`:"");
  e.innerHTML=s.html()+(s.firma===0?"":`<p class="firma">Mozart BPO · 2026</p>`);cont.append(e);
  const tl=gsap.timeline({paused:true});
  if(i)tl.fromTo(e,{clipPath:"circle(0% at 50% 100%)"},{clipPath:"circle(150% at 50% 100%)",duration:.75,ease:"power3.inOut"},0);
  s.anima(tl,e);return{...s,el:e,tl}})};

/* Nieve como función pura del tiempo: igual en la página que en el video */
window.crearNieve=function(cv){const c=cv.getContext("2d"),r=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
  return(t,op)=>{const w=cv.width,h=cv.height;c.clearRect(0,0,w,h);if(op<=0)return;c.fillStyle="#fff";
    for(let i=0;i<70;i++){const z=.35+r(i)*.65,y=((r(i+99)+t*.055*z*1.6)%1.08-.04)*h,x=(r(i+7)+Math.sin(t*.7*z+i)*.03)*w;c.globalAlpha=op*(.3+z*.55);c.beginPath();c.arc(x,y,w*.0062*z,0,7);c.fill()}c.globalAlpha=1}};
})();
