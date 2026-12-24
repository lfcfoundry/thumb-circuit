// ---- v7.38 Round 11 hooks (THUMB-CIRCUIT-6.00-IDEAS Round 11 addendum; owner picked all five 11.12 1:34 PM Detroit) ----
// A. Almost There: the results card names the single closest goal (next level unlock, fan paint, or a car to buy) with a bar and "about N races".
var ALM={log:[]};
function almShow(xb,pl,earn){if(!opt.alm||!finished||demo)return;var A=save.alm=save.alm||{},e=function(k,v){A[k]=A[k]===undefined?v:A[k]*0.6+v*0.4};
 e('xp',xpGain);e('fans',fanGain);e('coins',earn||0);e('stk',STK.race.length);var best=null,c=function(o){o.est=Math.max(1,Math.ceil(o.rem/Math.max(1,o.per)));if(!best||o.est<best.est||(o.est===best.est&&o.frac>best.frac))best=o};
 if(lvl()<LVCAP){var ul=unlockList(lvl()+1),nd=xpNeed(lvl()),xp=save.xp||0;if(ul.length)c({kind:'level',label:'Level '+(lvl()+1)+': '+ul[0],rem:nd-xp,per:A.xp,frac:xp/nd})}
 var fn=save.fans||0;for(var i=0;i<LIV.length;i++)if(LIV[i][3]&&fn<LIV[i][3]){c({kind:'paint',label:LIV[i][0]+' paint',rem:LIV[i][3]-fn,per:A.fans,frac:fn/LIV[i][3]});break}if(opt.stk){var skn=stkNear(A.stk);if(skn)c(skn)}
 var w=wallet(),cb=null;for(var cr in PRICE)if(PRICE[cr]>w&&unlocked(cr)&&!owned(cr)&&(!cb||PRICE[cr]<PRICE[cb]))cb=cr;if(cb)c({kind:'car',label:GINFO[cb][0],rem:PRICE[cb]-w,per:A.coins,frac:w/PRICE[cb]});
 if(!best)return;ALM.cur=best;ALM.log.push({label:best.label,kind:best.kind,rem:Math.round(best.rem),per:Math.round(best.per),est:best.est,race:save.races||0});if(ALM.log.length>40)ALM.log.shift();
 var d=el('div','alm');d.appendChild(el('b','','ALMOST THERE'));var r=el('div','almr');r.appendChild(el('span','',best.label));var bi=el('i'),bu=el('u');bu.style.width=Math.round(Math.min(1,best.frac)*100)+'%';bi.appendChild(bu);r.appendChild(bi);d.appendChild(r);
 d.appendChild(el('small','',best.est<=1?'about 1 race':'about '+best.est+' races'));xb.appendChild(d);fxLog('almost-there','start','hud')}
// D. Rematch: a named rival who beat you by under 2 s turns "Race again" into "Rematch <rival>"; starting it marks that rival with a Grudge.
var RMT={name:'',n:0,last:''};
function rmtSet(pl){RMT.name='';if(!opt.rmt||!finished||tour>=0||demo||cupTot)return;var me=finishT,bst=null;for(var i=0;i<rivals.length;i++){var r=rivals[i];if(r.fin&&r.finT&&r.finT<me&&me-r.finT<2000&&r.pers&&r.pers.name&&(!bst||r.finT>bst.finT))bst=r}
 if(!bst)return;RMT.name=bst.pers.name;document.getElementById('rAgain').textContent='Rematch '+RMT.name;fxLog('rematch-offer','start','hud')}
function rmtGo(){if(!RMT.name)return;var n=RMT.name;RMT.name='';save.grudge=save.grudge||{};save.grudge[n]=Math.max(1,save.grudge[n]||0);RMT.n++;RMT.last=n;RMT.go=n;store();fxLog('rematch','start','hud')}
// C. Hunter Pay: a pass made from 3rd place or lower pays +2 coins, side-strip pop only. Nothing changes for the rival you pass.
var HUN={n:0,race:0,coins:0};
function hunPass(r){if(!opt.hun||demo||finished||count>0)return;var before=rank()+1;if(before<3)return;coins+=2;HUN.n++;HUN.race++;HUN.coins+=2;if(typeof bmpAbsorb==='function')bmpAbsorb(r);rwPop({lab:'HUNTED! +2',col:'#7fe06a',nm:'hunter-pay',big:2})}
// B. Wrapped Prize: each unlock shows as a wrapped box labeled with its kind; it glows, then opens in about 1.5 s (after the finish photo develops). Tap to open now. No odds: the item is fixed by level.
var WRP={n:0,list:[],skip:[]};
function wrpReset(){WRP.list.forEach(function(w){clearTimeout(w.to)});WRP.list=[]}
function wrpKinds(l){var o=[];for(var k in UNL)if(UNL[k]===l){var t=/^trk/.test(k)?'TRACK':(PRICE[k]!==undefined?'CAR':'DRIVER');if(o.indexOf(t)<0)o.push(t)}if(l===3||l===5)o.push('UPGRADE');return o.length?o:['SURPRISE']}
function wrpBox(xb,title,kinds,items,l){var d=el('div','lvup wrp');d.appendChild(el('b','',title));var bx=el('div','wbox');bx.appendChild(el('em','',kinds.join(' + ')));d.appendChild(bx);var sp=el('span','wtxt',items.length?'Unlocked: '+items.join(', ')+'.':'Rivals get a little faster.');d.appendChild(sp);xb.appendChild(d);
 var w={d:d,t0:performance.now(),done:0},delay=(phImg&&opt.phd?2600:300)+WRP.list.length*400+pdmRem();WRP.n++;fxLog('wrapped-prize','start','headline');
 var open=function(skip){if(w.done)return;w.done=1;clearTimeout(w.to);d.classList.add('open');if(skip)WRP.skip.push(Math.round(performance.now()-w.ts));fxLog('wrapped-prize','end','headline')};
 w.to=setTimeout(function(){d.classList.add('glow');w.ts=performance.now();w.to=setTimeout(function(){open(0)},1500)},delay);w.ts=performance.now();bx.addEventListener('click',function(){open(1)});WRP.list.push(w)}
// E. Good Stopping Point: after a town's cup (its duel) is won for the first time, a calm card says what opens next time (device clock only), with Done and Keep going (the default).
var GSP={n:0,done:0};
function gspShow(b,r){if(!opt.gsp||!r.first)return;var nx=r.sn.tw<5?TOWNS[r.sn.tw+1]:null,h=new Date().getHours(),when=(h>=20||h<5)?'Tomorrow':'Next time',d=el('div','lvup gsp');d.appendChild(el('b','','GOOD PLACE TO STOP'));
 d.appendChild(el('span','',nx?when+': the '+nx.n+' cup (3 races and a duel).':(r.sn.tw===5?'You finished the Road to the Big Top! A bonus chapter is open: the Suburbs.':'You finished the Suburbs chapter!')));var row=el('div','gspb'),bd=el('button','big alt','Done'),bk=el('button','big','Keep going');bd.type=bk.type='button';
 bd.addEventListener('click',function(){GSP.done=1;goTitle()});bk.addEventListener('click',function(){goTitle()});row.appendChild(bd);row.appendChild(bk);d.appendChild(row);b.appendChild(d);GSP.n++;fxLog('good-stopping-point','start','hud');setTimeout(function(){try{bk.focus()}catch(e){}},0)}
function r11Txt(){return 'almost there '+(opt.alm?(ALM.cur?ALM.cur.label+' ('+ALM.cur.est+')':'none'):'off')+', rematch '+(opt.rmt?RMT.n+(RMT.last?' ('+RMT.last+')':''):'off')+', hunter pay '+(opt.hun?HUN.race+' passes (+'+HUN.race*2+')':'off')+', wrapped prizes '+(opt.wrp?WRP.n:'off')+', stopping point '+(opt.gsp?GSP.n:'off')}
window.__tc.gspTry=function(tw){var h=document.getElementById('tourBox');h.textContent='';gspShow(h,{first:1,sn:{tw:tw|0}});openCard('results')};window.__tc.r11=function(){return {alm:ALM.cur||null,almLog:ALM.log.slice(),rmt:{name:RMT.name,n:RMT.n,last:RMT.last,btn:document.getElementById('rAgain').textContent},hun:{n:HUN.n,race:HUN.race},wrp:{n:WRP.n,skip:WRP.skip.slice()},gsp:GSP.n}};

// off the road and the thumb turns the car back toward it
function offMv(){var la=car.lat||0;if(Math.abs(la)<=rw(car.idx|0)+FS.nD)return false;var i=car.idx|0;return (car.vx*T.nx[i]+car.vy*T.ny[i])*(la>0?1:-1)<0}
function offTo(){var la=car.lat||0;if(Math.abs(la)<=rw(car.idx|0)||Math.abs(car.uS||0)<0.05)return false;var i=car.idx|0,q=Math.cos(car.th)*T.nx[i]+Math.sin(car.th)*T.ny[i];return car.uS*q*(la>0?1:-1)>0}

// ---- v7.40 Closing In (M37 spec; on by default and named by the owner in v7.42): a hidden meter adds up how much you close on the nearest rival
// ahead (checked once a second, gap at most gmax). Losing ground lowers it, never below 0; it resets when the car ahead changes or spins.
// At step units it pays +1 fan +1 coin, "CLOSING IN +1" in the side strip (shared 1.5 s pop budget), at least cd s apart, none before t0 s. Rivals are only read.
var cliK={carry:0,step:80,gmax:1000,cd:4,t0:10,gr:2,gmin:2},CLI={nc:0,m:0,tg:null,gap:0,acc:0,last:-99,n:0,rs:0,endT:0};
function cliReset(){CLI.m=0;CLI.tg=null;CLI.gap=0;CLI.acc=0;CLI.last=-99;CLI.n=0;CLI.rs=0;CLI.nc=0}
function cliStep(dt){if(!opt.cli||demo||finished||!rivals||st!=='run'||count>0)return;CLI.acc+=dt;if(CLI.acc<1)return;CLI.acc-=1;
 var tg=null,gp=1e9;for(var i=0;i<rivals.length;i++){var r=rivals[i];if(r.fin)continue;var g2=r.p-car.p;if(g2>0&&g2<gp){gp=g2;tg=r}}
 if(!tg||tg!==CLI.tg||tg.spin>0){var pass=!!(tg&&CLI.tg&&tg!==CLI.tg&&CLI.tg.p<car.p&&!(tg.spin>0));if(cliK.carry&&pass){CLI.nc++}else{if(CLI.m>0)CLI.rs++;CLI.m=0}CLI.tg=tg;CLI.gap=gp;return}
 if(gp<=cliK.gmax&&CLI.gap<=cliK.gmax){CLI.m=Math.max(0,CLI.m+(CLI.gap-gp))}CLI.gap=gp;
 var t=runTime/1000;if(CLI.m>=cliK.step&&t>=cliK.t0&&t-CLI.last>=cliK.cd){var gk=(cliK.gr>1&&grudgeOf(tg)>=(cliK.gmin||1))?cliK.gr:1;CLI.m=0;CLI.last=t;CLI.n++;coins+=gk;fanPts+=gk;crowd=Math.min(1,crowd+0.012);rwPop({lab:'CLOSING IN +'+gk,col:gk>1?'#ff6a5a':'#6fd4ff',nm:'closing',big:1})}}
function cliTxt(){return opt.cli?('pays '+CLI.n+', meter resets '+CLI.rs+(cliK.carry?', carried over '+CLI.nc:'')):'off'}
window.__tc.cli=function(){return {pays:CLI.n,resets:CLI.rs,carried:CLI.nc,meter:Math.round(CLI.m),gap:Math.round(CLI.gap),last:CLI.last}};window.__tc.cliK=cliK;

// ---- v7.44 Race Headline (Round 12 idea 82, switch opt.rhl): the results card's NEWS line is built from this race when something
// notable happened (rematch win, a pass on the final bend, a rival you flipped with a boost ram, a RAZOR! pass), naming that rival;
// otherwise it falls back to the random NEWS list. The race headline also leads the title ticker. Text only, nothing on the track.
var HDL={rm:'',lb:null,fl:null,rz:null,txt:'',ev:'',who:'',n:0,cnt:{rematch:0,lastbend:0,flip:0,razor:0,random:0}};
function hdlNew(){HDL.rm=RMT.go||'';RMT.go='';HDL.lb=null;HDL.fl=null;HDL.rz=null;HDL.txt='';HDL.ev='';HDL.who=''}
function hdlOk(r){return (opt.rhl||opt.stk)&&!demo&&!finished&&st==='run'&&r&&r.pers&&r.pers.name}
function hdlPass(r){if(!hdlOk(r))return;if(LAPS*L-car.p<0.2*L)HDL.lb=r}
function hdlRz(r){if(hdlOk(r))HDL.rz=r}
function hdlFl(r){if(hdlOk(r))HDL.fl=r}
var HDT={rematch:['{me} wins the rematch against {y}; {y} asks for best of three','Rematch goes to {me}; {y} blames the sun, the wind and the cones'],
 lastbend:['{me} passes {y} on the final bend; {y} demands a recount','{y} saw {me} coming on the last bend, says it was already too late'],
 flip:['{y} does a full somersault after meeting {me}; judges give it a 9','{me} sends {y} tumbling; {y} insists the landing was on purpose'],
 razor:['{me} squeezes past {y} by a whisker; {y} checks for paint scratches','RAZOR! {me} slips by {y} with no room to spare, {y} still blinking']};
function hdlBeat(r){return !r.fin||!r.finT||r.finT>finishT}
function hdlPick(){var me=pName(),ev='',y=null;
 if(HDL.rm){for(var i=0;i<rivals.length;i++){var q=rivals[i];if(q.pers&&q.pers.name===HDL.rm&&hdlBeat(q)){ev='rematch';y=q;break}}}
 if(!ev&&HDL.lb&&hdlBeat(HDL.lb)){ev='lastbend';y=HDL.lb}
 if(!ev&&HDL.fl){ev='flip';y=HDL.fl}
 if(!ev&&HDL.rz&&hdlBeat(HDL.rz)){ev='razor';y=HDL.rz}
 if(!ev)return {ev:'',who:'',txt:TKN[Math.floor(Math.random()*TKN.length)]};
 var L2=HDT[ev],t=L2[Math.floor(Math.random()*L2.length)];return {ev:ev,who:y.pers.name,txt:t.split('{me}').join(me).split('{y}').join(y.pers.name)}}
function hdlShow(pl){var e=document.getElementById('rhl');if(!e)return;e.className='rhl';e.textContent='';if(!opt.rhl||!finished||cupTot||demo)return;
 var o=hdlPick();HDL.txt=o.txt;HDL.ev=o.ev;HDL.who=o.who;HDL.n++;HDL.cnt[o.ev||'random']++;e.appendChild(el('b','','NEWS'));e.appendChild(el('span','',o.txt));e.className='rhl on'+(o.ev?' ev':'');fxLog('race-headline','start','results')}
window.__tc.hdl=function(){return {ev:HDL.ev,who:HDL.who,txt:HDL.txt,n:HDL.n,cnt:HDL.cnt,rm:HDL.rm,lb:HDL.lb?HDL.lb.pers.name:'',fl:HDL.fl?HDL.fl.pers.name:'',rz:HDL.rz?HDL.rz.pers.name:''}};

// ---- v7.45 Podium Pop (Round 12 idea 83, switch opt.pdm): when a race ends the top three pop onto a podium on the results card,
// 3rd, then 2nd, then 1st, 0.4 s apart, and each does a short pose. Finish 4th or lower and your own driver shrugs below it.
// It starts 0.8 s into the curtain opening so it is seen. Tap anywhere on the card to skip. The finish photo and the prize box wait for it: podium, then photo, then prize box.
var pdmK={gap:400,pose:600,only:3,lead:800},PDM={pose:'',lead:0,on:0,t0:0,dur:0,n:0,skip:0,log:[],to:[]};
function pdmRem(){return PDM.on?Math.max(0,PDM.dur-(performance.now()-PDM.t0)):0}
function pdmOrder(){var me={n:pName(),f:meFace(),me:1,t:finishT,p:car.p},rows=[me];rivals.forEach(function(r){rows.push({n:r.pers.name,f:r.pers.name.toLowerCase(),me:0,t:r.fin?r.finT:0,p:r.p})});
 var a=rows.filter(function(q){return q.t>0}).sort(function(x,y){return x.t-y.t}),b=rows.filter(function(q){return !q.t}).sort(function(x,y){return y.p-x.p});return a.concat(b)}
function pdmDone(skip){var E=document.getElementById('pdm');PDM.to.forEach(clearTimeout);PDM.to=[];if(!PDM.on)return;PDM.on=0;if(skip){PDM.skip++;PDM.log.push(['skip',Math.round(performance.now()-PDM.t0)])}
 if(E)E.classList.add('done');var w=document.querySelectorAll('.phd.pwait');for(var i=0;i<w.length;i++)w[i].classList.remove('pwait');fxLog('podium-pop','end','results')}
function pdmShow(pl){var E=document.getElementById('pdm');PDM.to.forEach(clearTimeout);PDM.to=[];PDM.on=0;if(!E)return;E.className='';E.textContent='';
 if(!opt.pdm||!finished||cupTot||demo||(pdmK.only&&pl>pdmK.only))return;var o=pdmOrder(),top=o.slice(0,3),cells=[],H=[0,46,32,22];
 [1,0,2].forEach(function(k){var q=top[k];if(!q)return;var c=el('div','pdc p'+(k+1)+(q.me?' me':''));if(q.me){var pz=pzCur();c.classList.add('pz-'+pz);PDM.pose=pz}c.appendChild(faceEl(q.f,k?36:44));c.appendChild(el('b','',q.n+(q.me?' (you)':'')));var blk=el('i','',String(k+1));blk.style.height=H[k+1]+'px';c.appendChild(blk);E.appendChild(c);cells[k]=c});
 var sh=null;if(pl>3){sh=el('div','pds');sh.appendChild(faceEl(meFace(),30));sh.appendChild(el('span','',pName()+' shrugs: P'+pl+' this time'));E.appendChild(sh)}
 E.className='on';PDM.on=1;PDM.n++;PDM.t0=performance.now();PDM.log=[['pose',PDM.pose]];var G=pdmK.gap,n=top.length,W=PDM.lead||0;PDM.dur=W+(n-1)*G+pdmK.pose+(sh?G:0);fxLog('podium-pop','start','results');
 for(var s=0;s<n;s++)(function(s){var k=n-1-s;PDM.to.push(setTimeout(function(){cells[k].classList.add('in');PDM.log.push(['p'+(k+1),Math.round(performance.now()-PDM.t0)]);PDM.to.push(setTimeout(function(){cells[k].classList.add('pose')},300))},W+s*G))})(s);
 if(sh)PDM.to.push(setTimeout(function(){sh.classList.add('in');PDM.log.push(['shrug',Math.round(performance.now()-PDM.t0)])},W+n*G));
 PDM.to.push(setTimeout(function(){pdmDone(false)},PDM.dur))}
(function(){var R=document.querySelector('section[data-c="results"]');if(R)R.addEventListener('pointerdown',function(){if(PDM.on)pdmDone(true)},true)})();
window.__tc.pdm=function(){return {pose:PDM.pose,on:PDM.on,n:PDM.n,skip:PDM.skip,dur:PDM.dur,log:PDM.log.slice(),order:pdmOrder().slice(0,4).map(function(q){return q.n}),cls:document.getElementById('pdm').className}};window.__tc.pdmK=pdmK;

// ---- v7.46 Sticker Book (Round 12 idea 84, switch opt.stk): a page of 8 stickers for each Road to the Big Top town. A race counts for
// the town it belongs to (the tour show you are on, or the first town that uses the track). Locked stickers show "?". Each sticker is
// awarded once (a bit in save.stk). A full page unlocks that town's sticker paint in the garage. Almost There can name "1 sticker to finish".
var gkK={v:0};window.__tc.gkK=gkK;
var STKD=[['WIN','Win a race','#e0a020'],['RAZOR!','RAZOR! pass','#e24a3a'],['FLIP','Flip a rival','#6a3fa8'],['LAST BEND','Pass on the final bend','#2fb8a6'],['REMATCH','Win a rematch','#ff5fa2'],['PHOTO','Save a finish photo','#4aa8f0'],['3 STARS','3 stars on a show','#ff8a2a'],['CHAMP','Beat the town duel','#2f7a4f']];
var STK={race:[],full:[],tw:-1,n:0,log:[]};
function stkSave(){if(!save.stk||save.stk.length!==TOWNS.length){var o=save.stk||[];save.stk=TOWNS.map(function(_,i){return o[i]|0})}return save.stk}
function stkTown(){if(tour>=0){var sn=tNode(tour);return sn?sn.tw:-1}for(var i=0;i<TOWNS.length;i++){var W=TOWNS[i];if(W.duel[0]===opt.trk)return i;for(var k=0;k<W.ev.length;k++)if(W.ev[k][0]===opt.trk)return i}return -1}
function stkCnt(tw){var m=stkSave()[tw]|0,n=0;for(var k=0;k<8;k++)if(m&(1<<k))n++;return n}
function stkFull(tw){return stkCnt(tw)>=8}
function stkGive(tw,k){if(!opt.stk||tw<0||demo)return 0;var s=stkSave();if(s[tw]&(1<<k))return 0;s[tw]|=(1<<k);STK.n++;STK.log.push([tw,k]);var f=stkFull(tw);if(f)STK.full.push(tw);store();fxLog('sticker','start','results');return f?2:1}
function stkEval(pl){STK.race=[];STK.full=[];STK.tw=-1;if(!opt.stk||!finished||cupTot||demo)return;var tw=stkTown();STK.tw=tw;if(tw<0)return;
 var ks=[];if(pl===1)ks.push(0);if(HDL.rz&&hdlBeat(HDL.rz))ks.push(1);if(HDL.fl)ks.push(2);if(HDL.lb&&hdlBeat(HDL.lb))ks.push(3);
 if(HDL.rm){for(var i=0;i<rivals.length;i++){var q=rivals[i];if(q.pers&&q.pers.name===HDL.rm&&hdlBeat(q)){ks.push(4);break}}}
 if(tourRes&&tourRes.sn){if(!tourRes.sn.duel&&tourRes.stars>=3)ks.push(6);if(tourRes.sn.duel&&tourRes.won)ks.push(7)}
 ks.forEach(function(k){if(stkGive(tw,k))STK.race.push(k)})}
function stkIco(k,on,px){var s=el('div','stk'+(on?'':' off')),i=el('i','',on?STKD[k][0]:'?');if(on){i.style.background=STKD[k][2];if(STKD[k][0].length>5)i.style.fontSize=(STKD[k][0].length>6?7.5:8.5)+'px'}if(px){i.style.width=i.style.height=px+'px'}s.appendChild(i);s.appendChild(el('span','',on?STKD[k][1]:'???'));return s}
function stkBox(xb){if(!opt.stk||STK.tw<0)return;var tw=STK.tw,nm=TOWNS[tw].n;STK.full.forEach(function(t){var L=LIV.filter(function(q){return q[4]===t})[0];if(opt.wrp){wrpBox(xb,'STICKER PAGE DONE!  '+TOWNS[t].n,['PAINT'],[L?L[0]:'a paint'],0)}else{var d=el('div','lvup');d.appendChild(el('b','','STICKER PAGE DONE!  '+TOWNS[t].n));d.appendChild(el('span','','New in the garage: '+(L?L[0]:'a paint')+'.'));xb.appendChild(d)}});
 if(!STK.race.length)return;var d=el('div','lvup stkr');d.appendChild(el('b','',(STK.race.length>1?STK.race.length+' NEW STICKERS':'NEW STICKER')+'  '+nm+' page '+stkCnt(tw)+' of 8'));var r=el('div','stkrow');STK.race.forEach(function(k){r.appendChild(stkIco(k,1,40))});d.appendChild(r);xb.appendChild(d)}
function stkPhoto(){if(!opt.stk||STK.tw<0)return;var g2=stkGive(STK.tw,5);if(!g2)return;var xb=document.getElementById('xpBox'),d=el('div','lvup stkr');d.appendChild(el('b','','NEW STICKER  '+TOWNS[STK.tw].n+' page '+stkCnt(STK.tw)+' of 8'));var r=el('div','stkrow');r.appendChild(stkIco(5,1,40));d.appendChild(r);if(g2===2){var L=LIV.filter(function(q){return q[4]===STK.tw})[0];d.appendChild(el('span','','Page done! New in the garage: '+(L?L[0]:'a paint')+'.'))}var ph=document.querySelector('.phd');if(ph&&ph.parentNode)ph.parentNode.insertBefore(d,ph.nextSibling);else xb.appendChild(d)}
function stkNear(per){var best=null;for(var t=0;t<TOWNS.length;t++){var m=8-stkCnt(t);if(m>0&&m<=2&&(!best||m<best.rem))best={kind:'sticker',label:(m===1?'1 sticker':m+' stickers')+' to finish the '+TOWNS[t].n+' page',rem:m,per:Math.max(0.5,per||0),frac:(8-m)/8}}return best}
function stkLocks(){var b=document.querySelectorAll('.lv[data-s]');for(var i=0;i<b.length;i++){var t=+b[i].getAttribute('data-s'),lk=!stkFull(t);b[i].classList.toggle('lock',lk);b[i].lastChild.textContent=lk?TOWNS[t].n+' stickers '+stkCnt(t)+'/8':b[i].getAttribute('data-n')}}
function stkBook(){var B=document.getElementById('stkBook');if(!B)return;B.textContent='';var tot=0;
 TOWNS.forEach(function(W,t){var m=stkSave()[t]|0,n=stkCnt(t);tot+=n;var p=el('div','stp'+(n>=8?' full':'')),hh=el('h2');hh.appendChild(el('span','',W.n));hh.appendChild(el('em','',n+' of 8'));p.appendChild(hh);var gr=el('div','stg');for(var k=0;k<8;k++)gr.appendChild(stkIco(k,m&(1<<k)));p.appendChild(gr);var L=LIV.filter(function(q){return q[4]===t})[0];p.appendChild(el('small','',n>=8?'Page done: '+L[0]+' paint is in the garage.':'Fill the page to win the '+L[0]+' paint.'));B.appendChild(p)});
 document.getElementById('stkSum').textContent=tot+' of '+(TOWNS.length*8)+' stickers. A race counts for its town on the Road to the Big Top.'}
window.__tc.stk=function(){return {pages:stkSave().slice(),counts:TOWNS.map(function(_,t){return stkCnt(t)}),race:STK.race.slice(),full:STK.full.slice(),tw:STK.tw,n:STK.n,log:STK.log.slice()}};

// ---- v7.48 graded side rubs (test switch opt.srb, off): a side contact (lateral gap over srbK.gap, closing speed under srbK.cs)
// is a RUB, not a BUMP: speed target x srbK.k for srbK.t s, a light nudge, a few sparks, no meter or crowd loss, no grudge.
// Rear-ends and hits from behind stay BUMPs. Knobs __tc.srbK; counts __tc.srb().
var srbK={gap:18,cs:60,k:0.9,t:0.15,push:20,gh:0.5,w:'PAINT SWAP!'},SRB={n:0,race:0,bump:0,gr:0,log:[]},rubT=0;
function srbHit(r,nx,ny,ht){var gl=Math.abs(car.lat-r.d),cs=Math.max(0,-(car.vx*nx+car.vy*ny));if(!(gl>srbK.gap&&cs<srbK.cs)){SRB.bump++;return false}
 if(rubT>0)return true;rubT=srbK.t;SRB.n++;SRB.race++;if(srbK.gh>0){var g0=Math.floor((r.rubG||0)+1e-6);r.rubG=(r.rubG||0)+srbK.gh;if(Math.floor(r.rubG+1e-6)>g0){grudgeAdd(r);SRB.gr++}}if(SRB.log.length<60)SRB.log.push([Math.round(gl*10)/10,Math.round(cs)]);car.vx+=nx*srbK.push;car.vy+=ny*srbK.push;r.v*=0.97;
 for(var q=0;q<8;q++)emit(ht.px,ht.py,(Math.random()-0.5)*140,(Math.random()-0.5)*140,0.35,q%2?2:6);vib(12);if(!demo)pops.push({x:car.x,y:car.y-10,t:0,im:txt(srbK.w,'#ffc08a')});return true}
window.__tc.srb=function(){return {n:SRB.n,race:SRB.race,bumps:SRB.bump,grudge:SRB.gr,log:SRB.log.slice(),rubT:rubT}};window.__tc.srbK=srbK;

// ---- v7.50 M35 Shake It Off (switch opt.rcs, on by owner card 11.12 9:42 PM Detroit): after a fence hit, a slide, a rival bump (after 5 s) or 0.4 s+ on grass, drive
// cleanly for 1.2 s within 5 s (no fence, no grass, not airborne, heading within 0.5 rad) and, if you are not 1st, earn +30% boost
// meter and +1 coin/fan with a "SHAKE IT OFF!" pop (shared pop budget). Cooldown 1 s. Tuned rules from the mechanics thread (156 races).
var rcsK={bmp:1,grs:0.4,t0:5,need:1.2,win:5,dur:0,kick:0,ang:0.5,back:1,mtr:0.3,coin:1,cd:1},RCS={on:0,t:0,age:0,n:0,arm:0,lap:0,cd:0,rw:0,nb:0,gt:0,log:[]};
function rcsArm(){if(!opt.rcs||demo||RCS.cd>0)return;if(rcsK.back&&rank()<=1)return;if(!RCS.on)RCS.arm++;RCS.on=1;RCS.t=0;RCS.age=0}
function rcsStep(dt){if(!opt.rcs||demo)return;if(RCS.cd>0)RCS.cd-=dt;var r=car.rcv>0;if(r&&!RCS.rw)rcsArm();RCS.rw=r;var tt=runTime/1000;
 if(rcsK.bmp&&nBumps>RCS.nb&&tt>rcsK.t0){RCS.why='b';rcsArm()}RCS.nb=nBumps;
 if(rcsK.grs){if(offOn)RCS.gt+=dt;else{if(RCS.gt>=rcsK.grs&&tt>rcsK.t0){RCS.why='g';rcsArm()}RCS.gt=0}}if(!RCS.on||st!=='run'||count>0||finished)return;RCS.age+=dt;
 var ok=offOn===0&&FS.gap>0.1&&car.air<=0&&Math.abs(wrapA(T.tg[car.idx|0]-car.th))<rcsK.ang&&!(car.rcv>0);RCS.t=ok?RCS.t+dt:0;
 if(RCS.t>=rcsK.need){RCS.on=0;RCS.n++;RCS.cd=rcsK.cd;RCS.log.push(Math.round(runTime/100)/10);if(rcsK.dur>0)boostT=Math.max(boostT,rcsK.dur);var m0=meter;if(rcsK.mtr)meter=Math.min(1,meter+rcsK.mtr);RCS.gain=meter-m0;
  if(rcsK.coin){coins+=rcsK.coin;fanPts+=rcsK.coin}if(rcsK.kick){car.vx+=Math.sin(car.th)*rcsK.kick;car.vy-=Math.cos(car.th)*rcsK.kick}if(!(opt.trm&&RCS.gain<0.02))rwPop({lab:'SHAKE IT OFF!',col:'#7cf08a',nm:'recovery',big:1});else RCS.quiet=(RCS.quiet||0)+1}
 else if(RCS.age>rcsK.win){RCS.on=0;RCS.lap++}}
function rcsReset(){RCS.on=0;RCS.t=0;RCS.age=0;RCS.n=0;RCS.arm=0;RCS.lap=0;RCS.cd=0;RCS.rw=0;RCS.nb=0;RCS.gt=0;RCS.log=[]}
window.__tc.rcsK=rcsK;window.__tc.rcs=function(){return {n:RCS.n,arm:RCS.arm,lapse:RCS.lap,log:RCS.log.slice()}};

// ---- v7.51 assist bend-entry speed help (test switch opt.abh, off): with Help steering on and the thumb lifted, the car eases off
// for the bend ahead, read from track curvature abhK.ahead samples ahead (max over +-abhK.w). Like the rivals' bend slowdown:
// target x (1 - abhK.c * clamp(kappa*220 - abhK.th, 0, abhK.cap)). Speed help only, no steering. Knobs __tc.abhK, counts __tc.abh().
var abhK={ahead:18,w:3,c:0.3,th:0.3,cap:1,mode:1,g:0.93,m:1,floor:0.5},ABH={t:0,n:0,on:0,min:1};
function abhK0(ni,dt){if(!opt.assist||touch.id>=0||finished)return ABH.on=0,1;var kap=0;for(var q=abhK.ahead-abhK.w;q<=abhK.ahead+abhK.w;q++)kap=Math.max(kap,Math.abs(T.cu[wrapI(ni+q)]));
 var s=1-abhK.c*clamp(kap*220-abhK.th,0,abhK.cap);if(s<1){if(!ABH.on)ABH.n++;ABH.on=1;ABH.t+=dt;ABH.min=Math.min(ABH.min,s)}else ABH.on=0;return s}
window.__tc.abhK=abhK;window.__tc.abh=function(){return {n:ABH.n,t:Math.round(ABH.t*10)/10,min:Math.round(ABH.min*100)/100}};

// v7.52 grip-limited mode (abhK.mode 1): with the thumb lifted, ease only when the car can't make the bend ahead: the steering it
// needs (kappa*Lw) exceeds tan(min(lock limit dMax(v), grip limit atan(GL*abhK.g*Lw/v^2)))*abhK.m. Then target = the highest speed that
// makes it (binary search, floor abhK.floor x target). Counts in __tc.abh().
function abhG(ni,target,GL,dt,Ss,Lw){var kap=0;for(var q=abhK.ahead-abhK.w;q<=abhK.ahead+abhK.w;q++)kap=Math.max(kap,Math.abs(T.cu[wrapI(ni+q)]));if(kap<=0){ABH.on=0;return target}
 var need=kap*Lw,ok=function(v){var dm=0.66*Ss/(1+0.9*v/(W*0.9)),dg=Math.atan(GL*abhK.g*Lw/Math.max(1,v*v));return Math.tan(Math.min(dm,dg))*abhK.m>=need};
 if(ok(target)){ABH.on=0;return target}var lo=0,hi=target;for(var it=0;it<14;it++){var mid=(lo+hi)/2;if(ok(mid))lo=mid;else hi=mid}var vOK=Math.max(lo,target*abhK.floor);
 if(!ABH.on)ABH.n++;ABH.on=1;ABH.t+=dt;ABH.min=Math.min(ABH.min,vOK/target);return vOK}

window.__tc.gpK=gpK;window.__tc.gp=function(){return {off:GP.off,got:GP.got,picks:PPK.got.slice()}};

window.__tc.WXK=WXK;window.__tc.wx=function(){return WX?Array.prototype.slice.call(WX):null};

window.__tc.scbK=scbK;window.__tc.scb=function(){return {n:SCB.n,mk:SCB.mk,log:SCB.log,gt:SCB.gt,m:SCB.m}};

window.__tc.trmK=trmK;window.__tc.rwc=function(){return RWC};

// ---- v7.58 Best Chase (M52, switch opt.bch) ----
var bchK={t0:12,win:10,cps:3,min:1,dt:0.25,px:330},BCH={s:[],acc:0,best:null};
function bchReset(){BCH.s.length=0;BCH.acc=0;BCH.best=null}
function bchT(t){var s=Math.max(0,Math.floor(t));return Math.floor(s/60)+':'+(s%60<10?'0':'')+(s%60)}
function bchStep(dt){if(!opt.bch||demo)return;BCH.acc+=dt;if(BCH.acc<bchK.dt)return;BCH.acc-=bchK.dt;var t=runTime/1000;if(t<bchK.t0)return;
 var ri=-1,gp=1e9;for(var i=0;i<rivals.length;i++){var d=rivals[i].p-car.p;if(d>0&&d<gp){gp=d;ri=i}}BCH.s.push([t,ri<0?-1:gp,ri])}
function bchFin(){var s=BCH.s,n=s.length,bd=0,bi=-1,bj=-1;for(var i=0;i<n;i++){if(s[i][2]<0)continue;for(var j=i+1;j<n&&s[j][0]-s[i][0]<=bchK.win+1e-6;j++){if(s[j][2]!==s[i][2])break;var dr=s[i][1]-s[j][1];if(dr>bd){bd=dr;bi=i;bj=j}}}
 if(bi<0)return;var x=Math.round(bd/bchK.px*10)/10;if(x<0.1)return;var c=Math.max(bchK.min,Math.round(x*bchK.cps));coins+=c;
 var nm=(rivals[s[bi][2]].pers||{}).name||'the car ahead';BCH.best={x:x,t:s[bi][0],t1:s[bj][0],nm:nm,c:c};
 bannerEl.children[1].textContent='BEST CHASE: you closed '+x.toFixed(1)+' s on '+nm+' ('+bchT(s[bi][0])+')  +'+c+' coins'}
window.__tc.bchK=bchK;window.__tc.bch=function(){return {best:BCH.best,n:BCH.s.length}};

window.__tc.trbK=trbK;window.__tc.trb=function(){return {bh:TRB.bh}};

window.__tc.trbF=trbF;

// v7.61 Sticker Slap: save.sks = 3 sticker kinds (0-7, -1 = empty) for the spots hood, left, right. A sticker is any kind you own on some town page.
// The stickers are small flat discs added to your own car's 3D parts, so the canvas bake, WebGL mesh and garage preview all show them. Spots are found
// per car from the model's top surface (flat, not glass, not lamps). Rivals never get them.
var skK={r:1.8,rim:0.5,flat:2.0},SKC={},SKN=['HOOD','LEFT','RIGHT'];
function skOwn(k){try{var s=stkSave();for(var t=0;t<s.length;t++)if(s[t]&(1<<k))return 1}catch(e){}return 0}
function skSl(){if(!opt.sks||!save.sks)return null;var a=[],any=0;for(var i=0;i<3;i++){var k=save.sks[i];k=(typeof k==='number'&&k>=0&&k<8&&skOwn(k))?k:-1;a.push(k);if(k>=0)any=1}return any?a:null}
function skKey(){var a;try{a=skSl()}catch(e){a=null}return a?'|s'+a.join('.'):''}
function skTxt(){var a=skSl();return opt.sks?(a?a.map(function(k,i){return SKN[i]+' '+(k>=0?STKD[k][0]:'-')}).join(', '):'on, none placed'):'off'}
function skSpots(kind){if(SKC[kind])return SKC[kind];var ps=ART2.models[kind]('#888888','#888888').slice(8),bad=[ART2.GLASS,ART2.LAMP,ART2.TAIL,ART2.TIRE,ART2.HUB],cell={},mn=1e9,mx=-1e9;
 ps.forEach(function(q){var ok=bad.indexOf(q.material)<0,i,j,t,c,key;for(i=0;i<=70;i++)for(j=0;j<90;j++){t=q.fn(i/70,j/90);key=Math.round(t[0])+','+Math.round(t[1]);c=cell[key];if(!c||t[2]>c.z)cell[key]={z:t[2],ok:ok};if(ok){if(t[1]<mn)mn=t[1];if(t[1]>mx)mx=t[1]}}});
 var R=skK.r+skK.rim,N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];
 function at(x,y){var X=Math.round(x),Y=Math.round(y),c=cell[X+','+Y];if(!c)for(var n=0;n<8&&!c;n++)c=cell[(X+N8[n][0])+','+(Y+N8[n][1])];return c&&c.ok?c.z:null}
 function ok(x,y){var z=at(x,y);if(z===null||z>zm*0.85)return null;var lo=z,hi=z,a,zz;for(a=0;a<8;a++){zz=at(x+Math.cos(a*0.7854)*R,y+Math.sin(a*0.7854)*R);if(zz===null)return null;if(zz<lo)lo=zz;if(zz>hi)hi=zz}return hi-lo<=skK.flat?hi:null}
 var sp=[null,null,null],y,x,z,yc=(mn+mx)/2,yt=yc+3,best=-1e9,zm=0;for(var kk in cell)if(cell[kk].ok&&cell[kk].z>zm)zm=cell[kk].z;
 for(y=mn+R+(yc-mn)*0.3;y<yc;y+=0.5){z=ok(0,y);if(z!==null){sp[0]=[0,y,z];break}}
 if(!sp[0])for(y=mn+R;y<=mx-R;y+=0.5){z=ok(0,y);if(z!==null){sp[0]=[0,y,z];break}}
 if(!sp[0]){skK.flat*=2;zm*=1.2;for(y=mn+R;y<=mx-R;y+=0.5){z=ok(0,y);if(z!==null){sp[0]=[0,y,z];break}}skK.flat/=2;zm/=1.2}
 for(x=1.5;x<=10;x+=0.5)for(y=mn+R;y<=mx-R;y+=0.5){var z1=ok(-x,y),z2=ok(x,y);if(z1===null||z2===null)continue;if(sp[0]&&Math.hypot(x,y-sp[0][1])<R*2)continue;var sc=-Math.abs(x-5)-0.25*Math.abs(y-yt);if(sc>best){best=sc;sp[1]=[-x,y,z1];sp[2]=[x,y,z2]}}
 if(!sp[1]){var c=[];for(y=mn+R;y<=mx-R;y+=0.5){z=ok(0,y);if(z!==null&&(!sp[0]||Math.abs(y-sp[0][1])>=R*2))c.push([Math.abs(y-yt),y,z])}c.sort(function(a,b){return a[0]-b[0]});var q1=c[0],q2=null;if(q1)for(var i=1;i<c.length;i++)if(Math.abs(c[i][1]-q1[1])>=R*2){q2=c[i];break}if(q1)sp[1]=[0,q1[1],q1[2]];if(q2)sp[2]=[0,q2[1],q2[2]]}
 return SKC[kind]=sp}
function skParts(kind,ps){var a=skSl();if(!a)return ps;var sp=skSpots(kind),o=ps.slice(),rim=ART2.ramp('#ffffff');for(var i=0;i<3;i++){var k=a[i],q=sp[i];if(k<0||!q)continue;o.push(ART2.P(ART2.se([skK.r+skK.rim,skK.r+skK.rim,0.5],[q[0],q[1],q[2]+0.1],0.8),rim,8,16));o.push(ART2.P(ART2.se([skK.r,skK.r,0.55],[q[0],q[1],q[2]+0.3],0.8),ART2.ramp(STKD[k][2]),8,16))}return o}
function mdlMe(kind,d){return skParts(kind,ART2.models[kind](d[0],d[1]))}
function skBake(kind,d){var ps=mdlMe(kind,d),out=[],K=opt.view?0.75:0;for(var i=0;i<NF;i++)out.push(ART2.bake(ps,-i/NF*Math.PI*2,K,72,72,1.5,36,K>0?44:36));return out}
var skSel=0;
function skUi(){var H=document.getElementById('skRow');if(!H)return;var sp=document.getElementById('skSpots'),pk=document.getElementById('skPick'),hn=document.getElementById('skHint');if(!opt.sks){H.hidden=true;return}H.hidden=false;sp.textContent='';pk.textContent='';var own=[],k;for(k=0;k<8;k++)if(skOwn(k))own.push(k);
 var cur=save.sks||[-1,-1,-1];
 for(var i=0;i<3;i++)(function(i){var b=el('button','skb'+(skSel===i?' on':''));b.type='button';var v=cur[i];b.appendChild(v>=0&&skOwn(v)?stkIco(v,1,30):(function(){var e=el('div','stk off'),n=el('i','','+');n.style.width=n.style.height='30px';e.appendChild(n);return e})());b.appendChild(el('em','',SKN[i]+(skSpots(garSel||opt.car)[i]?'':' (no spot)')));b.addEventListener('click',function(){skSel=i;skUi()});sp.appendChild(b)})(i);
 if(!own.length){hn.textContent='Win stickers in races (see Stickers on the title screen) and they can go on your car here.';return}
 hn.textContent='Tap a spot, then tap a sticker for '+SKN[skSel]+'. They show on your car in the next race.';
 var nb=el('button','skb');nb.type='button';var ne=el('div','stk off'),ni=el('i','','x');ni.style.width=ni.style.height='30px';ne.appendChild(ni);nb.appendChild(ne);nb.appendChild(el('em','','NONE'));nb.addEventListener('click',function(){skSet(skSel,-1)});pk.appendChild(nb);
 own.forEach(function(k){var b=el('button','skb'+(cur[skSel]===k?' on':''));b.type='button';b.appendChild(stkIco(k,1,30));b.addEventListener('click',function(){skSet(skSel,k)});pk.appendChild(b)})}
function skSet(i,k){if(!save.sks)save.sks=[-1,-1,-1];save.sks[i]=k;store();skUi();var gs=garSel||opt.car;if(!SPR.car[meKey(gs)])try{getCar(gs,1)}catch(e){}}
window.__tc.sks=function(){return {sl:skSl(),key:skKey(),spots:SKC}};window.__tc.skSet=skSet;window.__tc.skSpots=skSpots;window.__tc.skK=skK;

// v7.62 Pick Your Pose: save.pzs = the pose id your driver does on the Podium Pop (only when you finish top 3; rivals keep the by-place poses).
// Wave, Spin and Banana split are free. Jump opens with 1 full sticker page, Bounce with 2. "By place" is the old behavior and the default.
var PZL=[['auto','By place',0],['wave','Wave',0],['spin','Spin',0],['split','Banana split',0],['jump','Jump',1],['bounce','Bounce',2]];
function pzPages(){var n=0;try{for(var t=0;t<TOWNS.length;t++)if(stkFull(t))n++}catch(e){}return n}
function pzOpen(id){for(var i=0;i<PZL.length;i++)if(PZL[i][0]===id)return pzPages()>=PZL[i][2];return false}
function pzCur(){var id=save.pzs||'auto';return opt.pzs&&pzOpen(id)?id:'auto'}
function pzSet(id){if(!pzOpen(id))return;save.pzs=id;store();pzUi(1)}
function pzUi(play){var H=document.getElementById('pzRow');if(!H)return;if(!opt.pzs){H.hidden=true;return}H.hidden=false;var L=document.getElementById('pzList'),cur=pzCur();L.textContent='';
 PZL.forEach(function(p){var ok=pzOpen(p[0]),b=el('button','opt'+(cur===p[0]?' on':'')+(ok?'':' lock'),p[1]+(ok?'':' ('+p[2]+(p[2]>1?' full pages)':' full page)')));b.type='button';b.setAttribute('data-pz',p[0]);b.addEventListener('click',function(){pzSet(p[0])});L.appendChild(b)});
 var V=document.getElementById('pzView');V.textContent='';var f=faceEl(meFace(),40);V.appendChild(f);V.className='pzv'+(play?' go pz-'+(cur==='auto'?'p1':cur):'');if(play)setTimeout(function(){V.className='pzv'},700)}
window.__tc.pz=function(){return {cur:pzCur(),pages:pzPages(),save:save.pzs||'auto',last:PDM.pose}};window.__tc.pzSet=pzSet;

// v7.64 Turn-in flags: a flag stands on the OUTSIDE edge of each real bend, tifK.lead track points before the turn-in point. It flips green with an ON TIME pop when your
// steering in the bend's direction passes tifK.thr inside +-tifK.win s of passing it. Early or late just stays yellow. Counts only; nothing else in the game reads TIF.
var tifK={lead:4,win:0.15,thr:0.3,pk:1/350,k0:1/600,gap:12},TIF={trk:-2,fl:[],st:{},ap:-1,pd:0,e:-9,pf:null,n:0,ok:0,er:0,lt:0,log:[]},TIFS=null;
function tifReset(){TIF.st={};TIF.ap=-1;TIF.pd=0;TIF.e=-9;TIF.pf=null;TIF.n=0;TIF.ok=0;TIF.er=0;TIF.lt=0;TIF.log=[]}
function tifBuild(){if(TIF.trk===curTrk&&TIF.fl.length>=0&&TIF.nN===N)return;TIF.trk=curTrk;TIF.nN=N;TIF.fl=[];var i0=0,i,k;for(i=0;i<N;i++)if(Math.abs(T.cu[i])<tifK.k0){i0=i;break}
 var seg=null,last=-999;for(k=1;k<=N;k++){i=wrapI(i0+k);var c=T.cu[i],a=Math.abs(c),sg=c>0?1:-1;
  if(seg&&(a<tifK.k0||sg!==seg.sg)){if(seg.pk>tifK.pk){var fi=wrapI(seg.s-tifK.lead);if(Math.abs(fi-last)>tifK.gap){TIF.fl.push({i:fi,d:seg.sg,id:TIF.fl.length});last=fi}}seg=null}
  if(!seg&&a>=tifK.k0)seg={s:i,sg:sg,pk:a};if(seg&&a>seg.pk)seg.pk=a}
 if(seg&&seg.pk>tifK.pk)TIF.fl.push({i:wrapI(seg.s-tifK.lead),d:seg.sg,id:TIF.fl.length});
 TIF.fl.forEach(function(f){var o=(f.d>0?-1:1)*(rw(f.i)+10);f.x=T.x[f.i]+T.nx[f.i]*o;f.y=T.y[f.i]+T.ny[f.i]*o})}
function tifSpr(on){if(!TIFS){TIFS=[0,1].map(function(g2){var c=document.createElement('canvas');c.width=28;c.height=36;var x=c.getContext('2d');x.lineCap='round';x.strokeStyle='#2b3a55';x.lineWidth=2.5;x.beginPath();x.moveTo(8,32);x.lineTo(8,6);x.stroke();x.fillStyle=g2?'#6fd66a':'#ffd25a';x.beginPath();x.moveTo(8,6);x.lineTo(25,12);x.lineTo(8,19);x.closePath();x.fill();x.lineWidth=1.5;x.stroke();x.fillStyle='#2b3a55';x.beginPath();x.arc(8,32,2.4,0,6.3);x.fill();return c})}return TIFS[on?1:0]}
function tifStep(dt){if(!opt.tif||demo||st!=='run'||count>0||finished)return;tifBuild();var F=TIF.fl;if(!F.length)return;var ci=car.idx|0,b=-1,bd=1e9,j,d;
 for(j=0;j<F.length;j++){d=(F[j].i-ci+N)%N;if(d<bd){bd=d;b=j}}
 if(b!==TIF.ap){if(TIF.ap>=0&&TIF.pd<60&&(F[TIF.ap].i-ci+N)%N>N/2)TIF.pf={f:F[TIF.ap],t:tAll,e:TIF.e,on:TIF.ton,lp:car.lap|0};TIF.ap=b;TIF.e=-9;TIF.ton=0}
 TIF.pd=bd;var tn=(car.uS||0)*F[b].d>tifK.thr;if(tn&&!TIF.ton)TIF.e=tAll;TIF.ton=tn?1:0;
 var pf=TIF.pf;if(pf){if(!pf.td){var tp=(car.uS||0)*pf.f.d>tifK.thr;if(tp&&!pf.on)pf.e=tAll;pf.on=tp?1:0}
  if(tAll>=pf.t+tifK.win){var e=pf.e,r=Math.abs(e-pf.t)<=tifK.win?'ok':(e>-9&&e<pf.t?'er':'lt');TIF.n++;if(r==='ok'){TIF.ok++;TIF.st[pf.f.id]=pf.lp;pops.push({x:pf.f.x,y:pf.f.y-34,t:0,im:txt('ON TIME','#8fe07a'),big:0})}else if(r==='er')TIF.er++;else TIF.lt++;TIF.log.push([pf.f.id,r,e>-9?+(e-pf.t).toFixed(2):null]);if(TIF.log.length>40)TIF.log.shift();TIF.pf=null}}}
function tifMarks(ox,oy,vx0,vy0,vx1,vy1){if(!opt.tif||demo||st!=='run'||count>0||!TIF.fl.length)return;var F=TIF.fl,lp=car.lap|0;for(var j=0;j<F.length;j++){var f=F[j];if(f.x<vx0-40||f.x>vx1+40||f.y<vy0-60||f.y>vy1+40)continue;ctx.drawImage(tifSpr(TIF.st[f.id]===lp),Math.round(f.x+ox-8),Math.round(f.y+oy-32))}}
function tifTxt(){return opt.tif?'on, flags '+TIF.fl.length+', passed '+TIF.n+', on time '+TIF.ok+', early '+TIF.er+', late '+TIF.lt:'off'}
window.__tc.tif=function(){return {fl:TIF.fl.length,n:TIF.n,ok:TIF.ok,er:TIF.er,lt:TIF.lt,log:TIF.log.slice(),flags:TIF.fl.map(function(f){return [f.i,f.d]}),st:TIF.st}};window.__tc.tifK=tifK;window.__tc.tifBuild=tifBuild;

window.__tc.hudK=hudK;
var JIT={a:null,b:null,t:0,last:0,pl:0,pd:0,dl0:0};
function jitNew(){return {f:0,slow:0,max:0,lr:0,dr:0}}
var VDL=0;var RJ={t:0,p:[],s:[],a:[],b:[]};function rjStep(dt){if(demo||st!=='run'||count>0||finished)return;RJ.t+=dt;for(var i=0;i<rivals.length;i++){var r=rivals[i],dd=r.d-(RJ.p[i]===undefined?r.d:RJ.p[i]);RJ.p[i]=r.d;if(Math.abs(dd)>0.4){var sg=dd>0?1:-1;if(RJ.s[i]&&sg!==RJ.s[i]){RJ.b[i]=(RJ.b[i]||0)+1;if(RJ.t<8)RJ.a[i]=(RJ.a[i]||0)+1}RJ.s[i]=sg}}}
function jitReset(){RJ.t=0;RJ.p=[];RJ.s=[];RJ.a=[];RJ.b=[];VDL=0;JIT.a=jitNew();JIT.b=jitNew();JIT.t=0;JIT.last=0;JIT.pl=0;JIT.pd0=0;JIT.sl=0;JIT.sd=0}
function jitStep(dt){if(demo||st!=='run'||count>0||finished||!JIT.a)return;var n=performance.now(),w=JIT.last?n-JIT.last:0;JIT.last=n;JIT.t+=dt;var A=JIT.a,B=JIT.b,X=JIT.t<8?A:null,i;
 var lat=car.lat||0,dl=car.dl||0,dL=lat-JIT.pl,dD=dl-JIT.pd0;JIT.pl=lat;JIT.pd0=dl;
 var rl=0,rd=0;if(Math.abs(dL)>0.05){var sg=dL>0?1:-1;if(JIT.sl&&sg!==JIT.sl)rl=1;JIT.sl=sg}
 if(Math.abs(dD)>0.002){var sd=dD>0?1:-1;if(JIT.sd&&sd!==JIT.sd)rd=1;JIT.sd=sd}
 [A,B].forEach(function(Q,k){if(k===0&&JIT.t>=8)return;Q.f++;if(w>25)Q.slow++;if(w>Q.max)Q.max=w;Q.lr+=rl;Q.dr+=rd})}
function jitTxt(){var A=JIT.a,B=JIT.b;if(!A||!B||!B.f)return 'no race yet';function f(Q){return Q.f+' frames, '+Q.slow+' slow, slowest '+Math.round(Q.max)+' ms, sideways reversals '+Q.lr+', steering reversals '+Q.dr}return 'first 8 s: '+f(A)+' | whole race: '+f(B)+' | rival cars sideways reversals, first 8 s: '+rivals.map(function(r,i){return RJ.a[i]||0}).join('/')+', whole race: '+rivals.map(function(r,i){return RJ.b[i]||0}).join('/')+' | car '+opt.car+(demo?' (demo)':'')}
window.__tc.jit=function(){return {a:JIT.a,b:JIT.b}};

