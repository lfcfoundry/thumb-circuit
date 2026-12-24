// ---- v8.01 The Suburbs: streetlights on parts of the road (poles, glow, ground pools). ----
var SLP=[];
function slBuild(TR){SLP=[];if(!TR.sl)return;TR.sl.forEach(function(r){var i0=Math.floor(r[0]*N),i1=Math.floor(r[1]*N),s=1;for(var i=i0;i<i1;i+=34){SLP.push({x:T.x[i]+T.nx[i]*s*(RW+20),y:T.y[i]+T.ny[i]*s*(RW+20),sx:-T.nx[i]*s,sy:-T.ny[i]*s,i:i});s=-s}})}
function slKey(night){return Math.max(0,Math.min(1,(night-0.15)/0.5))}
function slPts(points,cX,cY,night){if(!SLP.length)return;var k=slKey(night),n=0,i;if(k<=0)return;for(i=0;i<SLP.length&&n<4;i++){var p=SLP[i];if(Math.abs(p.x-cX)>VW/2+110||Math.abs(p.y-cY)>H/2+110)continue;n++;points.push({x:p.x+p.sx*40,y:p.y+p.sy*40,r:92,c:[0.95*k,0.76*k,0.3*k]})}}
function slDraw(c2,vx0,vy0,vx1,vy1,G){if(!SLP.length)return;var night=nightAmt(),k=slKey(night),i;for(i=0;i<SLP.length;i++){var p=SLP[i];if(p.x<vx0-60||p.x>vx1+60||p.y<vy0-20||p.y>vy1+90)continue;
 var hx=p.x+p.sx*13,hy=p.y-36;
 c2.fillStyle='rgba(40,30,30,.22)';c2.beginPath();c2.ellipse(p.x+3,p.y+2,7,2.6,0,0,7);c2.fill();
 c2.strokeStyle='#4a3e44';c2.lineWidth=3.2;c2.lineCap='round';c2.beginPath();c2.moveTo(p.x,p.y);c2.lineTo(p.x,p.y-34);c2.lineTo(hx,hy);c2.stroke();
 c2.strokeStyle='#8a7f86';c2.lineWidth=1.2;c2.beginPath();c2.moveTo(p.x-0.8,p.y);c2.lineTo(p.x-0.8,p.y-33);c2.stroke();
 c2.fillStyle=k>0?'#fff3a8':'#cfc8b8';c2.strokeStyle='#4a3e44';c2.lineWidth=1.6;c2.beginPath();c2.ellipse(hx,hy+1,5.5,2.6,0,0,7);c2.fill();c2.stroke();
 if(k>0){var gr=c2.createRadialGradient(hx,hy+2,1,hx,hy+2,30);gr.addColorStop(0,'rgba(255,236,150,'+(0.55*k)+')');gr.addColorStop(1,'rgba(255,236,150,0)');c2.fillStyle=gr;c2.beginPath();c2.arc(hx,hy+2,30,0,7);c2.fill();
  if(!G){var pg=c2.createRadialGradient(p.x+p.sx*44,p.y+p.sy*44,2,p.x+p.sx*44,p.y+p.sy*44,70);pg.addColorStop(0,'rgba(255,230,140,'+(0.28*k)+')');pg.addColorStop(1,'rgba(255,230,140,0)');c2.fillStyle=pg;c2.beginPath();c2.arc(p.x+p.sx*44,p.y+p.sy*44,70,0,7);c2.fill()}}}}
window.__tc.sl=function(){return SLP};

// v8.01: lose-streak encouragement + rematch lines (no penalties; all lines are optional reading under the result).
var LSK=[[['f','Two rough ones in a row, {you}. Even the star car had a flat tire once.'],['f','Look ahead, flick on the straights, and let the bends come to you.']],[['f','Hey {you}, today is a practice day. Every coin and fan you collect still counts.'],['m','Okay. One more try.'],['f','That is the spirit. The road will still be here.']]];

// v8.37 Rival arcs: rivals you beat keep turning up. A postcard scene shows once after the first or third race of a later town
// (race two already has Fancy's check-in), only after you have won that rival's duel. Towns: 0 Meadow, 1 Orchard, 2 Beach, 3 Candy, 4 Glacier, 5 Big Top, 6 Suburbs.
var PCARD=[
 {tw:1,k:0,rq:0,who:'Blaze',L:[['blaze','Hey, rookie! I tried braking before a corner. On purpose. It felt weird, but I was faster.'],['m','Welcome to braking, Blaze.'],['blaze','Do not tell anyone in Meadow.']]},
 {tw:2,k:0,rq:1,who:'Mellow',L:[['mellow','Psst, {you}. My family runs the Cider Mill by Orchard Ring. A truck with a tarp rolled past at dawn. Car shaped. Shiny.'],['m','Which way did it go?'],['mellow','Toward the beach. Slowly. Like me.'],['f','That is the best clue we have had all day.']]},
 {tw:2,k:2,rq:0,who:'Blaze',L:[['blaze','I hear you are at the beach. Watch out, Prince Chimp drafts like a monkey.'],['m','He is a monkey, Blaze.'],['blaze','Exactly. That is why it works.']]},
 {tw:3,k:0,rq:2,who:'Prince Chimp',L:[['prince chimp','Sticky hills ahead, rookie. Bwahaha!'],['m','You know where the star car is, do you not?'],['prince chimp','Maybe it is under the Big Top. Maybe it is right behind you. Bwahaha!'],['f','He is enjoying this far too much.']]},
 {tw:4,k:0,rq:3,who:'Careful',L:[['careful','{you}! I have news. I crashed.'],['m','Oh no! Are you all right?'],['careful','Into a hay bale. On purpose. It was soft and wonderful, so I did it twice.'],['f','Look at that. Growth.']]},
 {tw:4,k:2,rq:1,who:'Mellow',L:[['mellow','Cold up there? I sent a jug of hot cider with the penguins. They promised not to drink it.'],['m','Did they keep the promise?'],['mellow','Penguins never keep cider promises.']]},
 {tw:5,k:0,rq:4,who:'Pineapple Pete',L:[['pineapple pete','Banana! The penguins and I are coming to the Big Top. They want to see you race.'],['m','Are they still jealous of your fruit stand?'],['pineapple pete','Deeply. But nobody gets hurt, and they cheer very loud.']]},
 {tw:5,k:2,rq:0,who:'Blaze',L:[['blaze','Front row seats, rookie! Me, Mellow, Careful and a lot of penguins.'],['careful','I brought a helmet for my helmet.'],['m','Thanks, everyone. Let us go get that star car.']]},
 {tw:6,k:0,rq:5,who:'Prince Chimp',L:[['prince chimp','So, rookie. You won the star car fair and square.'],['m','Are you going to try to take it back?'],['prince chimp','No. I bought a blimp instead. Purple, with my face on it. Look up over the Big Top sometime.'],['f','It is a very large face.']]}];
function pcNote(r){if(!r||!r.sn||r.sn.duel||!finished||!r.stars||pkSkip())return null;var S=tSave(),k=r.sn.i%4,tw=r.sn.tw,i,p;
 for(i=0;i<PCARD.length;i++){p=PCARD[i];if(p.tw!==tw||p.k!==k||!((S.st[p.rq*4+3]||0)>0))continue;if(((save.pcs|0)>>i)&1)continue;save.pcs=(save.pcs|0)|(1<<i);store();
  var c=el('div','dqc itc');c.appendChild(el('div','pch','Postcard from '+p.who));scLines(p.L,c);return c}return null}
// ticker news that follows each beaten rival
var ARCN=['Blaze tries braking before corners, calls it a weird new trick','Cider Mill reports a shiny truck under a tarp; Mellow says he told you so, slowly','Prince Chimp denies knowing anything about the star car, then winks','Careful crashes into a hay bale on purpose, calls it the best day ever','Pineapple Pete and the penguins book front row seats at the Big Top','Prince Chimp buys a purple blimp, says the view is fine, just fine','Mayor Maple declares Rookie Day in the Suburbs, with a parade for {you}'];
function arcNews(){var S=tSave(),o=[],i;for(i=0;i<ARCN.length;i++)if((S.st[i*4+3]||0)>0)o.push(ARCN[i].replace('{you}',pName()));return o}
var RMI=['Rematch? I will wait at the start line, {you}.','The cider stand can wait, {you}. Rematch when you like.','Ooh ooh! Come back for a rematch, {you}. My beach is open.','Careful is my middle name. Rematch, {you}?','The pass will open for you one day, {you}. Rematch?','One more lap, {you}? I will keep the engine warm.','A rematch, {you}? I will switch the streetlights on for you.'];
var RMW=['Hmph. Rematch won, {you}. Good.','You came back and passed me, {you}. I noticed.','Beat me twice as hard, did you, {you}? Fine, fine.','You found the line, {you}. I scratched the mirror myself.','Back and faster, {you}. The pass is yours.','Rematch champion, {you}! The star car picked the right driver.','Twice as fast on my own street, {you}. The key is yours for good.'];
function lsNote(r){var S=tSave(),d=null;if(r.sn.duel&&finished&&r.sn.who){var tw=r.sn.tw;if(!r.won&&RMI[tw])d=[[r.sn.who.toLowerCase(),RMI[tw]]];else if(r.won&&(S.loss[tw]||0)>0&&RMW[tw])d=[[r.sn.who.toLowerCase(),RMW[tw]]]}
 if(!d&&!r.stars&&(S.ls||0)>=2&&!(r.sn.duel&&finished))d=LSK[Math.min(S.ls-2,1)];
 if(!d||pkSkip())return null;var c=el('div','dqc itc');scLines(d,c);return c}
window.__tc.lsNote=lsNote;window.__tc.pc=function(i){var p=PCARD[i];if(!p)return null;var c=el('div','dqc itc');c.appendChild(el('div','pch','Postcard from '+p.who));scLines(p.L,c);return c.textContent};window.__tc.lsFake=function(r,ls,fin){var o=finished,ss=tSave(),k=ss.ls;finished=fin;ss.ls=ls;try{var n=lsNote(r);return n?n.textContent:null}finally{finished=o;ss.ls=k}};window.__tc.streak=function(n,tw){tSave().ls=n;window.__tc.tourBoxT({first:false,sn:{duel:0,i:tw*4+1,tw:tw,name:TOWNS[tw].n+' race 2',gt:'Take a shortcut'},stars:0,gain:0,goal:false,won:false,rew:'',pl:5},true);openCard('results')};window.__tc.duelRe=function(tw){tSave().loss[tw]=1;window.__tc.duel(tw,1)};window.__tc.slWarp=function(u){__tc.warp(u*LAPS*L)};var SLSAVE=null;window.__tc.plpx={st:function(){return {k:PLP.k,coins:coins,meter:meter,crowd:crowd,seen:PLP.seen.slice(),lap:car.lap,on:plpOn(),on0:PLP.on0,count:count,st:st,opt:opt.plp,demo:demo,fin:finished,LAPS:LAPS}},add:function(n){coins+=n},bm:function(n){meter=Math.min(1,meter+n)},cr:function(n){crowd=Math.min(1,crowd+n)}};window.__tc.medx={set:function(pl){var o=opt.trk;medalSet(pl);return [medNew,JSON.stringify(save.med)]},opt:function(k){opt.trk=k}};window.__tc.ghx={st:function(){return {n:GH.cur.length/3,best:GH.best&&GH.best.t,bn:GH.best&&GH.best.d.length/3,show:GH.show,tag:GH.tx,L:L,t0:GH.t0,rt:runTime,nb:GH.newBest}},set:function(t,d){GH.best={t:t,d:d}},car:function(){return [car.x,car.y]}};window.__tc.ddx={st:function(){return {idx:ddIdx(),goal:DDL[ddIdx()][0],done:ddDone(),n:save.ddn|0,msg:DD.msg,tag:DD.tx}},reset:function(){save.dd=null;ddReset()},eval:function(p){return ddEval(p)},set:function(k,v){window['__dd'+k]=v}};window.__tc.sbx={st:function(){return {bank:SB.bank,chain:SB.chain,m:SB.m,banked:SB.banked,tag:SB.tx,nb:SB.nb}},ev:function(p){sbEv(p)}};window.__tc.slOn=function(on){if(on){if(SLSAVE)SLP=SLSAVE}else{if(SLP.length)SLSAVE=SLP;SLP=[]}return SLP.length};
// v8.01: The Suburbs background objects (school, gas station, parks) + finish-stretch streetlights. Meshes use the same ART2 pieces as the houses.
var SUBM=null,SUBS={};
function subParts(){if(SUBM)return SUBM;var A=ART2,R=A.ramp,P=A.P,se=A.se,sez=A.sez,B=A.SB,GL=A.GLASS,r3=A.ramp3,o={};
 var brick=R('#c8714f'),roof=R('#7a5a4a'),wh=R('#fff3dc'),cap=R('#4a68a8'),pole=R('#d9d2c4');
 var sc=[P(sez([34,12,6],[0,0,6],0.25),brick,14,24),P(sez([35,13,1],[0,0,12.4],0.3),roof,10,12),P(sez([5.5,5.5,6],[0,2,18],0.25),brick,8,12),P(sez([6.4,6.4,1],[0,2,24.4],0.3),cap,8,10),P(sez([3,0.7,4.6],[0,12.2,4.6],0.3),wh,6,10),P(B.rod([26,13,0],[26,13,30],0.6,0.5),pole,6,10),P(sez([4,0.3,2.4],[29,13,27],0.2),R('#e24a3a'),6,8)];
 [-26,-16,-8,8,16,26].forEach(function(x){sc.push(P(sez([2.4,0.6,2.2],[x,12.2,7.6],0.3),GL,6,10))});o.sub_school=sc;
 var red=R('#e24a3a'),yel=R('#ffd25a'),gs=[P(sez([9,7,4.5],[-12,0,4.5],0.25),wh,12,16),P(sez([10,7.4,1],[-12,0,9.4],0.3),R('#4a68a8'),8,10),P(sez([17,11,1],[10,3,13],0.3),red,10,12),P(sez([1,1,6.5],[-4,12,6.5],0.2),pole,6,8),P(sez([1,1,6.5],[24,12,6.5],0.2),pole,6,8),P(sez([1,1,6.5],[-4,-6,6.5],0.2),pole,6,8),P(sez([1,1,6.5],[24,-6,6.5],0.2),pole,6,8),P(sez([4,0.5,2.6],[-12,7.4,5],0.3),GL,6,10),P(sez([1,1,12],[-26,10,12],0.2),pole,6,8),P(sez([5,1,3],[-26,10,26],0.3),yel,6,10),P(sez([5,0.4,1.6],[-26,11,26],0.3),red,6,8)];
 [6,16].forEach(function(x){gs.push(P(sez([1.8,1.4,3.4],[x,3,3.4],0.3),red,6,10));gs.push(P(sez([1.9,1.5,0.9],[x,3,6.4],0.3),wh,6,8))});o.sub_gas=gs;
 var lawn=R('#8fdc6c'),tr=r3('#2f7a3c','#63b84f','#b4ea82'),wd=R('#a66a3c'),pk=[P(sez([36,26,0.6],[0,0,0.6],0.5),lawn,10,12),P(sez([10,6.5,0.4],[11,-5,1.2],0.9),R('#6fb8e8'),10,12),P(sez([22,1.6,0.4],[-6,8,1.2],0.4),R('#e8d2a0'),8,8)];
 [[-22,-12],[-10,-16],[22,12],[-24,12]].forEach(function(q){pk.push(P(sez([1.3,1.3,4],[q[0],q[1],4],0.3),wd,6,8));pk.push(P(B.sphere(6,[q[0],q[1],11.5]),tr,10,12))});
 [[-16,6],[2,6]].forEach(function(q){pk.push(P(sez([4,1.1,0.7],[q[0],q[1],2.6],0.3),wd,6,8));pk.push(P(sez([0.7,0.7,1.2],[q[0]-3,q[1],1.3],0.2),wd,4,6));pk.push(P(sez([0.7,0.7,1.2],[q[0]+3,q[1],1.3],0.2),wd,4,6))});
 [[-14,-2],[-8,-2]].forEach(function(q){pk.push(P(B.sphere(2,[q[0],q[1],2]),R('#ff7a6a'),6,8))});o.sub_park=pk;lmkParts(o);SUBM=o;return o}
var SUBDEF={sub_school:[210,150,105,112,150,1.7],sub_gas:[170,130,70,100,115,1.7],sub_park:[220,140,110,70,150,2],lm_apple:[210,224,105,168,130,2.5],lm_cider:[250,200,120,146,150,2.3],lm_stand:[170,140,85,98,100,2.5],lm_fruit:[230,176,115,128,140,2.3],lm_roll:[164,176,82,135,105,2.3],lm_bfriends:[250,150,125,100,145,2.4],lm_candy:[230,230,115,176,140,2.3]};
// v8.31 Landmarks from the other LFC Foundry games. They ride on the Suburbs landmark system (GL mesh, canvas sprite, cached shadow, cleared spot).
function lmkParts(o){var A=ART2,R=A.ramp,P=A.P,se=A.se,sez=A.sez,B=A.SB,GL=A.GLASS,wh=R('#fff8ee'),ek=R('#2a2024'),wd=R('#c89a62'),dk=R('#7a5034'),red=R('#e23a3a'),grn=R('#4fb86a'),yel=R('#ffd23a'),q,i;
 function eyes(a,x,y,z,s){a.push(P(se([1.5*s,0.7*s,1.9*s],[x-2.2*s,y,z],0.8),wh,6,6),P(se([1.5*s,0.7*s,1.9*s],[x+2.2*s,y,z],0.8),wh,6,6),P(B.sphere(0.8*s,[x-2*s,y-0.6*s,z-0.2*s]),ek,4,4),P(B.sphere(0.8*s,[x+2.4*s,y-0.6*s,z-0.2*s]),ek,4,4))}
 function smile(a,x,y,z,w,r){for(var k=-3;k<=3;k++){var f=k/3;a.push(P(B.sphere(r,[x+f*w,y,z-(1-f*f)*w*0.42]),R('#6a1a20'),4,4))}}
 // Apple Press: the very serious mascot, waving from a little stage
 var ap=[P(sez([20,20,2.2],[0,0,2.2],0.5),wd,12,12),P(sez([21,21,0.8],[0,0,4.8],0.5),R('#e8c890'),12,12),P(se([14.5,13.5,13],[0,0,18.5],0.72),red,16,18),P(se([5,4.5,3.5],[-5,-8,24],0.8),R('#ff7a6a'),8,8),
  P(B.rod([0,0,30],[1.6,0.4,36.5],1.3,0.9),dk,6,8),P(se([5.4,2.4,0.9],[5.4,0.4,35.5],0.75),grn,8,8),P(B.capsule([-13,-2,20],[-21,-3,31],2.1),red,6,8),P(B.sphere(2.8,[-21.5,-3,32.5]),wh,6,6),
  P(B.capsule([13,-2,18],[19,-3,11],2.1),red,6,8),P(B.sphere(2.8,[19.5,-3,10]),wh,6,6),P(se([3.4,4.8,1.6],[-6,-2,6.4],0.8),dk,6,6),P(se([3.4,4.8,1.6],[6,-2,6.4],0.8),dk,6,6),
  P(se([2.6,1.2,1.6],[-8.6,-10.6,23.4],0.8),R('#ff9aa8'),5,5),P(se([2.6,1.2,1.6],[8.6,-10.6,23.4],0.8),R('#ff9aa8'),5,5)];eyes(ap,0,-9.6,28.2,1.6);smile(ap,0,-11.6,23.6,4.8,0.8);o.lm_apple=ap;
 // Apple Press: the Cider Mill (neighbors come for the cider, some stay for the donuts)
 var cm=[P(sez([20,13,10],[0,0,10],0.18),R('#c8402e'),14,18),P(sez([21.5,14.5,1.6],[0,0,21],0.35),R('#6a4a3a'),12,14),P(sez([14,9,1.4],[0,0,23.6],0.35),R('#6a4a3a'),10,12),P(sez([6,0.6,7],[0,-13.2,7],0.25),R('#fff3dc'),8,10),
  P(sez([4.6,0.8,5.8],[0,-13.6,6.6],0.25),R('#8a3020'),8,10),P(sez([3,0.6,2.4],[-12,-13.3,13],0.25),GL,6,8),P(sez([3,0.6,2.4],[12,-13.3,13],0.25),GL,6,8),P(B.rod([-14,4,22],[-14,4,30],1.8,1.6),R('#a8a29a'),6,8),P(B.sphere(5.2,[4,0,29]),red,10,10),P(se([2.6,1.2,0.5],[6.4,0,34.6],0.8),grn,6,6),P(B.rod([4,0,33.6],[4.6,0,36],0.6,0.4),dk,4,4),
  P(se([6.4,6.4,8],[27,-4,8],0.55),wd,10,12),P(B.rod([27,-4,3.4],[27,-4,3.9],6.8,6.8),dk,8,6),P(B.rod([27,-4,12.2],[27,-4,12.7],6.8,6.8),dk,8,6)];
 [[-26,-8],[-21,-12],[-26,-14]].forEach(function(c,j){cm.push(P(sez([3.4,3,2.6],[c[0],c[1],2.6],0.3),wd,6,8));for(i=0;i<3;i++)cm.push(P(B.sphere(1.3,[c[0]-1.4+i*1.4,c[1],5.6]),(i+j)%3?red:R('#ffd23a'),5,5))});o.lm_cider=cm;
 // Apple Press: the Roadside Stand (a folding table at the end of the driveway, cash only)
 var rs=[P(sez([13,5.5,0.7],[0,0,8.4],0.3),R('#fff3dc'),10,10),P(sez([0.7,5,4],[-11,0,4],0.3),dk,4,6),P(sez([0.7,5,4],[11,0,4],0.3),dk,4,6),P(B.rod([-12,4,0],[-12,4,19],0.6,0.6),dk,4,6),P(B.rod([12,4,0],[12,4,19],0.6,0.6),dk,4,6),
  P(sez([12.5,0.6,3.2],[0,4,19],0.3),R('#ffd25a'),8,8),P(sez([10,0.7,1.2],[0,3.4,19],0.3),red,6,6)];
 [[-8,0],[-5,0],[-2,0],[-6.5,0],[-3.5,0],[-5,0]].forEach(function(c,j){rs.push(P(B.sphere(1.5,[c[0],c[1]+(j>2?-1:1),j>4?13:(j>2?11.4:10.2)]),red,5,5))});for(i=0;i<4;i++)rs.push(P(se([1.8,1.8,2.2],[3+i*2.6,-1,11],0.7),R('#7a4a2a'),5,6));o.lm_stand=rs;
 // Pineapple Defense: the fruit stand, with two jealous penguins (nobody gets hurt)
 var fs=[P(sez([16,6,5],[0,0,5],0.25),wd,12,12),P(sez([16.5,6.5,0.7],[0,0,10.6],0.3),R('#fff3dc'),10,10)];for(i=-1;i<2;i+=2)for(q=-1;q<2;q+=2)fs.push(P(B.rod([i*15,q*5,10],[i*15,q*5,19],0.55,0.55),R('#f4f0e8'),4,6));
 for(i=0;i<7;i++)fs.push(P(sez([2.4,7.2,0.9],[-14.4+i*4.8,0,19.6],0.3),i%2?wh:R('#e24a3a'),6,8));
 [[-9,-1],[-3,1],[3,-1],[9,1]].forEach(function(c){fs.push(P(se([2.2,2.2,2.9],[c[0],c[1],14.2],0.85),R('#f5b82e'),8,8));for(q=0;q<4;q++)fs.push(P(B.rod([c[0],c[1],16.6],[c[0]+Math.cos(q*1.57)*2,c[1]+Math.sin(q*1.57)*2,20],0.9,0.1),grn,4,4))});
 [[-24,-6],[22,-8]].forEach(function(c,j){var nv=R('#2a3a5a'),og=R('#ff9a2a');fs.push(P(se([3.7,3.3,5],[c[0],c[1],5.2],0.8),nv,8,10),P(se([2.7,1.2,3.9],[c[0],c[1]-2.5,4.8],0.8),wh,6,8),P(B.sphere(2.9,[c[0],c[1],11.4]),nv,8,10),P(se([2,0.9,1.7],[c[0],c[1]-2.2,11.2],0.8),wh,6,6),
  P(B.rod([c[0],c[1]-2.7,10.7],[c[0]+(j?-1.6:1.6),c[1]-4.9,10.5],0.95,0.1),og,5,5),P(B.sphere(0.45,[c[0]-0.95,c[1]-2.95,11.9]),ek,4,4),P(B.sphere(0.45,[c[0]+0.95,c[1]-2.95,11.9]),ek,4,4),
  P(se([1.4,1.8,0.5],[c[0]-1.7,c[1]-1.4,0.5],0.8),og,5,5),P(se([1.4,1.8,0.5],[c[0]+1.7,c[1]-1.4,0.5],0.8),og,5,5),P(B.capsule([c[0]-3.6,c[1],8],[c[0]-4.9,c[1]-0.4,3.6],0.8),nv,4,5),P(B.capsule([c[0]+3.6,c[1],8],[c[0]+4.9,c[1]-0.4,3.6],0.8),nv,4,5))});o.lm_fruit=fs;
 // Pineapple Defense: the Golden Pineapple on the Penguin Champions podium (the penguins want it back)
 var gd=R('#ffcf2a'),pr=[P(sez([16,9,3],[0,0,3],0.3),R('#f4f0e8'),10,10),P(sez([7,8,3],[0,0,9],0.3),R('#f4f0e8'),8,8),P(sez([7.6,8.6,0.6],[0,0,12.2],0.3),R('#3a6ad0'),8,8),P(sez([5,7,1.6],[-11,0,7.6],0.3),R('#c8d0dc'),6,6),P(sez([5,7,1.2],[11,0,6.6],0.3),R('#d89a5a'),6,6),
  P(se([4.6,4.6,6.4],[0,0,19],0.85),gd,12,12),P(sez([1,0.3,1.3],[0,-9.2,9],0.3),R('#2a3a5a'),4,4)];for(i=0;i<7;i++){var an=i/7*6.283;pr.push(P(B.rod([0,0,24],[Math.cos(an)*6,Math.sin(an)*6,32],1.5,0.2),i%2?grn:R('#7fdc6a'),4,4))}pr.push(P(B.rod([0,0,24],[0,0,35],1.6,0.2),grn,4,4));
 [[-3,-4,16],[3,-4,20],[0,-4.4,23],[-2,-4.2,13],[3,-3.6,14]].forEach(function(d){pr.push(P(B.sphere(0.9,d),R('#fff6b0'),4,4))});o.lm_roll=pr;
 // Fancy the Banana: rescued banana friends cheering on a dune
 var bf=[P(sez([27,12,2.4],[0,0,2.4],0.8),R('#f2d49a'),12,12)];[-18,-9,0,9,18].forEach(function(x,j){var h=j===2?2:0,z=4+h,yb=R(j===2?'#ffe14a':'#ffd23a');
  bf.push(P(B.capsule([x,0,z+1],[x+(j%2?1.4:-1.4),0,z+7],3),yb,8,8),P(B.capsule([x+(j%2?1.4:-1.4),0,z+7],[x+(j%2?0.6:-0.6),0,z+13],2.6),yb,8,8),P(B.sphere(1.1,[x+(j%2?0.6:-0.6),0,z+15]),R('#6a4a20'),5,5),
   P(B.capsule([x-2.4,-1,z+8],[x-5.6,-1.5,z+13],0.8),yb,4,5),P(B.capsule([x+2.4,-1,z+8],[x+5.6,-1.5,z+13],0.8),yb,4,5));eyes(bf,x+(j%2?1.2:-1.2),-2.6,z+9.2,0.55);smile(bf,x+(j%2?1.2:-1.2),-2.9,z+7.3,1.3,0.3)});
 bf.push(P(B.rod([24,4,4],[24,4,26],0.6,0.6),dk,4,6),P(sez([0.4,5,3],[24,8.4,23],0.4),R('#e22a40'),6,6));o.lm_bfriends=bf;
 // Fancy the Banana: the Candy Shop (stage one of his game), with a giant lollipop on the roof
 var cs=[P(sez([20,12,11],[0,0,11],0.2),R('#f7a0c4'),14,16),P(sez([21,13,1.4],[0,0,22.4],0.35),R('#fff3dc'),12,12),P(sez([5,0.6,7],[0,-12.2,7],0.25),R('#8a5ad6'),8,10),P(sez([5.6,0.6,4],[-12,-12.2,10],0.25),GL,6,8),P(sez([5.6,0.6,4],[12,-12.2,10],0.25),GL,6,8)];
 for(i=0;i<9;i++)cs.push(P(sez([2.3,3,0.7],[-18.4+i*4.6,-14,16],0.3),i%2?wh:R('#e24a3a'),6,6));cs.push(P(B.rod([10,2,23],[10,2,37],0.9,0.9),wh,5,8));for(i=0;i<3;i++)cs.push(P(se([7-i*2,1.3+i*0.1,7-i*2],[10,1.6-i*0.2,42],1),R(['#ff6fb4','#fff3dc','#5fd0b8'][i]),10,10));o.lm_candy=cs}
function lmkPlace(TR){if(!TR||TR.sub)return;var w={o:[[0.3,'lm_apple'],[0.66,'lm_cider'],[0.92,'lm_stand']],p:[[0.36,'lm_fruit'],[0.78,'lm_roll']],b:[[0.45,'lm_bfriends']],c:[[0.55,'lm_candy']]}[TR.th||''];if(!w)return;subPlace({sub:w})}

function subSpr(m){if(SUBS[m])return SUBS[m];var d=SUBDEF[m],o=SPHI;SPHI=0;try{SUBS[m]=sprite3(subParts()[m],d[0],d[1],d[2],d[3])}finally{SPHI=o}return SUBS[m]}
function subReg(){try{var p=subParts(),k;for(k in p)GLR.addMesh(k,p[k])}catch(e){}}
function subPlace(TR){if(!TR||!TR.sub)return;var want=TR.sub,k,i,j;for(k=0;k<want.length;k++){var w=want[k],ok=false,att,sd,off,ix=wrapI(Math.floor(w[0]*N)),rad=SUBDEF[w[1]][4]+RW+150;
 for(att=0;att<6&&!ok;att++){sd=att%2?-1:1;off=RW+150+Math.floor(att/2)*50+SUBDEF[w[1]][4]*0.5;var x=T.x[ix]+T.nx[ix]*sd*off,y=T.y[ix]+T.ny[ix]*sd*off,fine=1;
  for(j=0;j<N;j+=3)if(Math.hypot(x-T.x[j],y-T.y[j])<RW+150+SUBDEF[w[1]][4]*0.6){fine=0;break}
  if(!fine||riverDist(x,y)<SUBDEF[w[1]][4]+30)continue;
  for(j=0;j<k;j++)if(SUBP[j]&&Math.hypot(x-SUBP[j].x,y-SUBP[j].y)<SUBDEF[w[1]][4]+SUBDEF[want[j][1]][4]){fine=0;break}
  if(!fine)continue;ok=true;SUBP[k]={x:x,y:y};var rr=SUBDEF[w[1]][4];scen=scen.filter(function(o){return Math.hypot(o.x-x,o.y-y)>rr});scen.push({x:x,y:y,k:2,v:0,f:0,hm:w[1],sp:w[1],hs:SUBDEF[w[1]][5]})}
 if(!ok)SUBP[k]=null}}
var SUBP=[];

subReg();
})();

