const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const sl=ms=>new Promise(r=>setTimeout(r,ms));const p=await (await b.newContext({viewport:{width:640,height:360},deviceScaleFactor:2})).newPage();
await p.goto('file://'+process.argv[2]+'#nopick');await sl(2500);
const ratio=()=>p.evaluate(()=>glc.width/cv.width);
console.log('before',await ratio());
await p.evaluate(()=>{__tc.save().rsd=1.25});
await p.evaluate(()=>document.getElementById('bRace').click());
for(let i=0;i<60;i++){await sl(500);if(await p.evaluate(()=>__tc.st())==='run')break}
console.log('after start with rsd 1.25',await ratio());await b.close()})();
