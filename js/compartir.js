/* Compartir el bus pintado: cada diseño tiene su propio enlace y quien lo abre ve llegar su bus.
   El enlace lo arma y lo lee disenos.js (VEJ.bus). Las medidas del bus son las de img/v3/bus-lado.webp: 1800 x 599. */
(function(){
"use strict";
var V=window.VEJ,B=V&&V.bus,root=document.documentElement;if(!B){root.classList.remove("regalado");return}
var $=function(i){return document.getElementById(i)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function lienzo(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
/* "transportes lima" se lee "Transportes Lima"; si ya trae mayúsculas, se respeta */
function bonito(s){return s!==s.toLowerCase()?s:s.split(" ").map(function(w,i){return w.length>3||!i?w.charAt(0).toUpperCase()+w.slice(1):w}).join(" ")}

/* ---------- imagen para mandar: el letrero con el nombre, el bus y el contacto ---------- */
var marca=new Image();
function focos(s,w,h,alto){var o=lienzo(w,h),q=o.getContext("2d"),p=lienzo(7,7),y=p.getContext("2d"),z=alto;q.textAlign="center";q.textBaseline="middle";
  do{q.font="800 "+z+"px Archivo, Arial, sans-serif";z-=3}while(q.measureText(s).width>w&&z>26);
  q.fillStyle="#ffb224";q.fillText(s,w/2,h/2+z*.05);y.arc(3.5,3.5,2.9,0,7);y.fill();q.globalCompositeOperation="destination-in";q.fillStyle=q.createPattern(p,"repeat");q.fillRect(0,0,w,h);return o}
function tarjeta(d){var L=1080,c=lienzo(L,L),q=c.getContext("2d"),g=q.createRadialGradient(540,560,60,540,560,820),n=(d.emp||"Tu empresa").toUpperCase(),r=d.rut.toUpperCase().replace(/\s*[-,·]\s*/g," · "),al=r?264:190,y=r?452:420,p=lienzo(7,7),k=p.getContext("2d"),o;
  g.addColorStop(0,"#2a3a92");g.addColorStop(.55,"#101a4a");g.addColorStop(1,"#060919");q.fillStyle=g;q.fillRect(0,0,L,L);
  q.beginPath();q.roundRect?q.roundRect(60,74,960,al,30):q.rect(60,74,960,al);q.fillStyle="#08080f";q.fill();q.strokeStyle="rgba(255,255,255,.2)";q.lineWidth=3;q.stroke();
  k.fillStyle="#2a2415";k.arc(3.5,3.5,2.2,0,7);k.fill();q.save();q.clip();q.fillStyle=q.createPattern(p,"repeat");q.fillRect(60,74,960,al);q.shadowColor="rgba(255,150,10,.85)";q.shadowBlur=26;q.drawImage(focos(n,868,150,118),106,r?88:94);if(r)q.drawImage(focos(r,868,84,54),106,234);q.restore();
  g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba(0,0,12,.75)");g.addColorStop(.6,"rgba(0,0,12,.4)");g.addColorStop(1,"rgba(0,0,12,0)");q.save();q.translate(530,y+344);q.scale(500,34);q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();
  B.foto(q,20,y,1052,350);
  if(marca.naturalWidth){o=lienzo(340,74);k=o.getContext("2d");k.drawImage(marca,0,0,340,74);k.globalCompositeOperation="source-in";k.fillStyle="#fff";k.fillRect(0,0,340,74);q.drawImage(o,60,930)}
  q.textAlign="right";q.textBaseline="alphabetic";q.fillStyle="#fff";q.font="750 37px Archivo, Arial, sans-serif";q.fillText("WhatsApp "+V.tel,1020,964);
  q.fillStyle="#bcc5ea";q.font="500 26px Archivo, Arial, sans-serif";q.fillText("Pinta el tuyo en "+B.enlace().split("?")[0].replace(/^https?:\/\//,"").replace(/\/$/,""),1020,1004,640);return c}

/* ---------- botón Compartir: en el celular manda la imagen con el enlace; en la PC copia el enlace ---------- */
(function(){var b=$("compartir"),m=$("com-m");if(!b)return;
  new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();marca.src="img/logo.png"}},{rootMargin:"900px 0px"}).observe(b);
  function frase(d){return"Mira cómo quedaría "+(d.emp?"el bus de "+bonito(d.emp):"nuestro bus")+": "+B.enlace()}
  function copia(d){var u=B.enlace(),a=document.createElement("a");a.href="https://wa.me/?text="+encodeURIComponent(frase(d));a.target="_blank";a.rel="noopener";a.textContent="mándalo por WhatsApp";
    function di(t){m.textContent=t;m.append(a,d.logo?". Tu logo no viaja en el enlace: usa Guardar imagen.":".")}
    function mano(){var t=document.createElement("textarea"),ok=false;t.value=u;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();try{ok=document.execCommand("copy")}catch(e){}t.remove();b.focus({preventScroll:true});di(ok?"Enlace copiado. Pégalo donde quieras o ":"Para enviarlo, ")}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){di("Enlace copiado. Pégalo donde quieras o ")},mano);else mano()}
  b.addEventListener("click",function(){var d=B.datos(),p={title:"Bus de "+(bonito(d.emp)||"VEJVICAR"),text:frase(d)};m.textContent="";
    if(window.gtag)gtag("event","compartir_bus",{estilo:d.estilo});
    if(!navigator.share||!matchMedia("(pointer:coarse)").matches)return copia(d);
    if(B.listo()&&navigator.canShare)try{var t=atob(tarjeta(d).toDataURL("image/jpeg",.9).split(",")[1]),n=t.length,a=new Uint8Array(n),f;while(n--)a[n]=t.charCodeAt(n);
      f=[new File([a],"bus-vejvicar.jpg",{type:"image/jpeg"})];if(navigator.canShare({files:f}))p.files=f}catch(e){}
    navigator.share(p).catch(function(e){if(e.name!=="AbortError")copia(d)})})})();

/* ---------- quien abre un enlace ve llegar su bus ---------- */
var dis=B.leer(location.search),sec=$("regalo");
if(!dis||!sec){root.classList.remove("regalado");return}
root.classList.add("regalado");B.poner(dis);
(function(){var cv=$("rg-cv"),x=cv.getContext("2d"),caja=$("rg-esc"),bus=lienzo(1800,599),ref=lienzo(1800,260),RU=[[604,516,43,70],[1415,504,40,67]],LZ=[1690,378],PISO=588,DUR=2500,
   W=0,H=0,dpr=1,BW=0,cx=0,gy=0,mob=false,raf=0,t0=0,tg=-1e5,listo=false,giro=0;
  if(dis.emp)$("rg-h").textContent="El bus de "+bonito(dis.emp);sec.setAttribute("data-led",(dis.emp||"TU BUS").toUpperCase());
  cv.setAttribute("aria-label","Bus VEJVICAR pintado con el diseño "+B.datos().estilo+(dis.emp?" para "+bonito(dis.emp):""));
  if(dis.emp)document.title="El bus de "+bonito(dis.emp)+" · VEJVICAR";
  function medir(){W=sec.clientWidth;H=sec.clientHeight;if(!W)return;dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);mob=W<=900;var r=caja.getBoundingClientRect(),y=r.top-sec.getBoundingClientRect().top;
    BW=Math.min(W*(mob?1:.86),(r.height-30)*3,1340);cx=W*.5;gy=y+r.height*.5+BW*.1664;if(listo&&!raf)pide()}
  function pide(){if(!raf)raf=requestAnimationFrame(cuadro)}
  function ent(a,b,k){k=k<a?0:k>b?1:(k-a)/(b-a);return k*k*(3-2*k)}
  function brillo(X,Y,ex,ey,c,a){if(a<=0)return;var g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba("+c+","+a+")");g.addColorStop(.35,"rgba("+c+","+a*.34+")");g.addColorStop(1,"rgba("+c+",0)");x.save();x.translate(X,Y);x.scale(ex,ey);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
  /* t: milisegundos desde que el bus empieza a entrar */
  function escena(t,u){var k=rm?1:Math.min(1,t/DUR),av=1-Math.pow(1-k,3),zoom=mob&&!rm?1+1.15*(1-ent(.34,1,k)):1,s=BW/1800*zoom,falta=(1-av)*(cx+900*s),X=cx-900*s-falta,Y=gy-PISO*s,q=t-DUR,i,n,
     inc=rm?0:.0052*ent(.08,.6,k)*(1-ent(.8,1,k))-(q>-160?.0075*Math.exp(-(q+160)/300)*Math.sin((q+160)/95):0)-(u<900?.005*Math.exp(-u/240)*Math.sin(u/80):0),
     gu=function(a){return a>=0&&a<240?Math.sin(a/240*3.1416):0},faro=.5+.6*Math.max(gu(q-260),gu(q-560),gu(u),gu(u-280)),ang=-falta/s/70,dif=Math.min(.9,Math.abs(ang-giro));giro=ang;if(!t)dif=0;
    x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    /* sombra y reflejo en el piso */
    brillo(X+930*s,gy-4*s,860*s,42*s,"0,0,8",.95);x.globalAlpha=.2;x.drawImage(ref,X,gy+2*s,1800*s,260*s);x.globalAlpha=1;
    x.save();x.translate(X+1000*s,gy);x.rotate(inc);x.drawImage(bus,-1000*s,-PISO*s,1800*s,599*s);x.restore();
    /* las ruedas no se inclinan con la carrocería y el aro gira lo que avanza el bus */
    RU.forEach(function(r){var a=X+r[0]*s,b=Y+r[1]*s,R=r[3]*s;x.save();x.beginPath();x.arc(a,b,R,0,7);x.clip();x.drawImage(bus,r[0]-r[3],r[1]-r[3],2*r[3],2*r[3],a-R,b-R,2*R,2*R);R=r[2]*s;x.beginPath();x.arc(a,b,R,0,7);x.clip();n=rm||dif<.04?1:6;
      for(i=0;i<n;i++){x.save();x.globalAlpha=1/(i+1);x.translate(a,b);x.rotate(ang+dif*i/n);x.drawImage(bus,r[0]-r[2],r[1]-r[2],2*r[2],2*r[2],-R,-R,2*R,2*R);x.restore()}x.restore()});
    /* faros: el resplandor, el haz y la luz que cae en el piso */
    x.globalCompositeOperation="lighter";var fx=X+LZ[0]*s,fy=Y+LZ[1]*s;for(i=1;i<7;i++){x.save();x.beginPath();x.moveTo(fx,fy-5*s);x.lineTo(fx+1300*s,fy-(20+34*i)*s);x.lineTo(fx+1300*s,fy+(60+44*i)*s);x.lineTo(fx,fy+9*s);x.clip();brillo(fx,fy,1250*s,330*s,"176,198,255",faro*.2);x.restore()}brillo(fx+640*s,gy-6*s,610*s,36*s,"190,208,255",faro*.5);
    brillo(fx,fy,120*s,120*s,"200,216,255",faro*.8);brillo(fx,fy,34*s,34*s,"255,255,255",faro);x.globalCompositeOperation="source-over";return k<1||q<1500||u<1300}
  function cuadro(t){raf=0;if(!W)return;t0=t0||t;if(escena(t-t0,t-tg)&&!rm)pide()}
  /* al tocarlo, saluda con las luces */
  cv.addEventListener("click",function(){if(!listo||rm||performance.now()-t0<DUR+900)return;tg=performance.now();if(navigator.vibrate)navigator.vibrate(14);pide()});
  if(window.ResizeObserver)new ResizeObserver(medir).observe(caja);else addEventListener("resize",medir);medir();
  $("rg-cot").addEventListener("click",function(){$("usar").click()});
  B.cuando(function(){B.foto(bus.getContext("2d"),0,0,1800,599);var q=ref.getContext("2d"),g=q.createLinearGradient(0,0,0,260);q.save();q.translate(0,PISO);q.scale(1,-1);q.drawImage(bus,0,0);q.restore();g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(1,"rgba(0,0,0,0)");q.globalCompositeOperation="destination-in";q.fillStyle=g;q.fillRect(0,0,1800,260);listo=true;sec.classList.add("llega");medir();pide()})})();
})();
