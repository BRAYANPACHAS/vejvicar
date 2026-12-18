/* Recorrido del bus: se toca una parte, la cámara se acerca y se ilumina. Lo de adentro se ve en puntos de luz.
   Medidas en píxeles de la foto img/v3/bus-lado.webp (1800 x 599). */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},BW=1800,BH=599,
  rm=matchMedia("(prefers-reduced-motion:reduce)").matches,st=$("rec"),mv=$("rec-bus"),cv=$("rec-int"),luz=$("rec-luz"),tx=$("rec-txt");
if(!st)return;
/* x,y: punto que se toca. z: acercamiento. r: zona iluminada [x1,y1,x2,y2]. c: capa de adentro */
var PARTES=[
 {n:"Fibra de vidrio",l:"FIBRA",t:"Frontal, posterior, techo y estribos. Por dentro: techo, laterales, tablero y cúpulas.",x:1640,y:120,z:2,r:[1500,20,1720,525]},
 {n:"Vidrios",l:"VIDRIOS",t:"Ventanas, vidrios fijos templados y parabrisas delantero y posterior.",x:800,y:165,z:1.7,r:[388,68,1530,278]},
 {n:"Pintura",l:"PINTURA",t:"El color y el diseño de tu empresa, con barniz y pulido.",x:560,y:340,z:1.8,r:[388,276,1530,404]},
 {n:"Bodegas",l:"BODEGAS",t:"Forradas con plancha galvanizada y cubiertas con una sola lámina de aluminio, casi del largo del bus.",x:1035,y:460,z:2,r:[698,400,1340,520]},
 {n:"Piso",l:"PISO",t:"Madera de 18 mm con revestimiento para bus.",x:1180,y:341,z:2.1,c:"piso"},
 {n:"Pasamanos",l:"PASAMANOS",t:"Tubo de 3/4 de pulgada, doblado y forrado.",x:1240,y:116,z:1.9,c:"tubo"}],
 EXTRA={camara:{p:[[24,350]]},radio:{p:[[1640,262]]},parlantes:{p:[[288,72],[729,80],[1119,82],[1527,90]]},sensores:{p:[[31,416],[42,440],[68,452]]},
  cargadores:{p:[[158,267],[464,267],[609,267],[754,267],[899,267],[1044,267],[1189,267],[1334,267]]},neblineros:{p:[[1702,468]]},salon:{p:[]}};
/* asientos: uno atrás de la puerta posterior y siete en el salón */
var SIL=[106,412,557,702,847,992,1137,1282];
var act=-1,on={},vista=false,raf=0,ver=0,cap=null,x=cv.getContext("2d"),botones=[],chips=all("#rec-tabs button"),eq=all("#rec-eq button");
/* espacio alrededor del bus. ML: atrás, para la cámara. MR: adelante, para los neblineros. MB: abajo, para el letrero */
var ML=380,MR=360,MB=90,esc=1;cv.width=BW+ML+MR;cv.height=BH+MB;x.translate(ML,0);var antes=0;

/* ---------- puntos de adentro ---------- */
function capas(){var s=11;function R(){s=(s*16807)%2147483647;return s/2147483647}
  function L(f){var o=[];f(function(x1,y1,x2,y2,n,g){for(var i=0;i<n;i++){var k=R();o.push(x1+(x2-x1)*k+(R()-.5)*(g||3),y1+(y2-y1)*k+(R()-.5)*(g||3))}});
    function pon(col){var c=document.createElement("canvas");c.width=BW;c.height=BH;var q=c.getContext("2d");q.fillStyle=col;for(var i=0;i<o.length;i+=2){q.globalAlpha=.35+.65*((i*37%97)/97);var z=1.5+(i*13%7)/5;q.fillRect(o[i],o[i+1],z,z)}return c}
    var am=pon("#ffb937"),b=document.createElement("canvas");b.width=BW;b.height=BH;var q=b.getContext("2d");q.filter="blur(6px)";q.drawImage(am,0,0);return[pon("#9db4ff"),am,b]}
  return{
   asiento:L(function(l){SIL.forEach(function(a){l(a+12,293,a+92,293,120);l(a,309,a+92,309,130);l(a+92,293,a+92,309,20);l(a,309,a-17,191,150);l(a+14,293,a-1,193,130);l(a-17,191,a-1,191,24);l(a+46,309,a+46,335,24);l(a+26,335,a+66,335,36)});
     l(1515,290,1572,290,68);l(1515,290,1500,185,90);l(1527,290,1511,185,80);l(1542,290,1542,337,40);l(1636,245,1612,290,60,2);l(1625,267,1650,330,60)}),
   piso:L(function(l){/* a la altura real, parejo hasta el chofer */
     l(54,337,1650,337,1670,2);l(54,346,1650,346,1670,2);for(var a=54;a<=1650;a+=41)l(a,337,a,346,16,1);l(54,341,1650,341,1250,9)}),
   tubo:L(function(l){l(394,116,1421,116,1900,5);
     /* parantes: del tubo del techo al respaldo del asiento; el de adelante llega al piso */
     [[625,555,191],[850,842,191],[1083,1128,191],[1407,1407,337]].forEach(function(v){l(v[0],90,v[0],116,34,4);l(v[0],116,v[0],142,44,5);l(v[0],142,v[1],v[2],Math.round((v[2]-142)*2),5)})}),
   techo:L(function(l){l(64,80,1520,80,1160,2);l(64,88,1520,88,645,2)})}}
function brillo(a,b,r,c,k){var g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,"rgba(255,255,255,"+k+")");g.addColorStop(.12,"rgba("+c+","+.85*k+")");g.addColorStop(.4,"rgba("+c+","+.22*k+")");g.addColorStop(1,"rgba("+c+",0)");x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)}
/* lo que ve la cámara: sale hacia atrás y llega al suelo, con las guías roja, amarilla y verde */
function retro(a,b,f){var g=x.createLinearGradient(a,0,-350,0);g.addColorStop(0,"rgba(255,200,90,"+.5*f+")");g.addColorStop(1,"rgba(255,190,70,0)");
  x.fillStyle=g;x.beginPath();x.moveTo(a,b);x.lineTo(-350,b+30);x.lineTo(-350,586);x.lineTo(-20,586);x.closePath();x.fill();
  [["255,70,60",-20,-120],["255,200,50",-132,-232],["70,220,120",-244,-344]].forEach(function(l){x.fillStyle="rgba("+l[0]+","+f+")";x.fillRect(l[2],582,l[1]-l[2],8)})}
function caja(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
/* radio: pantalla encendida con barras que siguen la música */
function radio(a,b,s){brillo(a,b,42,"255,178,50",.9);x.strokeStyle="rgba(255,206,110,.7)";x.lineWidth=3;x.beginPath();x.moveTo(a,b-8);x.lineTo(a,b-52);x.stroke();
  caja(a-78,b-146,156,94,14);x.fillStyle="rgba(255,178,50,.2)";x.fill();x.strokeStyle="rgba(255,214,130,.95)";x.lineWidth=4;x.stroke();
  for(var i=0;i<9;i++){var h=12+50*Math.abs(Math.sin(s*(2.1+i*.37)+i*1.7)*Math.cos(s*1.3+i*.9));x.fillStyle="rgba(255,226,160,.95)";x.fillRect(a-62+i*14.2,b-66-h,9,h)}}
/* cargadores: un celular por asiento, con la batería llenándose */
function celular(a,b,s,i){var d=rm?.7:Math.min(1,((s*.2+i*.13)%1)*1.15),w=34,h=60,y=b-h/2-6,c=d>=1?"90,235,140":"255,196,90";brillo(a,b,50,c,.45);
  x.strokeStyle="rgba("+c+",.8)";x.lineWidth=3;x.beginPath();x.moveTo(a,y+h);x.quadraticCurveTo(a,y+h+12,a-34,y+h+6);x.stroke();
  x.fillStyle="rgba("+c+",.75)";x.fillRect(a-w/2+5,y+h-5-(h-10)*d,w-10,(h-10)*d);caja(a-w/2,y,w,h,7);x.strokeStyle="rgba(255,236,200,.95)";x.lineWidth=3.5;x.stroke();
  x.fillStyle="rgba(255,255,255,.95)";x.beginPath();x.moveTo(a+3,y+14);x.lineTo(a-8,y+33);x.lineTo(a-1,y+33);x.lineTo(a-3,y+47);x.lineTo(a+8,y+27);x.lineTo(a+1,y+27);x.closePath();x.fill()}
/* neblineros: las tres funciones, tres segundos cada una */
function neblina(a,b,s){var m=rm?1:Math.floor(s/3)%3,f=m===0?(s*1.2%1<.5?1:.08):1,c=m===2?"235,243,255":"255,178,40",g=x.createLinearGradient(a,0,BW+330,0);
  g.addColorStop(0,"rgba("+c+","+.75*f+")");g.addColorStop(1,"rgba("+c+",0)");x.fillStyle=g;x.beginPath();x.moveTo(a,b-8);x.lineTo(BW+330,b-62);x.lineTo(BW+330,588);x.lineTo(a+58,588);x.lineTo(a,b+10);x.closePath();x.fill();
  brillo(a,b,120,c,f);x.fillStyle="rgba("+(m===2?"235,243,255":"255,206,110")+",1)";x.font="600 "+Math.min(70,Math.max(26,(esc<.35?11.5:15)/esc))+"px Archivo,sans-serif";x.textAlign="right";x.fillText(["Amarillo intermitente","Amarillo fijo","Luz blanca"][m],BW+320,BH+64)}
/* el sonido baja del parlante a los asientos, con notas que flotan */
function sonido(a,b,s,i){var g=x.createRadialGradient(a,b,0,a,b,270),w,d;g.addColorStop(0,"rgba(255,196,90,.34)");g.addColorStop(1,"rgba(255,190,70,0)");
  x.fillStyle=g;x.beginPath();x.moveTo(a,b);x.arc(a,b,270,Math.PI*.3,Math.PI*.7);x.closePath();x.fill();
  for(w=0;w<4;w++){d=(s*.45+w/4)%1;x.strokeStyle="rgba(255,206,110,"+(.9*(1-d))+")";x.lineWidth=4.5;x.beginPath();x.arc(a,b,26+d*230,Math.PI*.32,Math.PI*.68);x.stroke()}
  for(w=0;w<2;w++){d=(s*.22+w/2+i*.17)%1;var nx=a+(w?58:-64)+14*Math.sin(s*1.6+w*2+i),ny=b+70+d*170,al=Math.sin(d*Math.PI);
    x.fillStyle=x.strokeStyle="rgba(255,226,160,"+al+")";x.lineWidth=4;x.beginPath();x.ellipse(nx,ny,9,6.5,-.35,0,7);x.fill();
    x.beginPath();x.moveTo(nx+7.5,ny-2);x.lineTo(nx+7.5,ny-34);x.quadraticCurveTo(nx+10,ny-24,nx+20,ny-20);x.stroke()}}
function dibuja(t){raf=0;var p=PARTES[act],hay=Object.keys(on).some(function(k){return on[k]}),meta=(p&&p.c)||(act<0&&hay)?1:0;
  var dt=Math.min(.1,antes?(t-antes)/1000:.016);antes=t;ver=rm?meta:ver<meta?Math.min(meta,ver+dt/.9):Math.max(meta,ver-dt/.35);
  x.clearRect(-ML,0,BW+ML+MR,BH+MB);
  if(ver>0){if(!cap)cap=capas();x.save();x.beginPath();x.rect(0,0,BW*ver*1.02,BH);x.clip();x.globalAlpha=Math.min(1,ver*1.3);
    ["asiento","piso","tubo","techo"].forEach(function(k){var a=p&&p.c===k;x.globalAlpha=a?1:p?.4:.85;x.drawImage(cap[k][a?1:0],0,0);if(a){x.globalCompositeOperation="lighter";x.drawImage(cap[k][2],0,0);x.globalCompositeOperation="source-over"}});
    x.restore();
    if(ver<.97&&meta){var g=x.createLinearGradient(BW*ver-90,0,BW*ver+20,0);g.addColorStop(0,"rgba(255,178,36,0)");g.addColorStop(.85,"rgba(255,200,90,.55)");g.addColorStop(1,"rgba(255,178,36,0)");x.fillStyle=g;x.fillRect(BW*ver-90,50,110,470)}}
  if(act<0&&hay){x.globalCompositeOperation="lighter";var s=rm?1:t/1000;
    if(on.salon){/* de azul a blanco y de vuelta */var u=rm?0:Math.max(0,Math.min(1,.5+.9*Math.sin(s*.9-1.2))),col=[60+175*u,90+150*u,255].map(Math.round).join(),m=x.createLinearGradient(0,78,0,337);m.addColorStop(0,"rgba("+col+",.62)");m.addColorStop(.4,"rgba("+col+",.26)");m.addColorStop(1,"rgba("+col+",.05)");x.fillStyle=m;x.fillRect(64,78,1456,259);x.fillStyle="rgba("+col+",1)";x.fillRect(68,80,1447,7);x.fillStyle="rgba(235,242,255,.8)";x.fillRect(68,82,1447,3)}
    Object.keys(EXTRA).forEach(function(k){if(!on[k])return;EXTRA[k].p.forEach(function(q,i){var f=.85+.15*Math.sin(s*3+i);
      if(k==="neblineros")return neblina(q[0],q[1],s);if(k==="radio")return radio(q[0],q[1],s);if(k==="cargadores")return celular(q[0],q[1],s,i);
      brillo(q[0],q[1],k==="sensores"?30:58,"255,178,50",f);
      /* los sensores avisan hacia atrás */
      if(k==="sensores"&&i===1)for(var v=0;v<4;v++){var d=(s*.5+v/4)%1;x.strokeStyle="rgba(255,196,90,"+(.85*(1-d))+")";x.lineWidth=4;x.beginPath();x.arc(q[0]+20,q[1]-8,50+d*130,Math.PI*.78,Math.PI*1.16);x.stroke()}
      if(k==="parlantes")sonido(q[0],q[1],s,i);
      if(k==="camara")retro(q[0],q[1],f)})});
    x.globalCompositeOperation="source-over"}
  st.classList.toggle("dentro",meta===1);st.classList.toggle("conequipo",act<0&&hay);
  if(vista&&(ver!==meta||(act<0&&hay&&!rm)))raf=requestAnimationFrame(dibuja);else antes=0}
function pide(){if(!raf)raf=requestAnimationFrame(dibuja)}

/* ---------- cámara ---------- */
function mover(){var W=st.clientWidth,H=st.clientHeight,mob=W<760,p=PARTES[act],atras=p?0:on.camara?ML-20:on.sensores?170:0,adel=!p&&on.neblineros?MR-30:0,ancho=BW+atras+adel,base=mob?W/ancho:Math.min(W*.94/ancho,H*.8/BH),z=base*(p?(mob?p.z*1.5:p.z):1),
   fx=p?p.x:(BW-atras+adel)/2,fy=p?p.y:BH/2,ax=p?(mob?.5:.62)*W:W/2,ay=p?(mob?.42:.46)*H:H*(mob?.5:.47);
  esc=z;mv.style.transform="translate("+(ax-fx*z).toFixed(1)+"px,"+(ay-fy*z).toFixed(1)+"px) scale("+z.toFixed(4)+")";mv.style.setProperty("--i",(1/z).toFixed(4));
  if(p&&p.r)luz.style.clipPath="inset("+p.r[1]+"px "+(BW-p.r[2])+"px "+(BH-p.r[3])+"px "+p.r[0]+"px round 14px)"}
function elegir(i){act=i;var p=PARTES[i];st.classList.toggle("cerca",!!p);st.classList.toggle("zona",!!(p&&p.r));
  botones.concat(chips).forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.i===i)});
  if(p){tx.innerHTML='<div class="entra"><h3>'+p.n+"</h3><p>"+p.t+"</p></div>";var c=chips[i],h=c.parentNode;h.scrollTo({left:c.offsetLeft-h.clientWidth/2+c.offsetWidth/2,behavior:rm?"auto":"smooth"})}else tx.innerHTML="";
  mover();pide();if(window.VEJ)VEJ.letrero(p?p.l:"EQUIPADO")}
PARTES.forEach(function(p,i){var b=document.createElement("button");b.type="button";b.className="pt";b.dataset.i=i;b.style.left=p.x+"px";b.style.top=p.y+"px";b.setAttribute("aria-label","Ver "+p.n.toLowerCase());b.innerHTML="<i></i><span>"+p.n+"</span>";mv.appendChild(b);botones.push(b)});
botones.concat(chips).forEach(function(b){b.addEventListener("click",function(){var i=+b.dataset.i;elegir(i===act?-1:i)})});
$("rec-volver").addEventListener("click",function(){elegir(-1)});
st.addEventListener("keydown",function(e){if(e.key==="Escape"&&act>=0)elegir(-1)});

/* ---------- equipamiento ---------- */
/* viene en todos los buses: los botones solo lo muestran encendido */

eq.forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.k;on[k]=!on[k];b.setAttribute("aria-pressed",!!on[k]);if(act>=0)elegir(-1);else mover();pide()})});
new IntersectionObserver(function(e){vista=e[0].isIntersecting;if(vista)pide()}).observe(st);
if(window.ResizeObserver)new ResizeObserver(mover).observe(st);else addEventListener("resize",mover);
mover();requestAnimationFrame(function(){requestAnimationFrame(function(){st.classList.add("listo")})});
})();
