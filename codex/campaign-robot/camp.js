const {chromium}=require('playwright');
const K=JSON.parse(process.env.K||'{"nd":1,"of":0.4}'),MAXA=+(process.env.MAXA||8),FROM=+(process.env.FROM||0),TO=+(process.env.TO||28);
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const pg=await b.newPage({viewport:{width:800,height:450}});
await pg.addInitScript(k=>{window.__K=k},K);
const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('file://'+(process.env.TCW||'/tmp/tcw')+'/index.html');
await pg.waitForFunction(()=>window.__tc&&window.__tc.st()!=='boot',null,{timeout:60000});
await pg.evaluate(({FROM})=>{const S=window.__tc.save();S.tour=S.tour||{st:[],loss:[]};S.gd=1;for(let i=0;i<FROM;i++)S.tour.st[i]=1},{FROM});
let done=0;
for(let n=FROM;n<TO;n++){
 let ok=false;const tries=[];
 for(let a=0;a<MAXA&&!ok;a++){
  const o=await pg.evaluate(async({n})=>{const tc=window.__tc;tc.tourSel(n);document.getElementById('tourGo').click();
   for(let i=0;i<300&&tc.st()!=='run';i++)await new Promise(r=>setTimeout(r,50));
   if(tc.st()!=='run')return{err:'no run '+tc.st()};
   const r0=tc.save().races||0;window.__tsD.on=1;window.__tsSim(300,1/60);const I=window.__tsInfo();tc.fin();
   for(let i=0;i<400&&(tc.save().races||0)<=r0;i++)await new Promise(r=>setTimeout(r,50));
   const fresh=(tc.save().races||0)>r0;
   const rs=tc.tour().res;return{fresh,sn:tc.tour().S.st[n]||0,fin:I.fin,off:Math.round(I.offT*10)/10,t:Math.round(I.rt/100)/10,pl:rs&&rs.pl,stars:rs&&rs.stars,at:tc.tour().at,p:Math.round(I.p),lat:Math.round(I.lat)}},{n});
  tries.push(o);if(o.sn>0)ok=true;
  // leave results card: goTitle via any means
  
 }
 if(ok)done++;
 console.log('NODE',n,ok?'PASS':'FAIL','tries',tries.length,JSON.stringify(tries.map(t=>t.err||(t.fin?((t.fresh?'':'STALE ')+'P'+t.pl+' *'+t.stars+' off'+t.off):('DNF p'+t.p+' lat'+t.lat)))));
 if(!ok)break;
}
console.log('COMPLETED',done,'of',TO-FROM,'errs',errs.slice(0,2).join('|'));
await b.close();require('fs').writeFileSync('camp.done','1')})();
