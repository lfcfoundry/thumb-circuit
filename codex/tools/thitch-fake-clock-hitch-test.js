const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const f of process.argv.slice(2)){const p=await (await b.newContext({viewport:{width:640,height:360},deviceScaleFactor:1})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{const o=window.requestAnimationFrame.bind(window);let ft=null,n=0;window.__ratio0=()=>document.getElementById('glc').width/document.getElementById('cv').width;window.requestAnimationFrame=cb=>o(t=>{if(ft===null)ft=t;n++;ft+=(n%8===0)?40:16.7;cb(ft)})});
await p.goto('file://'+f+'#nopick');await sl(2500);
const r0=await p.evaluate(()=>__ratio0());
await p.evaluate(()=>document.getElementById('bRace').click());
let t0=0,res=null,r1=null;for(let i=0;i<500;i++){await sl(200);const o=await p.evaluate(()=>({st:__tc.st(),cnt:__tc.get().count,note:__tc.gov.note,r:__ratio0()}));if(o.st==='run'&&r1===null)r1=o.r;if(o.note!=='none'){res=o;break}}
console.log(f.split('/').pop(),'ratio at load',r0.toFixed(2),'at race start',r1&&r1.toFixed(2),JSON.stringify(res),er);await p.close()}
await b.close()})();
