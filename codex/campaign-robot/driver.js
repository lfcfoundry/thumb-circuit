(function(){if(window.__tsD)return 'ok';var U=update,K=window.__K||{},D={on:0,b:0,d:0,rk:0,tr:0,rm:0,bu:0,sm:0,er:'',pd:0,t:0,bt:0,dt:0,ot:0,top:0,r0:0,ez:0,md:1e9};window.__tsD=D;
function P(j){j=wrapI(j);return [T.x[j],T.y[j]]}
function fw(j){var a=P(j),b=P(j+2),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [dx/l,dy/l]}
function turn(j,k){var a=fw(j),b=fw(j+k);return Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])}
function dl(k,v){var o=D['l'+k]||0;if(v>o)D[k]=(D[k]||0)+v-o;D['l'+k]=v}
function drv(dt){if(count>0){kL=kR=0;return}
 var i=car.idx||0,sp=Math.hypot(car.vx,car.vy),ds=Math.max(1,DSs||8),la=Math.max(6,Math.min(70,Math.round(sp*(K.la||0.42)/ds)));
 D.t+=dt;if(boostT>0)D.bt+=dt;if(car.dft)D.dt+=dt;if(Math.abs(car.lat||0)>rw(i))D.ot+=dt;if(sp>D.top)D.top=sp;
 var cN=turn(i,Math.max(4,la>>1)),cA=turn(i+la,la),ai=i+la,f=fw(ai),off=(cA>0?1:-1)*Math.min(1,Math.abs(cA)/0.6)*rw(wrapI(ai))*(K.of===undefined?0.62:K.of),p=P(ai),tx=p[0]-f[1]*off,ty=p[1]+f[0]*off;
 /* go for a rival ahead when boosting: flips are the heaviest moments */
 dl('rm',nRam);dl('bu',nBumps);dl('sm',fp.n);
 if(typeof ug!=='undefined'&&ug>=1&&boostT<=0&&count<=0){ugTap=performance.now();useBoost();D.b++}
 var rdy=meter>=BMIN(),rv=null,bg=1e9;if(boostT>0.15||rdy)for(var q=0;q<rivals.length;q++){var r=rivals[q],g=r.p-car.p;if(g>-20&&g<900&&!(r.spin>0)&&g<bg){bg=g;rv=r}}
 /* boost when the meter allows; with a rival close ahead, save it until within ramming range */
 if(boostT<=0&&!(K.bl&&Math.abs(car.lat||0)>rw(i)*K.bl)&&((!startUsed&&runTime<550)||(rdy&&(!rv||bg<260||meter>=0.98)))){useBoost();D.b++}
 if(rv&&(boostT>0.1||bg<500)){var rf=fw(rv.idx||0),ld=Math.min(0.35,bg/Math.max(sp,100));tx=rv.x+rf[0]*(rv.v||0)*ld;ty=rv.y+rf[1]*(rv.v||0)*ld;D.tr++;var dd=Math.hypot(rv.x-car.x,rv.y-car.y);if(dd<D.md)D.md=dd}else rv=null
 /* stay with the pack so collisions keep coming (worst case): ease off when far ahead of every rival */
 var nb=1e9;for(var q2=0;q2<rivals.length;q2++){var g2=car.p-rivals[q2].p;if(g2<nb)nb=g2}var ah=0;for(var q3=0;q3<rivals.length;q3++){var g3=rivals[q3].p-car.p;if(g3>30&&g3<900)ah=1}if(!K.nz&&!ah&&nb>(D.pk||-60)&&boostT<=0){car.vx*=Math.exp(-dt*1.2);car.vy*=Math.exp(-dt*1.2);D.ez+=dt}
 var want=Math.atan2(tx-car.x,-(ty-car.y)),er=wrapA(want-car.th),s=Math.max(-1,Math.min(1,er*(K.g||2.6)));
 D.nd=car.dft?0:(D.nd||0)+dt;
 /* drift every real corner, and flick into a drift on long sweeping bends too */
 if(!K.nd&&!rv&&sp>W*0.42&&(Math.abs(cN)>(K.th||D.th||0.3)||(D.nd>1.6&&Math.abs(cN)>0.035))){s=cN>0?1:-1}
 var edge=Math.abs(car.lat||0)>rw(i)*(K.ed||0.72);if(edge&&!rv)s=Math.max(-1,Math.min(1,er*3.2));else if(car.dft&&!rv){if(er*car.dft<-0.15)s=-car.dft*0.2;else s=car.dft}
 if(car.dft&&!D.pd)D.d++;D.pd=car.dft?1:0;
 kR=s>0?s:0;kL=s<0?-s:0}
update=function(dt){if(D.on&&st==='run'&&!demo){try{drv(dt)}catch(e){if(!D.er)D.er=String(e.message||e)}}return U.apply(this,arguments)};
return 'ok'})()