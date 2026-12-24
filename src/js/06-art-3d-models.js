/* v6 art: real 3D toy models (z = height), baked top-down (K=0) or tilted three-quarter (K>0, oblique shear) */
var ART2=(function(){
 var SB=window.SpriteBaker||window.SB;
 function hex(h){return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
 function ramp(mid,o){var m=hex(mid);return SB.material([[0,m[0]*0.5|0,m[1]*0.44|0,m[2]*0.5|0],[0.5,m[0],m[1],m[2]],[1,Math.min(255,m[0]*0.45+150)|0,Math.min(255,m[1]*0.45+140)|0,Math.min(255,m[2]*0.45+135)|0]],o)}
 function rampM(mid){var m=hex(mid);return SB.material([[0,m[0]*0.5|0,m[1]*0.44|0,m[2]*0.5|0],[0.55,m[0],m[1],m[2]],[1,Math.min(255,m[0]*0.68+78)|0,Math.min(255,m[1]*0.68+72)|0,Math.min(255,m[2]*0.68+70)|0]],{specular:0.45})}
 function ramp3(a,b,c,o){a=hex(a);b=hex(b);c=hex(c);return SB.material([[0,a[0],a[1],a[2]],[0.5,b[0],b[1],b[2]],[1,c[0],c[1],c[2]]],o)}
 function sg(v,e){return v<0?-Math.pow(-v,e):Math.pow(v,e)}
 // superellipsoid: e<1 boxy, 1 = ellipsoid
 function se(r,c,e){var e1=e,e2=e;return function(u,v){var ph=(u-0.5)*Math.PI,th=v*Math.PI*2,cp=sg(Math.cos(ph),e1);return [c[0]+r[0]*cp*sg(Math.cos(th),e2),c[1]+r[1]*sg(Math.sin(ph),e1),c[2]+r[2]*cp*sg(Math.sin(th),e2)]}}
 // upright box-ish with poles along z (better shading for walls)
 function sez(r,c,e){return function(u,v){var ph=(u-0.5)*Math.PI,th=v*Math.PI*2,cp=sg(Math.cos(ph),e);return [c[0]+r[0]*cp*sg(Math.cos(th),e),c[1]+r[1]*cp*sg(Math.sin(th),e),c[2]+r[2]*sg(Math.sin(ph),e)]}}
 function xf(fn,phi,K){var c=Math.cos(phi),s=Math.sin(phi);return function(u,v){var p=fn(u,v),x=p[0]*c-p[1]*s,y=p[0]*s+p[1]*c,z=p[2];if(p.length>=6){return [x,y-K*z,z,p[3]*c-p[4]*s,p[3]*s+p[4]*c,p[5]]}return [x,y-K*z,z]}}
 var GLASS=ramp3('#2c5a84','#7cc0ea','#eaf8ff'),TIRE=ramp3('#1c1414','#3a2c28','#6a5a52',{specular:0.3}),HUB=ramp('#d8d2c8'),LAMP=ramp3('#ffe696','#fff4be','#fffff0'),TAIL=ramp('#f04a3c'),SKIN=ramp('#ffcea8'),DARK=ramp('#4a3a34'),GREY=ramp('#8a8580');
 function P(fn,mat,nu,nv){return {fn:fn,material:mat,nu:nu||14,nv:nv||18}}
 function wheels(xs,ys,r,w){var o=[];ys.forEach(function(y){[-1,1].forEach(function(s){o.push(P(se([w||2.3,r,r],[s*xs,y,r],0.75),TIRE,10,12));o.push(P(SB.sphere([0.8,r*0.5,r*0.5],[s*(xs+(w||2.3)-0.3),y,r]),HUB,6,8))})});return o}
 function lamps(x,y,z,m){return [P(SB.sphere([1.7,1.1,1.3],[-x,y,z]),m,6,8),P(SB.sphere([1.7,1.1,1.3],[x,y,z]),m,6,8)]}
 function wheelsAt(ps,r,w){var o=[];ps.forEach(function(p){o.push(P(se([w,r,r],[p[0],p[1],r],0.75),TIRE,10,12));o.push(P(SB.sphere([0.8,r*0.5,r*0.5],[p[0]+(p[0]<0?-1:1)*(w-0.3),p[1],r]),HUB,6,8))});return o}
 function peak(fn,z0,yp,y0,y1){return function(u,v){var p=fn(u,v);if(p[2]>z0){var y=p[1],k=y<yp?(y-y0)/(yp-y0):(y1-y)/(y1-yp);p[2]=z0+(p[2]-z0)*Math.max(0.06,Math.min(1,k))}return p}}
 var STEEL=ramp3('#5a6068','#b4bac2','#f2f6fa',{specular:0.8});
 var WH={hatch:[8.2,[-8,8],3.6,2.3],sedan:[8.4,[-10.5,10.5],3.6,2.3],sports:[8.8,[-10,10.5],3.5,2.7],truck:[9,[-10,10.5],4.4,2.8],kart:[8,[-7.5,8],3.9,2.9],monster:[10.5,[-10.5,10.5],6.6,4.2],bike:[0,[-10,10],4.7,1.7,[0,0,0,0]],trike:[8.6,[-9,10.5],3.9,2.6,[-8.6,8.6,0,0]],van:[8.8,[-10.5,10.5],3.8,2.5],robo:[9.2,[-11.5,11.5],4.6,3],f1:[8.6,[-12,12.5],4.2,3.2]};
 function wfn(r,w,e){return function(u,v){var ph=(u-0.5)*Math.PI,th=v*Math.PI*2,cp=sg(Math.cos(ph),e);return [w*sg(Math.sin(ph),e),r*cp*Math.cos(th),r*cp*Math.sin(th)]}}
 // one free wheel centered on its axle (x), for live spinning and steering in WebGL
 function wheel(kind){var q=WH[kind],r=q[2],w=q[3];return [P(wfn(r,w,0.6),TIRE,10,14),P(SB.sphere([w+0.5,r*0.56,r*0.56],[0,0,0]),HUB,8,12),P(se([w+0.95,r*0.86,r*0.2],[0,0,0],0.6),DARK,6,10)]}
 var models={
  hatch:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheels(8.2,[-8,8],3.6),[
   P(se([8,12.5,3.3],[0,0,5.8],0.5),b),P(se([6.9,6.2,2.6],[0,1.8,10.2],0.55),GLASS,12,16),P(se([6.5,5.2,0.9],[0,2.2,12.6],0.55),b,10,14),P(se([2.7,12.6,3.35],[0,0,5.85],0.5),s,8,18)],lamps(4.8,-12.2,6,LAMP),lamps(4.8,12.2,6.4,TAIL))},
  sedan:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheels(8.4,[-10.5,10.5],3.6),[
   P(se([8.3,16.5,3],[0,0,5.6],0.5),b),P(se([7,7.4,2.4],[0,1.2,9.8],0.55),GLASS,12,16),P(se([6.6,6,0.9],[0,1.6,12],0.55),b,10,14),P(se([1.8,16.6,3.05],[-3.1,0,5.65],0.5),s,8,18),P(se([1.8,16.6,3.05],[3.1,0,5.65],0.5),s,8,18)],lamps(5,-16.2,5.8,LAMP),lamps(5,16.2,6.2,TAIL))},
  sports:function(col,st){var b=ramp(col),s=ramp(st);return [].concat(wheels(8.8,[-10,10.5],3.5,2.7),[
   P(se([8.8,16.5,2.4],[0,0,4.9],0.55),b),P(se([6,5.4,2.1],[0,3,8.2],0.6),GLASS,12,16),P(se([5.4,4,0.7],[0,3.6,10],0.6),b,10,14),P(se([3.5,16.6,2.45],[0,0,4.95],0.55),s,8,18),
   P(se([9.2,1.6,0.6],[0,15.5,10.2],0.5),b,8,12),P(se([0.8,1,2],[-6,15.5,8.2],0.6),DARK,6,8),P(se([0.8,1,2],[6,15.5,8.2],0.6),DARK,6,8)],lamps(5.6,-16.2,5,LAMP),lamps(5.6,16.3,5.4,TAIL))},
  truck:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheels(9,[-10,10.5],4.4,2.8),[
   P(se([8.6,18.5,2.2],[0,0.5,5.6],0.5),GREY),P(se([8.8,7,4],[0,-10.5,9.5],0.45),b),P(se([7.9,5,2.4],[0,-10.5,14.6],0.5),GLASS,12,16),P(se([7.6,4.6,0.8],[0,-10.2,17],0.5),b,10,14),
   P(se([8.6,10.5,3],[0,8.5,9],0.4),s),P(se([7,9,0.6],[0,8.5,12],0.4),DARK,10,14)],lamps(5.6,-17.4,8.5,LAMP),lamps(6,19,7,TAIL))},
  monster:function(col,st){var b=rampM(col),s=ramp(st),o=[].concat(wheels(10.5,[-10.5,10.5],6.6,4.2),[
   P(se([7.4,17,1.6],[0,0.5,9.4],0.5),GREY),P(se([8.4,8,3.4],[0,-9.5,13.6],0.45),b),P(se([8.4,9.2,3],[0,8.6,13.2],0.4),b),P(se([7.6,5.2,2.6],[0,-0.8,18.6],0.5),GLASS,12,16),P(se([7.4,4.8,0.8],[0,-0.6,21.3],0.5),b,10,14),
   P(se([3.6,7.4,0.5],[0,-9.7,17.1],0.4),s,8,12),P(se([7,7.8,0.5],[0,8.8,16.2],0.4),DARK,10,14),P(SB.rod([-7.6,5,16],[7.6,5,16],1,1),s,6,8),P(SB.rod([-7.6,5,13],[-7.6,5,22.5],1,1),s,6,8),P(SB.rod([7.6,5,13],[7.6,5,22.5],1,1),s,6,8),P(SB.rod([-7.6,5,22.5],[7.6,5,22.5],1,1),s,6,8)]);
   [-10.5,10.5].forEach(function(y){[-1,1].forEach(function(d){o.push(P(SB.rod([d*4.5,y,9.4],[d*9,y,6.6],1.2,1.2),DARK,5,6))})});return o.concat(lamps(5.8,-17.4,13.8,LAMP),lamps(6,17.8,13.4,TAIL))},
  bike:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheelsAt([[0,-10],[0,-10],[0,10],[0,10]],4.7,1.7),[
   P(se([1.9,9.5,2.2],[0,0,6.4],0.6),DARK,8,14),P(se([2.9,4.4,2.4],[0,-2.2,9.2],0.7),b,10,14),P(se([2.5,4.2,1],[0,4.6,9.6],0.6),s,8,12),P(se([2.3,2.6,1.6],[0,9.4,8.6],0.6),b,8,10),
   P(SB.rod([0,-10,4.7],[0,-6.5,12.5],0.9,0.9),GREY,6,8),P(SB.rod([-5.4,-6.8,12.8],[5.4,-6.8,12.8],0.8,0.8),DARK,6,8),P(se([2.6,1.6,2.2],[0,-8,11],0.7),b,8,10),
   P(se([3.6,3.4,3.6],[0,2.4,13.2],0.8),s,10,12),P(SB.rod([-3.2,0.5,13.6],[-5,-6.4,12.9],0.9,0.8),s,5,8),P(SB.rod([3.2,0.5,13.6],[5,-6.4,12.9],0.9,0.8),s,5,8),P(SB.sphere(3.2,[0,0.4,18.4]),b,12,14),P(se([2.4,1.1,1.1],[0,-2.1,18.6],0.7),GLASS,8,10),
   P(SB.sphere([1.6,1,1.4],[0,-9.6,11]),LAMP,6,8),P(SB.sphere([1.4,0.9,1.1],[0,11.8,8.8]),TAIL,6,8)])},
  trike:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheelsAt([[-8.6,-9],[8.6,-9],[0,10.5],[0,10.5]],3.9,2.6),[
   P(se([5.6,14,2.2],[0,-1,4.8],0.6),b),P(se([3.2,5,1.6],[0,-13,4.2],0.7),b,10,12),P(se([8.2,1.2,0.8],[0,-9,4.2],0.5),DARK,8,10),P(se([4.4,4.6,1.4],[0,2,6.6],0.6),DARK,8,12),
   P(se([2.2,14.1,2.25],[0,-1,4.85],0.6),s,8,18),P(se([3.4,4.6,2.6],[0,10.5,6.4],0.7),b,10,12),P(SB.rod([-4.4,5.5,6],[-4.4,5.5,11.5],0.9,0.9),s,5,8),P(SB.rod([4.4,5.5,6],[4.4,5.5,11.5],0.9,0.9),s,5,8),P(SB.rod([-4.4,5.5,11.5],[4.4,5.5,11.5],0.9,0.9),s,5,8),
   P(SB.sphere(3,[0,1.6,10.6]),s,12,14),P(se([2.3,1,1],[0,-0.7,10.8],0.7),GLASS,8,10)],lamps(3.2,-16.6,4.8,LAMP),lamps(2.4,13.6,7.2,TAIL))},
  van:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheels(8.8,[-10.5,10.5],3.8,2.5),[
   P(se([8.5,17.5,4.6],[0,0,8],0.4),b),P(se([7.6,3.2,2.4],[0,-12.6,12.2],0.5),GLASS,12,14),P(se([8.62,9.5,1.7],[0,1.5,12.4],0.4),GLASS,12,16),P(se([7.9,11.6,1.1],[0,2.2,14.8],0.45),b,10,14),
   P(se([8.56,17.6,0.7],[0,0,6.6],0.4),s,8,18),P(SB.rod([0,-3,17.4],[0,10,17.4],2.3,2.3),GREY,8,10),P(SB.rod([0,-6.5,17.4],[0,-3,17.4],0.4,2.3),s,8,8),P(SB.rod([0,10,17.4],[0,12.5,17.4],2.3,1.5),DARK,8,8),
   P(se([0.5,1.6,1.8],[0,6,19.6],0.5),s,5,6),P(se([9.2,1.5,0.6],[0,16.4,15.6],0.5),s,8,12),P(se([0.7,0.9,1.6],[-6,16.4,14.4],0.6),DARK,5,6),P(se([0.7,0.9,1.6],[6,16.4,14.4],0.6),DARK,5,6)],lamps(5.6,-17.2,7.2,LAMP),lamps(5.8,17.3,8,TAIL))},
  robo:function(col,st){var b=ramp3('#565c64',col,'#f2f6fa',{specular:0.8}),s=ramp(st);return [].concat(wheels(9.2,[-11.5,11.5],4.6,3),[
   P(se([9,19,3.2],[0,0,7.2],0.22),b),P(peak(se([8.8,18.6,5.6],[0,0,10.6],0.22),10.6,-3.5,-18.6,18.6),b,14,22),P(peak(se([7.8,7.6,5.95],[0,-6.4,10.6],0.22),10.6,-3.5,-18.6,18.6),DARK,10,14),
   P(se([9.1,19.1,0.5],[0,0,5.4],0.22),s,8,18),P(se([8.4,0.5,0.45],[0,-18.9,8.6],0.3),LAMP,8,8),P(se([8.4,0.5,0.45],[0,18.9,8.8],0.3),TAIL,8,8)])},
  f1:function(col,st){var b=ramp(col),s=ramp(st);return [].concat(wheels(8.6,[-12,12.5],4.2,3.2),[
   P(se([3.2,15.5,2],[0,0,4.6],0.65),b),P(se([1.9,5.5,1.2],[0,-15,3.6],0.7),b,10,12),P(se([9.6,1.7,0.5],[0,-19,2.2],0.4),s,8,12),P(se([0.5,2,1.2],[-9.4,-19,2.8],0.5),b,5,6),P(se([0.5,2,1.2],[9.4,-19,2.8],0.5),b,5,6),
   P(se([6.2,5.6,1.7],[0,2.5,4.2],0.55),b,10,14),P(se([1.3,15.6,2.05],[0,0,4.65],0.65),s,8,18),P(se([2,2.6,1.4],[0,-1.6,6.4],0.7),DARK,8,10),P(SB.sphere(2.7,[0,-0.6,8]),s,12,14),P(se([2,0.9,0.9],[0,-2.6,8.2],0.7),GLASS,8,10),
   P(se([2,3.4,2.4],[0,4.4,8],0.7),b,8,12),P(se([8.4,1.5,0.6],[0,17,10],0.5),s,8,12),P(se([0.6,2.2,2.6],[-8.2,17,8.2],0.5),b,5,6),P(se([0.6,2.2,2.6],[8.2,17,8.2],0.5),b,5,6),
   P(SB.rod([-8.6,-12,4.2],[-2.5,-11,4.4],0.6,0.6),DARK,5,6),P(SB.rod([8.6,-12,4.2],[2.5,-11,4.4],0.6,0.6),DARK,5,6),P(SB.sphere([1.4,0.9,1],[0,18.6,5]),TAIL,6,8)])},
  kart:function(col,st){var b=rampM(col),s=ramp(st);return [].concat(wheels(8,[-7.5,8],3.9,2.9),[
   P(se([5.6,11,1.7],[0,0,4.2],0.6),b),P(se([7.6,1.5,1.1],[0,-11.2,3.6],0.6),s,8,12),P(se([4,3,2.2],[0,8,7],0.6),DARK,8,12),
   P(SB.sphere([3,2.8,3.6],[0,2.6,8]),s,10,12),P(SB.sphere(3.5,[0,2,13]),b,12,14),P(se([2.6,1.2,1.2],[0,-0.6,13.2],0.7),GLASS,8,10),
   P(se([8.6,1.3,0.7],[0,11.8,10.5],0.5),s,8,12),P(se([0.7,0.9,2.6],[-5,11.8,8],0.6),DARK,6,8),P(se([0.7,0.9,2.6],[5,11.8,8],0.6),DARK,6,8)])}
 };
 var LIGHT=[-0.5,-0.6,0.7];
 // bake one model at heading phi; returns {width,height,data}; origin at (ox,oy)
 function bake(parts,phi,K,w,h,scale,ox,oy,outl){var sc=parts.map(function(p){return {fn:xf(p.fn,phi,K),material:p.material,nu:p.nu,nv:p.nv}});
  return SB.bakeSprite(sc,[w,h],{ss:2,fast:true,scale:scale,ox:ox,oy:oy,axis:[0,0,0],outline:{radius:1,color:outl||[74,50,40]},light:LIGHT})}
 // v6.13 detail pass: bumpers, grille, plate, exhaust, mirrors on the enclosed cars
 var PLATE=ramp('#fff8e6'),TRIMK={hatch:[-13.1,13.1,8.7,-2.6],sedan:[-17.1,17.1,8.5,-4.2],sports:[-17.1,17.2,7.9,-0.6],van:[0,0,0,0],truck:[-19.2,19.6,9.3,-13.6],monster:[0,0,0,0]};
 function trim(k,col){var q=WH[k],t=TRIMK[k],xs=q[0],r=q[2],b=rampM(col),o=[];if(!t||!t[0])return o;var yF=t[0],yR=t[1],mz=t[2],my=t[3];
  o.push(P(se([xs*0.97,1.25,1.15],[0,yF+0.4,r*0.92],0.55),STEEL,8,12),P(se([xs*0.97,1.25,1.15],[0,yR-0.4,r*0.92],0.55),STEEL,8,12));
  o.push(P(se([xs*0.4,0.75,0.95],[0,yF+0.75,r*0.92+2.1],0.5),DARK,6,8),P(se([2.3,0.5,1.05],[0,yR-0.2,r*0.92+2.3],0.4),PLATE,4,6));
  o.push(P(se([0.85,1.7,0.85],[xs*0.52,yR+0.3,r*0.62],0.8),STEEL,6,8));
  o.push(P(SB.sphere([1.35,1.05,0.95],[-(xs*0.92),my,mz]),b,6,8),P(SB.sphere([1.35,1.05,0.95],[xs*0.92,my,mz]),b,6,8));return o}
 Object.keys(TRIMK).forEach(function(k){var f=models[k];if(!f)return;models[k]=function(col,st){return f(col,st).concat(trim(k,col))}});
 // v6.20: drivers you can see (open cabin: roof removed, head + helmet + shoulders + wheel)
 var ROOF={hatch:10,sedan:10,sports:10,truck:11,monster:12},DRV={hatch:[0.5,11.2],sedan:[0.2,10.9],sports:[2.6,9],truck:[-10.4,15.4],monster:[-1.4,19.6]},SHIRT=ramp('#3a6aa8');
 var HEL={hatch:'#ffc933',sedan:'#ff8a3c',sports:'#3a7ad8',truck:'#e84a3c',monster:'#ff9a3c'};
 function driver(k,st){var d=DRV[k],y=d[0],z=d[1],h=ramp(HEL[k]);return [P(se([3.8,1.8,1.9],[0,y+2.6,z-1.8],0.6),SHIRT,8,10),P(SB.rod([-3,y+1.8,z-1.4],[-2,y-3.4,z-1.2],0.7,0.7),SHIRT,5,6),P(SB.rod([3,y+1.8,z-1.4],[2,y-3.4,z-1.2],0.7,0.7),SHIRT,5,6),P(SB.sphere(2.7,[0,y,z+0.6]),SKIN,10,12),P(SB.sphere([3,2.3,1.7],[0,y+1.1,z+2.3]),h,10,12),P(se([2.5,0.9,0.8],[0,y-2.5,z+1.8],0.7),GLASS,8,10),P(se([2.8,0.5,0.5],[0,y-3.6,z-1.2],0.8),DARK,8,8)]}
 Object.keys(ROOF).forEach(function(k){var f=models[k];models[k]=function(col,st){var p=f(col,st);p.splice(ROOF[k],1);return p.concat(driver(k,st||col))}});
 function bakeCar(kind,col,st,n,K){var parts=models[kind](col,st),out=[];for(var i=0;i<n;i++)out.push(bake(parts,-i/n*Math.PI*2,K,72,72,1.5,36,K>0?44:36));return out}
 // scenery models
 function tree(v){var parts=[],tr=ramp('#8a5a3a');
  if(v===3){var pn=ramp3('#1f5a44','#3f8f62','#8ed8a0');parts.push(P(SB.rod([0,0,0],[0,0,10],2.2,2),tr,6,10));parts.push(P(SB.rod([0,0,5],[0,0,14],12.5,6.5),pn,6,18));parts.push(P(SB.rod([0,0,12],[0,0,21],10.5,5),pn,6,18));parts.push(P(SB.rod([0,0,19],[0,0,28],8.5,3.5),pn,6,18));parts.push(P(SB.rod([0,0,26],[0,0,36],6,0.3),pn,6,18));return parts}
  var cols=[['#2f7a3c','#63b84f','#b4ea82'],['#256e44','#49a458','#90de94'],['#b8401a','#f08428','#ffe08a']][v],m=ramp3(cols[0],cols[1],cols[2]);
  parts.push(P(SB.rod([0,0,0],[0,0,14],2.8,2.2),tr,6,10));
  [[-6,3,16,8],[7,2,17,8.5],[0,-6,18,9],[1,4,22,9],[0,0,26,8]].forEach(function(s,i){parts.push(P(SB.sphere(s[3],[s[0]+(v-1)*0.8*(i%2?1:-1),s[1],s[2]]),m,12,14))});return parts}
 function bush(f){var m=ramp3('#2f7a3c','#63b84f','#b4ea82'),parts=[[-4,1,4,5],[4,2,4.5,5.5],[0,-2,6,5.5]].map(function(s){return P(SB.sphere(s[3],[s[0],s[1],s[2]]),m,10,12)});
  if(f)[['#ff7a6a',-3,2,8.6],['#ffd25a',3,1,9.2],['#fff3dc',0,-2,11.2],['#ff9ab5',1,5,7]].forEach(function(q){parts.push(P(SB.sphere(1.5,[q[1],q[2],q[3]]),ramp(q[0]),6,8))});return parts}
 function house(kind,wc,rc){var wall=ramp(wc||(kind?'#e4674f':'#fff0d8')),roof=ramp(rc||(kind?'#8a2e22':'#4a68a8')),parts=[];
  var w=kind?20:15,d=kind?14:12,hh=kind?17:14;
  parts.push(P(sez([w,d,hh/2],[0,0,hh/2],0.25),wall,14,24));
  // gable roof: two slabs
  function slab(sx){return function(u,v){var x=sx*(u*(w+2)),z=hh+ (1-u)*(kind?9:8),y=(v-0.5)*2*(d+2);var nx=sx*0.55,nz=0.83;return [x,y,z,nx,0,nz]}}
  parts.push({fn:slab(1),material:roof,nu:6,nv:8});parts.push({fn:slab(-1),material:roof,nu:6,nv:8});
  // gable end (front, +y side faces viewer in tilted view)
  parts.push({fn:function(u,v){var x=(u-0.5)*2*w*(1-v),z=hh+v*(kind?9:8);return [x,d+0.2,z,0,1,0]},material:wall,nu:6,nv:6});
  var door=ramp(kind?'#fff3dc':'#8a5a3a');parts.push(P(sez([kind?6:3,0.6,kind?6:4.6],[0,d+0.3,kind?6:4.6],0.3),door,6,10));
  if(!kind){parts.push(P(sez([2.2,0.5,2],[-9,d+0.3,8],0.3),GLASS,6,10));parts.push(P(sez([2.2,0.5,2],[9,d+0.3,8],0.3),GLASS,6,10));parts.push(P(sez([1.8,1.8,4],[7,-4,hh+7],0.3),ramp('#b8553f'),6,10))}
  return parts}
 return {GLASS:GLASS,TIRE:TIRE,HUB:HUB,WH:WH,wheel:wheel,LAMP:LAMP,TAIL:TAIL,SB:SB,ramp:ramp,ramp3:ramp3,hex:hex,P:P,se:se,sez:sez,xf:xf,models:models,bake:bake,bakeCar:bakeCar,tree:tree,bush:bush,house:house};
})();

