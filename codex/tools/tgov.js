const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const f of process.argv.slice(2)){const ctx=await b.newContext({viewport:{width:640,height:360},deviceScaleFactor:2});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+f+'#nopick');await sl(2500);
await p.evaluate(()=>document.getElementById('bRace').click());
let t0=0,res=null;for(let i=0;i<300;i++){await sl(200);const o=await p.evaluate(()=>({st:__tc.st(),cnt:__tc.get().count,note:__tc.gov.note,rsd:__tc.save().rsd}));if(!t0&&o.st==='run'&&o.cnt<=0)t0=Date.now();if(t0&&o.note!=='none'){res={sec:(Date.now()-t0)/1000,note:o.note,rsd:o.rsd};break}}
console.log(f.split('/').pop(),JSON.stringify(res),er);await p.close()}
await b.close()})();
