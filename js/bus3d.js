/* Bus de partículas de la portada (WebGL puro, sin librerías).
   Los puntos salen del modelo 3D del bus real; la cámara es la misma de la foto, por eso calzan encima. */
(function(){
"use strict";
var F=1509.085,CX=906.395,CY=421.057,
 R=[.565483,.82476,-.000348, .033378,-.023306,-.999171, -.824084,.565003,-.040709],T=[-1.891608,1.512973,9.977303],P=[.1,0,1.35];
function mul(a,b){var o=[],i,j;for(i=0;i<3;i++)for(j=0;j<3;j++)o.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return o}
function ap(m,v){return[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]}
var VS=[
"precision highp float;",
"attribute vec3 aP;attribute vec4 aC;attribute vec2 aF;",
"uniform mat3 uM;uniform vec3 uTr;uniform vec2 uOff;uniform vec4 uBox;uniform vec3 uCam;",
"uniform float uT,uIn,uBody,uCh,uSt,uPaint,uPhoto,uSize,uZ;uniform vec2 uPtr;uniform float uPtrA;",
"varying vec4 vC;",
"float h(float n){return fract(sin(dot(aP,vec3(127.1,311.7,74.7))*n)*43758.5453);}",
"void main(){",
" vec3 p=aP*5.5;float g=floor(aC.a*255.+.5);float r=h(1.),r2=h(1.7);float k=1.,a=1.;vec3 c=aC.rgb;float big=1.;",
" vec3 w=p;",
" if(g<.5){",
"  float o=(p.x+4.75)/9.6;k=clamp((uBody*1.4-o-r*.12)/.28,0.,1.);k=k*k*(3.-2.*k);",
"  vec3 d=normalize(vec3((r-.5)*.8,p.y,p.z-.9)+.001);float q=1.-k;",
"  w=p+d*q*(2.2+3.2*r2)+vec3(q*q*-2.5,0.,q*q*1.6);",
"  float an=q*1.3;w.yz=mat2(cos(an),sin(an),-sin(an),cos(an))*(w.yz-vec2(0.,1.4))+vec2(0.,1.4);",
"  a=mix(0.,1.,k);float edge=smoothstep(.0,.5,k)*(1.-smoothstep(.75,1.,k));",
"  float po=clamp((uPaint*1.25-o)/.12,0.,1.);float l=dot(c,vec3(.3,.59,.11));vec3 raw=mix(vec3(.16,.24,.5),vec3(.78,.86,1.),smoothstep(.1,.6,l))*(.35+.75*l);",
"  c=mix(raw,c*1.12,po);c+=vec3(1.,.6,.12)*(edge*.9+po*(1.-po)*4.);",
/* lo que queda al otro lado del bus se apaga */
"  vec3 n=normalize(vec3(smoothstep(3.7,4.7,p.x)-smoothstep(-4.,-4.6,p.x),sign(p.y)*smoothstep(.7,1.15,abs(p.y)),smoothstep(2.6,3.,p.z))+1e-4);",
"  float f=dot(n,normalize(uCam-p));a*=mix(1.,mix(.1,1.,smoothstep(-.12,.2,f)),k);",
" }else if(g<1.5){",
"  k=clamp(uCh*1.5-r*.5,0.,1.);w=p+vec3(0.,0.,-1.)*(1.-k)*(1.5+2.*r);a=k*(1.-.82*smoothstep(.3,1.,uBody)*step(.01,uBody));big=1.12;",
" }else{",
"  float o=(p.z-.7)/2.35;k=clamp((uSt*1.5-o-r*.15)/.35,0.,1.);k=1.-(1.-k)*(1.-k);",
"  w=p+vec3((r-.5)*1.5,sign(p.y)*.6*r2,3.+2.*r)*(1.-k);a=k*(1.-.93*smoothstep(.2,1.,uBody));c=mix(vec3(1.,.66,.2),c,k);",
" }",
/* entrada: un río de luz que se enrolla y forma el bus */
" float ki=clamp((uIn*1.55-r*.35-(4.7-p.x)/9.5*.2),0.,1.);ki=1.-pow(1.-ki,3.);",
" float an=uT*.35+r*6.283+p.x*.35+(1.-ki)*4.;float ra=2.6+4.*r2;",
" vec3 s=vec3((r2-.5)*26.+sin(uT*.2+r*6.)*2.,cos(an)*ra,1.5+sin(an)*ra*.62);",
" w=mix(s,w,ki);c=mix(mix(vec3(.35,.5,1.),vec3(1.,.7,.25),step(.86,r)),c,ki);a*=mix(.55,1.,ki);",
" vec3 q=uM*w+uTr;float z=max(q.z,.4);",
" vec2 b=vec2((1509.085*q.x/z+906.395)/800.-1.,(1509.085*q.y/z+421.057)/450.-1.)+uOff;",
" float seen=step(-.99,aF.x);vec2 f=aF*1.22877;float ph=uPhoto*ki*(g<.5?k:0.);",
" b=mix(b,f,ph*seen);a*=1.-ph*(1.-seen)*(g<.5?1.:0.);",
" vec2 clip=uBox.xy+b*uBox.zw;",
" vec2 dd=(clip-uPtr)*vec2(uBox.z/uBox.w*.5625,1.);float dl=length(dd);float pw=uPtrA*exp(-dl*dl*26.)*(1.-uPhoto*.6);clip+=dd/(dl+.001)*pw*.07;c+=vec3(1.,.7,.3)*pw*.5;",
" gl_Position=vec4(clip,0.,1.);",
" gl_PointSize=clamp(uSize*big*(.7+.6*r)*uZ/z*(1.+(1.-ki)*.9),1.,14.);",
" a*=smoothstep(.4,2.,q.z);vC=vec4(min(c,1.3),a);if(a<.004)gl_Position=vec4(3.);",
"}"].join("\n"),
FS="precision mediump float;varying vec4 vC;void main(){vec2 d=gl_PointCoord-.5;float m=1.-smoothstep(.22,.5,length(d));float a=vC.a*m;gl_FragColor=vec4(vC.rgb*a,a*.55);}";

window.Bus3D=function(cv,urls,onready,onfail){
  var gl=cv.getContext("webgl",{alpha:true,antialias:false,depth:false,powerPreference:"high-performance"});
  if(!gl)return null;
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
  var pr=gl.createProgram(),U={},n=0,dpr=1,ok=false;
  function build(){gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
    ["uM","uTr","uOff","uBox","uCam","uT","uIn","uBody","uCh","uSt","uPaint","uPhoto","uSize","uZ","uPtr","uPtrA"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  try{build()}catch(e){console.warn(e);return null}
  Promise.all(urls.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})})).then(function(bs){
    var len=0,at=0;bs.forEach(function(b){len+=b.byteLength});var all=new Uint8Array(len);bs.forEach(function(b){all.set(new Uint8Array(b),at);at+=b.byteLength});
    n=len/14|0;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,all,gl.STATIC_DRAW);
    [["aP",3,gl.SHORT,0],["aC",4,gl.UNSIGNED_BYTE,6],["aF",2,gl.SHORT,10]].forEach(function(a){var l=gl.getAttribLocation(pr,a[0]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,a[1],a[2],true,14,a[3])});
    ok=true;onready()}).catch(onfail);
  cv.addEventListener("webglcontextlost",function(e){e.preventDefault();ok=false;onfail()});
  var W=0,H=0;
  return{
    size:function(w,h,d){dpr=d;W=w;H=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height)},
    /* s: estado de la escena; box: caja de la foto en px {x,y,w,h} (centro y tamaño) */
    draw:function(s,box){if(!ok)return;
      var c=Math.cos(s.yaw),q=Math.sin(s.yaw),Z=[c,-q,0,q,c,0,0,0,1],M=mul(R,Z),rp=ap(R,P),zp=ap(M,P),t=[rp[0]-zp[0]+T[0],rp[1]-zp[1]+T[1],rp[2]-zp[2]+T[2]],
        pc=[rp[0]+T[0],rp[1]+T[1],rp[2]+T[2]],cb=Math.cos(s.pitch),sb=Math.sin(s.pitch),X=[1,0,0,0,cb,-sb,0,sb,cb],xp=ap(X,pc),xt=ap(X,t);
      M=mul(X,M);t=[xt[0]-xp[0]+pc[0],xt[1]-xp[1]+pc[1],xt[2]-xp[2]+pc[2]+s.far];
      var zz=pc[2]+s.far,off=[-((F*pc[0]/zz+CX)/800-1)*s.free,-((F*pc[1]/zz+CY)/450-1)*s.free];
      /* posición de la cámara en el mundo: -Mt·t */
      var cam=[-(M[0]*t[0]+M[3]*t[1]+M[6]*t[2]),-(M[1]*t[0]+M[4]*t[1]+M[7]*t[2]),-(M[2]*t[0]+M[5]*t[1]+M[8]*t[2])];
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix3fv(U.uM,false,[M[0],M[3],M[6],M[1],M[4],M[7],M[2],M[5],M[8]]);
      gl.uniform3f(U.uTr,t[0],t[1],t[2]);gl.uniform2f(U.uOff,off[0],off[1]);gl.uniform3f(U.uCam,cam[0],cam[1],cam[2]);
      gl.uniform4f(U.uBox,box.x/W*2-1,1-box.y/H*2,box.w/W,-box.h/H);
      gl.uniform1f(U.uT,s.t);gl.uniform1f(U.uIn,s.intro);gl.uniform1f(U.uBody,s.body);gl.uniform1f(U.uCh,s.ch);gl.uniform1f(U.uSt,s.st);gl.uniform1f(U.uPaint,s.paint);gl.uniform1f(U.uPhoto,s.photo);
      gl.uniform1f(U.uSize,Math.max(1.9,box.w/1200*3.6)*dpr);gl.uniform1f(U.uZ,9.5);
      gl.uniform2f(U.uPtr,s.px/W*2-1,1-s.py/H*2);gl.uniform1f(U.uPtrA,s.pa);
      gl.drawArrays(gl.POINTS,0,n)}
  }
};
})();
