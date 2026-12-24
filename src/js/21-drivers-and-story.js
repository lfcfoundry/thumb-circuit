// ---- v7.73 Pick Your Driver (working title): your name and face, saved. ----
function stx(t){return String(t).split('{you}').join(pName())}
var PK={order:null,off:0,custom:'',face:'juno'};
function pName(){return save.pn||DRV[opt.drv].n}
function meFace(){return save.pf?'pf:'+save.pf:opt.drv}
function pkSkip(){try{return !!(navigator.webdriver||window.parent!==window||window.__gateRun||/[#&,](k=|nopick|test)/.test(location.hash))}catch(e){return true}}
function pkNeed(){return !save.pf&&!save.pks&&!pkSkip()}
function pkClean(s){return String(s||'').replace(/[^A-Za-z0-9 '.\-À-ÿ]/g,'').replace(/\s+/g,' ').replace(/^ /,'').replace(/ $/,'').slice(0,12)}
function pkClose(){var o=document.getElementById('pk');if(o&&o.parentNode)o.parentNode.removeChild(o)}
function pkPick(name,id,done){save.pn=name;save.pf=id;store();pkClose();if(opt.vib)vibRaw(20);try{bestLine()}catch(e){}if(done)done()}
function pkShow(done,change){pkClose();if(!PK.order){PK.order=PBK.map(function(p,i){return i});for(var i=PK.order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=PK.order[i];PK.order[i]=PK.order[j];PK.order[j]=t}}
 var o=el('div'),cd=el('div','pkc'),row=el('div','pkr'),k;o.id='pk';o.setAttribute('role','dialog');o.setAttribute('aria-label','Pick your driver');
 cd.appendChild(el('h2','','Who is racing?'));cd.appendChild(el('p','pkh','Tap a driver to race as them.'));
 for(k=0;k<3;k++)(function(p){var b=el('button','pkb');b.type='button';b.appendChild(pFaceEl(p.id,68));b.appendChild(el('span','',p.n));b.addEventListener('click',function(){pkPick(p.n,p.id,done)});row.appendChild(b)})(PBK[PK.order[(PK.off+k)%PBK.length]]);
 cd.appendChild(row);var more=el('button','pkm','Show 3 more');more.type='button';more.addEventListener('click',function(){PK.off=(PK.off+3)%PBK.length;pkShow(done,change)});cd.appendChild(more);
 cd.appendChild(el('p','pkh','Or type your own name and pick a face.'));
 var inp=el('input'),strip=el('div','pks'),go=el('button','pkg','Use my name');inp.type='text';inp.maxLength=12;inp.placeholder='Your name';inp.value=PK.custom;inp.setAttribute('aria-label','Your driver name');inp.setAttribute('autocomplete','off');go.type='button';
 function upd(){PK.custom=inp.value;go.disabled=!pkClean(inp.value);for(var i=0;i<strip.children.length;i++)strip.children[i].className='pkf'+(PBK[i].id===PK.face?' on':'')}
 PBK.forEach(function(p){var f=el('button','pkf');f.type='button';f.setAttribute('aria-label','Face '+p.n);f.appendChild(pFaceEl(p.id,40));f.addEventListener('click',function(){PK.face=p.id;upd()});strip.appendChild(f)});
 inp.addEventListener('input',upd);go.addEventListener('click',function(){var n=pkClean(inp.value);if(n)pkPick(n,PK.face,done)});
 cd.appendChild(inp);cd.appendChild(strip);cd.appendChild(go);
 if(change||save.races){var sk=el('button','pkm',change?'Cancel':'Keep '+DRV[opt.drv].n);sk.type='button';sk.addEventListener('click',function(){if(!change){save.pks=1;store()}pkClose();if(done)done()});cd.appendChild(sk)}
 o.appendChild(cd);document.body.appendChild(o);upd()}
window.__tc.pk={show:pkShow,name:pName,need:pkNeed,bank:PBK};


// ---- v7.75 story pass 2: Fancy portrait, first-day intro scene, duel win and lose lines, finale poster. ----
var DUELT=[
 {w:'Okay, okay. Rookie {you} is fast. The road out of Meadow is yours.',l:'Ha! Nobody leaves Meadow faster than me. Try again, {you}.'},
 {w:'Huh. You passed me, {you}. I blinked.',l:'No rush, {you}. The cider stand is not going anywhere.'},
 {w:'Fine, {you}! The star car went up to the candy hills. I may have waved.',l:'Ooh ooh! My beach, my rules, {you}.'},
 {w:'A scratch on MY mirror? Well driven, {you}.',l:'Told you, {you}. I never crash.'},
 {w:'The ice pass is open, {you}. The Big Top is straight ahead.',l:'The pass stays shut, {you}. Try again, banana.'},
 {w:'The star car is yours, {you}! Take the badge to Fancy.',l:'My car now, {you}! One more lap?'},{w:'Well driven, {you}! The key to the Suburbs is yours. Park it anywhere.',l:'The Suburbs rule, {you}. Come back after dinner and try again.'}];
function fancyCv(){if(fancyCv.c)return fancyCv.c;var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),K='#4a3228';g.lineJoin='round';g.lineCap='round';g.lineWidth=3.2;g.strokeStyle=K;
 g.save();g.beginPath();g.arc(64,64,61,0,7);g.clip();g.fillStyle='#d8f2e8';g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.4)';for(var ra=0;ra<10;ra++){g.beginPath();g.moveTo(64,70);g.arc(64,70,90,ra*0.6283+0.1,ra*0.6283+0.38);g.closePath();g.fill()}
 g.translate(64,70);g.rotate(-0.22);g.fillStyle='#ffd84a';g.beginPath();g.ellipse(0,0,34,52,0,0,7);g.fill();g.stroke();g.fillStyle='#6a4630';g.beginPath();g.rect(-6,-62,12,14);g.fill();g.stroke();g.fillStyle='#e8b830';g.beginPath();g.ellipse(0,50,9,5,0,0,7);g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-16,-14,5,16,0,0,7);g.fill();
 g.fillStyle='#e24a3a';g.beginPath();g.rect(-34,-19,68,21);g.fill();g.stroke();g.beginPath();g.moveTo(33,-9);g.lineTo(48,-22);g.lineTo(46,-6);g.closePath();g.fill();g.stroke();[[-11,-8],[11,-8]].forEach(function(p){g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],7.5,0,7);g.fill();g.stroke();g.fillStyle='#2a1e18';g.beginPath();g.arc(p[0]+1,p[1]+1,3.6,0,7);g.fill()});
 g.strokeStyle=K;g.lineWidth=3.2;
 g.fillStyle='rgba(240,104,104,.45)';g.beginPath();g.arc(-20,8,5,0,7);g.arc(20,8,5,0,7);g.fill();
 g.beginPath();g.moveTo(-9,12);g.quadraticCurveTo(0,24,9,12);g.stroke();
 g.fillStyle='#e24a3a';g.beginPath();g.rect(-27,27,54,11);g.fill();g.stroke();g.beginPath();g.moveTo(8,38);g.lineTo(22,38);g.lineTo(24,58);g.lineTo(12,54);g.closePath();g.fill();g.stroke();
 g.restore();g.beginPath();g.arc(64,64,61,0,7);g.lineWidth=4;g.strokeStyle=K;g.stroke();return fancyCv.c=c}
function fancyEl(px){var c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(fancyCv(),0,0);c.style.width=c.style.height=px+'px';c.className='face pface';return c}
function posterCv(){var c=document.createElement('canvas');c.width=360;c.height=480;var g=c.getContext('2d'),K='#4a3228',nm=pName(),i,F='800 28px "Bricolage Grotesque",sans-serif';g.textAlign='center';
 g.fillStyle='#fff3dc';g.fillRect(0,0,360,480);
 for(i=0;i<12;i++){g.fillStyle=i%2?'#fff3dc':'#e24a3a';g.fillRect(i*30,0,30,62);g.beginPath();g.arc(i*30+15,62,15,0,Math.PI);g.fill()}
 g.fillStyle=K;g.font='800 15px "Bricolage Grotesque",sans-serif';g.fillText('THE FRUIT CIRCUS PRESENTS',180,98);
 g.font='800 30px "Bricolage Grotesque",sans-serif';g.fillText('ROOKIE NO MORE',180,130);
 g.save();g.translate(180,250);for(i=0;i<16;i++){g.fillStyle=i%2?'#ffe28a':'#fff0b0';g.beginPath();g.moveTo(0,0);g.arc(0,0,108,i*0.3927,i*0.3927+0.3927);g.closePath();g.fill()}g.restore();
 g.save();g.shadowColor='rgba(74,50,40,.35)';g.shadowOffsetY=5;g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(180,250,88,0,7);g.fill();g.restore();
 g.drawImage(pFaceCv(save.pf||PBK[0].id),94,164,172,172);
 g.fillStyle='#e24a3a';g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.rect(30,352,300,56);g.fill();g.stroke();
 var fs=34;do{g.font='800 '+fs+'px "Bricolage Grotesque",sans-serif';fs-=2}while(g.measureText(nm).width>270&&fs>14);g.fillStyle='#fff';g.fillText(nm,180,392);
 g.fillStyle=K;g.font='800 15px "Bricolage Grotesque",sans-serif';g.fillText('Star of the Fruit Circus',180,432);
 g.font='700 13px "Bricolage Grotesque",sans-serif';g.fillText(String.fromCharCode(9733)+' '+tStars()+' of 72 stars on the Road to the Big Top',180,456);
 g.drawImage(fancyCv(),284,360,64,64);
 return c}
function posterEl(){var w=el('div','ptr'),c=posterCv(),a=el('a','big alt phs','Save poster');c.className='ptc';w.appendChild(c);try{a.href=c.toDataURL('image/png');a.download='thumb-circuit-star-poster.png'}catch(e){}w.appendChild(a);return w}
function introShow(){var o=el('div'),cd=el('div','pkc itc');o.id='pk';o.appendChild(cd);
 function ln(face,t){var d=el('div','itl');d.appendChild(face);d.appendChild(el('div','itb',stx(t)));return d}
 cd.appendChild(el('h2','','Chapter 1: First Day'));
 cd.appendChild(ln(fancyEl(52),'Welcome to the Fruit Circus, {you}! I am Fancy. You are our newest rookie.'));
 cd.appendChild(ln(fancyEl(52),'Bad news: Prince Chimp stole the star car, and he is laughing about it.'));
 cd.appendChild(ln(save.pf?pFaceEl(save.pf,52):faceEl(opt.drv,52),'Then I will race to get it back. Where do I start?'));
 cd.appendChild(ln(fancyEl(52),'Meadow. Win a star in each race to open the road. Ready?'));
 var b=el('button','pkg',"Let's go!");b.type='button';b.addEventListener('click',function(){pkClose();if(!pkSkip()&&scBit('tsc',0))setTimeout(function(){rivalIntro(0)},150)});cd.appendChild(b);document.body.appendChild(o)}
window.__tc.intro=introShow;window.__tc.poster=posterCv;
window.__tc.tourBoxT=function(r,f){tourRes=r;finished=f;tourBox()};


// ---- v7.76 story pass 3: rival intro scene per town, mid-chapter beat after race 2, epilogue. ----
var RIVI=[
 [['blaze','Hey, new face! I am Blaze, and nobody leaves Meadow faster than me.'],['m','I am {you}. I only need one ticket out of town.'],['f','Blaze guards the road. Win a star in each race and he has to race you for it.']],
 [['mellow','Oh, hello. Mellow. Apples? Cider? Nobody races before lunch.'],['m','Have you seen a shiny star car come through?'],['mellow','Maybe. Ask me after the race. Slowly.'],['f','He is faster than he looks, {you}.']],
 [['prince chimp','Bwahaha! A rookie in MY kingdom! I am Prince Chimp, and the star car is mine.'],['m','Where is the star car?'],['prince chimp','Beat me on my beach if you dare. You will not.'],['f','Careful, {you}. He loves to chat when he is winning.']],
 [['careful','Do not touch the paint. I am Careful, and I have never crashed.'],['m','Never? In the whole circus?'],['careful','Not once. The candy hills are slippery, so I am even more careful.'],['f','Stay clean, {you}. Gentle steering beats a hard shove.']],
 [['pineapple pete','Halt, banana! I am Pineapple Pete, keeper of the ice pass.'],['m','The Big Top is right behind you, Pete.'],['pineapple pete','Then you know how hard I will race. Show me you can keep it on the road.'],['f','You are not just a rookie anymore, {you}. Go show him.']],
 [['prince chimp','Well, well, the rookie made it. My star car, my Big Top, my rules.'],['m','It is the Fruit Circus car, Chimp. I am taking it home.'],['prince chimp','Three shows first. Then one last lap around the loop.'],['f','Everyone is watching, {you}. Have fun out there.']],
 [['mayor maple','Welcome to the Suburbs! I am Mayor Maple, and every street here is mine.'],['m','I am {you}. I heard the street races start at dusk.'],['mayor maple','They start when I say. Win a star in each race, and I will race you myself.'],['f','She looks friendly, {you}. She is not slow, though.']]];
var MIDB=[
 [['f','Two races down in Meadow, {you}! The crowd is starting to cheer your name.'],['m','I felt that last corner. Blaze is next, right?'],['f','Right. Win a star in the next race and he will race you for the road.']],
 [['f','Good drive in Orchard, {you}. The pickers are waving at you.'],['m','A farmer gave me an apple! I think it is a good luck apple.'],['f','Keep it. The cider stand is up next, and Mellow is waiting.']],
 [['f','Look at that beach, {you}. Prince Chimp keeps peeking at your lap times.'],['m','Is he nervous?'],['f','A little. He is also taking notes. Keep going.']],
 [['f','Sticky road, {you}, and you are still clean. Even Careful noticed.'],['m','I am not going to say I never crash.'],['f','Smart. Just keep the next lap smooth.']],
 [['f','The ice is shiny and so are you, {you}. Two races down at the pass.'],['m','My thumb is cold, but I feel great.'],['f','Pineapple Pete will not go easy. One more race, then the duel.']],
 [['f','Two shows done under the Big Top, {you}! Hear that crowd?'],['m','That crowd is loud. Is it all for me?'],['f','Some of it. One more show, then the final duel for the star car.']],
 [['f','Two evening races down, {you}! The whole street is on the porch watching.'],['m','Someone is waving a flag from a rooftop. Is that normal?'],['f','In the Suburbs, yes. The Mayor is next, so keep it clean.']]];
var EPIL=[['f','The star car is home, {you}, and the whole Fruit Circus is cheering.'],['m','I am still a little dizzy. This morning I was the newest rookie.'],['f','Tonight you are the star on the poster.'],['blaze','Okay, okay. I want a rematch. Slowly this time.'],['m','Tell Prince Chimp the banana stand is on me.'],['f','Ha! Same time tomorrow, {you}? There are always more stars to win.']];
function scFace(w,px){return w==='f'?fancyEl(px):w==='m'?(save.pf?pFaceEl(save.pf,px):faceEl(opt.drv,px)):faceEl(w,px)}
function scLines(L,host){L.forEach(function(p){var d=el('div','itl');d.appendChild(scFace(p[0],52));d.appendChild(el('div','itb',stx(p[1])));host.appendChild(d)})}
function scBit(k,tw){var b=1<<tw;if((save[k]|0)&b)return false;save[k]=(save[k]|0)|b;store();return true}
function podium(k){var m=medalOf(k);if(!m)return;var P=(save.pod&&save.pod[k])||{c:opt.car,p:m},S2=Math.min(3,window.devicePixelRatio||1),w=240,h=150,c=document.createElement('canvas'),g;c.width=w*S2;c.height=h*S2;c.style.width='100%';c.style.maxWidth=w+'px';c.style.borderRadius='12px';c.style.display='block';c.style.margin='0 auto 8px';g=c.getContext('2d');g.scale(S2,S2);
 var sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#8fd0f0');sk.addColorStop(1,'#fff1c4');g.fillStyle=sk;g.fillRect(0,0,w,h);
 var st=[[1,80,70,'#ffd84a'],[0,52,52,'#dfe3ea'],[2,52,36,'#e0a468']],i,pl=m;
 for(var ii=0;ii<3;ii++){i=[1,2,0][ii];var q=st[i],x=i===0?85:(i===1?15:155),pos=i===0?1:(i===1?2:3);var y=h-q[2]-6;g.fillStyle=q[3];g.strokeStyle='#4a3a28';g.lineWidth=3;g.fillRect(x,y,70,q[2]);g.strokeRect(x,y,70,q[2]);g.fillStyle='#4a3228';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText(String(pos),x+35,y+30);
  if(pos===pl){try{var im=carImg(P.c||opt.car,0,1);if(im)g.drawImage(im,x-1,y-62,72,72)}catch(e){}}}
 sceneShow('Podium: '+TRACKS[k].n,[['m',MEDN[pl]+' medal'+(save[BK[k]]?', best time '+save[BK[k]].toFixed(1)+' s':'')+(pl===1?'. Top of the podium!':'. Beat it to climb the podium.')]],'Back');var cd=document.querySelector('#pk .pkc');if(cd&&cd.children.length>1)cd.insertBefore(c,cd.children[1])}
function sceneShow(title,L,btn){var o=el('div'),cd=el('div','pkc itc');o.id='pk';o.appendChild(cd);cd.appendChild(el('h2','',title));scLines(L,cd);var b=el('button','pkg',btn||'Continue');b.type='button';b.addEventListener('click',function(){pkClose()});cd.appendChild(b);document.body.appendChild(o)}
function rivalIntro(tw){if(!RIVI[tw])return;scBit('tsc',tw);sceneShow(TOWNS[tw].n+': meet '+TOWNS[tw].duel[1],RIVI[tw],'To the start line!')}
function tscCheck(at){var tw=at>>2;if(at<28&&at%4===0&&tw>0&&!pkSkip()&&scBit('tsc',tw))setTimeout(function(){rivalIntro(tw)},250)}
function midEl(tw){var d=el('div','dqc itc');d.appendChild(el('b','','Halfway through '+TOWNS[tw].n));scLines(MIDB[tw],d);return d}
function midAuto(tw,b){if(!pkSkip()&&MIDB[tw]&&scBit('tsm',tw))b.appendChild(midEl(tw))}
function epiShow(){sceneShow('Epilogue: the new star',EPIL,'Take a bow')}
function epiAuto(){if(!pkSkip()&&!save.tsE){save.tsE=1;store();setTimeout(epiShow,900)}}
function epiBtn(){var b=el('button','big alt phs','Read the epilogue');b.type='button';b.addEventListener('click',epiShow);return b}
window.__tc.rival=rivalIntro;window.__tc.epi=epiShow;
window.__tc.mid=function(tw){sceneShow('Halfway through '+TOWNS[tw].n,MIDB[tw],'Keep going!')};
window.__tc.midBox=function(tw){window.__tc.tourBoxT({first:0,sn:{duel:0,i:tw*4+1,tw:tw,gt:'Collect coins',name:TOWNS[tw].n+' race 2'},stars:1,gain:1,goal:false,won:false,rew:'',pl:2},true);document.getElementById('tourBox').appendChild(midEl(tw));openCard('results')};
window.__tc.duel=function(tw,won){window.__tc.tourBoxT({first:!!won,sn:{duel:1,i:tw*4+3,tw:tw,who:TOWNS[tw].duel[1],name:TOWNS[tw].n+' duel'},stars:won?2:0,gain:won?2:0,goal:false,won:!!won,rew:'',pl:won?1:2},true);openCard('results')};


// ---- v7.77 story pass 4: Trophy Shelf (working title) and a Previously-on recap card. ----
var CUPC=['#e24a3a','#7fc24a','#ffb23a','#f27ab0','#5ab4e8','#8a5fd0','#2fb8a8'];
function cupCv(tw,got){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),K='#4a3228';g.lineJoin='round';g.lineWidth=3;g.strokeStyle=got?K:'#a89a8c';
 g.fillStyle=got?'#e8b830':'#d8d0c4';g.beginPath();g.rect(20,50,24,8);g.fill();g.stroke();g.beginPath();g.rect(28,40,8,10);g.fill();g.stroke();
 g.fillStyle=got?CUPC[tw]:'#e4ddd2';g.beginPath();g.moveTo(14,8);g.lineTo(50,8);g.quadraticCurveTo(50,38,32,40);g.quadraticCurveTo(14,38,14,8);g.closePath();g.fill();g.stroke();
 g.beginPath();g.arc(13,17,7,1.6,4.7);g.stroke();g.beginPath();g.arc(51,17,7,-1.6,1.5);g.stroke();
 if(got){g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(23,18,3,8,0,0,7);g.fill()}
 else{g.fillStyle='#a89a8c';g.font='800 20px sans-serif';g.textAlign='center';g.fillText('?',32,30)}
 return c}
var RFL=['Fastest toes in the Meadow. I eat a spicy pepper before every race, and yes, the scarf is lucky.','I race the way I nap: smooth and unbothered. A little cider helps.','Bananas make me fast. Ask anyone. Do not ask my lawyer.','I check the road twice before every corner. Twice is a lot of checking.','Pineapple is a fruit, a hat and a lifestyle.','Round two with the crown. I still do not share my bananas.','Voted best driver in the Suburbs three years running. I voted for me.'];
function rivalFile(tw){var S=tSave(),W=TOWNS[tw],st=S.st[tw*4+3]|0,ls=S.loss[tw]|0;sceneShow('Rival file: '+W.duel[1],[[W.duel[1].toLowerCase(),RFL[tw]||'See you on the road.'],['m','Beat in the '+W.n+' duel with '+st+' of 3 stars'+(ls?', after '+ls+' rematch'+(ls>1?'es':''):'')+'.'],['m',(S.bt&&S.bt[tw]>0)?'Your best duel time: '+S.bt[tw].toFixed(1)+' s. Race him again to beat it.':'No duel time on file yet. Race him again to set one.']],'Back to the shelf');var cd=document.querySelector('#pk .pkc'),rb=el('button','pkg','Race him again');rb.type='button';rb.style.marginTop='8px';rb.addEventListener('click',function(){pkClose();tourSel=tw*4+3;tourGo()});if(cd)cd.appendChild(rb)}
window.__tc.rfile=rivalFile;
function recordsShow(){var S=tSave(),o=el('div'),cd=el('div','pkc itc'),i,n=0,tot=0,b;o.id='pk';o.appendChild(cd);cd.appendChild(el('h2','','Rematch records'));
 var lst=el('div','rcl');cd.appendChild(lst);
 for(i=0;i<TOWNS.length;i++){(function(q){var st=S.st[q*4+3]|0,got=st>0,bt=(S.bt&&S.bt[q]>0)?S.bt[q]:0,r=el('div','rcr'+(got?' on':''));if(got){n++;tot+=st}
  var c=cupCv(q,got);c.style.width=c.style.height='34px';r.appendChild(c);
  var m=el('div','rcm');m.appendChild(el('b','',TOWNS[q].duel[1]+', '+TOWNS[q].n));m.appendChild(el('span','',got?(bt?'Best time '+bt.toFixed(1)+' s':'Race again to set a time')+'  '+'\u2605\u2605\u2605'.slice(0,st)+'\u2606\u2606\u2606'.slice(0,3-st):'Not beaten yet'));r.appendChild(m);
  if(got){var rb=el('button','pkg rcb','Race again');rb.type='button';rb.setAttribute('aria-label','Race '+TOWNS[q].duel[1]+' again');rb.addEventListener('click',function(){pkClose();tourSel=q*4+3;tourGo()});r.appendChild(rb)}
  lst.appendChild(r)})(i)}
 cd.appendChild(el('div','pkh',n?n+' of '+TOWNS.length+' rivals beaten, '+tot+' of '+(TOWNS.length*3)+' duel stars':'Beat a rival in a duel to start your records.'));
 b=el('button','pkg','Back to the shelf');b.type='button';b.addEventListener('click',function(){pkClose()});cd.appendChild(b);document.body.appendChild(o)}
window.__tc.records=recordsShow;
function shelfEl(){var S=tSave(),w=el('div','shf'),row=el('div','shr'),i,n=0;
 w.appendChild(el('b','','Trophy Shelf'));
 for(i=0;i<TOWNS.length;i++){var got=(S.st[i*4+3]||0)>0,s=el('div','shs'+(got?' on':''));if(got)n++;if(got){(function(q){s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label','Rival file: '+TOWNS[q].duel[1]);s.style.cursor='pointer';s.addEventListener('click',function(){rivalFile(q)});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();rivalFile(q)}})})(i)}var c=cupCv(i,got);c.style.width=c.style.height='30px';s.appendChild(c);s.appendChild(el('span','',got?TOWNS[i].duel[1].split(' ').pop():'?'));row.appendChild(s)}
 var star=el('div','shs'+(tAt()>=24?' on':'')),sc=cupCv(5,tAt()>=24);sc.style.width=sc.style.height='30px';star.appendChild(sc);star.appendChild(el('span','',tAt()>=24?'Star':'?'));row.appendChild(star);
 w.appendChild(row);var rb=el('div','shb'),m=save.tsm|0,j,k=0;for(j=0;j<TOWNS.length;j++){var on=!!(m&(1<<j)),r=el('i','shi'+(on?' on':''));if(on)k++;rb.appendChild(r)}
 rb.appendChild(el('span','',k+' of '+TOWNS.length+' story ribbons'));w.appendChild(rb);if(n){var rr=el('button','pkg rcg','Rematch records');rr.type='button';rr.addEventListener('click',recordsShow);w.appendChild(rr)}w.firstChild.textContent='Trophy Shelf: '+n+' of '+TOWNS.length+' rival cups'+(n?'  (tap a cup)':'');return w}
var recapDone=0;
function recapCheck(at,f){if(!f&&(recapDone||pkSkip()||at<1||at>=28||at%4===0))return;recapDone=1;var S=tSave(),tw=at>>2,pv=-1,i;for(i=0;i<TOWNS.length;i++)if((S.st[i*4+3]||0)>0)pv=i;
 var L=[['f','Previously on the Road to the Big Top: '+stx('{you}')+' has '+tStars()+' of 72 stars'+(at>=24?' and '+tStarsB()+' of 12 bonus stars':'')+'.']];
 if(pv>=0)L.push(['m','I beat '+TOWNS[pv].duel[1]+' in '+TOWNS[pv].n+'.']);else L.push(['m','I am still working on the first duel.']);
 L.push(['f','Now you are in '+TOWNS[tw].n+', race '+((at%4)+1)+(at%4===3?' (the duel against '+TOWNS[tw].duel[1]+')':'')+'. Ready?']);
 setTimeout(function(){sceneShow('Previously on...',L,'Back to the road')},250)}
window.__tc.prog=function(n){var S=tSave(),i;S.st=[];for(i=0;i<n;i++)S.st[i]=2;save.tsm=n>=28?127:n>=24?63:(1<<(n>>2))-1;store();tourCard()};
window.__tc.recap=function(){recapCheck(tAt(),1)};
window.__tc.shelf=function(){var h=document.getElementById('tourList');if(h)h.insertBefore(shelfEl(),h.firstChild)};

window.__tc.open=function(n){openCard(n)};
window.__tc.pface=pFaceCv;

