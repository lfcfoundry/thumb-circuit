/* WebGL2 renderer for the Thumb Circuit sample: live 3D toy models over the painted ground canvas.
   Passes: shadow mask (planar projected, blurred) -> scene (ground + lit models + ink outline, MSAA) -> bloom -> screen. */
var GLR=(function(){
 var ptAt=null,ptv=null,ptb=null,ptCap=0,gl=null,cv=null,ok=false,P={},meshes={},W=0,H=0,RS=2,LW=0,LH=0,fb={},quad=null,groundTex=null,gtW=0,gtH=0,vigTex=null,vigSrc=null,flTex=null,flSrc=null,info='';
 function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error('shader: '+gl.getShaderInfoLog(s));return s}
 function prog(vs,fs,attrs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nprecision highp float;\n'+vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;\n'+fs));
  for(var i=0;i<attrs.length;i++)gl.bindAttribLocation(p,i,attrs[i]);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link: '+gl.getProgramInfoLog(p));
  var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(i=0;i<n;i++){var a=gl.getActiveUniform(p,i),nm=a.name.replace('[0]','');u[nm]=gl.getUniformLocation(p,nm)}return {p:p,u:u}}
 // model vertex transform shared by the scene, outline and shadow programs
 var XF='in vec3 aPos;in vec3 aNor;in vec3 aC0;in vec3 aC1;in vec3 aC2;in float aFlag;\n'+
  'uniform vec2 uCam;uniform vec2 uView;uniform float uK;in vec4 i0;in vec4 i1;in vec4 i2;in vec4 i3;in vec4 i4;in vec4 i5;in vec4 i6;in vec4 i7;\n'+
  'vec3 uPos;vec2 uRot;float uScale;float uSway;float uLean;vec4 uWh;vec3 uOffs;vec2 uRoll;float uPitch;vec2 uLr;\n'+
  'void ld(){uPos=i0.xyz;uScale=i0.w;uRot=i1.xy;uSway=i1.z;uLean=i1.w;uWh=i2;uOffs=i3.xyz;uPitch=i3.w;uRoll=i4.xy;uLr=i4.zw;}\n'+
  'vec3 wpos(out vec3 n){vec3 p=aPos;vec3 m=aNor;p.yz=vec2(p.y*uWh.x-p.z*uWh.y,p.y*uWh.y+p.z*uWh.x);m.yz=vec2(m.y*uWh.x-m.z*uWh.y,m.y*uWh.y+m.z*uWh.x);p.xy=vec2(p.x*uWh.z-p.y*uWh.w,p.x*uWh.w+p.y*uWh.z);m.xy=vec2(m.x*uWh.z-m.y*uWh.w,m.x*uWh.w+m.y*uWh.z);p+=uOffs;p.z+=uPitch*p.y;float zz=p.z-6.0;p.xz=vec2(p.x*uRoll.x-zz*uRoll.y,p.x*uRoll.y+zz*uRoll.x+6.0);m.xz=vec2(m.x*uRoll.x-m.z*uRoll.y,m.x*uRoll.y+m.z*uRoll.x);p.x+=uLean*p.z;p.yz=vec2(p.y*uLr.x+p.z*uLr.y,p.z*uLr.x-p.y*uLr.y);m.yz=vec2(m.y*uLr.x+m.z*uLr.y,m.z*uLr.x-m.y*uLr.y);n=vec3(m.x*uRot.x-m.y*uRot.y,m.x*uRot.y+m.y*uRot.x,m.z);p=vec3(p.x*uRot.x-p.y*uRot.y,p.x*uRot.y+p.y*uRot.x,p.z)*uScale;p.x+=uSway*p.z;return vec3(uPos.xy+p.xy,p.z+uPos.z);}\n';
 var VS_MESH=XF+'uniform float uOM;uniform float uFlat;out vec3 vW;out vec3 vN;out vec3 vC0;out vec3 vC1;out vec3 vC2;out float vF;flat out vec3 vInk;flat out vec2 vFB;\n'+
  'void main(){ld();vec3 n;vec3 w=wpos(n);float uOut=uOM<0.5?0.0:(uOM<1.5?i5.z:0.01);vInk=uOM<1.5?i6.xyz:i7.xyz;vFB=i5.xy;if(uOM>1.5&&i7.w<0.5){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}w+=n*uOut;vW=w;vN=n;vC0=aC0;vC1=aC1;vC2=aC2;vF=aFlag;vec2 s=vec2(w.x-uCam.x,w.y-uK*w.z-uCam.y);gl_Position=vec4(s.x*uView.x,-s.y*uView.y,uFlat>0.0?0.9-uFlat/160.0:0.9-w.z/160.0,1.0);}';
 var LIGHTS='uniform vec3 uAmb;uniform int uNL;uniform vec3 uLp[8];uniform vec2 uLd[8];uniform float uLk[8];uniform vec3 uLw[8];uniform int uNP;uniform vec3 uPp[12];uniform vec3 uPc[12];\n'+
  'float spot(vec2 v,vec2 d,float k,vec3 w){float ln=length(v)+0.001;float dist=ln/k/w.y;float cu=dot(v/ln,d);float oa=w.x*(0.30+0.40*clamp(k-0.7,0.0,1.0));float cone=smoothstep(cos(oa),cos(oa*0.2),cu)*smoothstep(0.85,1.05,k);float att=1.0/(1.0+dist*dist/7000.0);return (cone*att*smoothstep(250.0,120.0,dist)+0.11*exp(-dist*dist/600.0))*w.z;}\n';
 var FS_MESH=LIGHTS+'in vec3 vW;in vec3 vN;in vec3 vC0;in vec3 vC1;in vec3 vC2;in float vF;flat in vec3 vInk;flat in vec2 vFB;uniform vec3 uSun;uniform float uNight;uniform float uOut;out vec4 o;\n#define uInk vInk\n#define uFlash vFB.x\n#define uBrake vFB.y\n'+
  'void main(){if(uOut>0.0){o=vec4(uInk*mix(vec3(1.0),uAmb*1.25,uNight),1.0);return;}\n'+
  ' if(vF>2.5){o=vec4(vC1*1.3,1.0);return;}\n'+
  ' vec3 N=normalize(vN);float d=dot(N,uSun)*0.5+0.5;\n'+
  ' vec3 col=mix(vC0,vC1,smoothstep(0.28,0.46,d));col=mix(col,vC2,smoothstep(0.74,0.92,d));\n'+
  ' vec3 Hh=normalize(uSun+vec3(0.0,0.6,0.8));float sp=pow(max(dot(N,Hh),0.0),36.0);col+=vec3(0.32)*sp*(1.0-uNight*0.7);\n'+
  ' col*=mix(1.0,0.86+0.14*smoothstep(0.0,14.0,vW.z),1.0);\n'+
  ' vec3 lit=col*uAmb;\n'+
  ' for(int i=0;i<8;i++){if(i>=uNL)break;vec3 tl=uLp[i]-vW;float nl=max(dot(N,normalize(tl)),0.0)*0.8+0.2;lit+=vC1*vec3(1.0,0.86,0.58)*spot(vW.xy-uLp[i].xy,uLd[i],uLk[i],uLw[i])*nl*0.95;}\n'+
  ' for(int j=0;j<12;j++){if(j>=uNP)break;vec3 v=uPp[j]-vW;float f=exp(-dot(v.xy,v.xy)/(uPp[j].z*uPp[j].z));lit+=vC1*uPc[j]*f*0.9;}\n'+
  ' if(vF>1.5)lit=mix(lit,vec3(1.0,0.97,0.82),uNight);else if(vF>0.5)lit=mix(lit,vec3(1.0,0.2,0.13)*(1.0+uBrake*0.7),max(uNight*0.7,uBrake));\n'+
  ' lit=mix(lit,vec3(1.0),uFlash);o=vec4(lit,1.0);}';
 // shadow: project model onto the ground, away from the sun (uSh.z=0) or from a lamp (uSh.z>0)
 var VS_SH=XF+'uniform vec3 uSh;uniform vec2 uSunXY;uniform vec4 uCl;uniform vec2 uCd;void main(){ld();if(i6.w>0.5||(uCl.w>0.5&&(i5.w==uCl.z||dot(i0.xy-uCl.xy,i0.xy-uCl.xy)>72900.0||dot(i0.xy-uCl.xy,uCd)<-30.0))){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}vec3 n;vec3 w=wpos(n);vec2 g;if(uSh.z>0.0){float z=min(w.z,uSh.z*0.86);float t=uSh.z/(uSh.z-z);g=uSh.xy+(w.xy-uSh.xy)*t;}else g=w.xy+uSunXY*w.z;vec2 s=g-uCam;gl_Position=vec4(s.x*uView.x,-s.y*uView.y,0.0,1.0);}';
 var FS_SH='out vec4 o;void main(){o=vec4(1.0);}';
 var VS_Q='in vec2 aP;out vec2 vU;void main(){vU=aP*0.5+0.5;gl_Position=vec4(aP,0.0,1.0);}';
var VS_PT='in vec2 aP;in vec4 j0;in vec4 j1;in vec4 j2;uniform vec2 uCam;uniform vec2 uView;out vec2 vQ;flat out vec4 vC;flat out vec4 vS;\n'+
  'void main(){vec2 c=vec2(cos(j1.x),sin(j1.x));vec2 p=vec2(aP.x*j0.z,aP.y*j0.w);p=vec2(p.x*c.x-p.y*c.y,p.x*c.y+p.y*c.x);vec2 s=j0.xy+p-uCam;gl_Position=vec4(s.x*uView.x,-s.y*uView.y,0.0,1.0);vQ=aP;vC=vec4(j2.rgb,j1.w);vS=vec4(j1.y,j1.z,j2.w,max(j0.z,j0.w));}';
 // shapes: 0 radial blob (3 stops, kind in vS.y), 1 disc, 2 ring (width ratio vS.z), 3 rect, 4 four-point twinkle; output premultiplied
 var FS_PT='in vec2 vQ;flat in vec4 vC;flat in vec4 vS;uniform sampler2D uAt;uniform float uPx;uniform float uBias;out vec4 o;\n'+
  'void main(){float d=length(vQ),aa=uPx/max(vS.w,0.001),a;vec3 col=vC.rgb;int sh=int(vS.x+0.5);\n'+
  ' if(sh==0){vec2 t=clamp(vQ*0.5+0.5,0.5/64.0,63.5/64.0);o=texture(uAt,vec2((vS.y+t.x)/7.0,t.y))*vC.a;if(uBias>0.0){o=max(floor(o*255.0-0.75),0.0)/255.0;}return;}\n'+
  ' if(sh==1)a=1.0-smoothstep(1.0-aa,1.0+aa,d);else if(sh==2){float w=vS.z;a=1.0-smoothstep(w*0.5-aa,w*0.5+aa,abs(d-1.0+w*0.5));}else if(sh==3)a=1.0;else{vec2 q=abs(vQ);a=1.0-smoothstep(1.0-aa*2.0,1.0,sqrt(q.x)+sqrt(q.y));}\n'+
  ' a*=vC.a;o=vec4(col*a,a);}';
 var FS_SC='in vec2 vU;uniform sampler2D uT;uniform vec2 uA;uniform vec2 uB;out vec4 o;void main(){vec2 t=vU*uA+uB;o=(t.x<0.0||t.y<0.0||t.x>1.0||t.y>1.0)?vec4(0.0):vec4(texture(uT,t).rg,0.0,0.0);}';
 var FS_BLUR='in vec2 vU;uniform sampler2D uT;uniform vec2 uD;out vec4 o;void main(){o=texture(uT,vU)*0.227+(texture(uT,vU+uD*1.385)+texture(uT,vU-uD*1.385))*0.316+(texture(uT,vU+uD*3.231)+texture(uT,vU-uD*3.231))*0.0703;}';
 var FS_GROUND=LIGHTS+'in vec2 vU;uniform sampler2D uG;uniform sampler2D uM;uniform vec2 uCam;uniform vec2 uSize;uniform float uNight;uniform float uMoon;uniform float uTime;uniform vec3 uCyc;uniform float uSa;uniform vec3 uShade;uniform vec2 uOff;out vec4 o;\n'+
  'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'+
  'void main(){vec2 uv=vec2(vU.x,1.0-vU.y);vec3 g=texture(uG,uv+uOff/uSize).rgb;vec4 m=texture(uM,vU);vec2 w=uCam+(uv-0.5)*uSize;\n'+
  ' vec2 wd=w+uOff;float n1=h21(floor(wd*1.5)),n2=h21(floor(wd*0.4)+7.0),gs=smoothstep(0.05,0.18,g.g-max(g.r,g.b));\n'+
  ' g*=1.0+(n1-0.5)*0.11+(n2-0.5)*0.05;g*=1.0+gs*0.04*sign(sin(wd.x*0.05)*sin(wd.y*0.05));g+=gs*step(0.955,n1)*vec3(0.05,0.09,0.02);\n'+
  ' float shd=uNight>0.5?0.0:max(m.r*uSa,m.g*uSa*0.85);vec3 lit=g*uAmb*mix(vec3(1.0),uShade,shd);float sat=max(g.r,max(g.g,g.b))-min(g.r,min(g.g,g.b));lit+=g*vec3(0.62,0.68,0.85)*uNight*uMoon*(1.0-smoothstep(0.05,0.12,sat));if(uCyc.x>0.5){float wat=step(0.3,g.b-g.r)*step(0.45,g.g)*step(0.6,g.b);float ph=fract(dot(wd,vec2(0.021,0.034))-uTime*0.35);float q=floor(ph*5.0)/4.0;lit+=g*wat*(q*q*0.32+0.04*sin(uTime*2.0+wd.x*0.07));float red=step(0.62,g.r)*step(0.25,g.r-g.g)*step(0.2,g.r-g.b);float pr=fract(dot(wd,vec2(0.031,0.019))*0.5-uTime*0.6);if(uCyc.y>0.5){float k=floor(pr*3.0);vec3 pal=k<0.5?vec3(1.0,0.32,0.55):(k<1.5?vec3(1.0,0.78,0.3):vec3(0.95,0.25,0.25));lit=mix(lit,pal*max(uAmb,vec3(0.35))*1.05,red*0.55);}if(uCyc.z>0.5){float on=step(0.55,fract(dot(wd,vec2(0.045,0.045))-uTime*1.1));lit+=red*uNight*vec3(1.0,0.78,0.42)*(0.18+0.55*on);}}\n'+
  ' for(int i=0;i<8;i++){if(i>=uNL)break;float s=spot(w-uLp[i].xy,uLd[i],uLk[i],uLw[i]);float mk=i<2?m.r:(i<4?m.g:(i<6?m.b:m.a));lit+=g*vec3(1.0,0.86,0.58)*s*(1.0-mk*0.9)*0.95;}\n'+
  ' for(int j=0;j<12;j++){if(j>=uNP)break;vec2 v=uPp[j].xy-w;float f=exp(-dot(v,v)/(uPp[j].z*uPp[j].z));lit+=(g*0.9+0.12)*uPc[j]*f;}\n'+
  ' o=vec4(lit,1.0);}';
 var FS_BRIGHT='in vec2 vU;uniform sampler2D uT;uniform float uTh;out vec4 o;void main(){vec3 c=texture(uT,vU).rgb;float b=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(uTh,uTh+0.18,b),1.0);}';
 var FS_FINAL='in vec2 vU;uniform sampler2D uT;uniform sampler2D uB;uniform sampler2D uV;uniform sampler2D uF;uniform float uBloom;uniform float uVig;uniform float uVa;uniform float uFa;out vec4 o;void main(){vec3 c=texture(uT,vU).rgb+texture(uB,vU).rgb*uBloom;vec2 q=vU-0.5;c*=1.0-uVig*smoothstep(0.35,0.8,length(q*vec2(0.8,1.0)));if(uFa>0.0){vec4 f=texture(uF,vec2(vU.x,1.0-vU.y));c=mix(c,f.rgb,f.a*uFa);}if(uVa>0.0){vec4 v=texture(uV,vec2(vU.x,1.0-vU.y));c=mix(c,v.rgb,v.a*uVa);}o=vec4(c,1.0);}';
 function tex(w,h,filter){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
 function targetRG(w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RG8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {f:f,t:t,w:w,h:h}}
 function target(w,h){var t=tex(w,h,gl.LINEAR),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {f:f,t:t,w:w,h:h}}
 function init(canvas){cv=canvas;try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return false;
   var A=['aPos','aNor','aC0','aC1','aC2','aFlag','i0','i1','i2','i3','i4','i5','i6','i7'];P.mesh=prog(VS_MESH,FS_MESH,A);P.sh=prog(VS_SH,FS_SH,A);P.blur=prog(VS_Q,FS_BLUR,['aP']);P.sc=prog(VS_Q,FS_SC,['aP']);P.ground=prog(VS_Q,FS_GROUND,['aP']);P.bright=prog(VS_Q,FS_BRIGHT,['aP']);P.fin=prog(VS_Q,FS_FINAL,['aP']);P.pt=prog(VS_PT,FS_PT,['aP','j0','j1','j2']);
   ptv=gl.createVertexArray();gl.bindVertexArray(ptv);var pqb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pqb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);ptb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ptb);gl.bufferData(gl.ARRAY_BUFFER,1024*48,gl.DYNAMIC_DRAW);ptCap=1024;for(var a2=0;a2<3;a2++){gl.enableVertexAttribArray(1+a2);gl.vertexAttribPointer(1+a2,4,gl.FLOAT,false,48,a2*16);gl.vertexAttribDivisor(1+a2,1)}gl.bindVertexArray(null);
   quad=gl.createVertexArray();gl.bindVertexArray(quad);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
   groundTex=gl.createTexture();gtW=0;gtH=0;gl.bindTexture(gl.TEXTURE_2D,groundTex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);vigTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,vigTex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);vigSrc=null;flTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,flTex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);flSrc=null;
   cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ok=false;lost=true});cv.addEventListener('webglcontextrestored',function(){lost=false;restore()});
   ok=true}catch(e){info=String(e.message||e);ok=false}return ok}
 var lost=false,restore=function(){};
 function resize(lw,lh,rs){ // v8.46: the shadow map is drawn at half the old size; it is blurred anyway, and every browser draws it about twice as fast
  LW=lw;LH=lh;RS=rs;W=lw*rs;H=lh*rs;cv.width=W;cv.height=H;
  for(var k in fb){if(fb[k].f)gl.deleteFramebuffer(fb[k].f);if(fb[k].t)gl.deleteTexture(fb[k].t);if(fb[k].rb)gl.deleteRenderbuffer(fb[k].rb);if(fb[k].db)gl.deleteRenderbuffer(fb[k].db)}
  var mk=0.5*Math.min(2,Math.max(1,rs)),mw=Math.round(lw*mk),mh=Math.round(lh*mk);fb.m0=target(mw,mh);fb.m1=target(mw,mh);SC.ok=false;SC.pad=Math.round(Math.min(mw,mh)*0.25);SC.mw=mw;SC.mh=mh;SC.cw=mw+SC.pad*2;SC.ch=mh+SC.pad*2;SC.on=Math.max(SC.cw,SC.ch)<=(gl.getParameter(gl.MAX_TEXTURE_SIZE)||0);if(SC.on){fb.c0=targetRG(SC.cw,SC.ch);fb.c1=targetRG(SC.cw,SC.ch);SC.a=fb.c0;SC.b=fb.c1}fb.scene=target(W,H);var bw=Math.max(8,W>>2),bh=Math.max(8,H>>2);fb.b0=target(bw,bh);fb.b1=target(bw,bh);
  var ms=Math.min(window.__ms!==undefined?window.__ms:4,gl.getParameter(gl.MAX_SAMPLES)||0),f=gl.createFramebuffer(),rb=gl.createRenderbuffer(),db=gl.createRenderbuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);
  gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.RGBA8,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,rb);
  gl.bindRenderbuffer(gl.RENDERBUFFER,db);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.DEPTH_COMPONENT16,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,db);
  fb.ms={f:f,rb:rb,db:db,w:W,h:H,samples:ms};gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 // ---- meshes from the same parametric parts the sprite baker uses ----
 function addMesh(name,parts,lampMat,tailMat,allFlag){if(meshes[name])gl.deleteVertexArray(meshes[name].vao);var V=[],C=[],I=[],base=0,bxy=0,bz=0;
  parts.forEach(function(pt){var nu=pt.nu||14,nv=pt.nv||18,pts=[],i,j,cx=0,cy=0,cz=0,n=(nu+1)*(nv+1);
   for(i=0;i<=nu;i++)for(j=0;j<=nv;j++){var q=pt.fn(i/nu,j/nv);pts.push(q);bxy=Math.max(bxy,Math.abs(q[0]),Math.abs(q[1]));bz=Math.max(bz,Math.abs(q[2]));cx+=q[0];cy+=q[1];cz+=q[2]}cx/=n;cy/=n;cz/=n;
   var st=pt.material.stops,s0=st[0],s1=st[Math.floor(st.length/2)],s2=st[st.length-1],flag=allFlag||(pt.material===lampMat?2:(pt.material===tailMat?1:0)),nor=[];
   function at(i,j){return pts[Math.max(0,Math.min(nu,i))*(nv+1)+Math.max(0,Math.min(nv,j))]}
   for(i=0;i<=nu;i++)for(j=0;j<=nv;j++){var p=at(i,j),nx,ny,nz;
    if(p.length>=6){nx=p[3];ny=p[4];nz=p[5]}else{var a=at(i+1,j),b=at(i-1,j),c=at(i,j+1),d=at(i,j-1),ux=a[0]-b[0],uy=a[1]-b[1],uz=a[2]-b[2],vx=c[0]-d[0],vy=c[1]-d[1],vz=c[2]-d[2];nx=uy*vz-uz*vy;ny=uz*vx-ux*vz;nz=ux*vy-uy*vx;
     var rx=p[0]-cx,ry=p[1]-cy,rz=p[2]-cz,l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-7){nx=rx;ny=ry;nz=rz;l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1}nx/=l;ny/=l;nz/=l;if(nx*rx+ny*ry+nz*rz<0){nx=-nx;ny=-ny;nz=-nz}}
    nor.push([nx,ny,nz]);V.push(p[0],p[1],p[2],nx,ny,nz);C.push(s0[1],s0[2],s0[3],s1[1],s1[2],s1[3],s2[1],s2[2],s2[3],flag,0,0)}
   function tri(a,b,c){var A=pts[a],B=pts[b],Cc=pts[c],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=Cc[0]-A[0],vy=Cc[1]-A[1],vz=Cc[2]-A[2],gx=uy*vz-uz*vy,gy=uz*vx-ux*vz,gz=ux*vy-uy*vx;if(gx*gx+gy*gy+gz*gz<1e-10)return;
    var na=nor[a],nb=nor[b],nc=nor[c],dd=gx*(na[0]+nb[0]+nc[0])+gy*(na[1]+nb[1]+nc[1])+gz*(na[2]+nb[2]+nc[2]);if(dd>=0)I.push(base+a,base+b,base+c);else I.push(base+a,base+c,base+b)}
   for(i=0;i<nu;i++)for(j=0;j<nv;j++){var k0=i*(nv+1)+j,k1=k0+nv+1;tri(k0,k1,k1+1);tri(k0,k1+1,k0+1)}
   base+=n});
  var nvt=V.length/6,buf=new ArrayBuffer(nvt*36),f32=new Float32Array(buf),u8=new Uint8Array(buf);
  for(var k=0;k<nvt;k++){for(var m=0;m<6;m++)f32[k*9+m]=V[k*6+m];for(m=0;m<12;m++)u8[k*36+24+m]=C[k*12+m]}
  var vao=gl.createVertexArray();gl.bindVertexArray(vao);var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);
  gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.UNSIGNED_BYTE,true,36,24);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,3,gl.UNSIGNED_BYTE,true,36,27);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,3,gl.UNSIGNED_BYTE,true,36,30);gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,1,gl.UNSIGNED_BYTE,false,36,33);
  var inb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,inb);gl.bufferData(gl.ARRAY_BUFFER,128*16,gl.DYNAMIC_DRAW);for(var a=0;a<8;a++){gl.enableVertexAttribArray(6+a);gl.vertexAttribPointer(6+a,4,gl.FLOAT,false,128,a*16);gl.vertexAttribDivisor(6+a,1)}
   var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);var big=nvt>65535;gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(I):new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);
  if(meshes[name]){var om=meshes[name];gl.deleteBuffer(om.inb);var oi=ML.indexOf(om);if(oi>=0)ML.splice(oi,1)}meshes[name]={vao:vao,inb:inb,cap:16,n:I.length,type:big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,tris:I.length/3,list:[],cnt:0,nsil:0,ndyn:0,rxy:bxy,rz:bz};ML.push(meshes[name])}
 var ML=[],IF=new Float32Array(32*64);
 // pack every object's values into its model's instance list: 8 vec4 = pos+scale, rot+sway+lean, wheel, offset+pitch, roll+loop, flash+brake+outline+owner, ink+noshadow, silhouette
 function pack(objs){var i,j,m,o;for(i=0;i<ML.length;i++){ML[i].cnt=0;ML[i].nsil=0}
  for(i=0;i<objs.length;i++){o=objs[i];if(o.st)continue;m=meshes[o.m];if(!m)continue;m.list[m.cnt++]=o;if(o.sil)m.nsil++}
  for(i=0;i<ML.length;i++)ML[i].ndyn=ML[i].cnt;
  for(i=0;i<objs.length;i++){o=objs[i];if(!o.st)continue;m=meshes[o.m];if(!m)continue;m.list[m.cnt++]=o;if(o.sil)m.nsil++}
  for(i=0;i<ML.length;i++){m=ML[i];if(!m.cnt)continue;if(IF.length<m.cnt*32)IF=new Float32Array(m.cnt*64);for(j=0;j<m.cnt;j++){o=m.list[j];var b=j*32,r=o.rot||0,w=o.wh,rl=o.roll||0,la=o.lp||0,k=o.ink||INK,sl=o.sil;
   IF[b]=o.x;IF[b+1]=o.y;IF[b+2]=o.z||0;IF[b+3]=o.s||1.5;IF[b+4]=Math.cos(r);IF[b+5]=Math.sin(r);IF[b+6]=o.sway||0;IF[b+7]=o.lean||0;
   if(w){IF[b+8]=w[0];IF[b+9]=w[1];IF[b+10]=w[2];IF[b+11]=w[3];IF[b+12]=w[4];IF[b+13]=w[5];IF[b+14]=w[6]}else{IF[b+8]=1;IF[b+9]=0;IF[b+10]=1;IF[b+11]=0;IF[b+12]=0;IF[b+13]=0;IF[b+14]=0}IF[b+15]=o.pitch||0;
   IF[b+16]=Math.cos(rl);IF[b+17]=Math.sin(rl);IF[b+18]=Math.cos(la);IF[b+19]=Math.sin(la);IF[b+20]=o.flash||0;IF[b+21]=o.brake||0;IF[b+22]=o.out||0.55;IF[b+23]=o.own===undefined?-1:o.own;
   IF[b+24]=k[0];IF[b+25]=k[1];IF[b+26]=k[2];IF[b+27]=o.nosh?1:0;if(sl){IF[b+28]=sl[0];IF[b+29]=sl[1];IF[b+30]=sl[2];IF[b+31]=1}else{IF[b+28]=0;IF[b+29]=0;IF[b+30]=0;IF[b+31]=0}}
   gl.bindBuffer(gl.ARRAY_BUFFER,m.inb);if(m.cnt>m.cap){m.cap=m.cnt*2;gl.bufferData(gl.ARRAY_BUFFER,m.cap*128,gl.DYNAMIC_DRAW)}gl.bufferSubData(gl.ARRAY_BUFFER,0,IF,0,m.cnt*32)}}
 function drawAll(sil){for(var i=0;i<ML.length;i++){var m=ML[i];if(!m.cnt||(sil&&!m.nsil))continue;gl.bindVertexArray(m.vao);gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.type,0,m.cnt)}}
 function drawDyn(){for(var i=0;i<ML.length;i++){var m=ML[i];if(!m.ndyn)continue;gl.bindVertexArray(m.vao);gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.type,0,m.ndyn)}}
 function has(name){return !!meshes[name]}
 function setXF(p,o){var u=p.u,c=Math.cos(o.rot||0),s=Math.sin(o.rot||0);gl.uniform3f(u.uPos,o.x,o.y,o.z||0);gl.uniform2f(u.uRot,c,s);gl.uniform1f(u.uScale,o.s||1.5);gl.uniform1f(u.uSway,o.sway||0);gl.uniform1f(u.uLean,o.lean||0);var w=o.wh;if(w){gl.uniform4f(u.uWh,w[0],w[1],w[2],w[3]);gl.uniform3f(u.uOffs,w[4],w[5],w[6])}else{gl.uniform4f(u.uWh,1,0,1,0);gl.uniform3f(u.uOffs,0,0,0)}var rl=o.roll||0;gl.uniform2f(u.uRoll,Math.cos(rl),Math.sin(rl));gl.uniform1f(u.uPitch,o.pitch||0);var la=o.lp||0;gl.uniform2f(u.uLr,Math.cos(la),Math.sin(la))}
 function drawMesh(o){var m=meshes[o.m];if(!m)return;gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,m.type,0)}
 function common(p,F){var u=p.u;gl.useProgram(p.p);gl.uniform2f(u.uCam,F.camX,F.camY);gl.uniform2f(u.uView,2/LW,2/LH);gl.uniform1f(u.uK,F.K)}
 function lights(p,F){var u=p.u,i,a=[],d=[],kk=[],ww=[];for(i=0;i<8;i++){var L=F.lamps[i];if(L){a.push(L.x,L.y,L.z);d.push(L.dx,L.dy);kk.push(L.k||1);ww.push(L.w||1,L.l||1,L.b||1)}else{a.push(0,0,0);d.push(0,1);kk.push(1);ww.push(1,1,1)}}
  gl.uniform3fv(u.uAmb,F.amb);gl.uniform1i(u.uNL,F.lamps.length);gl.uniform3fv(u.uLp,a);gl.uniform2fv(u.uLd,d);gl.uniform1fv(u.uLk,kk);gl.uniform3fv(u.uLw,ww);
  var pp=[],pc=[],n=Math.min(12,F.points.length);for(i=0;i<12;i++){var q=F.points[i];if(i<n){pp.push(q.x,q.y,q.r);pc.push(q.c[0],q.c[1],q.c[2])}else{pp.push(0,0,1);pc.push(0,0,0)}}
  gl.uniform1i(u.uNP,n);gl.uniform3fv(u.uPp,pp);gl.uniform3fv(u.uPc,pc)}
 function blit(p,t){gl.bindVertexArray(quad);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u.uT,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 /* F: {ground:canvas,camX,camY,K,night(0..1),amb:[r,g,b],sun:[x,y,z],sunXY:[x,y],sa,shade:[r,g,b],objs:[{m,x,y,rot,s,sway,lean,ink:[r,g,b],car,flash}],lamps:[{x,y,z,dx,dy,own}],points:[{x,y,r,c}],bloom,vig} */
 function scis(F,w,h,m){if(!F.vis){gl.disable(gl.SCISSOR_TEST);return}var fx=Math.min(1,F.vis[0]+m),fy=Math.min(1,F.vis[1]+m);if(fx>=1&&fy>=1){gl.disable(gl.SCISSOR_TEST);return}gl.enable(gl.SCISSOR_TEST);var sw=Math.min(w,Math.ceil(w*fx)+2),sh=Math.min(h,Math.ceil(h*fy)+2);gl.scissor((w-sw)>>1,(h-sh)>>1,sw,sh)}
 // ---- v8.28 saved shadows of still things ----
 var SC={on:false,ok:false,gen:-1,map:new Map(),list:[],fresh:[],cx:0,cy:0,sx:0,sy:0,pad:0,mw:1,mh:1,cw:1,ch:1,a:null,b:null};
 function scR(r){var m=meshes[r.m];if(!m)return 0;var s=r.s||1.5;return m.rxy*s+m.rz*s*Math.max(Math.abs(SC.sx),Math.abs(SC.sy))+6}
 function scIn(r,cx,cy,ex){var hw=LW*SC.cw/SC.mw/2+ex,hh=LH*SC.ch/SC.mh/2+ex;return Math.abs(r.x-cx)<=hw&&Math.abs(r.y-cy)<=hh}
 function scDraw(recs,clear,F){gl.bindFramebuffer(gl.FRAMEBUFFER,SC.a.f);gl.viewport(0,0,SC.cw,SC.ch);gl.disable(gl.SCISSOR_TEST);if(clear){gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}if(!recs.length)return;
  var u=P.sh.u;gl.useProgram(P.sh.p);gl.uniform2f(u.uCam,SC.cx,SC.cy);gl.uniform2f(u.uView,2*SC.mw/(LW*SC.cw),2*SC.mh/(LH*SC.ch));gl.uniform1f(u.uK,F.K);gl.uniform4f(u.uCl,0,0,0,0);gl.uniform3f(u.uSh,0,0,0);
  pack(recs);gl.enable(gl.CULL_FACE);gl.frontFace(F.ccw?gl.CCW:gl.CW);gl.cullFace(gl.FRONT);
  gl.colorMask(true,false,false,false);gl.uniform2f(u.uSunXY,SC.sx,SC.sy);drawAll(false);gl.colorMask(false,true,false,false);gl.uniform2f(u.uSunXY,SC.sx*0.14,SC.sy*0.14);drawAll(false);gl.colorMask(true,true,true,true);gl.disable(gl.CULL_FACE)}
 function scPrep(F){var i,o,k,r,objs=F.objs,fr=SC.fresh;fr.length=0;
  if(F.sgen!==SC.gen){SC.gen=F.sgen;SC.map.clear();SC.list.length=0;SC.ok=false}
  for(i=0;i<objs.length;i++){o=objs[i];if(!o.st)continue;k=o.m+'|'+o.x+'|'+o.y+'|'+(o.z||0)+'|'+(o.rot||0)+'|'+(o.s||0);if(SC.map.has(k))continue;
   r={m:o.m,x:o.x,y:o.y,z:o.z,rot:o.rot,s:o.s,sway:o.sway,lean:o.lean,wh:o.wh,pitch:o.pitch,roll:o.roll,lp:o.lp,nosh:o.nosh,out:o.out,ink:o.ink};SC.map.set(k,r);SC.list.push(r);fr.push(r)}
  var L=SC.list,out=[],sx=F.sunXY[0],sy=F.sunXY[1],dx=(F.camX-SC.cx)*SC.mw/LW,dy=(F.camY-SC.cy)*SC.mh/LH;
  if(!SC.ok||Math.abs(sx-SC.sx)>0.008||Math.abs(sy-SC.sy)>0.008){SC.ok=true;SC.cx=F.camX;SC.cy=F.camY;SC.sx=sx;SC.sy=sy;
   for(i=0;i<L.length;i++)if(scIn(L[i],SC.cx,SC.cy,scR(L[i])))out.push(L[i]);scDraw(out,true,F);return}
  if(Math.abs(dx)>SC.pad*0.5||Math.abs(dy)>SC.pad*0.5){var ix=Math.round(dx),iy=Math.round(dy),ox=SC.cx,oy=SC.cy,t=SC.a;
   // slide the saved picture by whole pixels into the other buffer, then add the things whose shadows reach the newly uncovered strip
   SC.cx=ox+ix*LW/SC.mw;SC.cy=oy+iy*LH/SC.mh;SC.a=SC.b;SC.b=t;
   gl.bindFramebuffer(gl.FRAMEBUFFER,SC.a.f);gl.viewport(0,0,SC.cw,SC.ch);gl.disable(gl.SCISSOR_TEST);gl.colorMask(true,true,true,true);gl.useProgram(P.sc.p);gl.uniform2f(P.sc.u.uA,1,1);gl.uniform2f(P.sc.u.uB,ix/SC.cw,-iy/SC.ch);blit(P.sc,SC.b.t);
   for(i=0;i<L.length;i++){r=L[i];var e=scR(r);if(scIn(r,SC.cx,SC.cy,e)&&!scIn(r,ox,oy,-e))out.push(r)}
   for(i=0;i<fr.length;i++)if(out.indexOf(fr[i])<0&&scIn(fr[i],SC.cx,SC.cy,scR(fr[i])))out.push(fr[i]);scDraw(out,false,F);return}
  for(i=0;i<fr.length;i++)if(scIn(fr[i],SC.cx,SC.cy,scR(fr[i])))out.push(fr[i]);if(out.length)scDraw(out,false,F)}
 function render(F){if(!ok)return false;var i,o,u;
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  // 1. shadow mask at ground resolution
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb.m0.f);gl.viewport(0,0,fb.m0.w,fb.m0.h);scis(F,fb.m0.w,fb.m0.h,0.06);gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  common(P.sh,F);u=P.sh.u;gl.uniform2f(u.uSunXY,F.sunXY[0],F.sunXY[1]);
  // v8.28: by day the shadows of still things (trees, houses, fences, stands) are drawn once into a saved picture a little larger than the screen; each frame copies it in and draws only the moving things' shadows on top
  var useSC=F.lamps.length===0&&SC.on&&!window.__nosc;if(useSC)scPrep(F);
  if(useSC){gl.bindFramebuffer(gl.FRAMEBUFFER,fb.m0.f);gl.viewport(0,0,fb.m0.w,fb.m0.h);scis(F,fb.m0.w,fb.m0.h,0.06);gl.colorMask(true,true,true,true);gl.useProgram(P.sc.p);gl.uniform2f(P.sc.u.uA,SC.mw/SC.cw,SC.mh/SC.ch);gl.uniform2f(P.sc.u.uB,(SC.pad+(F.camX-SC.cx)*SC.mw/LW)/SC.cw,(SC.pad-(F.camY-SC.cy)*SC.mh/LH)/SC.ch);blit(P.sc,SC.a.t);common(P.sh,F);u=P.sh.u;gl.uniform2f(u.uSunXY,F.sunXY[0],F.sunXY[1])}
  pack(F.objs);
  // v8.27: shadows draw only the side of each model facing away from the camera; a closed shape's shadow covers the same ground either way, and the shadow step draws half as much
  gl.enable(gl.CULL_FACE);gl.frontFace(F.ccw?gl.CCW:gl.CW);gl.cullFace(gl.FRONT);
  if(F.lamps.length===0){var dr=useSC?drawDyn:drawAll;gl.uniform4f(u.uCl,0,0,0,0);gl.colorMask(true,false,false,false);gl.uniform3f(u.uSh,0,0,0);dr(false);gl.colorMask(false,true,false,false);gl.uniform2f(u.uSunXY,F.sunXY[0]*0.14,F.sunXY[1]*0.14);dr(false)}
  else for(var li=0;li<F.lamps.length;li+=2){var L=F.lamps[li],L2=F.lamps[li+1]||L,ch=li>>1;gl.colorMask(ch===0,ch===1,ch===2,ch===3);gl.uniform3f(u.uSh,(L.x+L2.x)/2,(L.y+L2.y)/2,L.z);gl.uniform4f(u.uCl,L.x,L.y,L.own===undefined?-1:L.own,1);gl.uniform2f(u.uCd,L.dx,L.dy);drawAll(false)}
  gl.colorMask(true,true,true,true);gl.disable(gl.CULL_FACE);
  gl.useProgram(P.blur.p);for(var bi=0;bi<2;bi++){var bs=F.soft*(bi?0.45:1);gl.bindFramebuffer(gl.FRAMEBUFFER,fb.m1.f);gl.uniform2f(P.blur.u.uD,bs/LW,0);blit(P.blur,fb.m0.t);gl.bindFramebuffer(gl.FRAMEBUFFER,fb.m0.f);gl.uniform2f(P.blur.u.uD,0,bs/LH);blit(P.blur,fb.m1.t)}
  // 2. scene: ground, then models with depth
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb.ms.f);gl.viewport(0,0,W,H);scis(F,W,H,0.01);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.useProgram(P.ground.p);u=P.ground.u;lights(P.ground,F);gl.uniform2f(u.uCam,F.camX,F.camY);gl.uniform2f(u.uSize,LW,LH);gl.uniform1f(u.uNight,F.night);gl.uniform1f(u.uMoon,F.moon||0);gl.uniform1f(u.uTime,F.time||0);gl.uniform3fv(u.uCyc,F.cyc||[0,0,0]);gl.uniform1f(u.uSa,F.sa);gl.uniform3fv(u.uShade,F.shade);gl.uniform2f(u.uOff,F.off[0],F.off[1]);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb.m0.t);gl.uniform1i(u.uM,1);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,groundTex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);if(F.ground.width===gtW&&F.ground.height===gtH)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,F.ground);else{gtW=F.ground.width;gtH=F.ground.height;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,F.ground)};gl.uniform1i(u.uG,0);
  gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.frontFace(F.ccw?gl.CCW:gl.CW);
  common(P.mesh,F);u=P.mesh.u;lights(P.mesh,F);gl.uniform3fv(u.uSun,F.sun);gl.uniform1f(u.uNight,F.night);
  gl.cullFace(gl.BACK);gl.uniform1f(u.uOut,0);gl.uniform1f(u.uOM,0);
  drawAll(false);
  gl.cullFace(gl.FRONT);gl.uniform1f(u.uOut,1);gl.uniform1f(u.uOM,1);
  drawAll(false);
  // cars hidden under something tall (the bridge deck) show through as a flat silhouette
  gl.cullFace(gl.BACK);gl.depthFunc(gl.GREATER);gl.depthMask(false);gl.uniform1f(u.uOM,2);gl.uniform1f(u.uFlat,25);
  drawAll(true);
  gl.uniform1f(u.uFlat,0);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);
  gl.disable(gl.CULL_FACE);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb.ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb.scene.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  // 3. bloom
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b0.f);gl.viewport(0,0,fb.b0.w,fb.b0.h);scis(F,fb.b0.w,fb.b0.h,0.05);gl.useProgram(P.bright.p);gl.uniform1f(P.bright.u.uTh,F.thresh);blit(P.bright,fb.scene.t);
  gl.useProgram(P.blur.p);for(i=0;i<2;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b1.f);gl.uniform2f(P.blur.u.uD,(1+i)/fb.b0.w,0);blit(P.blur,fb.b0.t);gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b0.f);gl.uniform2f(P.blur.u.uD,0,(1+i)/fb.b0.h);blit(P.blur,fb.b1.t)}
  // 4. to the screen
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);scis(F,W,H,0.005);gl.useProgram(P.fin.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb.b0.t);gl.uniform1i(P.fin.u.uB,1);gl.uniform1f(P.fin.u.uBloom,F.bloom);gl.uniform1f(P.fin.u.uVig,F.vig);
  // boost glow at the screen edges: drawn here instead of on the effects canvas, which made Firefox miss frames
  gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,vigTex);if(F.va>0&&vigSrc!==F.vim){vigSrc=F.vim;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,F.vim)}gl.uniform1i(P.fin.u.uV,3);gl.uniform1f(P.fin.u.uVa,F.va||0);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,flTex);if(F.fa>0&&flSrc!==F.fim){flSrc=F.fim;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,F.fim)}gl.uniform1i(P.fin.u.uF,4);gl.uniform1f(P.fin.u.uFa,F.fa||0);gl.activeTexture(gl.TEXTURE0);blit(P.fin,fb.scene.t);
  if(F.pt&&(F.pt.nN+F.pt.nA)>0){var T=F.pt,n=T.nN+T.nA;gl.useProgram(P.pt.p);u=P.pt.u;gl.uniform2f(u.uCam,F.camX+(T.dx||0),F.camY+(T.dy||0));gl.uniform2f(u.uView,2/LW,2/LH);if(!ptAt){ptAt=gl.createTexture();var ac=document.createElement('canvas');ac.width=448;ac.height=64;var ag=ac.getContext('2d');for(var bi=0;bi<7;bi++){var gr=ag.createRadialGradient(bi*64+32,32,0,bi*64+32,32,32);for(var bj=0;bj<3;bj++){var bq=(bi*3+bj)*4;gr.addColorStop([0,0.45,1][bj],'rgba('+Math.round(T.bl[bq]*255)+','+Math.round(T.bl[bq+1]*255)+','+Math.round(T.bl[bq+2]*255)+','+T.bl[bq+3]+')')}ag.fillStyle=gr;ag.fillRect(bi*64,0,64,64)}
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,ptAt);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ac);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,ptAt);gl.uniform1i(u.uAt,2);gl.activeTexture(gl.TEXTURE0);gl.uniform1f(u.uPx,1/RS);gl.bindVertexArray(ptv);gl.bindBuffer(gl.ARRAY_BUFFER,ptb);if(n>ptCap){ptCap=n*2;gl.bufferData(gl.ARRAY_BUFFER,ptCap*48,gl.DYNAMIC_DRAW)}gl.bufferSubData(gl.ARRAY_BUFFER,0,T.d,0,n*12);
   gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);if(T.nN){gl.uniform1f(u.uBias,1.0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,T.nN)}
   if(T.nA){gl.uniform1f(u.uBias,0.0);gl.blendFunc(gl.ONE,gl.ONE);for(var ai=0;ai<3;ai++)gl.vertexAttribPointer(1+ai,4,gl.FLOAT,false,48,T.nN*48+ai*16);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,T.nA);for(ai=0;ai<3;ai++)gl.vertexAttribPointer(1+ai,4,gl.FLOAT,false,48,ai*16)}gl.disable(gl.BLEND)}
  gl.disable(gl.SCISSOR_TEST);gl.bindVertexArray(null);return true}
 var INK=[0.29,0.196,0.157];
 return {init:init,resize:resize,addMesh:addMesh,has:has,render:render,ok:function(){return ok},sync:function(){if(ok&&gl){var b=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b)}},lost:function(){return lost},info:function(){return info},onRestore:function(f){restore=f},stats:function(){var t=0;for(var k in meshes)t+=meshes[k].tris;return {meshes:Object.keys(meshes).length,tris:t,samples:fb.ms?fb.ms.samples:0,w:W,h:H}}};
})();

