const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const f of process.argv.slice(2)){const p=await (await b.newContext({viewport:{width:640,height:360},bypassCSP:true})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+f+'#nopick');await sl(2500);
await p.evaluate(()=>document.getElementById('bRace').click());
for(let i=0;i<120;i++){await sl(300);const o=await p.evaluate(()=>({st:__tc.st(),c:__tc.get().count}));if(o.st==='run'&&o.c<=0)break}await sl(1000);
const r=await p.evaluate(async()=>{const e=document.getElementById('fpl');const n0=__ev('fp.n');__ev('fpGo(rivals[0])');const n1=__ev('fp.n');const c=e.className;await new Promise(x=>setTimeout(x,150));const v=getComputedStyle(e).visibility;await new Promise(x=>setTimeout(x,1500));return {n0,n1,cls:c,vis:v,after:e.className}});
console.log(f.split('/').pop(),JSON.stringify(r),er);await p.close()}
await b.close()})();
