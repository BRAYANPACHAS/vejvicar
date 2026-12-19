(function(){
"use strict";
/* ---------- datos de la empresa: cambiar aquí ---------- */
var DATA={whatsapp:"51944265705",whatsappTexto:"+51 944 265 705",correo:"",direccion:"",horario:"",facebook:"",tiktok:"https://www.tiktok.com/@vejvicar",instagram:"",
  analytics:""};/* código de Google Analytics, ej. "G-ABC123XYZ". Vacío = sin estadísticas */
if(/^G-[A-Z0-9]+$/.test(DATA.analytics)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",DATA.analytics);
  var ga=document.createElement("script");ga.async=true;ga.src="https://www.googletagmanager.com/gtag/js?id="+DATA.analytics;document.head.appendChild(ga);
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&/wa\.me|tiktok/.test(a.href))gtag("event","contacto",{boton:(a.textContent.trim()||a.getAttribute("aria-label")||"").slice(0,60)})},true)}
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},root=document.documentElement,
  rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function cl(x){return x<0?0:x>1?1:x}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}function mix(a,b,k){return a+(b-a)*k}
function wa(t){return"https://wa.me/"+DATA.whatsapp+"?text="+encodeURIComponent(t)}

/* ---------- letrero LED ---------- */
var led=$("led"),sign=$("sign"),WORDS=["FABRICACIÓN","REPARACIÓN","PINTADO","VEJVICAR"],cur="",cinta=null,tl=0,secLed="",sgn=-9,emp=$("empresa");
/* el texto corre sin parar: se repite lo necesario y avanza justo una repetición, así no se nota el salto */
function corre(a){led.textContent="";if(cinta){cinta.cancel();cinta=null}
  function grupo(){a.forEach(function(w){var b=document.createElement("b"),s=document.createElement("i");b.textContent=w;led.append(b,s)})}
  if(rm){var b=document.createElement("b");b.textContent=a[0];led.append(b);led.style.fontSize=a[0].length>11?Math.max(15,36*11/a[0].length)+"px":"";return}
  grupo();grupo();var u=led.children[a.length*2].offsetLeft-led.children[0].offsetLeft,n=Math.ceil(387/u);while(n-->0)grupo();
  cinta=led.animate([{transform:"translateX(0)"},{transform:"translateX("+-u+"px)"}],{duration:u/85*1000,iterations:Infinity})}
function decir(a){var k=a.join("|");if(k===cur)return;var ya=!cur;cur=k;clearTimeout(tl);if(ya||rm)return corre(a);led.classList.add("off");tl=setTimeout(function(){corre(a);led.classList.remove("off")},200)}
function letrero(w){decir(w?[w]:WORDS)}
letrero("");if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){var a=cur.split("|");clearTimeout(tl);led.classList.remove("off");corre(a)});

/* ---------- menú ---------- */
var nav=$("nav"),menu=$("menu"),burger=$("burger");
function setMenu(o){menu.hidden=!o;burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Cerrar menú":"Abrir menú");root.style.overflow=o?"hidden":""}
burger.addEventListener("click",function(){setMenu(menu.hidden)});menu.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!menu.hidden){setMenu(false);burger.focus()}});

/* ---------- portada: el scroll (0 a 6.6) arma el bus ---------- */
var FIN=6.6,obra=$("inicio"),esc=$("escena"),cv=$("puntos"),foto=$("foto"),piso=$("piso"),gig=$("gigante"),ini=$("ini"),pasos=all(".paso"),riel=$("riel"),rb=all("button",riel),
  NOM=["CHASIS","ESTRUCTURA","CARROCERÍA","PINTURA","LISTO"],DEST=[1.45,2.8,3.85,4.78,FIN],VENT=[[.95,1.95],[2.1,2.95],[3.1,3.95],[4.1,4.9],[5.15,99]],
  W=0,H=0,mob=false,hero={},hist={},S={},t0=0,bus=null,listo=false,tarda=false,px=-999,py=-999,pa=0,lx=.62,ly=.55,vis=true,act=-2,ultimo=-1;
function medir(){W=esc.clientWidth;H=innerHeight;mob=W<=900;var w,a=nav.querySelector(".logo").getBoundingClientRect().right,b=(W>1180?nav.querySelector(".links"):burger).getBoundingClientRect().left;dock=(a+b)/2-W/2;
  if(mob){w=Math.min(W*1.5,H*.86);hero={x:W*.5+w*.02,y:H*.385,w:w,h:w*.5625};hist={x:W*.49,y:H*.36,w:W*1.04,h:W*1.04*.5625}}
  else{w=Math.min(W*.86,H*1.36,1480);hero={x:Math.min(W*.645,W-w*.31),y:H*.53,w:w,h:w*.5625};hist={x:W*.6,y:H*.52,w:w*.84,h:w*.84*.5625}}
  foto.style.left=hero.x-hero.w/2+"px";foto.style.top=hero.y-hero.h/2+"px";foto.style.width=hero.w+"px";foto.style.height=hero.h+"px";foto.style.setProperty("--w",hero.w+"px");
  piso.style.cssText="left:"+(hero.x-hero.w*.46)+"px;top:"+(hero.y+hero.h*.22)+"px;width:"+hero.w*.92+"px;height:"+hero.h*.36+"px";
  if(bus)bus.size(W,H,Math.min(devicePixelRatio||1,mob?1.75:1.5));ultimo=-1}
/* nombre gigante: si nadie mueve el mouse, una luz cruza las letras y cada una sube a su paso; se repite sola */
var letras=all("i",gig).map(function(e){var g=function(n){return parseFloat(e.style.getPropertyValue(n))};return{e:e,b:e.firstChild,c:g("--a")+g("--n")/2}}),calma=0,ultMov=-1e5,tOla=0,antes=0;
function ola(now,s){var dt=Math.min(60,now-antes),q=now-ultMov>1800&&S.intro>=1&&s<.3;antes=now;calma=mix(calma,q?1:0,q?.03:.09);if(calma<.004){calma=0;if(!tOla)return;tOla=0}else tOla+=dt;
  var f=-.25+1.5*(tOla%5200)/5200,g=gig.clientWidth;
  letras.forEach(function(l){var d=(l.c-f)/.15,k=Math.exp(-d*d)*calma;l.e.style.transform=k<.002?"":"translateY("+(-k*g*.016).toFixed(2)+"px)";l.b.style.opacity=calma.toFixed(3);l.b.style.transform="translateX("+(f*g).toFixed(1)+"px)"})}
function linea(K,s){for(var i=1;i<K.length;i++)if(s<=K[i][0])return mix(K[i-1][1],K[i][1],ss(K[i-1][0],K[i][0],s));return K[K.length-1][1]}
var dock=0;
function posLetrero(y){var k=ss(0,H*.5,y);sign.style.transform="translate(calc(-50% + "+(dock*k).toFixed(1)+"px),"+mix(mob?74:86,mob?6:7,k).toFixed(1)+"px) scale("+mix(mob?Math.min(.8,(W-40)/387):1,mob?Math.min(.5,(W-220)/400):.6,k).toFixed(3)+")"}
function quietoYa(){return root.classList.contains("quieto")}
function cuadro(now){requestAnimationFrame(cuadro);if(document.hidden)return;
  posLetrero(scrollY);nav.classList.toggle("solid",scrollY>H*.4);
  if(!vis||quietoYa())return;
  if(!t0)t0=now;var t=(now-t0)/1000,s=cl(-obra.getBoundingClientRect().top/(obra.offsetHeight-H))*FIN;
  if(ultimo<0)ultimo=s;ultimo=mix(ultimo,s,.16);if(Math.abs(s-ultimo)<.0005)ultimo=s;s=ultimo;
  if(listo&&S.ti===undefined)S.ti=now;
  /* con internet lento no se espera a los puntos: a los 2,6 segundos aparece la foto del bus */
  if(!listo&&t>2.6)tarda=true;S.intro=tarda?Math.max(S.intro||0,.86+.14*cl((t-2.6)/.8)):listo?cl((now-S.ti)/2900):0;if(s>.3&&listo)S.intro=1;
  var fin=ss(5.55,5.95,s),ph=Math.max(ss(.86,1,S.intro)*(1-ss(.18,.55,s)),fin);
  foto.style.opacity=ph.toFixed(3);if(ph>.5)foto.classList.add("prende");else if(ph<.02)foto.classList.remove("prende");
  var k=ss(.45,1.15,s)*(1-ss(4.9,5.6,s)),box={x:mix(hero.x,hist.x,k),y:mix(hero.y,hist.y,k),w:mix(hero.w,hist.w,k),h:mix(hero.h,hist.h,k)};
  S.t=t;S.free=k;S.photo=Math.max(1-ss(.3,.9,s),ss(5,5.6,s));S.body=s<2.4?1-ss(.4,1.25,s):ss(3,3.85,s);S.ch=ss(.55,1.1,s);S.st=ss(1.95,2.75,s);S.paint=s<2?1:ss(4,4.7,s);
  S.yaw=linea([[.4,0],[1.3,.75],[2,1.15],[3,.62],[4,.95],[4.85,.35],[5.6,0]],s)+Math.sin(t*.35)*.035*k;S.pitch=linea([[.4,0],[1.3,.3],[2.6,.16],[4.8,.06],[5.6,0]],s);S.far=0;
  pa=mix(pa,px>0?1:0,.08);S.px=px;S.py=py;S.pa=pa;
  var tapado=(ph>.98&&S.intro>=1&&s<.15)||fin===1;cv.style.visibility=tapado?"hidden":"visible";if(bus&&listo&&!tapado)bus.draw(S,box);
  /* la luz sigue al cursor; sin cursor, recorre sola el bus */
  var usa=px>0&&now-ultMov<1800,tx=usa?(px-hero.x)/hero.w+.5:.5+.27*Math.sin(t*.7),ty=usa?(py-hero.y)/hero.h+.5:.52+.12*Math.cos(t*.9);lx=mix(lx,tx,usa?.09:.04);ly=mix(ly,ty,usa?.09:.04);
  if(ph>.01){foto.style.setProperty("--mx",(lx*100).toFixed(2)+"%");foto.style.setProperty("--my",(ly*100).toFixed(2)+"%")}
  gig.style.transform="translate3d("+((.5-lx)*26).toFixed(1)+"px,"+(-s*60).toFixed(1)+"px,0)";gig.style.opacity=(.6*(1-ss(.2,.8,s))).toFixed(3);ola(now,s);
  var o=1-ss(.12,.42,s);ini.style.opacity=o;ini.style.transform="translateY("+(-(1-o)*30).toFixed(1)+"px)";ini.style.visibility=o<.01?"hidden":"visible";
  var n=-1;
  pasos.forEach(function(p,i){var a=ss(VENT[i][0],VENT[i][0]+.18,s),b=1-ss(VENT[i][1]-.16,VENT[i][1],s),q=a*b;if(q>.3)n=i;p.style.opacity=q.toFixed(3);p.style.visibility=q<.01?"hidden":"visible";p.style.transform="translateY("+((1-a)*34-(1-b)*26).toFixed(1)+"px)"});
  if(n!==act){act=n;pasos.forEach(function(p,i){var v=p.querySelector("video");if(i===n){var r=v.play();r&&r.catch(function(){})}else v.pause()});rb.forEach(function(b,i){b.setAttribute("aria-current",i===n)});riel.classList.toggle("on",n>=0)}
  if(!secLed){var sg=s<.7?-1:n>=0?n:sgn;if(sg!==sgn&&sg>-9){sgn=sg;letrero(sg<0?"":NOM[sg])}}
}
function ir(s){scrollTo({top:obra.offsetTop+(obra.offsetHeight-H)*s/FIN,behavior:rm?"auto":"smooth"})}
rb.forEach(function(b,i){b.addEventListener("click",function(){ir(DEST[i])})});$("ver").addEventListener("click",function(){if(quietoYa())pasos[0].scrollIntoView();else ir(DEST[0])});
/* sin WebGL o con movimiento reducido: la misma historia, quieta */
function quieto(){if(quietoYa())return;root.classList.add("quieto");medir();foto.classList.add("prende");foto.style.opacity="";cv.style.visibility="";
  pasos.forEach(function(p){p.style.cssText="";p.querySelector("video").controls=true});ini.style.cssText=""}
addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;px=e.clientX;py=e.clientY;ultMov=performance.now()},{passive:true});document.addEventListener("pointerleave",function(){px=py=-999});
medir();
function motor(){bus=window.Bus3D&&Bus3D(cv,innerWidth<=900?["datos/bus-a.bin"]:["datos/bus-a.bin","datos/bus-b.bin"],function(){listo=true},quieto);if(bus)medir();else quieto()}
if(rm)quieto();else if(root.classList.contains("regalado"))setTimeout(motor,3200);else motor();
var rw=innerWidth;addEventListener("resize",function(){if(innerWidth===rw&&mob)return;rw=innerWidth;medir()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(!vis){act=-2;pasos.forEach(function(p){p.querySelector("video").pause()})}}).observe(obra);
requestAnimationFrame(cuadro);

/* el letrero dice en qué sección estás, y el botón redondo de WhatsApp sale donde no hay otro a la vista */
var sec="",wsp=$("wsp");
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;sec=e.target.id;wsp.classList.toggle("ve",!/^(inicio|regalo|cotizar)$/.test(sec));secLed=e.target.getAttribute("data-led")||"";sgn=-9;if(secLed)letrero(e.target.id==="pintado"&&emp.value.trim()?emp.value.trim().toUpperCase():secLed);else if(quietoYa())letrero("")})},{rootMargin:"-49% 0px -49% 0px"});
all("main > section").forEach(function(s){so.observe(s)});

/* ---------- chasis ---------- */
var FT="Datos de las fichas publicadas de cada marca. Pueden cambiar según la versión: los confirmamos contigo antes de fabricar.",
CH={
 hyundai:[{f:["bx8",1200,306,"Hyundai Camiones y Buses Perú"],n:"BX8",t:"Compacto para calles angostas",p:"Rutas urbanas, escolar y transporte de personal.",m:["2,09 m de ancho, fácil de maniobrar","148 HP y 59 kg·m desde 1.400 rpm","Freno de motor y barras estabilizadoras"],hp:[148,"148 HP"],kg:[7800,"7.800 kg"],cc:[3933,"3.933 cc"],d:[7420,4200,1240]},
          {f:["bx11",1200,685,"Hyundai Camiones y Buses Perú"],n:"BX11",t:"Más carga para rutas exigentes",p:"Rutas urbanas de todo el día y viajes interurbanos.",m:["Soporta 7.550 kg de carga bruta","Frenos de aire completos","Caja de 6 velocidades y motor Euro IV sin urea"],hp:[158,"158 HP"],kg:[10300,"10.300 kg"],cc:[3933,"3.933 cc"],d:[7620,4600,1250]}],
 isuzu:[{f:["isuzu-ms",1136,567,"Chevrolet Buses y Camiones Colombia"],n:"Bus MS",t:"Fuerza con ayudas al conductor",p:"Subidas, carretera y rutas con mucha carga.",m:["210 HP y 72 kg·m de torque","Frenado autónomo y control de estabilidad","Asistente para arrancar en pendiente"],hp:[210,"210 HP"],kg:[11000,"11.000 kg"],cc:[5193,"5.193 cc"],d:[8520,4475,0]}],
 yutong:[{f:["yutong",984,449,"Yutong Perú"],n:"ZK6870N a gas",t:"Trabaja con gas natural",p:"Empresas que quieren operar con GNV.",m:["Motor delantero a gas natural vehicular","690 litros de gas en cilindros sobre el chasis","Frenos de aire con ABS y retardador electromagnético"],hp:[193,"193 PS"],kg:[13000,"13.000 kg"],cc:[6494,"6.494 cc"],d:[8810,4500,0]}],
 foton:[{f:["foton-chasis",783,378,"Tractocamiones USA, distribuidor Foton en Perú"],n:"BJ6730",t:"Motor Cummins para buses de 9 m",p:"Rutas urbanas, turismo y transporte de personal.",m:["Admite carrocerías de hasta 9 metros","Cummins de 3,8 litros con caja ZF de 6 velocidades","Frenos de aire con ABS y freno de escape"],hp:[154,"154 HP"],kg:[8100,"8.100 kg"],cc:[3800,"3,8 litros"],d:[7754,4500,0]}],
 mitsubishi:[{f:["fuso",1200,560,"Autoniza, concesionario Fuso"],n:"Fuso MF100",t:"Constante en las subidas",p:"Ciudades con pendientes y buses medianos.",m:["Torque parejo para subir sin forzar el motor","Cumple Euro 5 sin usar urea","ABS con reparto electrónico de frenado"],hp:[147,"147 HP"],kg:[7500,"7.500 kg"],cc:[2998,"2.998 cc"],d:[7185,4300,1100]}],
 hino:[{f:["hino-fc",696,158,"Hino Perú"],n:"FC",t:"Para las carrocerías más largas",p:"Buses grandes y rutas con bajadas largas.",m:["Admite carrocerías de hasta 9 metros","Retardador electromagnético, que cuida los frenos","Suspensión parabólica y frenos de aire con ABS"],hp:[210,"210 PS"],kg:[10100,"10.100 kg"],cc:[5123,"5.123 cc"],d:[8300,4650,0]},
       {f:["hino-gb",519,268,"Grupo Pana, concesionario Hino"],n:"GB",t:"El más corto para la ciudad",p:"Calles estrechas y grupos pequeños.",m:["6,14 m de largo","3,43 m entre ejes para girar en poco espacio","Frenos hidráulicos con ABS"],hp:[150,"150 PS"],kg:[6000,"6.000 kg"],cc:[4009,"4.009 cc"],d:[6140,3430,0]}]};
function m2(x){return(x/1000).toFixed(2).replace(".",",")+" m"}
/* foto real del chasis, con sus medidas */
function fotoCh(c,nm){var f=c.f;return'<figure class="chf entra"><div class="chp"><img src="img/chasis/'+f[0]+'.webp" width="'+f[1]+'" height="'+f[2]+'" alt="Chasis '+nm+" "+c.n+'" decoding="async"></div>'+
   '<dl class="med"><div><dt>Largo del chasis</dt><dd>'+m2(c.d[0])+"</dd></div><div><dt>Entre ejes</dt><dd>"+m2(c.d[1])+"</dd></div></dl></figure>"}
var tabs=all("#marcas button"),ficha=$("ficha"),mk="hyundai",mi=0;
function barra(t,a,mx){return a?"<div><span>"+t+'</span><i style="--v:'+(a[0]/mx).toFixed(3)+'"></i><b>'+a[1]+"</b></div>":""}
function pinta(){var L=CH[mk],c=L[mi],nm=$("m-"+mk).querySelector("img").alt;
  ficha.innerHTML='<div class="izq entra">'+(L.length>1?'<div class="mod" role="group" aria-label="Modelo">'+L.map(function(x,i){return'<button type="button" aria-pressed="'+(i===mi)+'">'+nm+" "+x.n+"</button>"}).join("")+"</div>":'<p class="nom">'+nm+" "+c.n+"</p>")+
   "<h3>"+c.t+'</h3><p class="lead">'+c.p+'</p><ul class="mejor">'+c.m.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul><a class="btn a" href="#cotizar" data-ch style="margin-top:auto">Cotizar con '+nm+"</a></div>"+
   '<div class="der">'+fotoCh(c,nm)+
   (c.hp?'<div class="bar">'+barra("Potencia",c.hp,210)+barra("Peso bruto",c.kg,13000)+barra("Motor",c.cc,6494)+"</div>":"")+"</div>";
  $("fuente").textContent="Foto referencial: "+c.f[3]+". "+FT}
function marca(b,f){mk=b.id.slice(2);mi=0;tabs.forEach(function(x){var o=x===b;x.setAttribute("aria-selected",o);x.tabIndex=o?0:-1});ficha.setAttribute("aria-labelledby",b.id);if(f)b.focus();pinta()}
tabs.forEach(function(b,i){b.addEventListener("click",function(){marca(b)});b.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){e.preventDefault();marca(tabs[(i+d+6)%6],true)}})});
ficha.addEventListener("click",function(e){var b=e.target.closest(".mod button");if(b){mi=all(".mod button",ficha).indexOf(b);pinta();all(".mod button",ficha)[mi].focus()}
  if(e.target.closest("[data-ch]")){$("ch-"+mk).checked=true;$("svc-fab").checked=true;armar()}});
pinta();

/* ---------- girar el bus (48 cuadros, 360 grados) ---------- */
(function(){var g=$("giro"),po=g.querySelector("img"),cv=g.querySelector("canvas"),cx=cv.getContext("2d"),ca=g.querySelector(".carga"),
  N=48,im=[],ok=[],n=0,pos=7,vel=0,meta=null,x=null,tx=0,raf=0,ult=0,x0=0,ini=false,toco=false,visto=null,
  dir="img/giro/"+(g.clientWidth*Math.min(devicePixelRatio||1,2)>800?"g-":"m-");
  function mod(v){return((v%N)+N)%N}
  function cerca(i){for(var k=0;k<=N/2;k++){if(ok[mod(i+k)])return mod(i+k);if(ok[mod(i-k)])return mod(i-k)}return-1}
  function dibuja(){var i=cerca(mod(Math.round(pos)));if(i<0||i===visto)return;var m=im[i];
    if(cv.width!==m.naturalWidth){cv.width=m.naturalWidth;cv.height=m.naturalHeight}
    cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(m,0,0);visto=i;po.style.visibility="hidden"}
  function paso(t){var dt=Math.min(200,t-ult);ult=t;raf=0;
    if(meta!==null){var f=meta-pos;if(Math.abs(f)<.05){pos=meta;meta=null}else pos+=Math.max(-.026*dt,Math.min(.026*dt,f*(1-Math.exp(-dt/130))))}
    else if(x===null){pos+=vel*dt;vel*=Math.exp(-dt/260);if(Math.abs(vel)<.0015)vel=0}
    dibuja();if(meta!==null||vel)anda()}
  function anda(){if(!raf){raf=requestAnimationFrame(paso)}}
  function arranca(){ult=performance.now();anda()}
  function go(d){usado();carga();vel=0;meta=Math.round(meta===null?pos:meta)+d;if(rm){pos=meta;meta=null;dibuja()}else arranca()}
  function carga(){if(ini)return;ini=true;g.classList.add("cargando");var o=[],s,i;
    for(s=8;s>=1;s/=2)for(i=7;i<N+7;i+=s)if(o.indexOf(i%N)<0)o.push(i%N);
    var k=0;function sig(){if(k>=o.length)return;var i=o[k++],m=new Image();
      function fin(b){n++;if(b)ok[i]=true;ca.style.setProperty("--p",n/N);
        if(b&&(x!==null||toco||i===7)){visto=null;dibuja()}
        if(n===N){g.classList.remove("cargando");if(!toco&&!rm){meta=pos+N;arranca()}}sig()}
      m.onload=function(){fin(true)};m.onerror=function(){fin(false)};m.src=dir+(i<10?"0":"")+i+".webp";im[i]=m}
    for(i=0;i<6;i++)sig()}
  /* aviso: el bus se mece solo, junto con la mano, hasta que alguien lo mueve */
  var av=g.querySelector(".aviso"),aqui=false,mt=0,mb=0,mr=0,vuelve=0;
  function mece(t){mr=0;if(toco||!aqui||rm)return;mr=requestAnimationFrame(mece);if(n<N||meta!==null){mt=0;return}
    if(!mt){mt=t;mb=Math.round(pos)}var k=((t-mt)%4600)/2800,v=k<1?Math.sin(k*6.2832)*Math.sin(k*3.1416):0;pos=mb+v*6.5;av.style.setProperty("--mx",(v*g.clientWidth*.09).toFixed(1)+"px");dibuja()}
  function usado(){toco=true;g.classList.add("usado");av.style.setProperty("--mx","0px");clearTimeout(vuelve);vuelve=setTimeout(function(){if(x===null)g.classList.remove("usado")},9000)}
  new IntersectionObserver(function(e){aqui=e[0].isIntersecting;mt=0;if(aqui&&!mr)mr=requestAnimationFrame(mece)},{threshold:.4}).observe(g);
  $("gi").addEventListener("click",function(){go(-6)});$("gd").addEventListener("click",function(){go(6)});
  g.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?2:e.key==="ArrowLeft"?-2:0;if(d){e.preventDefault();go(d)}});
  g.addEventListener("pointerdown",function(e){if(e.button||!e.isPrimary)return;usado();carga();x=x0=e.clientX;tx=e.timeStamp;vel=0;meta=null;g.classList.add("ag");g.setPointerCapture(e.pointerId)});
  g.addEventListener("pointermove",function(e){if(x===null||!e.isPrimary)return;var d=(e.clientX-x)*N/(g.clientWidth*1.1),dt=Math.max(1,e.timeStamp-tx);
    pos+=d;vel=vel*.6+d/dt*.4;x=e.clientX;tx=e.timeStamp;dibuja()});
  function up(e){if(x===null||!e.isPrimary)return;var q=e.type==="pointerup"&&Math.abs(e.clientX-x0)<5;x=null;g.classList.remove("ag");usado();if(q)return go(6);/* un toque sin arrastrar también lo gira */if(rm||e.timeStamp-tx>80)vel=0;vel=Math.max(-.06,Math.min(.06,vel));if(vel)arranca()}
  g.addEventListener("pointerup",up);g.addEventListener("pointercancel",up);
  var ob=new IntersectionObserver(function(es){if(es[0].isIntersecting){ob.disconnect();carga()}},{rootMargin:"300px"});ob.observe(g)})();

/* ---------- salón: la barra pasa de la estructura al terminado ---------- */
(function(){var f=$("sal-foto"),b=$("sal-barra"),ps=all(".sp",f),ls=all("#sal-lista button"),p=100,an=0,tocado=false;if(!f)return;
  function pon(v){p=Math.max(0,Math.min(100,v));f.style.setProperty("--p",p+"%");f.style.setProperty("--k",Math.max(0,1-p/10)-Math.max(0,1-(100-p)/10));b.setAttribute("aria-valuenow",Math.round(p));b.setAttribute("aria-valuetext",Math.round(100-p)+"% terminado");
    f.classList.toggle("sin-a",p<24);f.classList.toggle("sin-b",p>76);ps.forEach(function(x){x.classList.toggle("ve",parseFloat(x.style.left)>p+3)})}
  function ir(v,ms){cancelAnimationFrame(an);if(rm)return pon(v);var a=p,t0=0;an=requestAnimationFrame(function q(t){t0=t0||t;var k=Math.min(1,(t-t0)/ms);pon(a+(v-a)*(1-Math.pow(1-k,3)));if(k<1)an=requestAnimationFrame(q)})}
  function marca(i){ps.concat(ls).forEach(function(x){var o=+x.dataset.i===i;x.classList.toggle("on",o);x.setAttribute("aria-pressed",o)})}
  function en(e){var r=f.getBoundingClientRect();return(e.clientX-r.left)/r.width*100}
  var baja=false;
  f.addEventListener("pointerdown",function(e){if(e.button||e.target.closest(".sp"))return;tocado=baja=true;f.setPointerCapture(e.pointerId);ir(en(e),180)});
  f.addEventListener("pointermove",function(e){if(baja){cancelAnimationFrame(an);pon(en(e))}});
  ["pointerup","pointercancel"].forEach(function(n){f.addEventListener(n,function(){baja=false})});
  b.addEventListener("keydown",function(e){var d={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,Home:-100,End:100}[e.key];if(d){e.preventDefault();tocado=true;cancelAnimationFrame(an);pon(p+d)}});
  ps.concat(ls).forEach(function(x){x.addEventListener("click",function(){tocado=true;marca(+x.dataset.i);ir(0,700)})});
  pon(100);
  /* al llegar a la sección se muestra sola, una vez */
  var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();setTimeout(function(){if(!tocado)ir(45,1700)},500)},{threshold:.45});io.observe(f)})();

/* el botón redondo abre WhatsApp con un mensaje según lo que estás mirando */
wsp.addEventListener("click",function(){var t="Hola VEJVICAR, quisiera información sobre sus buses.",d=VEJ.bus&&VEJ.bus.datos(),g=VEJ.golpes?VEJ.golpes():"";
  if(sec==="chasis")t="Hola VEJVICAR, quisiera cotizar un bus sobre chasis "+$("m-"+mk).querySelector("img").alt+" "+CH[mk][mi].n+".";
  else if(sec==="pintado")t=d&&d.tocado?"Hola VEJVICAR, quisiera cotizar un bus con este diseño: "+VEJ.bus.enlace():"Hola VEJVICAR, quisiera cotizar el pintado de un bus.";
  else if(sec==="reparacion")t="Hola VEJVICAR, quisiera cotizar la reparación de un bus."+(g?" Hay que reparar: "+g+".":"");
  wsp.href=wa(t)});

/* ---------- cotización ---------- */
var puesto={},enlace="";function nota(k,x){var n=$("notes"),v=n.value;if(puesto[k])v=v.replace(puesto[k],"");puesto[k]=x;n.value=(v.trim()+" "+x).replace(/ {2,}/g," ").trim();armar()}
window.VEJ={led:letrero,letrero:function(w,s){if(secLed===(s||"EQUIPADO"))letrero(w)},nota:nota,pedir:function(s){$("svc-"+s).checked=true;armar()},enlace:function(u){enlace=u;armar()},tel:DATA.whatsappTexto.replace("+51 ","")};
function sel(n){var e=document.querySelector('input[name="'+n+'"]:checked');return e?e.value:""}
function armar(){var SVC={fab:"la fabricación de un bus",pin:"el pintado de un bus",rep:"la reparación de un bus"},c=sel("ch"),u=sel("un"),n=$("notes").value.trim(),t="Hola VEJVICAR, quisiera cotizar "+SVC[sel("svc")]+".";
  if(c==="otro")t+=" Tengo otro chasis y te cuento cuál.";else if(c==="no")t+=" Aún no tengo el chasis.";else if(c)t+=" Chasis: "+c+".";if(u)t+=(u.charAt(0)==="1"?" Es ":" Son ")+u+".";if(n)t+=" Detalles: "+n;if(enlace&&sel("svc")!=="rep"&&n.indexOf("Diseño «")>=0)t+=" Míralo aquí: "+enlace;$("preview").textContent=t;$("send").href=wa(t)}
$("quote").addEventListener("change",armar);$("notes").addEventListener("input",armar);$("quote").addEventListener("submit",function(e){e.preventDefault()});
all("[data-pick]").forEach(function(a){a.addEventListener("click",function(){$("svc-"+a.getAttribute("data-pick")).checked=true;armar()})});armar();
(function(){var ul=$("contact");function li(t,h){if(!t)return;var l=document.createElement("li");if(h){var a=document.createElement("a");a.href=h;a.textContent=t;a.target="_blank";a.rel="noopener";l.appendChild(a)}else l.textContent=t;ul.appendChild(l)}
  li("WhatsApp "+DATA.whatsappTexto,wa("Hola VEJVICAR, quisiera información sobre sus buses."));if(DATA.tiktok)li("TikTok @vejvicar",DATA.tiktok);if(DATA.correo)li(DATA.correo,"mailto:"+DATA.correo);if(DATA.facebook)li("Facebook",DATA.facebook);if(DATA.instagram)li("Instagram",DATA.instagram);li(DATA.direccion);li(DATA.horario)})();
})();
