const {chromium}=require('playwright');const node=+(process.env.NODE||0),K=JSON.parse(process.env.K);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const pg=await b.newPage({viewport:{width:480,height:270}});await pg.addInitScript(k=>{window.__K=k},K);
await pg.goto('file://'+(process.env.TCW||'/tmp/tcw')+'/index.html');await pg.waitForFunction(()=>window.__tc&&window.__tc.st()!=='boot');
const t0=Date.now();
await pg.evaluate(async({node})=>{const tc=window.__tc,S=tc.save();S.tour=S.tour||{st:[],loss:[]};S.gd=1;for(let i=0;i<node;i++)S.tour.st[i]=1;tc.tourSel(node);window.__r0=S.races||0;document.getElementById('tourGo').click();for(let i=0;i<300&&tc.st()!=='run';i++)await new Promise(r=>setTimeout(r,50));window.__tsD.on=1},{node});
let o;while(Date.now()-t0<420000){await new Promise(r=>setTimeout(r,5000));o=await pg.evaluate(()=>({races:window.__tc.save().races||0,r0:window.__r0,info:window.__tsInfo(),res:window.__tc.tour().res,off:window.__tsD.ot,nf:window.__tc.get().nf}));if(o.races>o.r0)break}
console.log('NODE',node,'secs',(Date.now()-t0)/1000|0,JSON.stringify({finished:o.races>o.r0,pl:o.res&&o.res.pl,stars:o.res&&o.res.stars,offT:o.info.offT,frames:o.nf,lap:o.info.lap}));await b.close();require('fs').writeFileSync('drawn'+node+'.done','1')})();
