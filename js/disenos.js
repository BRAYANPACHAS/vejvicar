/* Pinta el bus de tu empresa: estilos de pintado, colores, nombre, ruta y logo.
   Cada estilo se dibuja en un lienzo de 1800 x 599, la misma medida de la foto (el frente del bus está a la derecha).
   col: fondo, color 2, color 3 y letras. nom: dónde va el nombre [centro x, centro y, ancho, alto]. */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},W=1800,H=599,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!$("lienzo"))return;
var COL=[["Blanco","#f4f5f7"],["Plata","#c2c4c8"],["Negro","#17191f"],["Azul marino","#0c1c7a"],["Azul","#1257d6"],["Celeste","#2aa5dc"],["Verde","#0b8a48"],["Verde limón","#8ed11f"],["Amarillo","#f7bd00"],["Naranja","#f2680c"],["Rojo","#d0141f"],["Morado","#5a2a9c"]],
 C={};COL.forEach(function(c){C[c[0]]=c[1]});
function c4(a,b,c,d){return[C[a],C[b],C[c],C[d]]}
var ARR="M-20 -20H1820V210C1690 150 1640 76 1540 76H120C66 76 62 150 -20 190Z";
function P(x,c,d){x.fillStyle=c;x.fill(new Path2D(d))}
function R(x,c,d,g,j){x.strokeStyle=c;x.lineWidth=g;x.lineJoin=j||"round";x.stroke(new Path2D(d))}
function chakana(x,c,X,Y,s){x.fillStyle=c;x.fillRect(X-s*1.5,Y-s/2,s*3,s);x.fillRect(X-s/2,Y-s*1.5,s,s*3);x.fillRect(X-s,Y-s,s*2,s*2)}
var EST=[
 {n:"Olas",col:c4("Blanco","Amarillo","Negro","Rojo"),nom:[960,336,700,80],d:function(x,c){
   P(x,c[1],ARR);P(x,c[1],"M-20 620V250C150 270 280 420 560 432C880 446 1250 420 1500 300C1620 250 1700 250 1820 170V620Z");
   P(x,c[2],"M-20 620V350C170 370 330 478 660 480C1000 480 1330 466 1540 372C1650 326 1740 320 1820 290V620Z");R(x,c[0],"M-20 350C170 370 330 478 660 480C1000 480 1330 466 1540 372C1650 326 1740 320 1820 290",7)}},
 {n:"Rayas",col:c4("Azul marino","Amarillo","Rojo","Blanco"),nom:[980,334,760,78],d:function(x,c){
   [[c[2],0],[c[3],27],[c[1],54]].forEach(function(q){var k=q[1];R(x,q[0],"M"+(-40+k*.2)+" "+(110+k*1.6)+"C70 "+(190+k*1.5)+" 170 "+(404+k)+" 440 "+(404+k)+"H1190C1370 "+(404+k)+" 1440 "+(300+k*1.5)+" 1600 "+(232+k*1.5)+"L1840 "+(130+k*1.6),27)})}},
 {n:"Rayo",col:c4("Verde limón","Negro","Azul","Negro"),nom:[1185,344,610,82],d:function(x,c){
   P(x,c[1],"M-20 -20H770L520 620H-20Z");P(x,c[2],"M-20 190L330 -20H400L150 620H-20Z");P(x,C.Blanco,"M770 180H826L610 620H540Z");P(x,c[2],"M846 180H876L680 620H640Z");
   P(x,c[1],"M700 452H1520L1820 330V620H630Z");P(x,C.Blanco,"M716 438H1510L1820 314V326L1514 451H710Z")}},
 {n:"Frente y cola",col:c4("Blanco","Verde","Rojo","Negro"),nom:[800,340,600,82],d:function(x,c){
   P(x,c[1],ARR);P(x,c[1],"M-20 -20H400V276C400 350 330 420 180 440L-20 450Z");P(x,c[1],"M1280 180H1820V620H1180C1290 520 1330 380 1280 180Z");
   P(x,c[2],"M-20 400C250 400 420 490 700 486C1000 482 1180 440 1300 290C1330 400 1260 560 1140 620H-20Z");P(x,C.Blanco,"M-20 384C250 386 420 474 700 471C990 468 1170 430 1300 276V302C1180 450 1000 492 700 496C420 500 250 412 -20 412Z")}},
 {n:"Bandas",col:c4("Blanco","Azul","Celeste","Azul marino"),nom:[960,338,760,76],d:function(x,c){
   P(x,c[1],"M-20 400H1820V450H-20Z");P(x,c[2],"M-20 459H1820V476H-20Z");P(x,c[1],"M-20 485H1820V620H-20Z");P(x,c[2],"M-20 279H1820V289H-20Z")}},
 {n:"Veloz",col:c4("Azul marino","Rojo","Blanco","Blanco"),nom:[900,330,700,76],d:function(x,c){
   P(x,c[1],"M520 400L1300 372L1840 170V300L1480 404L1180 424Z");P(x,c[2],"M400 424L1240 432L1840 312V352L1400 462L1180 460Z");P(x,c[1],"M690 462L1200 470L1840 366V620H900L1180 494Z");
   P(x,c[1],"M-20 250L300 396L-20 350Z");P(x,c[2],"M-20 362L380 424L-20 400Z");P(x,c[1],"M-20 412L470 452L-20 470Z")}},
 {n:"Cinta",col:c4("Celeste","Azul marino","Amarillo","Blanco"),nom:[1140,342,640,72],d:function(x,c){
   P(x,c[2],"M-20 130C130 180 170 500 470 516C700 528 760 440 1000 420C1200 404 1440 440 1560 420C1680 400 1740 330 1840 260V304C1740 390 1680 440 1560 452C1440 468 1200 426 1000 444C780 464 700 566 470 548C150 526 110 240 -20 210Z");
   P(x,c[1],"M-20 40C150 110 180 450 470 470C680 484 740 290 1000 284C1200 280 1440 300 1560 280C1680 262 1740 200 1840 120V250C1740 320 1680 392 1560 408C1440 424 1200 392 1000 406C760 424 700 516 470 504C170 488 130 170 -20 120Z")}},
 {n:"Dos tonos",col:c4("Plata","Rojo","Negro","Negro"),nom:[1150,344,640,86],d:function(x,c){
   P(x,c[1],"M-20 -20H700C560 120 800 330 640 620H-20Z");R(x,c[2],"M728 -20C588 120 828 330 668 620",26);R(x,c[1],"M768 -20C628 120 868 330 708 620",9);P(x,c[2],"M760 470H1820V620H720Z")}},
 {n:"Puntos",col:c4("Blanco","Morado","Naranja","Morado"),nom:[1160,344,660,86],d:function(x,c){
   P(x,c[1],"M-20 -20H330V620H-20Z");for(var i=0;i<17;i++)for(var j=0;j<19;j++){var X=330+i*30+(j%2)*15,Y=20+j*30,r=21*(1-i/17);if(r>1){x.fillStyle=(i*7+j*5)%9===0?c[2]:c[1];x.beginPath();x.arc(X,Y,r,0,7);x.fill()}}
   P(x,c[2],"M700 468H1820V484H700Z");P(x,c[1],"M660 490H1820V620H660Z")}},
 {n:"Andino",col:c4("Rojo","Negro","Amarillo","Blanco"),nom:[960,334,760,78],d:function(x,c){
   P(x,c[1],"M-20 396H1820V494H-20Z");P(x,c[2],"M-20 388H1820V396H-20ZM-20 494H1820V502H-20Z");
   for(var X=-40,i=0;X<1840;X+=92,i++){if(i%2)chakana(x,c[2],X+46,445,22),chakana(x,c[1],X+46,445,8);else{x.fillStyle=c[3];for(var s=0;s<4;s++){x.fillRect(X+6+s*10,400+s*11,80-s*20,9);x.fillRect(X+6+s*10,481-s*11,80-s*20,9)}x.fillStyle=c[0];x.fillRect(X+40,438,12,14)}}}},
 {n:"Fuego",col:c4("Negro","Rojo","Amarillo","Blanco"),nom:[730,334,600,80],d:function(x,c){
   var f="M1840 620V60C1700 120 1640 250 1500 262C1380 272 1290 250 1150 296C1260 300 1310 320 1250 340C1170 366 1010 352 880 392C1010 388 1090 400 1040 420C930 456 760 424 600 462C740 464 800 480 760 500C700 530 600 520 520 560L500 620Z";P(x,c[1],f);
   x.save();x.translate(1820,600);x.scale(.8,.66);x.translate(-1820,-600);P(x,c[2],f);x.restore();P(x,c[1],"M-20 300C60 330 130 400 190 400C150 420 110 420 70 412C140 450 220 470 260 470C180 500 60 500 -20 480Z")}},
 {n:"Elegante",col:c4("Negro","Plata","Amarillo","Amarillo"),nom:[960,350,840,104],d:function(x,c){
   R(x,c[2],"M-20 90C90 140 130 440 420 440H1240C1420 440 1480 330 1840 210",8);R(x,c[1],"M-20 120C70 180 110 462 420 462H1250C1440 462 1500 356 1840 240",16);P(x,c[1],"M-20 490H1820V620H-20Z")}}];
/* mezclas para "Otra mezcla" y para el paseo automático */
var MEZ=[["Blanco","Rojo","Azul marino","Azul marino"],["Azul marino","Celeste","Blanco","Blanco"],["Verde","Amarillo","Blanco","Blanco"],["Blanco","Verde","Amarillo","Verde"],["Naranja","Negro","Blanco","Blanco"],["Rojo","Amarillo","Negro","Blanco"],["Plata","Morado","Celeste","Morado"],["Amarillo","Negro","Rojo","Negro"],["Blanco","Morado","Celeste","Morado"],["Negro","Verde limón","Blanco","Verde limón"],["Celeste","Blanco","Azul marino","Azul marino"],["Blanco","Naranja","Negro","Negro"]];
var e=0,c=EST[0].col.slice(),sel=0,uso=false,mz=-1,P3=null,logo=null,off=document.createElement("canvas"),x=off.getContext("2d"),emp=$("empresa"),rut=$("ruta"),NS=["Fondo","Color 2","Color 3","Letras"],lista=$("estilos"),ran=$("ranuras"),pal=$("paleta"),thumbs=[];
off.width=W;off.height=H;
function nombre(){return(emp.value.trim()||"TU EMPRESA").toUpperCase()}
function lum(h){var n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255}
function letra(X,s,est,q,col){var z=q[3]*1.25;X.textAlign="center";X.textBaseline="middle";do{X.font=est+z+"px Archivo, Arial, sans-serif";z-=2}while((X.measureText(s).width>q[2]||z>q[3]*1.22)&&z>18);X.fillStyle=col;X.fillText(s,q[0],q[1]+z*.06)}
function dibuja(X,E,k,solo){X.fillStyle=k[0];X.fillRect(0,0,W,H);E.d(X,k);letra(X,solo?"TU EMPRESA":nombre(),"italic 900 ",E.nom,k[3]);if(solo)return;
  var r=rut.value.trim().toUpperCase();if(r){X.font="800 25px Archivo, Arial, sans-serif";X.textAlign="center";X.textBaseline="middle";var t=r.replace(/\s*[-,·]\s*/g,"  ·  "),a=Math.min(1000,X.measureText(t).width);
    X.fillStyle=k[3];X.beginPath();X.roundRect?X.roundRect(920-a/2-22,44,a+44,28,8):X.rect(920-a/2-22,44,a+44,28);X.fill();X.fillStyle=lum(k[3])>.5?"#101218":"#fff";X.fillText(t,920,59,1000)}
  if(logo){var s=Math.min(150/logo.width,104/logo.height);X.drawImage(logo,122-logo.width*s/2,342-logo.height*s/2,logo.width*s,logo.height*s)}}
function pinta(suave){dibuja(x,EST[e],c);if(P3)P3.poner(off,suave&&!rm)}
function marca(){thumbs.forEach(function(b,i){b.setAttribute("aria-pressed",i===e)});
  [].forEach.call(ran.children,function(b,i){b.setAttribute("aria-pressed",i===sel);b.firstChild.style.background=c[i]});
  [].forEach.call(pal.querySelectorAll("button"),function(b){b.setAttribute("aria-pressed",b.dataset.c===c[sel])});libre.value=c[sel]}
function estilo(i,mano){e=(i+EST.length)%EST.length;c=EST[e].col.slice();marca();pinta(true);$("est-n").textContent=EST[e].n;
  if(mano){var b=thumbs[e];lista.scrollTo({left:b.offsetLeft-lista.clientWidth/2+b.offsetWidth/2,behavior:rm?"auto":"smooth"})}}
function color(h){uso=true;c[sel]=h;marca();pinta(false)}
NS.forEach(function(n,i){var b=document.createElement("button");b.type="button";b.innerHTML="<i></i>"+n;b.addEventListener("click",function(){uso=true;sel=i;marca()});ran.appendChild(b)});
COL.forEach(function(q){var b=document.createElement("button");b.type="button";b.style.setProperty("--c",q[1]);b.title=q[0];b.setAttribute("aria-label",q[0]);b.dataset.c=q[1];b.addEventListener("click",function(){color(q[1])});pal.appendChild(b)});
var lb=document.createElement("label"),libre=document.createElement("input");lb.className="libre";lb.title="Otro color";libre.type="color";libre.setAttribute("aria-label","Elegir otro color");libre.addEventListener("input",function(){color(this.value)});lb.appendChild(libre);pal.appendChild(lb);
EST.forEach(function(E,i){var b=document.createElement("button");b.type="button";b.innerHTML='<canvas width="384" height="128" aria-hidden="true"></canvas><span>'+E.n+"</span>";b.addEventListener("click",function(){uso=true;estilo(i,true)});lista.appendChild(b);thumbs.push(b)});
$("est-a").addEventListener("click",function(){uso=true;estilo(e-1,true)});$("est-s").addEventListener("click",function(){uso=true;estilo(e+1,true)});
$("lienzo").addEventListener("click",function(){uso=true;estilo(e+1,true)});
$("azar").addEventListener("click",function(){uso=true;mz=(mz+1)%MEZ.length;c=MEZ[mz].map(function(n){return C[n]});marca();pinta(true)});
emp.addEventListener("input",function(){uso=true;pinta(false);if(window.VEJ)VEJ.led(emp.value.trim().toUpperCase()||"PINTADO")});
rut.addEventListener("input",function(){uso=true;pinta(false)});
$("logo").addEventListener("change",function(){var f=this.files[0],m=$("logo-m");if(!f)return;uso=true;var u=URL.createObjectURL(f),im=new Image();
  im.onload=function(){logo=im;pinta(false);m.textContent="Tu logo está en la parte de atrás del bus.";$("logo-q").hidden=false};im.onerror=function(){URL.revokeObjectURL(u);m.textContent="No se pudo abrir. Prueba con una imagen PNG o JPG."};im.src=u});
$("logo-q").addEventListener("click",function(){logo=null;$("logo").value="";$("logo-m").textContent="";this.hidden=true;pinta(false)});
$("bajar").addEventListener("click",function(){if(!P3)return;pinta(false);var o=document.createElement("canvas");o.width=1800;o.height=860;var q=o.getContext("2d"),g=q.createRadialGradient(900,260,60,900,330,1100);g.addColorStop(0,"#2b3a86");g.addColorStop(1,"#090d24");q.fillStyle=g;q.fillRect(0,0,1800,860);
  P3.foto(q,60,90,1680,559);q.textAlign="left";q.textBaseline="alphabetic";q.fillStyle="#fff";q.font="900 44px Archivo, Arial, sans-serif";q.fillText(nombre(),80,752);q.fillStyle="#b9c2e6";q.font="500 28px Archivo, Arial, sans-serif";q.fillText("Diseño "+EST[e].n+" · Hecho en la web de VEJVICAR",80,800);
  c.forEach(function(h,i){q.fillStyle=h;q.beginPath();q.arc(1480+i*76,764,30,0,7);q.fill();q.strokeStyle="rgba(255,255,255,.5)";q.lineWidth=2;q.stroke()});
  o.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="bus-"+nombre().toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,"-")+".png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)})});
function dice(h){for(var i=0;i<COL.length;i++)if(COL[i][1]===h)return COL[i][0].toLowerCase();return"código "+h}
$("usar").addEventListener("click",function(){var n=emp.value.trim(),r=rut.value.trim();if(!window.VEJ)return;VEJ.enlace(VEJ.bus.enlace());VEJ.nota("diseno","Diseño «"+EST[e].n+"»: fondo "+dice(c[0])+", color 2 "+dice(c[1])+", color 3 "+dice(c[2])+" y letras "+dice(c[3])+(n?". Nombre: "+n:"")+(r?". Ruta: "+r:"")+(logo?". Tengo mi logo para enviar":"")+".")});
/* miniaturas: el bus recortado con cada estilo */
function minis(foto,mas){var w=384,h=128,m=document.createElement("canvas"),q=m.getContext("2d"),i,d,k=0;m.width=w;m.height=h;q.drawImage(mas,0,0,w,h);d=q.getImageData(0,0,w,h);for(i=0;i<d.data.length;i+=4)d.data[i+3]=Math.max(d.data[i],d.data[i+1]);q.putImageData(d,0,0);
  (function una(){if(k>=EST.length)return;var E=EST[k],t=document.createElement("canvas"),y=t.getContext("2d"),z=thumbs[k].firstChild.getContext("2d");t.width=w;t.height=h;y.scale(w/W,h/H);dibuja(y,E,E.col,true);y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation="destination-in";y.drawImage(m,0,0);
    z.clearRect(0,0,w,h);z.drawImage(foto,0,0,w,h);z.drawImage(t,0,0);k++;requestAnimationFrame(una)})()}
marca();$("est-n").textContent=EST[0].n;
/* el pintor arranca al acercarse a la sección, o enseguida si alguien abrió un diseño compartido */
var ini=false,cerca=false,BF=null,BM=null,letras=!document.fonts,cola=[];
function avisa(){if(BF&&letras)cola.splice(0).forEach(function(f){f()})}
function arranca(){if(ini)return;ini=true;function f(){pinta(false)}
  function ya(a,m){BF=a;BM=m;if(P3)$("lienzo").classList.add("ok");if(cerca)minis(a,m);avisa()}
  P3=window.Pintor&&Pintor($("pintor"),"img/v3/bus-lado.webp","img/v3/bus-lado-mascara.png",ya);f();
  if(!P3){var a=new Image(),m=new Image(),n=2;a.onload=m.onload=function(){if(!--n)ya(a,m)};a.src="img/v3/bus-lado.webp";m.src="img/v3/bus-lado-mascara.png";$("bajar").hidden=true}
  if(!letras){var l=function(){f();if(!letras){letras=true;avisa()}};document.fonts.load("italic 900 100px Archivo").then(l,l);setTimeout(function(){if(!letras)l()},2500)}}
/* dibuja en otro lienzo el bus tal como está pintado; sin WebGL, el diseño va plano y la foto le pone las sombras */
function foto(q,X,Y,An,Al){pinta(false);if(P3)return P3.foto(q,X,Y,An,Al);
  var t=document.createElement("canvas"),y=t.getContext("2d"),i,m;t.width=W;t.height=H;y.drawImage(BM,0,0,W,H);m=y.getImageData(0,0,W,H);for(i=0;i<m.data.length;i+=4)m.data[i+3]=Math.max(m.data[i],m.data[i+1]);y.putImageData(m,0,0);
  y.globalCompositeOperation="source-in";y.drawImage(off,0,0);y.globalCompositeOperation="multiply";y.drawImage(BF,0,0);q.drawImage(t,X,Y,An,Al)}
/* cada diseño tiene su enlace: ?e=estilo&c=los cuatro colores&n=nombre&r=ruta */
function slug(E){return E.n.toLowerCase().replace(/ /g,"-")}
function cod(s){return encodeURIComponent(s).replace(/[!'()*]/g,function(k){return"%"+k.charCodeAt(0).toString(16).toUpperCase()})}
function limpia(s,n){return(s||"").replace(/[^\p{L}\p{N} .,&'’·()+-]/gu," ").replace(/ {2,}/g," ").trim().slice(0,n)}
if(window.VEJ)VEJ.bus={foto:foto,
 datos:function(){return{estilo:EST[e].n,c:c.slice(),emp:emp.value.trim(),rut:rut.value.trim(),logo:!!logo,tocado:uso}},
 enlace:function(){var n=emp.value.trim(),r=rut.value.trim(),u=location.protocol==="file:"?document.querySelector("link[rel=canonical]").href:location.origin+location.pathname.replace(/index\.html$/,"");return u+"?e="+slug(EST[e])+"&c="+c.map(function(h){return h.slice(1)}).join(".")+(n?"&n="+cod(n):"")+(r?"&r="+cod(r):"")},
 leer:function(u){var q=new URLSearchParams(u),i=EST.map(slug).indexOf(q.get("e")),k=(q.get("c")||"").toLowerCase().split(".");return i<0||k.length!==4||!k.every(function(h){return/^[0-9a-f]{6}$/.test(h)})?null:{i:i,c:k.map(function(h){return"#"+h}),emp:limpia(q.get("n"),26),rut:limpia(q.get("r"),60)}},
 poner:function(v){uso=true;e=v.i;c=v.c.slice();emp.value=v.emp;rut.value=v.rut;$("est-n").textContent=EST[e].n;marca();pinta(false)},
 listo:function(){return!!BF},cuando:function(f){cola.push(f);arranca();avisa()}};
var po=new IntersectionObserver(function(v){if(!v[0].isIntersecting)return;po.disconnect();cerca=true;if(BF)minis(BF,BM);arranca()},{rootMargin:"700px 0px"});po.observe($("lienzo"));
/* mientras nadie lo toca, va mostrando los estilos */
var pv=false;new IntersectionObserver(function(v){pv=v[0].isIntersecting},{threshold:.6}).observe($("lienzo"));
if(!rm)setInterval(function(){if(pv&&!uso&&P3&&!document.hidden)estilo(e+1,false)},3000);
})();
