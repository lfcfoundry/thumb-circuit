// ---- track helpers ----
function wrapI(i){i%=N;return i<0?i+N:i}
function nearest(x,y,i0,win){var best=1e12,bi=i0;for(var k=-win;k<=win;k++){var i=wrapI(i0+k),dx=x-T.x[i],dy=y-T.y[i],d=dx*dx+dy*dy;if(d<best){best=d;bi=i}}return bi}
function latOf(x,y,i){return (x-T.x[i])*T.nx[i]+(y-T.y[i])*T.ny[i]}
// v8.41 Fence fix: is the fence piece beside track point ni on this side drawn? Same rule as the fence drawing in draw().
function fnOn(ni,lat){var fq=wrapI(ni-(((ni%4)+4)%4)+2),fs=lat<0?-1:1,fw=rw(fq)+78;return scDist(T.x[fq]+T.nx[fq]*fs*fw,T.y[fq]+T.ny[fq]*fs*fw)>66}
function shortDist(x,y){for(var s=0;s<SHORT.length;s++){var a=SHORT[s][0],b=SHORT[s][1],ax=T.x[a],ay=T.y[a],bx=T.x[b],by=T.y[b],dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1),px=ax+dx*t-x,py=ay+dy*t-y;if(px*px+py*py<46*46&&t>0.1&&t<0.9)return s}return -1}

// v8.39 Golden 3D: golden visitors (apple, pineapple, banana balloon; purple Mapple when rare) are lit 3D models like the coins, not a flat outlined sticker.
function gldParts(k,rare){var R=ART2.ramp,P=ART2.P,se=ART2.se,SBk=ART2.SB,body=R(rare?'#a45ad8':'#eea21a'),hi=R(rare?'#e8c8ff':'#fff0a8'),lf=R('#1c6a2a'),lf2=R('#15561f'),br=R('#4a2a18');
 if(k==='pine'){var o=[P(se([4,4,5.2],[0,0,6.2],0.85),body,10,12),P(se([1.4,1.2,1.6],[-1.6,-3.2,7.6],0.8),hi,5,5)];for(var i=0;i<6;i++){var a=i/6*6.283;o.push(P(SBk.rod([0,0,10.2],[Math.cos(a)*4.2,Math.sin(a)*4.2,15.4],1.4,0.1),i%2?lf2:lf,4,4))}return o}
 if(k==='balloon')return [P(SBk.rod([0,0,1.5],[0,0,10.5],0.25,0.25),R('#fff3dc'),3,6),P(se([4.6,4.6,5.4],[0,0,15.6],0.85),rare?body:R('#ff5a7a'),12,14),P(se([1.5,1.2,1.8],[-1.8,-3.6,17.4],0.8),R(rare?'#d8a8ff':'#ffb0c0'),5,5),
  P(SBk.capsule([-2.6,-4.3,13.4],[0.2,-4.9,15.6],1.15),rare?hi:R('#ffe14a'),6,6),P(SBk.capsule([0.2,-4.9,15.6],[2.8,-4.3,18],1.15),rare?hi:R('#ffe14a'),6,6)];
 return [P(SBk.sphere([5.4,5.4,4.9],[0,0,6.3]),body,18,14),P(SBk.sphere([1.7,1.5,1.4],[-2,-2.6,9]),hi,8,8),P(SBk.rod([0,0,10.6],[0.6,0.2,14.2],0.75,0.55),br,6,6),P(se([2.6,1.15,0.4],[2.3,0.5,12.2],0.85),lf,10,8)]}
function bonusParts(k){var R=ART2.ramp,P=ART2.P,se=ART2.se,SBk=ART2.SB,q,o=[];
 if(k===0){var g=R('#f5b82a'),g2=R('#ffdf6a');return [P(function(u,v){var a=u*6.2832,b=v*6.2832,rr2=4.9+1.3*Math.cos(b);return [rr2*Math.cos(a),1.7*Math.sin(b),8+rr2*Math.sin(a)]},g,18,8),P(se([4.9,1.15,4.9],[0,0,8],0.95),g2,10,14),P(se([1.5,1.5,2.4],[0,0,8],0.8),R('#e09a1a'),6,8)]}
 if(k===1){var pk=R('#ff6fa8'),wh=R('#fff3dc');return [P(se([3.1,2.3,1.3],[0,0,1.7],0.6),wh,6,10),P(se([3.7,2.7,3.3],[0,0,6],0.6),pk,10,12),P(SBk.capsule([-1.2,0,8.2],[-2.6,0,14.6],1.8),pk,8,10),P(se([0.5,2.8,0.5],[1,0,7.2],0.7),R('#d84a86'),5,8),P(se([0.5,2.8,0.5],[1,0,5.2],0.7),R('#d84a86'),5,8)]}
 return [P(SBk.capsule([0,0,3.6],[0,0,10.4],3.5),R('#38b6e8'),10,14),P(se([3.75,3.75,1.4],[0,0,7],0.9),R('#ffd84a'),6,14),P(SBk.rod([0,0,12.4],[0,0,15.2],1.9,1.4),R('#b8c0c8'),5,10),P(SBk.sphere([2.1,2.1,1.5],[0,0,15.8]),R('#e24a3a'),6,10)]}
function scDist(x,y){var best=1e9;for(var s=0;s<SHORT.length;s++){var a=SHORT[s][0],b=SHORT[s][1],ax=T.x[a],ay=T.y[a],dx=T.x[b]-ax,dy=T.y[b]-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(ax+dx*t-x,ay+dy*t-y);if(d<best)best=d}return best}
function ss(x){return x*x*(3-2*x)}
