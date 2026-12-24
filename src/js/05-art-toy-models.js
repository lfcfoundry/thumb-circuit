/* v5 art: toy-like models baked with sprite-baker into rotation frames */
var ART=(function(){
 var SB=window.SpriteBaker||window.SB;
 function M(c,o){ // c: [dark, mid, light] rgb arrays -> ramp
  return SB.material([[0,c[0][0],c[0][1],c[0][2]],[0.5,c[1][0],c[1][1],c[1][2]],[1,c[2][0],c[2][1],c[2][2]]],o);
 }
 function hex(h){return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
 function ramp(mid){var m=hex(mid);return [[m[0]*0.52|0,m[1]*0.46|0,m[2]*0.5|0],m,[Math.min(255,m[0]*0.45+150)|0,Math.min(255,m[1]*0.45+140)|0,Math.min(255,m[2]*0.45+135)|0]]}
 var GLASS=M([[40,70,100],[110,176,216],[235,248,255]]);
 var TIRE=M([[28,20,18],[58,44,40],[96,80,72]],{specular:0.3});
 var LAMP=M([[255,230,150],[255,244,190],[255,255,240]]);
 var TAIL=M([[160,30,30],[240,70,60],[255,160,140]]);
 var SKIN=M([[190,120,90],[255,206,168],[255,236,214]]);
 function P(fn,mat,nu,nv){return {fn:fn,material:mat,nu:nu||14,nv:nv||18}}
 function wheels(xs,ys,r,w){var o=[];ys.forEach(function(y){[-1,1].forEach(function(s){o.push(P(SB.sphere([w||2.2,r,r],[s*xs,y,0]),TIRE,10,12))})});return o}
 // z: toward viewer is +z? decided in preview; raised parts use -Z so they face the viewer
 var Z=1;
 var models={
  hatch:function(col,stripe){var b=M(ramp(col)),s=stripe&&M(ramp(stripe));var sc=[].concat(wheels(9,[-8.5,8.5],3.4),[
    P(SB.sphere([8,12.5,4],[0,0,0]),b),
    P(SB.sphere([6.2,5.2,3],[0,1.5,Z*3.2]),GLASS),
    P(SB.sphere([5.6,3.4,2.4],[0,2.2,Z*4.6]),b,10,12),
    P(SB.sphere([1.6,1.2,1],[-4.6,-12,Z*0.5]),LAMP,6,8),P(SB.sphere([1.6,1.2,1],[4.6,-12,Z*0.5]),LAMP,6,8),
    P(SB.sphere([1.6,1.2,1],[-4.6,12,Z*0.5]),TAIL,6,8),P(SB.sphere([1.6,1.2,1],[4.6,12,Z*0.5]),TAIL,6,8)]);
   if(s)sc.push(P(SB.sphere([1.5,12.6,4.1],[0,0,Z*0.25]),s,6,18));return sc},
  sedan:function(col,stripe){var b=M(ramp(col)),s=stripe&&M(ramp(stripe));var sc=[].concat(wheels(9,[-10.5,10.5],3.6),[
    P(SB.sphere([8.4,16.5,4],[0,0,0]),b),
    P(SB.sphere([6.4,7,3.2],[0,1,Z*3]),GLASS),
    P(SB.sphere([5.6,4,2.4],[0,3,Z*4.4]),b,10,12),
    P(SB.sphere([1.7,1.2,1],[-5,-16,Z*0.5]),LAMP,6,8),P(SB.sphere([1.7,1.2,1],[5,-16,Z*0.5]),LAMP,6,8),
    P(SB.sphere([1.7,1.2,1],[-5,16,Z*0.5]),TAIL,6,8),P(SB.sphere([1.7,1.2,1],[5,16,Z*0.5]),TAIL,6,8)]);
   if(s){sc.push(P(SB.sphere([1.2,16.6,4.1],[-2,0,Z*0.2]),s,6,18));sc.push(P(SB.sphere([1.2,16.6,4.1],[2,0,Z*0.2]),s,6,18))}return sc},
  sports:function(col,stripe){var b=M(ramp(col)),s=stripe&&M(ramp(stripe));var sc=[].concat(wheels(9.4,[-9.5,10.5],3.5,2.6),[
    P(SB.sphere([8.8,16,3],[0,0,0]),b),
    P(SB.sphere([5.4,5,2.6],[0,3,Z*2.4]),GLASS),
    P(SB.sphere([9.4,1.6,1.2],[0,15.5,Z*2.8]),b,8,12),
    P(SB.sphere([1.8,1,0.8],[-5.6,-15.4,Z*0.4]),LAMP,6,8),P(SB.sphere([1.8,1,0.8],[5.6,-15.4,Z*0.4]),LAMP,6,8)]);
   if(s)sc.push(P(SB.sphere([2.4,16.2,3.1],[0,0,Z*0.2]),s,6,18));return sc},
  truck:function(col,stripe){var b=M(ramp(col)),bed=M(ramp(stripe||'#8a8a8a'));var sc=[].concat(wheels(9.6,[-9,10],4.4,2.6),[
    P(SB.sphere([8.6,17.5,2.6],[0,2,0]),M(ramp('#6a6a6a'))),P(SB.sphere([9,7.5,5],[0,-7.5,0]),b),
    P(SB.sphere([6.8,2.6,2.8],[0,-11.2,Z*3.4]),GLASS,10,12),P(SB.sphere([6.2,3.4,2.4],[0,-5.2,Z*4.8]),b,10,12),
    P(SB.sphere([8.4,9.5,3],[0,9.5,Z*0.6]),bed),P(SB.sphere([6.4,7.4,2.2],[0,9.5,Z*1.8]),M(ramp('#4a3a30')),10,12),
    P(SB.sphere([2,1.3,1.2],[-5.5,-15,Z*0.5]),LAMP,6,8),P(SB.sphere([2,1.3,1.2],[5.5,-15,Z*0.5]),LAMP,6,8),
    P(SB.sphere([1.6,1.1,1],[-6,18.8,Z*0.5]),TAIL,6,8),P(SB.sphere([1.6,1.1,1],[6,18.8,Z*0.5]),TAIL,6,8)]);return sc},
  kart:function(col,stripe){var b=M(ramp(col)),s=M(ramp(stripe||'#fff3dc')),hel=M(ramp(stripe||'#fff3dc'));var sc=[].concat(wheels(8.6,[-7,8],3.8,2.8),[
    P(SB.sphere([6,9.5,2.4],[0,0,0]),b),
    P(SB.sphere([7.6,1.6,1.2],[0,-10.2,Z*0.4]),s,8,12),
    P(SB.sphere([8.6,1.4,1.3],[0,11.5,Z*2.4]),s,8,12),
    P(SB.sphere([3.1,3.3,3],[0,2.5,Z*3.4]),SKIN,10,12),
    P(SB.sphere([3.7,3.7,2.6],[0,2,Z*4.2]),hel,10,12)]);return sc}
 };
 function bakeCar(kind,col,stripe,n,size){
  var sc=models[kind](col,stripe);
  return SB.bakeRoll(sc,n,size,{axis:[0,0,1],center:[0,0,0],ss:2,fast:true,scale:size/42,outline:{radius:1,color:[74,50,40]},light:[-0.5,-0.6,0.7]});
 }
 return {SB:SB,models:models,bakeCar:bakeCar,M:M,ramp:ramp,hex:hex,P:P};
})();

