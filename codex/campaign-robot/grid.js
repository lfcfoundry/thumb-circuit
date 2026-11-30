const {chromium}=require('playwright');
const cfgs=JSON.parse(process.env.CFGS), node=+(process.env.NODE||0), reps=+(process.env.REPS||4);
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
for(const k of cfgs){const res=[];
 for(let r=0;r<reps;r++){
  const pg=await b.newPage({viewport:{width:800,height:450}});
  await pg.addInitScript(k=>{window.__K=k},k);
  await pg.goto('file://'+(process.env.TCW||'/tmp/tcw')+'/index.html');
  await pg.waitForFunction(()=>window.__tc&&window.__tc.st()!=='boot',null,{timeout:60000});
  const o=await pg.evaluate(async({node})=>{const tc=window.__tc,S=tc.save();S.tour=S.tour||{st:[],loss:[]};S.gd=1;for(let i=0;i<node;i++)if(!(S.tour.st[i]>0))S.tour.st[i]=1;tc.tourSel(node);document.getElementById('tourGo').click();
   for(let i=0;i<200&&tc.st()!=='run';i++)await new Promise(r=>setTimeout(r,100));window.__tsD.on=1;window.__tsSim(260,1/60);const I=window.__tsInfo();window.__tc.fin();await new Promise(r=>setTimeout(r,1200));const rs=tc.tour().res;return{p:Math.round(I.p),lat:Math.round(I.lat),fin:I.fin,t:Math.round(I.rt/100)/10,off:Math.round(I.offT*10)/10,epi:window.__off.length,stars:rs&&rs.stars,pl:rs&&rs.pl}},{node});
  res.push(o);await pg.close()}
 const m=f=>(res.reduce((a,x)=>a+(x[f]||0),0)/res.length).toFixed(1);
 console.log(JSON.stringify(k),res.filter(x=>!x.fin).map(x=>'STUCK p'+x.p+' lat'+x.lat).join(';'),'fin',res.filter(x=>x.fin).length+'/'+reps,'t',m('t'),'off',m('off'),'epi',m('epi'),'stars',res.map(x=>x.stars).join(','),'pl',res.map(x=>x.pl).join(','))}
await b.close()})();
