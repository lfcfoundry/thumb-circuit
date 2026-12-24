// ---- Photo Develop (v7.14): the finish becomes an instant photo on the result card, Save photo keeps it (local file, no network) ----
var phReq=0,phImg=null,phN=0,phSaved=0;
function phTake(){phReq=0;try{var W0=300,H0=225,S=2,o=document.createElement('canvas');o.width=W0*S;o.height=H0*S;var g=o.getContext('2d');g.fillStyle='#6a8a4a';g.fillRect(0,0,o.width,o.height);
 var cx=carSX>0?carSX:innerWidth/2,cy=carSY>0?carSY:innerHeight/2;cx=Math.max(W0/2,Math.min(innerWidth-W0/2,cx));cy=Math.max(H0/2,Math.min(innerHeight-H0/2,cy-20));
 ['glc','cv','fxc'].forEach(function(id){var c=document.getElementById(id);if(!c||!c.width)return;var s=getComputedStyle(c);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return;var r=c.getBoundingClientRect();if(!r.width)return;var kx=c.width/r.width,ky=c.height/r.height;g.drawImage(c,(cx-W0/2-r.left)*kx,(cy-H0/2-r.top)*ky,W0*kx,H0*ky,0,0,o.width,o.height)});
 phImg=o.toDataURL('image/jpeg',0.86);phN++;fxLog('photo-develop','start','headline');if(!finished)fxLog('photo-develop','end','headline')}catch(e){phImg=null}}
function phShow(xb,pl,sec){var old=document.querySelectorAll('.phd');for(var q=0;q<old.length;q++)old[q].remove();if(!phImg||!opt.phd)return;var w=el('div','phd'),f=el('div','phf'),im=document.createElement('img');im.src=phImg;im.alt='Finish photo';f.appendChild(im);var tn=(TRACKS[opt.trk]&&TRACKS[opt.trk].n)||'';var dt=new Date();f.appendChild(el('b','',(cupTot?'Totaled':(pl===1?'Winner':'P'+pl))+'  '+tn));f.appendChild(el('small','',sec.toFixed(1)+' s  '+dt.toLocaleDateString('en-US')));w.appendChild(f);
 var a=document.createElement('a');a.className='big alt phs';a.textContent='Save photo';a.href=phImg;a.download='thumb-circuit-'+tn.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'.jpg';a.addEventListener('click',function(){phSaved++;stkPhoto()});w.appendChild(a);var sd=document.getElementById('stand');sd.parentNode.insertBefore(w,sd);if(PDM.on)w.classList.add('pwait');setTimeout(function(){fxLog('photo-develop','end','headline')},2600+pdmRem())}
window.__tc.ph=function(){return {n:phN,img:phImg?phImg.length:0,saved:phSaved,shown:!!document.querySelector('.phd')}};

// ---- effect test hooks for the effect-test kit (EFFECT-TEST-SPEC-2026.11.11.md) ----
var FXL=[],fxTS=1;function fxLog(n,ph,k){FXL.push({t:Math.round(runTime)/1000,name:n,phase:ph,kind:k});if(FXL.length>200)FXL.shift()}
window.__fx={log:FXL,state:function(){return {fov:Math.round(zmS*1000)/1000,blurStrength:Math.round(fpE*100)/100,timeScale:fp.t>0?Math.round((1-0.6*(fp.t>0.3?1:fp.t/0.3))*100)/100:(slowK()<1?0.38:1),headlineActive:fp.t>0?'focus-pull':(slowK()<1?'photo-finish':''),pullBack:Math.round(pullS*100)/100,spI:Math.round(spI*100)/100,streak:srkOn?1:0,ribbons:ribOn?1:0,wind:Math.round((car.wnd||0)*100)/100,beamStreak:Math.round(hlsK*100)/100,ribbonPts:RIB[0].length+RIB[1].length,streakFade:Math.round(srkF*100)/100,bloomAdd:Math.round((opt.spi?0.25*spI:(boostT>0?0.25:0))*100)/100,beamAdd:Math.round((opt.spi?0.3*spI:0)*100)/100,streakDraws:srkDC,railShown:railT>0?1:0,wrongWay:ww&&ww.on?1:0}},
 force:function(n){if(n==='flip'){fp.last=-99;fpGo(rivals[0]||car);return fp.t>0}if(n==='photo'){if(!opt.phd)return false;phTake();return !!phImg}return false}};

// ---- shared speed intensity spI + Streak Rush edge lines (v7.15; owner pick 11.11 11:22 PM: view widening plus edge lines) ----
var srkF=0,srkLast=-9,spI=0,spPk=0,srkN=0,srkOn=0,SRL=[],srkS=12345;function srkR(){srkS=(srkS*16807)%2147483647;return srkS/2147483647}/* own generator: keeps Math.random (and the seeded picture gate) untouched */
function spStep(dt){if(fp.t>0)return;if(srkOn&&(finished||st!=='run')){srkOn=0;fxLog('streak-rush','end','micro')}var sp=Math.hypot(car.vx,car.vy),go=st==='run'&&count<=0&&!demo,T0=go?clamp(sp/(W*1.1),0,1)*0.55+(boostT>0&&!finished?0.35:0)+(car.dft&&driftHold>0.4?0.1:0)+(car.lap>=LAPS&&!finished?0.08:0):0;T0=Math.min(1,T0);spI+=(T0-spI)*(1-Math.exp(-dt*(T0>spI?4:1.6)));if(opt.rs)spI=Math.min(spI,0.4);if(spI>spPk)spPk=spI;var on0=spI>(srkOn?0.4:0.46)&&opt.srk&&boostT>0&&!finished&&st==='run';if(on0)srkLast=tAll;var on=on0||(srkOn&&opt.srk&&!finished&&st==='run'&&tAll-srkLast<0.6);srkF+=((on?1:0)-srkF)*(1-Math.exp(-dt*(on?12:8)));if(srkF<0.01)srkF=0;if(on&&!srkOn){srkN++;fxLog('streak-rush','start','micro')}if(!on&&srkOn)fxLog('streak-rush','end','micro');srkOn=on}
var srkDC=0;function srkDraw(){if(!(srkF>0)||demo)return;if(opt.one&&hlsK>0.05)return;srkDC++;var a=Math.max(0.08,(spI-0.4)/0.6);var n=Math.round(10+14*a),i,cx=VW/2,cy=H/2,R=Math.hypot(cx,cy);while(SRL.length<24)SRL.push({th:srkR()*6.283,r:0.82+srkR()*0.18,v:0.9+srkR()*0.9,l:0.1+srkR()*0.1});
 var nt=typeof nightAmt==='function'?nightAmt():0;ctx.save();ctx.lineCap='round';var lc=nt>0.3?'#ffe6b0':'#ffffff';
 for(i=0;i<n;i++){var s=SRL[i];s.r+=s.v*0.016*(1+a);if(s.r>1.05){s.r=0.82+srkR()*0.04;s.th=srkR()*6.283;s.v=0.9+srkR()*0.9;s.l=0.1+srkR()*0.1}var c=Math.cos(s.th),q=Math.sin(s.th),ex=(Math.abs(c)*cx>Math.abs(q)*cy?cx/Math.abs(c):cy/Math.abs(q))/(OVS*zmS),r0=ex*s.r,r1=ex*Math.min(1.05,s.r+s.l);
  ctx.globalAlpha=srkF*Math.min(1,a*1.6)*0.8*Math.min(1,(s.r-0.82)/0.04);ctx.beginPath();ctx.moveTo(cx+c*r0,cy+q*r0);ctx.lineTo(cx+c*r1,cy+q*r1);ctx.strokeStyle='rgba(74,50,40,0.35)';ctx.lineWidth=4.5;ctx.stroke();ctx.strokeStyle=lc;ctx.lineWidth=2.4;ctx.stroke()}ctx.restore();ctx.globalAlpha=1}

window.__tc.naSet=function(k,v){if(NA0)NA0[k]=v;NA[k]=v;return NA[k]};/* reset() restores NA from the NA0 snapshot, so plain __tc.na writes are lost at race start */

// ---- Living Ribbons (v7.21; owner pick 11.12 5:19 AM: ribbons in the paint color): drifting rear wheels leave short glowing ribbons in your paint color, gone within about 1 s ----
var RIB=[[],[]],ribN=0,ribOn=0,RIBL=1.0;
function ribStep(){var on=opt.rib&&!demo&&st==='run'&&count<=0&&!finished&&car.dft&&!(car.air>0)&&Math.hypot(car.vx,car.vy)>40,i,k;
 if(on&&!ribOn){ribN++;fxLog('ribbons','start','micro')}if(!on&&ribOn)fxLog('ribbons','end','micro');ribOn=on;
 for(k=0;k<2;k++){var R=RIB[k];while(R.length&&tAll-R[0].t>RIBL)R.shift();if(on){var s=Math.sin(car.th),c=Math.cos(car.th),sd=k?1:-1,x=car.x-s*11+c*7*sd,y=car.y+c*11+s*7*sd,L0=R[R.length-1];if(!L0||Math.abs(L0.x-x)+Math.abs(L0.y-y)>2.5||tAll-L0.t>0.05)R.push({x:x,y:y,t:tAll,b:(!L0||tAll-L0.t>0.08)?1:0});if(R.length>90)R.shift()}}}
function ribDraw(g){if(!RIB[0].length&&!RIB[1].length)return;var col=opt.col||CARDEF[opt.car][0],k,i;g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=col;
 for(var pass=0;pass<2;pass++){g.lineWidth=pass?3.2:9;for(k=0;k<2;k++){var R=RIB[k];for(i=1;i<R.length;i++){var p=R[i],q=R[i-1];if(p.b)continue;var a=1-(tAll-p.t)/RIBL;if(a<=0)continue;g.globalAlpha=(pass?0.9:0.3)*a;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(p.x,p.y);g.stroke()}}}
 g.restore();g.globalAlpha=1}
window.__tc.rib=function(){return {n:ribN,on:ribOn,pts:RIB[0].length+RIB[1].length}};

// ---- night headlight streaks (v7.21; owner pick 11.12 5:20 AM: also add night headlight streaks): short horizontal flare on your headlights, night only, during a boost, rising and falling with spI ----
var hlsN=0,hlsOn=0,hlsK=0;
function hlsDraw(){var nt=nightAmt(),want=(opt.hls&&!demo&&st==='run'&&boostT>0&&!finished&&nt>0.3)?clamp((spI-0.6)/0.3,0,1)*Math.min(1,nt):0;hlsK+=(want-hlsK)*0.2;if(hlsK<0.01){hlsK=0;if(hlsOn){hlsOn=0;fxLog('beam-streaks','end','micro')}return}if(!hlsOn){hlsOn=1;hlsN++;fxLog('beam-streaks','start','micro')}
 var s=Math.sin(car.th),c=Math.cos(car.th),i,old=ctx.globalCompositeOperation;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(i=-1;i<2;i+=2){var x=car.x+s*21+c*i*5.5,y=car.y-c*21+s*i*5.5,L2=18+34*hlsK;
  ctx.globalAlpha=0.35*hlsK;ctx.strokeStyle='#ffd890';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-L2,y);ctx.lineTo(x+L2,y);ctx.stroke();
  ctx.globalAlpha=0.8*hlsK;ctx.strokeStyle='#fff6e0';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-L2*0.7,y);ctx.lineTo(x+L2*0.7,y);ctx.stroke()}
 ctx.restore();ctx.globalCompositeOperation=old;ctx.globalAlpha=1}

// ---- HUD: speedometer and boost merged into one dial (v7.22, HUD spec item 4): boost meter is the outer ring; BOOST label and bar removed ----
function dialRing(g,x,y,R){var a0=Math.PI*0.95,a1=Math.PI*2.05,rk=count<=0&&runTime<550&&!startUsed&&!demo,rdy=(meter>=BMIN()&&boostT<=0)||rk,f=boostT>0?1:clamp(meter,0,1),pu=rdy?0.5+0.5*Math.sin(tAll*9):0;
 g.lineCap='round';g.lineWidth=5;g.strokeStyle='#ecd9b4';g.beginPath();g.arc(x,y,R,a0,a1);g.stroke();
 if(rdy){g.save();g.globalAlpha=0.35+0.35*pu;g.lineWidth=9;g.strokeStyle=rk?'#7fe06a':'#ffb23a';g.beginPath();g.arc(x,y,R,a0,a0+(a1-a0)*f);g.stroke();g.restore()}
 g.lineWidth=5;g.strokeStyle=rk?'#3fae4a':(boostT>0?'#ff5a2a':(rdy?'#ff9a2a':'#d9a25a'));if(f>0.01){g.beginPath();g.arc(x,y,R,a0,a0+(a1-a0)*f);g.stroke()}
 var mk=a0+(a1-a0)*BMIN();g.lineWidth=1.5;g.strokeStyle='#4a3228';g.beginPath();g.moveTo(x+Math.cos(mk)*(R-4),y+Math.sin(mk)*(R-4));g.lineTo(x+Math.cos(mk)*(R+4),y+Math.sin(mk)*(R+4));g.stroke()}

// ---- graded close calls (v7.23): closer passes pay more; touch samples per move event (measures whether coalesced touch would help) ----
var GCC=[0,0,0],TS={ev:0,s:0};

var windN=0,windMax=0,windT=0;

// ---- Pit Picks (v7.32, #22; owner pick 11.12: slide to pick at each lap line): 3 perks show at the bottom as you start a new lap; your thumb's side of the screen picks one, locked in after 2 s. No tap, steering keeps working. The perk lasts that lap ----
var PPK={a:-1,t:0,sel:1,el:null,got:[],n:['BOOST x2','COINS x2','DRAFT x2','ALL x2'],d:['Boost bar fills twice as fast','Every coin counts double','Slipstream charges twice as fast','Boost, coins and draft all double'],pc:0,pm:0,g:0};var gpK={minR:3,force:0},GP={off:0,got:0};
function ppGo(){PPK.a=-1;if(!opt.ppk||demo||finished)return;if(!PPK.el){var e=document.createElement('div');e.id='ppk';e.innerHTML='<b>LAP '+'DONE: SLIDE TO PICK</b><div class="pc"></div><i><u></u></i>';var c=e.querySelector('.pc');for(var q=0;q<4;q++){var h=document.createElement('div');h.innerHTML=(q===3?'<em>GOLD PICK</em>':'')+'<b>'+PPK.n[q]+'</b><span>'+PPK.d[q]+' this lap</span>';c.appendChild(h)}document.body.appendChild(e);PPK.el=e}
 PPK.g=0;if(opt.gpk&&rank()>=gpK.minR){PPK.g=1;GP.off++}PPK.t=2;PPK.sel=1;PPK.el.firstChild.textContent='LAP '+(car.lap-1)+' DONE: SLIDE TO PICK';PPK.el.className='on'+(PPK.g?' g':'');fxLog('pit-picks','start','ui')}
function ppStep(){var dt=Math.min(0.1,tAll-(PPK.lt||tAll));PPK.lt=tAll;if(st!=='run'||demo){return}
 if(PPK.t>0){var nC=PPK.g?4:3;if(touch.id>=0)PPK.sel=Math.max(0,Math.min(nC-1,Math.floor(touch.x/innerWidth*nC)));else if(kL&&!kR)PPK.sel=0;else if(kR&&!kL)PPK.sel=nC-1;PPK.t-=dt;var ch=PPK.el.querySelectorAll('.pc div');for(var q=0;q<4;q++)ch[q].className=(q===3?'gd':'')+(q===PPK.sel?' s':'');PPK.el.querySelector('u').style.width=Math.round(Math.max(0,PPK.t)/2*100)+'%';
  if(PPK.t<=0||finished){PPK.t=0;PPK.el.className='';if(!finished){PPK.a=PPK.sel;if(PPK.g&&gpK.force)PPK.a=3;if(PPK.a===3)GP.got++;PPK.got.push(PPK.n[PPK.a]);showMsg(PPK.n[PPK.a]+' THIS LAP!');vib(15);fxLog('pit-picks','pick:'+PPK.n[PPK.a],'ui')}}}
 if(finished)PPK.a=-1;
 if((PPK.a===1||PPK.a===3)&&coins>PPK.pc){var ex=coins-PPK.pc;coins+=ex;pCn+=ex}PPK.pc=coins;
 if((PPK.a===0||PPK.a===3)&&meter>PPK.pm)meter=Math.min(1,meter+(meter-PPK.pm));PPK.pm=meter}
(function(){var s=document.createElement('style');s.textContent="#ppk{position:fixed;left:8px;right:8px;bottom:118px;z-index:4;display:none;pointer-events:none;text-align:center;font-family:inherit}#ppk.on{display:block;animation:bnin .35s cubic-bezier(.2,1.5,.4,1)}#ppk>b{display:block;color:#fff;font-size:17px;font-weight:900;letter-spacing:.5px;text-shadow:0 2px 0 #4a3a28,0 0 6px #4a3a28;margin-bottom:6px}#ppk .pc{display:flex;gap:6px}#ppk .pc div{flex:1;background:rgba(255,243,220,.93);border:2px solid #4a3a28;border-radius:12px;padding:6px 4px;color:#4a3a28;transition:transform .12s}#ppk .pc div.s{background:#ffd25a;border-width:4px;transform:scale(1.06)}#ppk .pc b{display:block;font-size:16px;font-weight:900}#ppk .pc span{display:block;font-size:11px;line-height:1.25;margin-top:2px}#ppk i{display:block;height:7px;margin:8px 24px 0;background:#fff3dc;border-radius:4px;overflow:hidden}#ppk u{display:block;height:100%;width:100%;background:#ff8a3a}#ppk .pc div.gd{display:none}#ppk.g .pc div.gd{display:block;background:linear-gradient(#fff3b0,#ffd84a);border-color:#8a5a10}#ppk.g .pc div.gd.s{background:linear-gradient(#ffe066,#ffb21a);box-shadow:0 0 10px 2px #ffd84a}#ppk .pc em{display:block;font-style:normal;font-size:9px;font-weight:900;letter-spacing:.5px;color:#8a5a10}#ppk.g .pc b{font-size:13px}#ppk.g .pc span{font-size:10px}#ppk.g .pc div{padding:5px 3px}";document.head.appendChild(s)})();

// ---- Coins fly to the counter (v7.33, HUD spec): coins earned any other way than a pickup (ram, close call, drift, air, smash, lap bonus, Pit Picks) now fly from the car to the coin counter too, up to 3 coins per gain ----
var CFL={c:0,n:0,lt:0};
function cflStep(){if(st!=='run'||demo||!opt.cfl||count>0){CFL.c=coins;return}var dc=coins-CFL.c;CFL.c=coins;if(dc<=0||finished)return;
 var fresh=0;for(var j=0;j<flies.length;j++)if(flies[j].t<0.05&&(flies[j].k===0||flies[j].k===3))fresh++;if(fresh)return;
 var hp=hudPos(els.coins),n=Math.min(3,dc),sx=car.x-cam.x+VW/2,sy=car.y-cam.y+H/2;for(var q=0;q<n;q++)flies.push({sx:sx+(q-(n-1)/2)*14,sy:sy-12,tx:hp[0],ty:hp[1],t:-0.07*q,k:0,el:els.coins});CFL.n++}

// ---- Grudge mark (v7.34, HUD spec): a rival holding a grudge against you shows a small red badge above it, one dot per bump it remembers (up to 6); at 3 or more it pulses (angry). Only for rivals within about 2 screens ----
var GRM={n:0};
function grmDraw(){GRM.n=0;if(!opt.grm||demo||st!=='run'||!rivals)return;for(var i=0;i<rivals.length;i++){var r=rivals[i],gv=grudgeOf(r);if(gv<=0||r.fin)continue;var dx=r.x-car.x,dy=r.y-car.y;if(dx*dx+dy*dy>520*520)continue;GRM.n++;
 var an=gv>=3,s=1.25*(an?1+0.12*Math.sin(tAll*9):1),x=r.x,y=r.y-50,k,n=Math.min(6,gv);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle='rgba(40,20,16,.35)';ctx.beginPath();ctx.ellipse(1,2,12,9.5,0,0,6.2832);ctx.fill();
 ctx.fillStyle=an?'#e8402a':'#ff7a5a';ctx.strokeStyle='#4a3a28';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(11,8);ctx.lineTo(-11,8);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#fff8ec';ctx.fillRect(-1.3,-4.5,2.6,7);ctx.fillRect(-1.3,4,2.6,2.4);
 for(k=0;k<n;k++){ctx.beginPath();ctx.arc((k-(n-1)/2)*5,14,1.9,0,6.2832);ctx.fillStyle=an?'#e8402a':'#ff7a5a';ctx.fill();ctx.lineWidth=1;ctx.stroke()}
 ctx.restore()}}

// ---- v7.36 fence test options (FENCE-SCENE note 2026.11.12), all off by default ----
// fpo peel-off: after 0.25 s pinned in a scrape, turn the heading up to 4 deg away from the fence (20 deg/s). Acts only while touching the fence.
// fss SAVE! on scrapes: thumb steers away within 0.6 s of the scrape and the car leaves the fence: SAVE!, half the lost speed back.
// svr SAVE! during recovery (assist off): see fhStep.
var FS={nD:30,bw:0.5,nb:0,ns:0,pv:0,pa:0.07,pw:0.25,cd:0,hit:0,pin:0,gap:9,nx:0,ny:0,k:1,sp:0,sc:null,n:0,pk:0,nr:0};
function fsStep(dt){var h=FS.hit,c=car;FS.hit=0;if(FS.cd>0)FS.cd-=dt;if(h){FS.pin+=dt;FS.gap=0}else{FS.gap+=dt;if(FS.gap>0.1)FS.pin=0}
 if(demo)return;var Nx=FS.nx,Ny=FS.ny;
 if(h&&opt.fpo&&FS.pin>FS.pw&&FS.k<=0.5&&c.air<=0){var hn=Math.sin(c.th)*Nx-Math.cos(c.th)*Ny,aw=-Math.asin(clamp(hn,-1,1));if(aw<FS.pa){var dh=Math.cos(c.th)*Nx+Math.sin(c.th)*Ny,s1=Math.min(FS.pa-aw,0.35*dt);var sg1=-(dh>0?1:-1)*s1;c.th=wrapA(c.th+sg1);if(FS.pv){var cs=Math.cos(sg1),sn=Math.sin(sg1),vx=c.vx,vy=c.vy;c.vx=vx*cs-vy*sn;c.vy=vx*sn+vy*cs}}if(FS.pv){var vn=c.vx*Nx+c.vy*Ny,vs=Math.hypot(c.vx,c.vy)||1;if(vn>-vs*Math.sin(FS.pa)){var dv=vn+vs*Math.sin(FS.pa);c.vx-=Nx*dv;c.vy-=Ny*dv}}FS.pk+=dt}
 if(h&&opt.fss&&!fh&&!FS.sc&&FS.k<=0.5)FS.sc={t:0,pre:FS.sp,min:FS.sp,th:0,nx:Nx,ny:Ny};
 var s=FS.sc;if(!s)return;if(!opt.fss||fh){FS.sc=null;return}s.t+=dt;var sp=Math.hypot(c.vx,c.vy);s.min=Math.min(s.min,sp);
 var dh2=Math.cos(c.th)*s.nx+Math.sin(c.th)*s.ny,u=c.uS||0;if(s.t<=0.6&&Math.abs(u)>0.2&&((u>0)!==(dh2>0)))s.th=1;
 if(FS.gap>0.15){if(s.th&&s.min<s.pre*0.97&&FS.cd<=0){FS.cd=2;var nsp=Math.min(s.pre,sp+0.5*(s.pre-s.min)),q=nsp/Math.max(1,sp);c.vx*=q;c.vy*=q;FS.n++;nSave++;showMsg('SAVE!');vib(15);pops.push({x:c.x,y:c.y-48,t:0,im:txt('SAVE!','#7fe06a'),big:1});fxLog('scrape-save','reward','reward')}FS.sc=null;return}
 if(s.t>2)FS.sc=null}
window.__tc.fs=FS;

// ---- v7.36 Bump Flags (M33 spec, test switch opt.bmp, off by default): hold your nose level with a rival's rear wheels, within one car width
// sideways, for 0.5 s of game time: +2 fans +1 coin and a BUMP! flag in the side strip. Once per rival per lap. A rival that passed you in the
// last 5 s pays double (PAYBACK!). At most one flag per 1.5 s, keeping the biggest. Reads rivals only, never writes them.
// Hunter Pay (not built yet) calls bmpAbsorb(r) when it pays a pass: a bump on that rival in the last 1.5 s is then dropped from its pay.
var BMP={hT:0.3,rk:1.5,pb0:8,n:0,pb:0,drop:0,hold:[],lap:[],pbT:[],last:[],q:null,qT:0,popT:-9,clk:0,endT:0,endN:''};
function bmpReset(){BMP.n=0;BMP.pb=0;BMP.drop=0;BMP.hold=[];BMP.lap=[];BMP.pbT=[];BMP.last=[];BMP.q=null;BMP.popT=-9;BMP.clk=0;BMP.endT=0}
function bmpPB(r){var i=rivals.indexOf(r);if(i>=0)BMP.pbT[i]=BMP.clk}
function bmpAbsorb(r){var i=rivals.indexOf(r),L=BMP.last[i];if(!L||BMP.clk-L.t>1.5||L.dropped)return 0;L.dropped=1;BMP.drop++;coins-=L.c;fanPts-=L.f;return L.c}
var trmK={on:1,small:13,gap:4};function bmpShow(q){railAdd(q.lab||(q.pay?'PAYBACK! +'+q.c:'BUMP FLAG +'+q.c),{__c:q.col||(q.pay?'#ffd84a':'#ff9a6a'),__s:(opt.trm&&trmK.on&&(q.big||1)<2)?trmK.small:0});BMP.popT=BMP.clk;BMP.endT=0.9;BMP.endN=q.nm||(q.pay?'payback':'bump');fxLog(BMP.endN,'start','reward')}
var RWC={call:0,shown:0,drop:0,by:{}};function rwPop(q){RWC.call++;RWC.by[q.nm]=(RWC.by[q.nm]||0)+1;if(opt.trm&&trmK.gap&&(q.big||1)<2){if(BMP.clk-(BMP.sm||-99)<trmK.gap){RWC.quiet=(RWC.quiet||0)+1;return}BMP.sm=BMP.clk}if(BMP.clk-BMP.popT>=1.5&&!BMP.q){bmpShow(q);RWC.shown++}else if(!BMP.q||q.big>BMP.q.big){if(BMP.q)RWC.drop++;BMP.q=q}else RWC.drop++}
function bmpStep(dt){BMP.clk+=dt;if(BMP.endT>0){BMP.endT-=dt;if(BMP.endT<=0)fxLog(BMP.endN,'end','reward')}
 if(BMP.q&&BMP.clk-BMP.popT>=1.5){bmpShow(BMP.q);BMP.q=null;RWC.shown++}
 if(!opt.bmp||demo||!rivals||finished)return;var cl=CSH[opt.car]||[20,12.5],lap=car.lap|0;
 for(var i=0;i<rivals.length;i++){var r=rivals[i],rs=CSH[r.kind]||[20,12.5],rel=r.p-car.p,sd=Math.abs(car.lat-r.d);
  var ok=!(car.air>0)&&!(r.air>0)&&!(r.fin)&&rel<=cl[0]+0.6*rs[0]&&rel>=-(cl[0]+rs[0])*0.5&&sd<=(cl[1]+rs[1]+2*cl[1]*BMP.rk)&&BMP.lap[i]!==lap;
  if(!ok){BMP.hold[i]=0;continue}BMP.hold[i]=(BMP.hold[i]||0)+dt;if(BMP.hold[i]<BMP.hT)continue;
  BMP.hold[i]=0;BMP.lap[i]=lap;var pay=(runTime/1000>=BMP.pb0&&BMP.pbT[i]!==undefined&&BMP.clk-BMP.pbT[i]<=5)?1:0,c=pay?2:1,f=pay?4:2;
  coins+=c;fanPts+=f;crowd=Math.min(1,crowd+f*0.012);BMP.n++;if(pay)BMP.pb++;BMP.last[i]={t:BMP.clk,c:c,f:f};
  var q={pay:pay,c:c,big:c};if(BMP.clk-BMP.popT>=1.5&&!BMP.q)bmpShow(q);else if(!BMP.q||q.big>BMP.q.big)BMP.q=q}}
function bmpTxt(){return opt.bmp?('bumps '+BMP.n+', paybacks '+BMP.pb+', bumpsDropped '+BMP.drop):'off'}
window.__tc.bmp=function(){return {bumps:BMP.n,paybacks:BMP.pb,bumpsDropped:BMP.drop}};window.__tc.bmpAbsorb=bmpAbsorb;window.__tc.bmpK=BMP;

// ---- v7.37 Fancy's Pace Notes (M21; on by default from v7.43, switch in Settings): about 2 s before each corner a small chip under the speedometer
// shows the call as a picture: an arrow bent left or right by how sharp the corner is (gentle, medium, sharp, hairpin) and a dot if it tightens.
// First lap on a track with no notes yet: "pencil" (dashed gray); after one lap the notes are in "ink". Never over the road or the Boost button.
var PCN={el:null,on:0,cls:'',acc:0,sev:-1,dir:0,tt:0,n:0,calls:[],pen:1,cur:null};
function pcnReset(){PCN.on=0;PCN.cls='';PCN.acc=0;PCN.n=0;PCN.calls=[];PCN.cur=null;PCN.pen=!(save.pcn&&save.pcn[opt.trk]);if(PCN.el)PCN.el.className=''}
function pcnLap(){if(!opt.pcn||demo)return;save.pcn=save.pcn||{};if(!save.pcn[opt.trk]){save.pcn[opt.trk]=1;store()}PCN.pen=0}
// scan from 1.2 s to 2.6 s ahead for the first stretch with real curvature, then sum the whole corner's turn
function pcnLook(){var N=T.N||T.x.length,ds=T.ds||14,sp=Math.max(80,Math.hypot(car.vx,car.vy)),i0=car.idx|0,a=Math.round(sp*1.2/ds),b=Math.round(sp*2.6/ds),i,s=-1;
 for(i=a;i<=b;i++)if(Math.abs(T.cu[wrapI(i0+i)])*220>0.5){s=i;break}if(s<0)return null;
 var tot=0,h1=0,h2=0,m=0,e=s;for(i=s;i<s+Math.round(900/ds);i++){var c=T.cu[wrapI(i0+i)];if(Math.abs(c)*220<0.25&&i-s>3)break;tot+=c*ds;e=i}
 var L=e-s+1;for(i=s;i<=e;i++){var c2=Math.abs(T.cu[wrapI(i0+i)]);if(i-s<L/2)h1+=c2;else h2+=c2}
 var deg=Math.abs(tot)*57.3;if(deg<20)return null;return {deg:Math.round(deg),dir:tot>0?1:-1,sev:deg<45?0:(deg<80?1:(deg<130?2:3)),tight:(L>=6&&h2>h1*1.3)?1:0,at:s,id:wrapI(i0+s)}}
function pcnSvg(sev,dir,tight,pen){var A=[25,55,95,150][sev]*dir,rad=A/57.3,x0=17,y0=24,x1=17,y1=13,len=10,x2=x1+Math.sin(rad)*len,y2=y1-Math.cos(rad)*len,col=pen?'#8a7a68':'#4a3228',da=pen?' stroke-dasharray="3 2.5"':'';
 var ha=rad,hx=x2,hy=y2,l1=ha+2.5,l2=ha-2.5;var head='M'+(hx+Math.sin(l1)*5).toFixed(1)+' '+(hy-Math.cos(l1)*5).toFixed(1)+' L'+hx.toFixed(1)+' '+hy.toFixed(1)+' L'+(hx+Math.sin(l2)*5).toFixed(1)+' '+(hy-Math.cos(l2)*5).toFixed(1);
 return '<svg viewBox="0 0 34 28" width="34" height="28"><path d="M'+x0+' '+y0+' L'+x1+' '+y1+' Q'+(x1+Math.sin(rad/2)*4).toFixed(1)+' '+(y1-Math.cos(rad/2)*4).toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="3.4" stroke-linecap="round"'+da+'/><path d="'+head+'" fill="none" stroke="'+col+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+(tight?'<circle cx="'+(dir>0?29:5)+'" cy="6" r="3" fill="#e8503a" stroke="#4a3228" stroke-width="1"/>':'')+'</svg>'}
var PCNW=['GENTLE','MEDIUM','SHARP','HAIRPIN'];
function pcnStep(dt){if(!opt.pcn||demo||st!=='run'||finished){if(PCN.el&&PCN.el.className)PCN.el.className='';return}PCN.acc+=dt;if(PCN.acc<0.1)return;PCN.acc=0;
 if(!PCN.el){var e=document.createElement('div');e.id='pcn';e.style.cssText='position:fixed;right:8px;width:102px;box-sizing:border-box;height:34px;display:flex;align-items:center;gap:2px;padding:0 6px 0 2px;font:bold 10px ui-rounded,Verdana,sans-serif;color:#4a3228;background:#fff2cc;border:2px solid #c98d4a;border-radius:10px;z-index:3;pointer-events:none;opacity:0;transition:opacity .15s';document.body.appendChild(e);PCN.el=e;hfEls=null;var hl=document.getElementById('hlp');PCN.el.style.top=((hl?hl.getBoundingClientRect().bottom:326)+6)+'px'}
 var c=pcnLook();if(!c){PCN.el.style.opacity='0';PCN.cur=null;return}
 var key=c.sev+':'+c.dir+':'+c.tight+':'+(PCN.pen?1:0);if(!PCN.cur||PCN.cur.id!==c.id){var same=PCN.cur&&Math.min(wrapI(c.id-PCN.cur.id),wrapI(PCN.cur.id-c.id))<8&&PCN.cur.sev===c.sev;if(!same){PCN.n++;PCN.calls.push({sev:c.sev,dir:c.dir,deg:c.deg,tight:c.tight,at:+(runTime/1000).toFixed(1)});if(PCN.calls.length>60)PCN.calls.shift();fxLog('pace-note','start','hud')}PCN.cur=c}
 if(key!==PCN.cls){PCN.cls=key;PCN.el.innerHTML=pcnSvg(c.sev,c.dir,c.tight,PCN.pen)+'<span style="display:flex;flex-direction:column;line-height:1.05"><span style="color:'+(PCN.pen?'#8a7a68':'#4a3228')+'">'+PCNW[c.sev]+'</span><span style="font-size:8px;color:#8a5a2a">'+(c.dir>0?'RIGHT':'LEFT')+(c.tight?', TIGHTENS':'')+'</span></span>'}
 PCN.el.style.opacity='1'}
function pcnTxt(){return opt.pcn?('calls '+PCN.n+(PCN.pen?' (pencil lap)':'')):'off'}
window.__tc.pcn=function(){return {n:PCN.n,pen:PCN.pen,calls:PCN.calls.slice(),cur:PCN.cur,look:pcnLook()}};

