/* Reparación: se toca el bus donde está el golpe, el daño aparece y sale reparado entre chispas.
   Medidas en píxeles de los cuadros del giro (1120 x 630): img/giro/g-07 es adelante y g-27 es atrás. */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},st=$("go-bus");if(!st)return;
var cv=$("go-cv"),x=cv.getContext("2d"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches,eti=$("go-eti"),pts=$("go-pts"),lista=$("go-lista"),que=$("go-que"),bR=$("go-reparar"),
  lados=[].slice.call($("go-lados").children),tipos=[].slice.call($("go-tipos").children),W0=1120,H0=630,CX=533,CY=306,AN=880,AL=596,DUR=1050,QUE=que.textContent;

/* ---------- partes del bus ----------
   nombre, material, [ancho con que se ve, inclinación], tamaño del daño, borde y cómo sale en el mensaje */
function Z(n,t,e,R,p,m){return{n:n,t:t,e:e,R:R,p:p.split(" ").map(function(c){return c.split(",").map(Number)}),m:m||n.toLowerCase()}}
var PUE=" del lado de las puertas",CHO=" del lado del chofer",
VISTA=[{c:7,x:533,z:[
  Z("Espejo","vidrio",[.6,0],34,"658,155 698,154 709,195 706,262 668,262 660,215"),
  Z("Neblineros","luz",[1,0],34,"796,452 830,447 858,443 877,443 880,478 850,488 800,492"),
  Z("Faro delantero","luz",[1,.25],44,"640,416 700,428 760,461 745,475 690,471 655,456"),
  Z("Guardafango","plancha",[.7,.1],38,"428,476 430,430 445,410 470,402 500,409 520,440 540,511 515,500 500,450 470,430 450,450 445,478"),
  Z("Puerta posterior","vidrio",[.4,0],30,"177,196 193,193 199,382 182,378"),
  Z("Puerta delantera","vidrio",[.6,.05],58,"517,152 600,138 612,200 616,290 611,375 618,535 578,522 540,510 518,400 513,312"),
  Z("Parabrisas","vidrio",[.92,.12],92,"617,60 660,66 740,84 810,100 845,113 862,140 880,190 893,260 903,330 905,355 893,365 860,385 800,392 745,384 700,372 672,350 655,300 640,220 626,130"),
  Z("Fibra frontal","fibra",[.95,.08],50,"620,375 700,376 745,388 800,396 860,390 900,366 906,400 880,430 800,455 760,455 700,425 640,412 612,400"),
  Z("Parachoques delantero","fibra",[.95,.02],62,"612,400 640,414 655,456 690,471 745,475 770,458 800,455 880,435 905,400 905,440 895,500 830,525 720,546 650,550 622,538"),
  Z("Ventanas","vidrio",[.6,-.1],56,"196,192 260,152 400,102 520,68 560,74 588,98 602,137 517,151 513,311 480,293 440,281 400,277 198,273","ventanas"+PUE),
  Z("Costado","plancha",[.72,.08],56,"197,275 400,279 460,287 512,313 514,398 400,376 290,355 200,338","costado"+PUE),
  Z("Bodegas","plancha",[.72,.18],46,"200,340 400,378 513,400 518,420 500,408 470,401 440,410 428,440 428,476 255,432 248,370 235,350 218,360 205,385","bodegas"+PUE),
  Z("Techo","fibra",[.8,-.3],34,"166,182 172,174 540,47 620,41 700,50 800,76 845,105 808,97 740,81 660,62 616,57 600,80 560,72 520,64 400,98 260,148 192,190 168,195")],
 por:{plancha:[345,328],fibra:[700,506],vidrio:[775,215],pintura:[330,322],luz:[702,449],interior:[400,200]},
 luces:{"Faro delantero":[[729,452,46],[685,513,30]],"Neblineros":[[813,468,30],[839,464,30],[865,460,30]]},vid:[9,6],pt:[[790,205],[700,512],[352,326],[566,330]]},
 {c:27,x:510,z:[
  Z("Faro posterior","luz",[.8,0],44,"668,298 690,295 702,310 712,420 717,503 690,500 665,470 650,430 655,360"),
  Z("Faro posterior","luz",[.4,0],36,"912,335 922,330 920,420 912,485 893,487 900,420"),
  Z("Parabrisas posterior","vidrio",[.85,.2],78,"706,54 760,62 820,82 885,120 903,160 915,210 919,265 860,248 790,230 703,217 702,120"),
  Z("Fibra posterior","fibra",[.9,.12],66,"703,222 790,232 860,250 920,268 922,330 912,335 900,420 890,500 860,516 800,523 735,520 718,505 712,420 702,310"),
  Z("Parachoques posterior","fibra",[.9,-.05],50,"606,476 664,480 690,502 718,508 735,522 800,527 862,518 892,502 915,487 912,520 890,548 830,572 740,590 640,592 606,586"),
  Z("Ventanas","vidrio",[.6,-.3],60,"140,238 260,192 420,142 560,84 612,62 623,66 620,110 607,170 590,235 575,282 540,295 470,311 320,315 122,318 126,290","ventanas"+CHO),
  Z("Costado","plancha",[.72,.08],62,"122,322 470,314 540,310 608,309 602,472 410,440 260,402 130,384","costado"+CHO),
  Z("Bodegas","plancha",[.72,.18],54,"130,388 260,405 410,443 600,474 606,586 512,586 400,542 352,525 345,470 330,440 310,432 290,450 287,489 262,485 160,450 150,400","bodegas"+CHO),
  Z("Esquina posterior","fibra",[.7,0],52,"625,62 640,48 690,45 700,55 701,218 702,300 690,292 668,296 655,355 648,430 664,478 604,474 609,309 574,283 592,235 608,170 621,110"),
  Z("Techo","fibra",[.8,-.36],34,"126,250 140,225 610,45 645,30 715,32 800,60 885,110 895,125 885,118 820,80 760,60 706,50 640,46 612,58 560,82 420,138 260,190 140,236")],
 por:{plancha:[430,384],fibra:[800,398],vidrio:[805,150],pintura:[420,380],luz:[686,385],interior:[400,220]},
 luces:{"Faro posterior":[[688,372,50],[693,470,44]]},vid:[5,2],pt:[[812,150],[800,400],[430,382],[686,390]]}];
function dentro(p,a,b){var d=false,i,j,c,e;for(i=0,j=p.length-1;i<p.length;j=i++){c=p[i];e=p[j];if((c[1]>b)!==(e[1]>b)&&a<(e[0]-c[0])*(b-c[1])/(e[1]-c[1])+c[0])d=!d}return d}
function aBorde(p,a,b){var m=1e9,i,c,e,k,X,Y;for(i=0;i<p.length;i++){c=p[i];e=p[(i+1)%p.length];X=e[0]-c[0];Y=e[1]-c[1];k=Math.max(0,Math.min(1,((a-c[0])*X+(b-c[1])*Y)/(X*X+Y*Y)));m=Math.min(m,Math.hypot(a-c[0]-X*k,b-c[1]-Y*k))}return m}
/* la parte que se tocó; si el dedo cae cerca, vale la más próxima */
function parte(a,b){var L=VISTA[v].z,i,d,mejor=null,m=34;for(i=0;i<L.length;i++)if(dentro(L[i].p,a,b))return L[i];
  for(i=0;i<L.length;i++){d=aBorde(L[i].p,a,b);if(d<m){m=d;mejor=L[i]}}return mejor}

/* ---------- dibujo de los daños (centro en 0,0 y radio R) ---------- */
function azar(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function linea(q,p){q.beginPath();p.forEach(function(c,i){i?q.lineTo(c[0],c[1]):q.moveTo(c[0],c[1])});q.stroke()}
function mancha(q,X,Y,r,c,a,b){var g=q.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,"rgba("+c+","+a+")");g.addColorStop(.5,"rgba("+c+","+(b===undefined?a*.42:b)+")");g.addColorStop(1,"rgba("+c+",0)");q.fillStyle=g;q.fillRect(X-r,Y-r,2*r,2*r)}
/* raspones: haces de rayas finas en la misma dirección, con la pintura levantada */
function raspones(q,r,n,L,A,inc){q.lineCap="round";while(n--){var Y=(r()+r()+r()-1.5)*A,X=(r()-.62)*L*1.25,l=L*(.12+.8*r()*r()),c=r(),f=.18+.5*r();q.lineWidth=.35+1.3*r()*r()*r();
  q.strokeStyle=c<.46?"rgba(36,38,46,"+f+")":c<.9?"rgba(250,252,255,"+f+")":"rgba(112,78,60,"+f+")";linea(q,[[X,Y],[X+l*.5,Y+l*inc*.5+(r()-.5)*1.6],[X+l,Y+l*inc]])}}
function rajadura(r,a,L,g){var p=[[0,0]],X=0,Y=0,n=9;for(var i=0;i<n;i++){a+=(r()-.5)*g;X+=Math.cos(a)*L/n;Y+=Math.sin(a)*L/n;p.push([X,Y])}return p}
function dobla(a,b,k){k=k<a?0:k>b?1:(k-a)/(b-a);return k*k*(3-2*k)}
/* relieve: la foto del bus se vuelve a iluminar como si la plancha estuviera hundida, o la fibra partida en pedazos */
function relieve(m,r,partida){var n=m.c.width,q=m.c.getContext("2d"),L=m.L,k=n/(2*L),ex=m.R*Math.max(m.z.e[0],.72)*(partida?1.05:1.25),ey=m.R*(partida?.8:.86),h=new Float32Array(n*n),O=new Float32Array(n*n),
   o1=r()*6.28,o2=r()*6.28,pl=[],si=[],i,j,o,u,w,s,d,t,a,A,B,S,D;q.save();q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,n,n);q.drawImage(base[m.v],m.x-L,m.y-L,2*L,2*L,0,0,n,n);A=q.getImageData(0,0,n,n);B=q.createImageData(n,n);S=A.data;D=B.data;
  for(i=0;i<4;i++){a=(i%2?.75:-.25)+(r()-.5)*.8;pl.push([Math.cos(a),Math.sin(a),(i-1.5)*.34+(r()-.5)*.25,.28+.34*r(),.08+.12*r()])}
  for(i=0;i<22;i++){s=Math.sqrt((i+.3)/22);a=i*2.4+r();si.push([Math.cos(a)*s,Math.sin(a)*s,.55+.75*r(),s<.42&&r()<.72,(r()-.5)*.9,(r()-.5)*.9])}
  for(j=0,o=0;j<n;j++)for(i=0;i<n;i++,o++){u=(i/k-L)/ex;w=(j/k-L)/ey;a=Math.atan2(w,u);d=Math.sqrt(u*u+w*w)*(1+.13*Math.sin(3*a+o1)+.08*Math.sin(5*a+o2)+.04*Math.sin(11*a+o1));O[o]=d;if(d>=1)continue;
    t=1-d*d;t*=t;s=-1;if(!partida)for(a=0;a<4;a++){d=pl[a];s+=d[3]*Math.exp(-Math.abs(u*d[1]-w*d[0]-d[2])/d[4])}h[o]=t*s*m.R*(partida?.2:.3)*k}
  for(j=1,o=n+1;j<n-1;j++,o+=2)for(i=1;i<n-1;i++,o++){d=O[o];if(d>=1)continue;var gx=(h[o+1]-h[o-1])*.5,gy=(h[o+n]-h[o-n])*.5,f=1,osc=0,cla=0;
    if(partida){u=(i/k-L)/ex;w=(j/k-L)/ey;var d1=9,d2=9,s1=0,s2=0;for(a=0;a<22;a++){t=(u-si[a][0])*(u-si[a][0])+(w-si[a][1])*(w-si[a][1]);if(t<d1){d2=d1;s2=s1;d1=t;s1=a}else if(t<d2){d2=t;s2=a}}
      t=Math.sqrt(d2)-Math.sqrt(d1);var g=1-d,an=.012+.05*g,c1=si[s1],c2=si[s2];
      if(c1[3]){osc=1-.5*(c2[3]?0:1-dobla(0,.1,t));cla=c2[3]?0:(1-dobla(.01,.05,t))*(.35+.65*Math.abs(Math.sin(i*1.7+j*2.3)))}
      else{osc=(1-dobla(an*.45,an,t))*Math.min(1,g*5);f=1+(c1[2]-1)*Math.min(1,g*2.4);cla=(1-dobla(an,an*1.9,t))*dobla(an*.6,an,t)*.55*Math.min(1,g*3);gx+=c1[4]*g;gy+=c1[5]*g}}
    s=(.35*gx+.75*gy+.56)/Math.sqrt(gx*gx+gy*gy+1)/.56;t=(.2*gx+.5*gy+.84)/Math.sqrt(gx*gx+gy*gy+1);t=Math.pow(Math.max(0,t),30);s=Math.max(partida?.2:.4,Math.min(partida?1.75:1.5,s))*f;
    a=Math.max(0,Math.min(n-1,Math.round(j+gy*7*k)))*n+Math.max(0,Math.min(n-1,Math.round(i+gx*7*k)));if(S[a*4+3]<200)a=o;a*=4;
    for(var c=0;c<3;c++){d=S[a+c]*s+120*t*(partida?.5:1);d=d*(1-osc)+(8+c*2)*osc;D[o*4+c]=d+(236-d)*cla}D[o*4+3]=S[o*4+3]}
  q.putImageData(B,0,0);q.restore()}
var DANO={
 /* vidrio: estrella de rayas rectas que se abren en dos, molido al centro y pocas uniones lejos del golpe */
 vidrio:function(q,r,R){var n=19+(r()*6|0),ray=[],seg=[],i,k,a,L,p,A,B,d;
  for(i=0;i<n;i++){a=(i+(r()-.5)*.8)/n*6.2832;L=R*(i%4===0?.85+.45*r():.26+.42*r());p=[[0,0]];for(k=1;k<=6;k++){a+=(r()-.5)*.09;p.push([Math.cos(a)*L*k/6,Math.sin(a)*L*k/6])}ray.push({L:L,p:p});seg.push([p,.75+.6*r(),.55+.4*r()]);
   if(r()<.5){k=2+(r()*3|0);d=a+(r()<.5?-1:1)*(.22+.3*r());A=p[k];L*=.3+.3*r();seg.push([[A,[A[0]+Math.cos(d)*L,A[1]+Math.sin(d)*L]],.6,.4+.4*r()])}}
  function en(y,d){var u=Math.min(5.99,d/y.L*6),i=u|0,f=u-i;return[y.p[i][0]+(y.p[i+1][0]-y.p[i][0])*f,y.p[i][1]+(y.p[i+1][1]-y.p[i][1])*f]}
  [.07,.13,.2,.29,.4,.54].forEach(function(u,j){for(i=0;i<n;i++){A=ray[i];B=ray[(i+1)%n];d=R*u*(.8+.4*r());var e=R*u*(.8+.4*r());if(d>A.L||e>B.L||r()>.95-u*1.25)continue;var P=en(A,d),Q=en(B,e);seg.push([[P,Q],.7,.45+.5*r()]);
    if(r()<.75-u){q.fillStyle="rgba(226,238,255,"+(.5-.8*u)*r()+")";q.beginPath();q.moveTo(0,0);q.lineTo(P[0],P[1]);q.lineTo(Q[0],Q[1]);q.fill()}}});
  [["0,0,8",.5,1.5,.9],["238,245,255",1,1,0]].forEach(function(s){q.save();q.translate(s[3],s[3]);q.lineJoin="round";seg.forEach(function(g){q.strokeStyle="rgba("+s[0]+","+g[2]*s[1]+")";q.lineWidth=g[1]*s[2];linea(q,g[0])});q.restore()});
  mancha(q,0,0,R*.3,"236,244,255",.5,.16);mancha(q,0,0,R*.11,"250,252,255",1,.8)},
 plancha:function(q,r,R,m){relieve(m,r);raspones(q,r,44,R*1.25,R*.26,.05);raspones(q,r,14,R*.7,R*.5,.05)},
 fibra:function(q,r,R,m){relieve(m,r,true);for(var i=0;i<5;i++){var a=i/5*6.2832+r(),p=rajadura(r,a,R*(.5+.5*r()),.8),u=Math.cos(a)*R*.62,w=Math.sin(a)*R*.5;q.save();q.translate(u,w);q.strokeStyle="rgba(10,11,16,.85)";q.lineWidth=1.5;linea(q,p);q.translate(.8,1);q.strokeStyle="rgba(255,255,255,.6)";q.lineWidth=.7;linea(q,p);q.restore()}raspones(q,r,26,R*1.2,R*.5,.05)},
 luz:function(q,r,R){mancha(q,0,0,R,"4,5,10",.85,.6);DANO.vidrio(q,r,R*.85)},
 pintura:function(q,r,R){mancha(q,0,0,R*1.1,"60,62,70",.28);raspones(q,r,190,R*1.7,R*.3,.04);raspones(q,r,40,R*1.1,R*.55,.04)},
 interior:function(){}};

/* ---------- escena ---------- */
var v=0,marcas=[],ch=[],im=[],base=[],gira=null,fin=-1e4,brillo=0,saca=0,raf=0,ant=0,vista=false,tocado=false,demo=false,cuando=null,dpr=1,W=0,H=0,z=1,PIE=62,tE=0,tL=0,
  capa=document.createElement("canvas"),y=capa.getContext("2d");capa.width=W0;capa.height=H0;
function pide(){if(!raf)raf=requestAnimationFrame(cuadro)}
function medir(){dpr=Math.min(devicePixelRatio||1,2);W=st.clientWidth;H=st.clientHeight;if(!W)return;if(!gira)CX=VISTA[v].x;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);z=Math.min(W/AN,(H-PIE)/AL);
  [].forEach.call(pts.children,function(p,i){var c=VISTA[v].pt[i];p.style.left=aX(c[0])+"px";p.style.top=aY(c[1])+"px"});pide()}
function aX(a){return W/2+(a-CX)*z}function aY(b){return(H-PIE)/2+(b-CY)*z}
function trae(i,nit,cb){if(im[i])return;var m=im[i]=new Image();m.onload=function(){m.ok=true;if(cb)cb(m);pide()};m.src="img/giro/"+(nit||W*dpr>900?"g-":"m-")+(i<10?"0":"")+i+".webp"}
function carga(){VISTA.forEach(function(V,i){trae(V.c,true,function(m){var c=document.createElement("canvas"),q=c.getContext("2d");c.width=W0;c.height=H0;q.drawImage(m,0,0,W0,H0);
  if(!i){/* en este cuadro el rótulo del costado sale deforme: se tapa con el vidrio de al lado */q.drawImage(m,462,226,54,20,462,253,54,20)}
  base[i]=c;if(base[0]&&base[1])for(var k=8;k<27;k++)trae(k)})})}
function suave(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}
function borde(p){x.beginPath();p.forEach(function(c,i){i?x.lineTo(c[0],c[1]):x.moveTo(c[0],c[1])});x.closePath()}
function luzEn(a,b,r,c,k){if(k<=0)return;var g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,"rgba(255,255,255,"+k+")");g.addColorStop(.14,"rgba("+c+","+.8*k+")");g.addColorStop(.45,"rgba("+c+","+.2*k+")");g.addColorStop(1,"rgba("+c+",0)");x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)}
function chispa(a,b,n,frio){while(n-->0&&ch.length<560){var g=Math.random()*6.2832,f=(frio?40:90)+Math.random()*(frio?230:430);ch.push({x:a,y:b,u:Math.cos(g)*f,v:Math.sin(g)*f-(frio?40:170),t:0,m:.3+Math.random()*.75,f:frio})}}
function chispas(dt){x.lineCap="round";for(var i=ch.length-1;i>=0;i--){var c=ch[i],k;c.t+=dt;if(c.t>=c.m){ch.splice(i,1);continue}c.v+=(c.f?520:980)*dt;c.u*=1-1.1*dt;c.x+=c.u*dt;c.y+=c.v*dt;if(!c.f&&c.y>572&&c.v>0){c.y=572;c.v*=-.36;c.u*=.7}
  k=1-c.t/c.m;x.strokeStyle=c.f?"rgba(205,228,255,"+k+")":"rgba(255,"+Math.round(110+140*k)+","+Math.round(20+190*k*k)+","+Math.min(1,k*1.7)+")";x.lineWidth=.8+1.9*k;x.beginPath();x.moveTo(c.x,c.y);x.lineTo(c.x-c.u*.024,c.y-c.v*.024);x.stroke()}}
/* el daño se abre desde el golpe; al repararlo se cierra hacia el centro y el soplete va por el borde */
function pintaMarca(m,t){if(m.v!==v&&m.t!=="interior")return;var k=m.rep&&t>m.rep?(t-m.rep)/DUR:0,g=rm?1:Math.min(1,(t-m.n)/200),e=m.z.e,r;if(k>=1){m.ok=true;return}
  if(m.c){r=m.R*1.8*(k?1-suave(k):1-Math.pow(1-g,3));x.save();x.beginPath();x.ellipse(m.x,m.y,Math.max(.1,r*Math.max(e[0],.75)),Math.max(.1,r),0,0,7);x.clip();if(m.z.t!=="fibra"){borde(m.z.p);x.clip()}else x.globalCompositeOperation="source-atop";
    if(k&&(m.t==="vidrio"||m.t==="luz"))x.globalAlpha=1-k;x.drawImage(m.c,m.x-m.L,m.y-m.L,m.L*2,m.L*2);x.restore()}}
function efecto(m,t){if(m.v!==v&&m.t!=="interior")return;var s=t/1000,k=m.rep&&t>m.rep?Math.min(1,(t-m.rep)/DUR):0,V=VISTA[v],p=V.z[V.vid[0]].p,f,i;
  if(!m.ok&&t-m.n<130&&m.c&&!rm)luzEn(m.x,m.y,m.R*1.5,"255,236,200",1-(t-m.n)/130);
  if(m.t==="luz"&&(!m.ok||t-m.rep<DUR+1300)){f=m.rep&&t>m.rep+300?Math.max(0,1-Math.max(0,t-m.rep-DUR-300)/1000):rm?0:Math.sin(s*31)+Math.sin(s*47.3)+Math.sin(s*12.7)>.5?.75:.06;(V.luces[m.z.n]||[]).forEach(function(q){luzEn(q[0],q[1],q[2]*(m.rep?1.9:1.2),v?"255,60,50":"190,212,255",f)})}
  if(m.t==="interior"&&(!m.ok||t-m.rep<DUR+1300)){f=m.rep&&t>m.rep+250?.5*Math.max(0,1-Math.max(0,t-m.rep-DUR-300)/1000):(rm?.2:Math.sin(s*23)+Math.sin(s*37.1)>.2?.3:.07);x.fillStyle=m.rep&&t>m.rep+250?"rgba(120,160,255,"+f+")":"rgba(255,170,60,"+f+")";borde(p);x.fill();borde(V.z[V.vid[1]].p);x.globalAlpha=.5;x.fill();x.globalAlpha=1}
  if(k>0&&k<1&&!rm&&m.t!=="interior"){var an=k*27+m.s%6,r=m.R*1.1*(1-k),a=m.x+Math.cos(an)*r*m.z.e[0],b=m.y+Math.sin(an)*r;
    if(m.t==="vidrio"||m.t==="luz"){chispa(m.x+(Math.random()-.5)*m.R*1.5*m.z.e[0],m.y+(Math.random()-.5)*m.R*1.4,1,true);
      /* vidrio nuevo: un reflejo lo cruza */var P=m.z.p,x1=1e9,x2=-1e9;P.forEach(function(c){x1=Math.min(x1,c[0]);x2=Math.max(x2,c[0])});i=x1-80+(x2-x1+160)*k;x.save();borde(P);x.clip();var g=x.createLinearGradient(i-70,0,i+70,60);g.addColorStop(0,"rgba(210,230,255,0)");g.addColorStop(.5,"rgba(225,238,255,.6)");g.addColorStop(1,"rgba(210,230,255,0)");x.fillStyle=g;x.fillRect(0,0,W0,H0);x.restore()}
    else{chispa(a,b,4);luzEn(a,b,170,"110,150,255",.32);luzEn(a,b,34+Math.random()*34,"160,200,255",1)}}}
function pasaBrillo(t){var k=(t-brillo)/900,g,a;if(k<0)return;if(k>=1){brillo=0;return}a=40+1040*suave(k);y.globalCompositeOperation="source-over";y.clearRect(0,0,W0,H0);g=y.createLinearGradient(a-120,0,a+120,90);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,250,236,.85)");g.addColorStop(1,"rgba(255,255,255,0)");y.fillStyle=g;y.fillRect(0,0,W0,H0);y.globalCompositeOperation="destination-in";y.drawImage(base[v],0,0);x.drawImage(capa,0,0)}
function cuadro(t){raf=0;if(!W)return;var dt=Math.min(.05,ant?(t-ant)/1000:.016),pos=VISTA[v].c,zz=z,k,i,f,vivo=false,dx=0;ant=t;
  if(gira){k=(t-gira.t)/gira.d;if(k>=1||rm){v=gira.v;gira=null;fin=t;medir();st.classList.remove("girando");if(cuando){f=cuando;cuando=null;f()}pos=VISTA[v].c}else{vivo=true;k=suave(k);CX=VISTA[v].x+(VISTA[gira.v].x-VISTA[v].x)*k;pos=Math.round(gira.a+(gira.b-gira.a)*k);zz=z*(1-.17*Math.sin(Math.PI*k))}}
  if(saca){k=(t-saca)/200;if(k>=1)saca=0;else{vivo=true;dx=Math.sin(k*28)*4.5*(1-k)}}
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.setTransform(zz*dpr,0,0,zz*dpr,(W/2-(CX-dx)*zz)*dpr,((H-PIE)/2-CY*zz)*dpr);
  i=gira?im[pos]&&im[pos].ok?im[pos]:base[Math.abs(pos-7)<Math.abs(pos-27)?0:1]:base[v];if(i)x.drawImage(i,0,0,W0,H0);
  if(!gira&&base[v]){x.globalAlpha=1;marcas.forEach(function(m){pintaMarca(m,t)});x.globalCompositeOperation="lighter";marcas.forEach(function(m){efecto(m,t)});if(brillo){vivo=true;pasaBrillo(t)}if(ch.length){vivo=true;chispas(dt)}x.globalCompositeOperation="source-over"}else ch.length=0;
  if(rep&&!gira&&!marcas.some(function(m){return m.rep&&!m.ok}))listoLado(t);
  marcas.forEach(function(m){if(t-m.n<240||(m.rep&&t-m.rep<DUR+1300)||(!rm&&!m.ok&&(m.t==="luz"||m.t==="interior")))vivo=true});
  if(vivo&&vista)pide();else ant=0}

/* ---------- marcar ---------- */
function cartel(w){clearTimeout(tL);if(window.VEJ)VEJ.letrero(w,"REPARACIÓN")}
function nom(m){return m.t==="pintura"?"Pintura":m.t==="interior"?"Interior":m.z.n}
function dicho(m){return m.t==="pintura"?"pintura":m.t==="interior"?"interior":m.z.m}
function reales(){return marcas.filter(function(m){return!m.demo})}
function golpea(a,b,zona,t,de){if(!zona||!base[v])return;var m={v:v,x:a,y:b,z:zona,t:t||zona.t,s:1+Math.floor(Math.random()*2e9),n:performance.now(),rep:0,ok:false,demo:!!de,R:zona.R};
  if(m.t!=="interior"){var k=Math.min(2.4,z*dpr*1.1),q;m.L=m.R*1.8;m.c=document.createElement("canvas");m.c.width=m.c.height=Math.ceil(m.L*2*k);q=m.c.getContext("2d");q.scale(k,k);q.translate(m.L,m.L);q.transform(zona.e[0],zona.e[0]*zona.e[1],0,1,0,0);DANO[m.t](q,azar(m.s),m.R,m);
    if(!rm){saca=m.n;chispa(a,b,m.t==="vidrio"||m.t==="luz"?26:12,m.t==="vidrio"||m.t==="luz");if(!de&&navigator.vibrate)navigator.vibrate(14)}}
  marcas.push(m);var r=reales();if(r.length>12)marcas.splice(marcas.indexOf(r[0]),1);brillo=0;
  eti.textContent=nom(m);eti.style.left=Math.max(80,Math.min(W-80,aX(a)))+"px";eti.style.top=Math.max(30,aY(b)-m.R*z*.75)+"px";eti.classList.add("ve");clearTimeout(tE);tE=setTimeout(function(){eti.classList.remove("ve")},1700);
  cartel(nom(m).toUpperCase());if(!de)anota(m.t);pide()}
/* la lista de abajo y los botones dicen lo mismo que el bus */
function anota(t){var ya={},cu={},r=reales();lista.innerHTML="";r.forEach(function(m){var d=dicho(m);if(ya[d]){ya[d].ok=ya[d].ok&&m.ok;return}ya[d]={m:m,ok:m.ok||m.rep>0};cu[nom(m)]=(cu[nom(m)]||0)+1});
  Object.keys(ya).forEach(function(d){var li=document.createElement("li"),b=document.createElement("button"),n=nom(ya[d].m);b.type="button";b.className=ya[d].ok?"ok":"";b.textContent=n+(cu[n]>1?ya[d].m.v?", lado chofer":", lado puertas":"");b.setAttribute("aria-label","Quitar "+d+" de la lista");b.addEventListener("click",function(){quita(function(m){return dicho(m)===d})});li.appendChild(b);lista.appendChild(li)});
  tipos.forEach(function(b){b.setAttribute("aria-pressed",r.some(function(m){return m.t===b.dataset.t}));if(t===b.dataset.t)que.innerHTML="<b>"+b.textContent.trim()+":</b> "+b.dataset.q});if(!r.length)que.textContent=QUE;
  bR.disabled=!r.some(function(m){return!m.ok&&!m.rep})}
function quita(f){marcas=marcas.filter(function(m){return m.demo||!f(m)});anota();pide()}
function corta(){if(demo){demo=false;rep=false;marcas=marcas.filter(function(m){return!m.demo});ch.length=0}}
function empieza(){if(!tocado){tocado=true;st.classList.add("tocado")}corta()}

/* ---------- reparar: primero este lado, después el otro ---------- */
var rep=false;
function repara(){var n=performance.now(),i=0;rep=true;if(rm){marcas.forEach(function(m){m.rep=n-1e5;m.ok=true});anota();cartel("COMO NUEVO");rep=false;return pide()}
  marcas.forEach(function(m){if(!m.ok&&!m.rep&&(m.v===v||m.t==="interior"))m.rep=n+120+170*i++});if(!demo)anota();cartel("REPARANDO");pide()}
function listoLado(t){if(marcas.some(function(m){return!m.ok&&!m.rep&&m.v!==v}))return girar(1-v,repara);
  rep=false;brillo=t;cartel("COMO NUEVO");tL=setTimeout(function(){cartel("REPARACIÓN")},4200);if(demo){demo=false;marcas=marcas.filter(function(m){return!m.demo});st.classList.add("invita")}else if(!rep)anota()}
function girar(n,cb){if(gira||n===v)return;cuando=cb||null;eti.classList.remove("ve");st.classList.add("girando");lados.forEach(function(b,i){b.setAttribute("aria-pressed",i===n)});gira={a:VISTA[v].c,b:VISTA[n].c,v:n,t:performance.now(),d:1150};pide()}

/* ---------- mandos ---------- */
st.addEventListener("click",function(e){if(e.target.closest("button")||gira||(rep&&!demo))return;var r=st.getBoundingClientRect(),a=(e.clientX-r.left-W/2)/z+CX,b=(e.clientY-r.top-(H-PIE)/2)/z+CY,p=parte(a,b);if(!p)return;empieza();golpea(a,b,p)});
lados.forEach(function(b,i){b.addEventListener("click",function(){if(rep&&!demo)return;corta();st.classList.add("invita");girar(i)})});
tipos.forEach(function(b){b.addEventListener("click",function(){if(gira||(rep&&!demo))return;var t=b.dataset.t,c=VISTA[v].por[t];empieza();if(b.getAttribute("aria-pressed")==="true")return quita(function(m){return m.t===t});golpea(c[0],c[1],parte(c[0],c[1]),t)})});
bR.addEventListener("click",function(){if(!rep&&!gira)repara()});
/* lo marcado pasa a la cotización */
function texto(){var u=[];reales().forEach(function(m){var d=dicho(m);if(u.indexOf(d)<0)u.push(d)});return u.length>1?u.slice(0,-1).join(", ")+" y "+u[u.length-1]:u[0]||""}
$("go-cotizar").addEventListener("click",function(){if(!window.VEJ)return;var d=texto();VEJ.pedir("rep");VEJ.nota("golpes",d?"Hay que reparar: "+d+".":"")});
if(window.VEJ)VEJ.golpes=texto;

/* ---------- arranque: al llegar se muestra sola una vez ---------- */
if(window.ResizeObserver)new ResizeObserver(medir).observe(st);else addEventListener("resize",medir);medir();
var cerca=new IntersectionObserver(function(e){if(e[0].isIntersecting){cerca.disconnect();medir();carga()}},{rootMargin:"900px 0px"});cerca.observe(st);
new IntersectionObserver(function(e){vista=e[0].isIntersecting;if(vista)pide()}).observe(st);
if(rm)st.classList.add("invita");else{var ve=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;ve.disconnect();setTimeout(function q(){if(tocado||v||gira)return;if(!base[0])return setTimeout(q,300);demo=true;var c=VISTA[0].por.fibra;golpea(c[0],c[1],parte(c[0],c[1]),"",true);setTimeout(function(){if(demo)repara()},950)},650)},{threshold:.55});ve.observe(st)}
})();
