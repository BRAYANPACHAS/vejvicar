/* Pintor: pega un diseño (lienzo de 1800 x 599) sobre la foto real del bus y conserva sus luces y sombras.
   La máscara dice qué es carrocería (rojo) y dónde la foto era más clara (verde). */
(function(){
"use strict";
var VS="attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}",
FS=["precision highp float;varying vec2 u;uniform sampler2D A,M,D,E;uniform float w;",
"vec3 pin(vec3 c,float l,float ref){float k=l/ref;vec3 r=c*min(k,1.12);float sp=smoothstep(1.02,1.5,k);r=mix(r,vec3(1.),sp*.5);return r+.035*smoothstep(.6,1.,k)*(1.-c);}",
"void main(){vec4 t=texture2D(A,u);vec4 m=texture2D(M,u);float l=dot(t.rgb,vec3(.3,.59,.11));",
"float k=smoothstep(-.06,.0,w*1.12-.06-(1.-u.x)+.05*(u.y-.5));if(w>=1.)k=1.;",
"vec3 d=mix(texture2D(E,u).rgb,texture2D(D,u).rgb,k);float a=max(m.r,m.g);",
"vec3 c=mix(t.rgb,pin(d,l,mix(.65,.865,m.g)),a);",
"c+=vec3(1.,.75,.35)*k*(1.-k)*4.*a*.6;gl_FragColor=vec4(c*t.a,t.a);}"].join("\n");
window.Pintor=function(cv,src,msk,ok){
  var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var q=gl.getAttribLocation(p,"p");gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
  var T=[0,1,2,3].map(function(){return gl.createTexture()}),L=["A","M","D","E"].map(function(k){return gl.getUniformLocation(p,k)}),W=gl.getUniformLocation(p,"w"),
    D=2,w=1,raf=0,last=0,ready=false,pend=null;
  function tex(i,im){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}
  function paint(){if(!ready)return;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(16384);gl.uniform1i(L[0],0);gl.uniform1i(L[1],1);gl.uniform1i(L[2],D);gl.uniform1i(L[3],5-D);gl.uniform1f(W,w);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  function step(t){raf=0;w=Math.min(1,w+(last?Math.min(50,t-last):16)/750);last=t;paint();if(w<1)raf=requestAnimationFrame(step);else last=0}
  /* suave: el diseño nuevo entra barriendo de adelante hacia atrás */
  function poner(lienzo,suave){if(!ready){pend=lienzo;return}if(suave){D=5-D;w=0;last=0}tex(D,lienzo);if(!raf)raf=requestAnimationFrame(step)}
  var a=new Image(),m=new Image(),left=2;function one(){if(--left)return;cv.width=a.naturalWidth;cv.height=a.naturalHeight;tex(0,a);tex(1,m);ready=true;if(pend){tex(2,pend);tex(3,pend)}paint();ok(a,m)}
  a.onload=m.onload=one;a.src=src;m.src=msk;
  return{poner:poner,foto:function(x,X,Y,An,Al){w=1;paint();x.drawImage(cv,X,Y,An,Al)}}
};
})();
