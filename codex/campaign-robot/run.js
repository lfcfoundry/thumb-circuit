const {chromium}=require('playwright');
(async()=>{
const node=+(process.env.NODE||0), maxS=+(process.env.MAXS||200), seed=process.env.SEED;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const pg=await b.newPage({viewport:{width:800,height:450}});
const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('file://'+(process.env.TCW||'/tmp/tcw')+'/index.html');
await pg.waitForFunction(()=>window.__tc&&window.__tc.st()!=='boot',null,{timeout:60000});
const r=await pg.evaluate(async({node,maxS})=>{
 const tc=window.__tc,S=tc.save();S.tour=S.tour||{st:[],loss:[]};S.gd=1;
 for(let i=0;i<node;i++)if(!(S.tour.st[i]>0))S.tour.st[i]=1;
 tc.tourSel(node);
 document.getElementById('tourGo').click();
 await new Promise(r=>setTimeout(r,500));
 // wait for run state
 for(let i=0;i<200&&tc.st()!=='run';i++)await new Promise(r=>setTimeout(r,100));
 const t0=performance.now();
 window.__tsD.on=1;
 // skip countdown quickly via sim
 const out={st0:tc.st()};
 let n=window.__tsSim(maxS,1/60);
 out.steps=n;out.wall=Math.round(performance.now()-t0);
 out.info=window.__tsInfo();out.off=window.__off;window.__tc.fin&&window.__tc.fin();await new Promise(r=>setTimeout(r,1500));out.res=window.__tc.tour().res&&{stars:window.__tc.tour().res.stars,pl:window.__tc.tour().res.pl,goal:window.__tc.tour().res.goal};out.D=window.__tsD;
 return out},{node,maxS});
console.log(JSON.stringify(r),errs.join('|'));
await b.close()})();
