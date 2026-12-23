(async()=>{
const $=q=>document.querySelector(q),app=$("#app"),D=window.DATOS,f=n=>n.toLocaleString("es-CO");
await Promise.all([document.fonts.load('800 40px "Fraunces W"'),document.fonts.load('500 20px "Source Sans W"')]).catch(()=>{});
const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches, E=crearEscenas($(".escenas")), EXTRA=1.6;
const barras=$(".barras");E.forEach(()=>barras.append(document.createElement("i")));
const cv=$(".nieve"),nieve=crearNieve(cv),mus=$("#musica");mus.volume=.75;
const medir=()=>{const k=Math.min(devicePixelRatio||1,2);cv.width=app.clientWidth*k;cv.height=app.clientHeight*k};medir();addEventListener("resize",medir);
let i=0,t=0,corre=false,iniciado=false,reloj=0,opNieve=1,abierto=false,saliendo=null;
const IC={pausa:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',sigue:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2Z"/></svg>',
 suena:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>',mudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="m17 9.5 5 5m0-5-5 5"/></svg>'};
const iconos=()=>{$("#pausa").innerHTML=corre?IC.pausa:IC.sigue;$("#pausa").ariaLabel=corre?"Pausar":"Seguir";$("#sonido").innerHTML=mus.muted?IC.mudo:IC.suena;$("#sonido").ariaLabel=mus.muted?"Activar sonido":"Silenciar"};
function ir(n,atras){n=Math.max(0,Math.min(E.length-1,n));const ant=i;if(ant!==n||!iniciado){E.forEach((s,j)=>{const deja=j===ant&&!atras&&ant<n;s.el.style.visibility=j===n||deja?"visible":"hidden"});saliendo=!atras&&ant<n?ant:null}
  i=n;t=atras?.8:0;const s=E[n];s.tl.time(quieto?s.dur:t);app.style.color=s.letra||"#fff";
  [...barras.children].forEach((b,j)=>b.style.setProperty("--v",j<n?1:0));$(".firma-viva")?.remove();cerrarMes();if(n>=7)traerVideo();s.el.focus?.()}
const marcha=v=>{corre=v&&iniciado;corre?mus.play().catch(()=>{}):mus.pause();iconos()};
E[0].el.style.visibility="visible";E[0].tl.time(quieto?4:0);
gsap.ticker.add((_,dt)=>{dt=Math.min(dt,60)/1000;if(!iniciado){if(!quieto){t=Math.min(t+dt,E[0].dur);E[0].tl.time(t);reloj+=dt}}
  else if(corre){reloj+=dt;t+=dt;const s=E[i],tot=s.dur+(s.quieta||EXTRA);if(!quieto)s.tl.time(t);if(saliendo!==null&&t>.8){E[saliendo].el.style.visibility="hidden";saliendo=null}
    barras.children[i].style.setProperty("--v",Math.min(1,t/tot));if(t>=tot&&i<E.length-1&&!quieto)ir(i+1)}
  const o=E[i].nieve&&!quieto?1:0;opNieve+=(o-opNieve)*Math.min(1,dt*5);nieve(reloj,opNieve<.02?0:opNieve)});
$(".entrada").onclick=e=>{iniciado=true;e.currentTarget.remove();$(".mando").hidden=false;marcha(true);if(quieto)ir(1)};
$("#pausa").onclick=()=>marcha(!corre);$("#sonido").onclick=()=>{mus.muted=!mus.muted;iconos()};
/* gestos: tocar avanza, borde izquierdo devuelve, mantener pausa */
let bajo=0,x0=0,habia=false;const libre=e=>!e.target.closest("button,.mes,.esfera");
app.addEventListener("pointerdown",e=>{if(!iniciado||!libre(e))return;bajo=performance.now();x0=e.clientX;habia=corre;if(corre)marcha(false)});
app.addEventListener("pointerup",e=>{if(!bajo)return;const largo=performance.now()-bajo>320,dx=e.clientX-x0;bajo=0;if(abierto){cerrarMes();return}
  if(!largo||Math.abs(dx)>50){const r=app.getBoundingClientRect(),at=Math.abs(dx)>50?dx>0:e.clientX-r.left<r.width*.3;if(at)ir(i-1,true);else if(i<E.length-1)ir(i+1);marcha(true)}else marcha(habia)});
app.addEventListener("pointercancel",()=>{if(bajo){bajo=0;marcha(habia)}});
addEventListener("keydown",e=>{if(e.key==="Escape")return cerrarMes();if(!iniciado||e.target.closest?.("button,[role=button]")&&[" ","Enter"].includes(e.key))return;if(e.key==="ArrowRight")ir(i+1);if(e.key==="ArrowLeft")ir(i-1,true);if(e.key===" "){e.preventDefault();marcha(!corre)}});
let retoma=false;document.addEventListener("visibilitychange",()=>{if(document.hidden){retoma=corre;marcha(false)}else if(retoma)marcha(true)});
/* árbol: cada esfera abre su mes */
const ficha=$(".mes");function cerrarMes(){if(!abierto)return;abierto=false;ficha.classList.remove("ver");ficha.inert=true;marcha(true)}
const pie=$("#e-arbol .pie");pie.textContent="Toca una esfera para ver cómo sonó ese mes.";
document.querySelectorAll(".esfera").forEach(g=>{const m=+g.dataset.mes;g.setAttribute("role","button");g.setAttribute("tabindex","0");g.setAttribute("aria-label","Ver "+D.meses[m]);
  const abre=()=>{ficha.innerHTML=`<button aria-label="Cerrar">×</button><h3>${D.meses[m]}</h3><dl>${[["Personas alcanzadas",D.personasMes],["Mensajes enviados",D.enviadosMes],["Llamadas",D.llamadasMes],["Mensajes de chat",D.chatMes],["Cambios publicados",D.cambiosMes]].map(([n,v])=>`<dt>${n}</dt><dd>${f(v[m])}</dd>`).join("")}</dl>`;
    ficha.querySelector("button").onclick=cerrarMes;marcha(false);abierto=true;ficha.inert=false;ficha.classList.add("ver")};
  g.addEventListener("click",abre);g.addEventListener("keydown",e=>{if(e.key==="Enter")abre()})});
/* compartir */
let video=null,pide=null;const traerVideo=()=>pide||=fetch("assets/sinfonia-2026.mp4").then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>video=new File([b],"sinfonia-2026-mozart-bpo.mp4",{type:"video/mp4"})).catch(()=>{pide=null});
const aviso=m=>{const a=$(".aviso");a.textContent=m;a.classList.add("ver");setTimeout(()=>a.classList.remove("ver"),2600)};
$("#e-cierre .hueco").innerHTML=`<div class="acciones"><button class="si" id="cv">Compartir video</button><div class="fila"><button id="ce">Enviar enlace</button><button id="ov">Ver otra vez</button></div></div>`;
const bajar=()=>{const a=document.createElement("a");a.href=video?URL.createObjectURL(video):"assets/sinfonia-2026.mp4";a.download="sinfonia-2026-mozart-bpo.mp4";a.click();aviso("Video descargado. Súbelo a tu estado.")};
$("#cv").onclick=async()=>{if(!video){traerVideo();return aviso("Preparando el video, toca de nuevo en un momento")}
  try{if(!navigator.canShare?.({files:[video]}))return bajar();await navigator.share({files:[video]})}catch(e){if(e.name!=="AbortError")bajar()}};
$("#ce").onclick=async()=>{const url=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:document.title,text:"Nuestro año en música y números",url});else{await navigator.clipboard.writeText(url);aviso("Enlace copiado")}}catch{}};
$("#ov").onclick=()=>{ir(0,true);t=0;mus.currentTime=0;marcha(true)};
iconos();window.__w={ir,E,marcha};
})();
