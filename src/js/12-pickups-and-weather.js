// ---- pickups ----
function placePickups(){pk=[];var step=290,n=Math.floor(L/step),k;
 for(k=1;k<n;k++){var ib=Math.round(k*step/DSs)%N,db=BRG?Math.abs(ib-BRG.lo):99;if(BRG&&(db<48||db>N-48)||nearLp(ib))continue;var s=k*step,i=ib,h=hash(k*7+3),side=hash(k)<0.5?-1:1;
  if(h<0.38){var ty=hash(k+31),lat=side*(0.46+hash(k+9)*0.38)*RW;for(var q=0;q<3;q++){var ii=wrapI(i+q*5);pk.push({i:ii,lat:ty<0.4?side*0.08*RW:(ty<0.7?side*(q-1)*0.6*RW:lat+side*Math.sin(q*1.1)*8),kind:0,got:false})}}
  else if(h<0.5){pk.push({i:i,lat:side*(hash(k+17)<0.5?0.82:0.15)*RW,kind:2,got:false})}
  else if(h<0.6){pk.push({i:i,lat:side*(hash(k+23)<0.5?0.86:0.2)*RW,kind:1,got:false})}
  else if(h<0.66){var dvb=Math.abs(i-RIV.i);if(dvb>16&&dvb<N-16)pk.push({i:i,lat:side*(rw(i)+30),kind:hash(k+4)<0.5?2:1,got:false,off:true})}
  else if(h<0.75)pk.push({i:i,lat:side*0.78*RW,kind:3,got:false})
 }
 SHORT.forEach(function(sh,si){var a=sh[0],b=sh[1];for(var q=2;q<=4;q++){var f=q/6;pk.push({x:T.x[a]+(T.x[b]-T.x[a])*f,y:T.y[a]+(T.y[b]-T.y[a])*f,kind:q===3?1:0,got:false,sc:true})}});
 pk=pk.filter(function(p){p.hz=p.i!==undefined?bz(p.i):0;if(p.hz>0){if(p.off)return false;p.lat=clamp(p.lat,-RW*0.55,RW*0.55)}return true});
 pk.forEach(function(p){if(p.i!==undefined){p.x=T.x[p.i]+T.nx[p.i]*p.lat;p.y=T.y[p.i]+T.ny[p.i]*p.lat}})}
// ---- particles ----
var PN=420,pX=new Float32Array(PN),pY=new Float32Array(PN),pVX=new Float32Array(PN),pVY=new Float32Array(PN),pL=new Float32Array(PN),pK=new Uint8Array(PN),pN=0;
function emit(x,y,vx,vy,l,k){var i=pN;pN=(pN+1)%PN;pX[i]=x;pY[i]=y;pVX[i]=vx;pVY[i]=vy;pL[i]=l;pK[i]=k}
var BLB={};function blob(k){if(BLB[k])return BLB[k];var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32),st={dust:['rgba(226,200,156,.95)','rgba(214,186,140,.55)','rgba(214,186,140,0)'],white:['rgba(255,252,244,.95)','rgba(255,246,224,.5)','rgba(255,246,224,0)'],gray:['rgba(150,140,136,.9)','rgba(120,108,102,.45)','rgba(120,108,102,0)'],flame:['rgba(255,250,210,1)','rgba(255,170,50,.75)','rgba(255,90,30,0)'],blue:['rgba(235,250,255,1)','rgba(110,200,255,.7)','rgba(90,160,255,0)'],pink:['rgba(255,240,250,1)','rgba(255,120,190,.7)','rgba(255,80,160,0)'],gold:['rgba(255,255,230,1)','rgba(255,216,74,.7)','rgba(255,170,40,0)']}[k];gr.addColorStop(0,st[0]);gr.addColorStop(0.45,st[1]);gr.addColorStop(1,st[2]);g.fillStyle=gr;g.fillRect(0,0,64,64);BLB[k]=c;return c}

// Prototype 6: particles for the WebGL path. Same kinds, sizes and alphas as drawP2, as instances (x,y,rx,ry | rot,shape,kind,alpha | r,g,b,ringW)
var PTK={dust:0,white:1,gray:2,flame:3,blue:4,pink:5,gold:6},PTBL=(function(){var st=[['rgba(226,200,156,.95)','rgba(214,186,140,.55)','rgba(214,186,140,0)'],['rgba(255,252,244,.95)','rgba(255,246,224,.5)','rgba(255,246,224,0)'],['rgba(150,140,136,.9)','rgba(120,108,102,.45)','rgba(120,108,102,0)'],['rgba(255,250,210,1)','rgba(255,170,50,.75)','rgba(255,90,30,0)'],['rgba(235,250,255,1)','rgba(110,200,255,.7)','rgba(90,160,255,0)'],['rgba(255,240,250,1)','rgba(255,120,190,.7)','rgba(255,80,160,0)'],['rgba(255,255,230,1)','rgba(255,216,74,.7)','rgba(255,170,40,0)']],o=new Float32Array(84),i,j;
 for(i=0;i<7;i++)for(j=0;j<3;j++){var m=st[i][j].match(/[\d.]+/g);o[(i*3+j)*4]=m[0]/255;o[(i*3+j)*4+1]=m[1]/255;o[(i*3+j)*4+2]=m[2]/255;o[(i*3+j)*4+3]=+m[3]}return o})();
var PTN=new Float32Array(4096*12),PTA=new Float32Array(4096*12),PTD=new Float32Array(8192*12),PTO={d:PTD,nN:0,nA:0,bl:PTBL},ptn=0,pta=0,HXC={};
function hx3(h){var c=HXC[h];if(!c){c=HXC[h]=[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255]}return c}
function ptI(add,x,y,rx,ry,rot,sh,k,al,col,w){if(al<=0)return;var A=add?PTA:PTN,b=(add?pta++:ptn++)*12;if(b+12>A.length){if(add)pta--;else ptn--;return}A[b]=x;A[b+1]=y;A[b+2]=rx;A[b+3]=ry;A[b+4]=rot;A[b+5]=sh;A[b+6]=k;A[b+7]=al>1?1:al;if(col){A[b+8]=col[0];A[b+9]=col[1];A[b+10]=col[2]}else{A[b+8]=1;A[b+9]=1;A[b+10]=1}A[b+11]=w||0}
function blI(k,x,y,r,al,add){ptI(add,x,y,r,r,0,0,PTK[k],al,null,0)}
var PCF=['#e85446','#ffcf4a','#5aa0e6','#7fcf6a','#ff9ab5'].map(hx3),PCD=[hx3('#9a7a5a'),hx3('#6e5238'),hx3('#6ab04c'),hx3('#4f9040')],PCS=[hx3('#8fd8ff'),hx3('#ffb04a'),hx3('#ff6fb4')],PCW=hx3('#7cc8f0'),PCW2=hx3('#f4fcff'),PCT=hx3('#fffbe8'),PCV=hx3('#fff8d0');
function lineI(add,x0,y0,x1,y1,w,al,col){var dx=x1-x0,dy=y1-y0,l=Math.sqrt(dx*dx+dy*dy);ptI(add,(x0+x1)/2,(y0+y1)/2,l/2+w/2,w/2,Math.atan2(dy,dx),3,0,al,col,0)}
function buildPT(){var i,j;ptn=0;pta=0;ambBuild();pkGlow();
 for(i=0;i<PN;i++){if(pL[i]<=0)continue;var a=Math.min(1,pL[i]*2.2),k=pK[i],x=pX[i],y=pY[i];
  if(k===0)blI('dust',x,y,6+(1-a)*11,0.62*a);
  else if(k===1)blI('white',x,y,5+(1-a)*13,0.7*a);
  else if(k===8)blI('gray',x,y,5+(1-a)*14,0.6*a);
  else if(k===2||k===4){var r=1.5+(i%3)*0.4;ptI(0,x,y,r,r,0,1,0,Math.min(1,a*1.6),PCD[(k===2?0:2)+((i&1)?0:1)],0)}
  else if(k===5){var cc=Math.cos(pL[i]*14+i);ptI(0,x,y,2.2,Math.abs(1.2*cc),i+pL[i]*9,3,0,Math.min(1,a*1.8),PCF[i%5],0)}
  else if(k===6||k===12)blI('flame',x,y,k===12?4+a*9:2.5+a*5,Math.min(1,a*1.5),1);
  else if(k===7){ptI(0,x,y,2.1,2.1,0,1,0,Math.min(1,a*1.5),PCW,0);ptI(0,x-0.6,y-0.6,0.9,0.9,0,1,0,Math.min(1,a*1.5),PCW2,0)}
  else if(k>=9&&k<=11){lineI(1,x,y,x-pVX[i]*0.045,y-pVY[i]*0.045,1.7,Math.min(1,a*1.4),PCS[k-9]);blI(k===9?'blue':(k===10?'flame':'pink'),x,y,3.2,0.8*a,1)}
  else if(k===13)lineI(1,x,y,x-pVX[i]*0.13,y-pVY[i]*0.13,1.3,0.5*a,PCT);
  else if(k===14){var tw=(2.5+4.5*Math.abs(Math.sin(pL[i]*13+i)))*Math.min(1,a*1.5);ptI(1,x,y,tw,tw,0,4,0,Math.min(1,a*1.6),PCV,0);blI('gold',x,y,tw*1.3,0.5*a,1)}
  else blI('gold',x,y,2.6,a,1)}
 for(j=0;j<rings.length;j++){var rg=rings[j];if(rg.t<0)continue;var f=rg.t/0.4,e=1-(1-f)*(1-f),rc=hx3(rg.c),R1=8+e*46,w1=6-f*5,R2=4+e*28;
  ptI(1,rg.x,rg.y,R1+w1/2,R1+w1/2,0,2,0,(1-f)*0.9,rc,w1/(R1+w1/2));ptI(1,rg.x,rg.y,R2+1,R2+1,0,2,0,(1-f)*0.5,rc,2/(R2+1));if(f<0.35)blI('white',rg.x,rg.y,26*(1-f/0.35)+6,0.55*(1-f/0.35),1)}
 PTD.set(PTN.subarray(0,ptn*12),0);PTD.set(PTA.subarray(0,pta*12),ptn*12);PTO.nN=ptn;PTO.nA=pta;PTO.dx=VW/2-Math.round(VW/2);PTO.dy=H/2-Math.round(H/2);return PTO}
function drawP2(cX,cY){var c=pxx,F=PXS,i,j;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pxc.width,pxc.height);c.setTransform(F,0,0,F,(Math.round(VW/2)-cX)*F,(Math.round(H/2)-cY)*F);c.lineCap='round';
 function bl(k,x,y,r,al,add){c.globalCompositeOperation=add?'lighter':'source-over';c.globalAlpha=al;c.drawImage(blob(k),x-r,y-r,r*2,r*2)}
 for(i=0;i<PN;i++){if(pL[i]<=0)continue;var a=Math.min(1,pL[i]*2.2),k=pK[i],x=pX[i],y=pY[i];
  if(k===0)bl('dust',x,y,6+(1-a)*11,0.62*a);
  else if(k===1)bl('white',x,y,5+(1-a)*13,0.7*a);
  else if(k===8)bl('gray',x,y,5+(1-a)*14,0.6*a);
  else if(k===2||k===4){c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.6);c.fillStyle=k===2?((i&1)?'#9a7a5a':'#6e5238'):((i&1)?'#6ab04c':'#4f9040');c.beginPath();c.arc(x,y,1.5+(i%3)*0.4,0,7);c.fill()}
  else if(k===5){c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.8);c.save();c.translate(x,y);c.rotate(i+pL[i]*9);c.fillStyle=['#e85446','#ffcf4a','#5aa0e6','#7fcf6a','#ff9ab5'][i%5];c.fillRect(-2.2,-1.2*Math.cos(pL[i]*14+i),4.4,2.4*Math.cos(pL[i]*14+i));c.restore()}
  else if(k===6||k===12){bl('flame',x,y,k===12?4+a*9:2.5+a*5,Math.min(1,a*1.5),1)}
  else if(k===7){c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.5);c.fillStyle='#7cc8f0';c.beginPath();c.arc(x,y,2.1,0,7);c.fill();c.fillStyle='#f4fcff';c.beginPath();c.arc(x-0.6,y-0.6,0.9,0,7);c.fill()}
  else if(k>=9&&k<=11){var col=k===9?'#8fd8ff':(k===10?'#ffb04a':'#ff6fb4');c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a*1.4);c.strokeStyle=col;c.lineWidth=1.7;c.beginPath();c.moveTo(x,y);c.lineTo(x-pVX[i]*0.045,y-pVY[i]*0.045);c.stroke();bl(k===9?'blue':(k===10?'flame':'pink'),x,y,3.2,0.8*a,1)}
  else if(k===13){c.globalCompositeOperation='lighter';c.globalAlpha=0.5*a;c.strokeStyle='#fffbe8';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x-pVX[i]*0.13,y-pVY[i]*0.13);c.stroke()}
  else if(k===14){var tw=(2.5+4.5*Math.abs(Math.sin(pL[i]*13+i)))*Math.min(1,a*1.5);c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a*1.6);c.fillStyle='#fff8d0';c.beginPath();c.moveTo(x,y-tw);c.quadraticCurveTo(x,y,x+tw,y);c.quadraticCurveTo(x,y,x,y+tw);c.quadraticCurveTo(x,y,x-tw,y);c.quadraticCurveTo(x,y,x,y-tw);c.fill();bl('gold',x,y,tw*1.3,0.5*a,1)}
  else{bl('gold',x,y,2.6,a,1)}}
 for(j=0;j<rings.length;j++){var r=rings[j];if(r.t<0)continue;var f=r.t/0.4,e=1-(1-f)*(1-f);c.globalCompositeOperation='lighter';c.strokeStyle=r.c;c.globalAlpha=(1-f)*0.9;c.lineWidth=6-f*5;c.beginPath();c.arc(r.x,r.y,8+e*46,0,7);c.stroke();c.globalAlpha=(1-f)*0.5;c.lineWidth=2;c.beginPath();c.arc(r.x,r.y,4+e*28,0,7);c.stroke();if(f<0.35)bl('white',r.x,r.y,26*(1-f/0.35)+6,0.55*(1-f/0.35),1)}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}

// v8.31 Living weather: an own pool of up to 160 world-space motes that wrap around the camera (no spawning, no garbage).
// One look per track theme: snow (glacier), petals (orchard), sprinkles (candy), sun glints (beach), leaves (autumn), pollen, fireflies at night.
var AMN=160,AMX=new Float32Array(AMN),AMY=new Float32Array(AMN),AMP=new Float32Array(AMN),AMS=new Float32Array(AMN),AMK='',AMC={snow:160,petal:96,spr:72,glint:28,leaf:46,pol:40,fly:12},
 AMCL={petal:['#ffc8dc','#fff2f6','#ffb0cc'].map(hx3),leaf:['#e8742a','#f0a43a','#c8502a','#e8c040'].map(hx3),snow:hx3('#ffffff'),pol:hx3('#fffbe0')},
 CLD={img:null,x:[0,0,0],y:[0,0,0],on:0};
function ambKind(){if(!opt.amb||st==='boot')return '';if(TSF==='z'||nightAmt()>0.35)return 'fly';if(TSF==='p')return 'snow';if(TSF==='o')return 'petal';if(TSF==='c')return 'spr';if(TSF==='b')return 'glint';var tr=TRACKS[opt.trk]||{};return tr.aut?'leaf':'pol'}
function ambN(){var n=AMC[AMK]||0;return (RS<=1||gov.cv)?n>>1:n}
function ambStep(dt){var k=ambKind(),i,hw=VW/2+30,hh=H/2+30;if(k!==AMK){AMK=k;for(i=0;i<AMN;i++){AMX[i]=cam.x+(Math.random()*2-1)*hw;AMY[i]=cam.y+(Math.random()*2-1)*hh;AMP[i]=Math.random()*6.283;AMS[i]=Math.random()}}if(!k)return;
 var n=ambN(),vx=0,vy=0,s,w;for(i=0;i<n;i++){s=AMS[i];w=Math.sin(tAll*0.9+AMP[i]);
  if(k==='snow'){vx=6+w*10;vy=18+s*24}else if(k==='petal'){vx=20+s*12+w*8;vy=9+s*8}else if(k==='leaf'){vx=12+s*8+w*12;vy=14+s*10}else if(k==='spr'){vx=w*7;vy=10+s*10}
  else if(k==='pol'){vx=10+s*8;vy=w*5}else if(k==='fly'){vx=Math.sin(tAll*0.7+AMP[i]*3)*16;vy=Math.cos(tAll*0.9+AMP[i]*5)*13}else{vx=0;vy=0}
  AMX[i]+=vx*dt;AMY[i]+=vy*dt;
  if(AMX[i]-cam.x>hw)AMX[i]-=2*hw;else if(cam.x-AMX[i]>hw)AMX[i]+=2*hw;if(AMY[i]-cam.y>hh)AMY[i]-=2*hh;else if(cam.y-AMY[i]>hh)AMY[i]+=2*hh}
 // cloud shadows: three soft blobs drifting with the wind on clear days
 CLD.on=(TSF!=='z'&&opt.tod!==2&&nightAmt()<0.2&&TSF!=='p')?1:0;if(CLD.on){var cw=VW/2+420,ch=H/2+300;for(i=0;i<3;i++){if(!CLD.x[i]&&!CLD.y[i]){CLD.x[i]=cam.x+(i-1)*cw*0.7;CLD.y[i]=cam.y+(i-1)*ch*0.6}CLD.x[i]+=16*dt;CLD.y[i]+=6*dt;
  if(CLD.x[i]-cam.x>cw)CLD.x[i]-=2*cw;else if(cam.x-CLD.x[i]>cw)CLD.x[i]+=2*cw;if(CLD.y[i]-cam.y>ch)CLD.y[i]-=2*ch;else if(cam.y-CLD.y[i]>ch)CLD.y[i]+=2*ch}}}
function ambBuild(){if(!AMK)return;var n=ambN(),i,x,y,s,r,p;for(i=0;i<n;i++){x=AMX[i];y=AMY[i];s=AMS[i];
  if(AMK==='snow'){r=1.4+s*1.9;ptI(0,x,y,r,r,0,1,0,0.92,AMCL.snow,0);if(i%7===0)blI('white',x,y,4+s*3,0.35)}
  else if(AMK==='petal')ptI(0,x,y,3.2,1.6,tAll*(1.5+s*2)+AMP[i]*6,3,0,0.95,AMCL.petal[i%3],0);
  else if(AMK==='leaf')ptI(0,x,y,2.6,1.4,tAll*(1+s*2)+AMP[i]*6,3,0,0.95,AMCL.leaf[i%4],0);
  else if(AMK==='spr')ptI(0,x,y,2.2,0.75,AMP[i]*3+tAll*0.6,3,0,0.95,PCF[i%5],0);
  else if(AMK==='pol')ptI(0,x,y,1.1,1.1,0,1,0,0.55+0.3*Math.sin(tAll*2+AMP[i]),AMCL.pol,0);
  else if(AMK==='glint'){p=Math.sin(tAll*(1.3+s)+AMP[i]*9);p=p>0?p*p*p*p:0;if(p>0.05){r=p*5;ptI(1,x,y,r,r,0,4,0,p,PCV,0)}}
  else if(AMK==='fly'){p=Math.sin(tAll*(1.1+s*0.8)+AMP[i]*7);p=p>0.55?(p-0.55)/0.45:0;if(p>0.04){blI('gold',x,y,4+p*4,0.15+0.45*p,1);ptI(1,x,y,1.3,1.3,0,1,0,0.3+0.6*p,PCV,0)}}}}
function ambDrawC(){if(!AMK)return;var n=ambN(),i;ctx.globalAlpha=0.9;for(i=0;i<n;i++){if(AMK==='fly'&&Math.sin(tAll*(1.1+AMS[i]*0.8)+AMP[i]*7)<0.55)continue;ctx.fillStyle=AMK==='snow'||AMK==='pol'?'#fff':(AMK==='fly'?'#ffe88a':(AMK==='petal'?'#ffc8dc':(AMK==='leaf'?'#e8842a':(AMK==='spr'?['#e85446','#ffcf4a','#5aa0e6','#7fcf6a','#ff9ab5'][i%5]:'#fffbe0'))));
  if(AMK==='glint'&&Math.sin(tAll*(1.3+AMS[i])+AMP[i]*9)<0.8)continue;ctx.fillRect(AMX[i]-1.2,AMY[i]-1.2,2.4,2.4)}ctx.globalAlpha=1}
function cldDraw(c){if(!CLD.on||!opt.amb)return;if(!CLD.img){var k=document.createElement('canvas');k.width=256;k.height=160;var g=k.getContext('2d'),b=[[128,80,70],[80,90,50],[176,86,52],[118,52,44],[150,112,40]];
  for(var j=0;j<b.length;j++){var gr=g.createRadialGradient(b[j][0],b[j][1],0,b[j][0],b[j][1],b[j][2]);gr.addColorStop(0,'rgba(52,44,58,.5)');gr.addColorStop(1,'rgba(52,44,58,0)');g.fillStyle=gr;g.fillRect(0,0,256,160)}CLD.img=k}
 c.globalAlpha=0.24;for(var i=0;i<3;i++)c.drawImage(CLD.img,CLD.x[i]-384,CLD.y[i]-240,768,480);c.globalAlpha=1}




// v8.35 Pickups and finish: glows and glints under pickups, a waving checkered flag on the final lap, confetti cannons at the finish.
var FIN={t:0};
function pkGlow(){if(st==='boot')return;var hw=VW/2+30,hh=H/2+30,i,p,c,ph,g;if(GLD.on&&!GLD.out){ph=Math.sin(tAll*3);blI(GLD.rare?'pink':'gold',GLD.x,GLD.y+4,30+ph*4,0.38+0.1*ph,1);g=(tAll*0.9)%1.6;if(g<0.3){var ga=Math.sin(g/0.3*3.1416),gr=9*ga;ptI(1,GLD.x+7,GLD.y-30,gr,gr,tAll,4,0,ga,PCV,0)}}for(i=0;i<pk.length;i++){p=pk[i];if(p.got||Math.abs(p.x-cam.x)>hw||Math.abs(p.y-cam.y)>hh)continue;
  c=p.kind===1?'pink':(p.kind===2?'blue':'gold');ph=Math.sin(tAll*3+i*1.7);blI(c,p.x,p.y+4,(p.kind===3?22:14)+ph*2.5,0.32+0.12*ph,1);
  g=((tAll*0.7+i*0.37)%2.2);if(g<0.25){var a=Math.sin(g/0.25*3.1416),r=(p.kind===3?9:6)*a;ptI(1,p.x+5,p.y-(p.kind===3?26:16),r,r,tAll,4,0,a,PCV,0)}}}
function finStep(dt){if(FIN.t>0){FIN.t-=dt;for(var fz=0;fz<2;fz++)if(Math.random()<dt*70){var s=Math.random()<0.5?-1:1,ox=T.x[0]+T.nx[0]*s*(RW+40),oy=T.y[0]+T.ny[0]*s*(RW+40),v=200+Math.random()*120,sp=(Math.random()-0.5)*0.5;
  emit(ox,oy,-T.nx[0]*s*v+(-T.ny[0])*v*sp,-T.ny[0]*s*v+T.nx[0]*v*sp-60,0.9+Math.random()*0.5,5)}}}
function flagDraw(c){if(st!=='run'||demo||!L)return;var fl=finished||car.lap>=LAPS;if(!fl)return;var s=1,px=T.x[0]+T.nx[0]*s*(RW+52)+T.ny[0]*14,py=T.y[0]+T.ny[0]*s*(RW+52)-T.nx[0]*14;if(Math.abs(px-cam.x)>VW/2+80||Math.abs(py-cam.y)>H/2+80)return;
 c.save();c.fillStyle='rgba(30,20,10,.25)';c.beginPath();c.ellipse(px+4,py+3,6,2.5,0,0,7);c.fill();c.strokeStyle='#4a3228';c.lineWidth=2.4;c.beginPath();c.moveTo(px,py);c.lineTo(px,py-46);c.stroke();
 var w=26,h=16,n=6,m=4,i,j,sp=finished?9:6;for(i=0;i<n;i++)for(j=0;j<m;j++){var u0=i/n,u1=(i+1)/n,wv=function(u){return Math.sin(tAll*sp-u*5)*5*u},x0=px+u0*w,x1=px+u1*w,y0=py-46+j*h/m+wv(u0),y1=py-46+j*h/m+wv(u1);
  c.fillStyle=(i+j)%2?'#2a2024':'#fff8ee';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x1,y1+h/m+0.6);c.lineTo(x0,y0+h/m+0.6);c.closePath();c.fill()}
 c.fillStyle='#ffd23a';c.beginPath();c.arc(px,py-47,2.6,0,7);c.fill();c.restore()}
// v8.34 Race effects: boost burst and taillight trails, jump dust, ground-tinted drift puffs, tumble sparkles and dizzy stars.
var RFX={bp:0};
function rfxGround(){return TSF==='p'?1:(TSF==='c'?5:0)}
function rfxStep(dt,go){if(st!=='run'||demo){RFX.bp=boostT>0;return}var sT=Math.sin(car.th),cT=Math.cos(car.th),q,i;
 if(boostT>0&&!RFX.bp&&go){rings.push({x:car.x,y:car.y,t:0,c:'#ffb23a'});rings.push({x:car.x,y:car.y,t:-0.06,c:'#fff3c0'});for(q=0;q<16;q++){var a=Math.atan2(cT,-sT)+(Math.random()-0.5)*1.4,v=160+Math.random()*120;emit(car.x+sT*-4,car.y-cT*-4,Math.cos(a)*v,Math.sin(a)*v,0.35+Math.random()*0.2,q%2?9:14)}}
 RFX.bp=boostT>0;
 if(boostT>0&&go&&car.air<=0){var tl=(CSH[opt.car]||[0,12])[1];for(i=-1;i<2;i+=2)if(Math.random()<dt*70)emit(car.x-sT*tl+cT*i*5.5,car.y+cT*tl+sT*i*5.5,-car.vx*0.05,-car.vy*0.05,0.42,6)}
 for(i=0;i<rivals.length;i++){var r=rivals[i];if(r.tum&&r.spin>0&&Math.random()<dt*36)emit(r.x+(Math.random()-0.5)*20,r.y+(Math.random()-0.5)*20-6,(Math.random()-0.5)*40,(Math.random()-0.5)*40-20,0.5,14)}}
function rfxJump(x,y,land){var k=rfxGround(),n=land?24:12,q;for(q=0;q<n;q++){var a=q/n*6.283,v=(land?90:60)+Math.random()*50;emit(x+Math.cos(a)*8,y+Math.sin(a)*6,Math.cos(a)*v,Math.sin(a)*v*0.7,0.6+Math.random()*0.4,k)}}
function dizzyDraw(c){if(st!=='run')return;for(var i=0;i<rivals.length;i++){var r=rivals[i];if(!(r.spin>0)||r.tum)continue;if(Math.abs(r.x-cam.x)>VW/2+40||Math.abs(r.y-cam.y)>H/2+40)continue;
  var a0=tAll*5+i,al=Math.min(1,r.spin*1.6);c.save();c.globalAlpha=al;for(var j=0;j<3;j++){var a=a0+j*2.094,x=r.x+Math.cos(a)*15,y=r.y-26+Math.sin(a)*5;c.fillStyle=j===1?'#fff3a0':'#ffd23a';c.strokeStyle='#7a5014';c.lineWidth=1.4;c.beginPath();
   for(var p=0;p<10;p++){var rr=p%2?2.6:6.2,aa=p/10*6.283-1.571;c.lineTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr)}c.closePath();c.fill();c.stroke()}c.restore()}}
// v8.32 Prince Chimp's blimp drifts over Big Top Overnight. At night its searchlight sweeps the ground. Only for looks (Living weather switch).
var BLP={cx:0,cy:0,r:0,k:-1};
function blimpDraw(c){if(TSF!=='z'||!opt.amb||st==='boot')return;if(BLP.k!==SGEN){BLP.k=SGEN;var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(var i=0;i<N;i+=4){x0=Math.min(x0,T.x[i]);x1=Math.max(x1,T.x[i]);y0=Math.min(y0,T.y[i]);y1=Math.max(y1,T.y[i])}BLP.cx=(x0+x1)/2;BLP.cy=(y0+y1)/2;BLP.r=Math.max(260,Math.min(x1-x0,y1-y0)*0.34)}
 var a=tAll*0.045,bx=BLP.cx+Math.cos(a)*BLP.r,by=BLP.cy+Math.sin(a)*BLP.r*0.75,dir=-Math.sin(a)>=0?1:-1;if(Math.abs(bx-cam.x)>VW/2+260||Math.abs(by-cam.y)>H/2+260)return;
 var nt=nightAmt()>0.3||TSF==='z';c.save();
 if(nt){var sw=Math.sin(tAll*0.6)*60,gx=bx+sw,gy=by+150,g=c.createRadialGradient(gx,gy,4,gx,gy,70);g.addColorStop(0,'rgba(255,250,200,.34)');g.addColorStop(1,'rgba(255,250,200,0)');c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.ellipse(gx,gy,70,46,0,0,7);c.fill();
  c.fillStyle='rgba(255,250,210,.10)';c.beginPath();c.moveTo(bx-6,by+16);c.lineTo(gx-56,gy);c.lineTo(gx+56,gy);c.lineTo(bx+6,by+16);c.fill();c.globalCompositeOperation='source-over'}
 c.fillStyle='rgba(20,10,30,.22)';c.beginPath();c.ellipse(bx+30,by+170,62,20,0,0,7);c.fill();
 c.translate(bx,by);c.scale(dir,1);c.lineWidth=2.4;c.strokeStyle='#2a1a30';
 c.fillStyle='#6a3aa0';c.beginPath();c.moveTo(-52,0);c.lineTo(-70,-20);c.lineTo(-60,0);c.lineTo(-70,20);c.closePath();c.fill();c.stroke();
 var bg=c.createLinearGradient(0,-24,0,24);bg.addColorStop(0,'#e0c4ff');bg.addColorStop(0.5,'#b48af0');bg.addColorStop(1,'#7a4ab8');c.fillStyle=bg;c.beginPath();c.ellipse(0,0,62,24,0,0,7);c.fill();c.stroke();
 c.fillStyle='#ffd23a';c.fillRect(-40,-8,70,16);c.strokeRect(-40,-8,70,16);c.fillStyle='#4a2a14';c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';if(dir<0)c.scale(-1,1);c.fillText('CHIMP AIR',dir<0?5:-5,0.5);if(dir<0)c.scale(-1,1);
 c.fillStyle='#7a4a2a';c.beginPath();c.arc(46,0,13,0,7);c.fill();c.stroke();c.fillStyle='#e8c090';c.beginPath();c.ellipse(50,3,8,7,0,0,7);c.fill();
 c.fillStyle='#2a1a10';c.beginPath();c.arc(46,-3,1.8,0,7);c.arc(53,-3,1.8,0,7);c.fill();c.lineWidth=1.6;c.beginPath();c.arc(50,4,3.4,0.2,2.9);c.stroke();
 c.fillStyle='#ffd23a';c.lineWidth=1.4;c.beginPath();c.moveTo(40,-12);c.lineTo(42,-19);c.lineTo(45,-14);c.lineTo(48,-20);c.lineTo(51,-14);c.lineTo(54,-19);c.lineTo(55,-11);c.closePath();c.fill();c.stroke();
 c.fillStyle='#4a2a5a';c.fillRect(-12,20,24,8);c.fillStyle=Math.sin(tAll*3)>0?'#ffe88a':'#ff8a6a';c.fillRect(-9,22,4,3);c.fillRect(-2,22,4,3);c.fillRect(5,22,4,3);c.restore()}
// v8.31 Golden visitor: one per race, floats over the road ahead; drive through it for coins. Rare Mapple (purple) pays double.
var GLD={on:0,x:0,y:0,t:0,ttl:0,k:'',rare:0,due:0,got:0,out:0},FWK={t:0,n:0};
function gldKind(){return TSF==='p'?'pine':(TSF==='b'||TSF==='c'?'balloon':'apple')}
function gldStep(dt){if(st!=='run'||demo||!opt.gld||finished||!L){GLD.on=0;return}
 if(!GLD.due){GLD.due=/gldnow/.test(location.hash)?0.03:(car.lap>=2?0.15:0.35)+Math.random()*0.4;GLD.got=0}
 if(!GLD.on&&!GLD.got&&count<=0&&/gldnow/.test(location.hash)){var gi=wrapI(Math.round((car.p+900)/DSs));GLD.on=1;GLD.t=0;GLD.ttl=30;GLD.out=0;GLD.k=gldKind();GLD.rare=0;GLD.x=T.x[gi];GLD.y=T.y[gi];GLD.due=9;showMsg('GOLDEN VISITOR AHEAD')}
 if(!GLD.on&&!GLD.got&&GLD.due<2){var u=(car.p/L)-(car.lap-1);if(u>GLD.due){var i=wrapI(Math.round((car.p+520)/DSs)),lat=(Math.random()-0.5)*RW*0.7;GLD.on=1;GLD.t=0;GLD.ttl=14;GLD.out=0;GLD.k=gldKind();GLD.rare=Math.random()<0.12?1:0;GLD.x=T.x[i]+T.nx[i]*lat;GLD.y=T.y[i]+T.ny[i]*lat;GLD.due=9}}
 if(!GLD.on)return;GLD.t+=dt;if(GLD.out){if(!glOn())GLD.y-=60*dt;if(GLD.t>GLD.ttl+2)GLD.on=0;return}if(GLD.t>GLD.ttl){GLD.out=1;return}
 var dx=GLD.x-car.x,dy=GLD.y-12-car.y;if(dx*dx+dy*dy<40*40){var pay=GLD.rare?16:8,q,nm=GLD.rare?'A MAPPLE':({apple:'GOLDEN APPLE',pine:'GOLDEN PINEAPPLE',balloon:'BANANA BALLOON'})[GLD.k];
  coins+=pay;GLD.on=0;GLD.got=1;save.gold=(save.gold||0)+1;if(GLD.rare)save.mapple=(save.mapple||0)+1;showMsg(nm+'!  +'+pay);vib([12,30,12,30,20]);flashT=0.35;flashK=0;crowd=Math.min(1,crowd+0.08);
  for(q=0;q<46;q++)emit(GLD.x,GLD.y-14,(Math.random()-0.5)*260,(Math.random()-0.5)*260-60,0.7+Math.random()*0.6,5);for(q=0;q<12;q++)emit(GLD.x,GLD.y-14,(Math.random()-0.5)*120,(Math.random()-0.5)*120,0.5,14);
  rings.push({x:GLD.x,y:GLD.y-12,t:0,c:'#ffd84a'});rings.push({x:GLD.x,y:GLD.y-12,t:-0.1,c:'#fff8d0'})}}
function gldDraw(c){if(!GLD.on||glOn())return;var x=GLD.x,y=GLD.y-12+Math.sin(GLD.t*2.4)*5,s=1.6+0.1*Math.sin(GLD.t*5),gc=GLD.rare?'#b06ae0':'#ffcf2a',hi=GLD.rare?'#e8c8ff':'#fff3a0',a=GLD.out?Math.max(0,1-(GLD.t-GLD.ttl)/2):1;
 c.save();c.globalAlpha=a;c.fillStyle='rgba(40,30,10,.18)';c.beginPath();c.ellipse(x+8,GLD.y+16,20,7,0,0,7);c.fill();
 var g=c.createRadialGradient(x,y,2,x,y,48);g.addColorStop(0,GLD.rare?'rgba(200,140,255,.55)':'rgba(255,230,120,.6)');g.addColorStop(1,'rgba(255,230,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,48,0,7);c.fill();
 c.translate(x,y);c.scale(s,s);c.lineWidth=2.2;c.strokeStyle='#4a3228';
 if(GLD.k==='balloon'){c.beginPath();c.moveTo(0,13);c.quadraticCurveTo(4,22,-2,30);c.stroke();c.fillStyle=GLD.rare?gc:'#ff5a7a';c.beginPath();c.ellipse(0,0,11,13,0,0,7);c.fill();c.stroke();
  c.fillStyle=GLD.rare?hi:'#ffe14a';c.beginPath();c.moveTo(-6,4);c.quadraticCurveTo(0,-8,7,-3);c.quadraticCurveTo(1,-2,-6,4);c.fill();c.stroke()}
 else if(GLD.k==='pine'){c.fillStyle='#5cc060';c.lineWidth=1;for(var j=-2;j<=2;j++){c.beginPath();c.moveTo(j*2-3,-7);c.lineTo(j*6,-22+Math.abs(j)*4);c.lineTo(j*2+3,-7);c.closePath();c.fill();c.stroke()}c.lineWidth=2.2;c.fillStyle=gc;c.beginPath();c.ellipse(0,2,9,12,0,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(120,80,10,.5)';c.lineWidth=1.2;for(j=-1;j<=1;j++){c.beginPath();c.moveTo(-8,j*6-2);c.lineTo(8,j*6+4);c.moveTo(8,j*6-2);c.lineTo(-8,j*6+4);c.stroke()}}
 else{c.fillStyle=gc;c.beginPath();c.moveTo(0,-7);c.bezierCurveTo(9,-14,16,-4,12,6);c.bezierCurveTo(9,14,3,14,0,11);c.bezierCurveTo(-3,14,-9,14,-12,6);c.bezierCurveTo(-16,-4,-9,-14,0,-7);c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(1,-13,4,-15);c.stroke();c.fillStyle='#4fb86a';c.beginPath();c.ellipse(6,-12,5,2.4,-0.5,0,7);c.fill();c.stroke()}
 c.fillStyle=hi;c.globalAlpha=a*0.85;c.beginPath();c.ellipse(-4,-2,2.6,4,0.4,0,7);c.fill();
 var sp=GLD.t*3;for(j=0;j<3;j++){var an=sp+j*2.09,r=19;c.fillStyle='#fff';c.globalAlpha=a*(0.5+0.5*Math.sin(GLD.t*6+j));c.fillRect(Math.cos(an)*r-1.2,Math.sin(an)*r-1.2,2.4,2.4)}c.restore()}
// win fireworks: a few bursts around the camera after a first place
function fwStep(dt){if(FWK.t<=0)return;FWK.t-=dt;FWK.n-=dt;if(FWK.n<=0){FWK.n=0.32+Math.random()*0.3;var x=cam.x+(Math.random()-0.5)*VW*0.7,y=cam.y-H*0.15+(Math.random()-0.5)*H*0.4,q;for(q=0;q<28;q++){var an=q/28*6.283,v=120+Math.random()*40;emit(x,y,Math.cos(an)*v,Math.sin(an)*v,0.8+Math.random()*0.3,q%2?5:14)}}}
function stepP(dt){for(var i=0;i<PN;i++){if(pL[i]<=0)continue;pL[i]-=dt;pX[i]+=pVX[i]*dt;pY[i]+=pVY[i]*dt}}
function drawP(){for(var i=0;i<PN;i++){if(pL[i]<=0)continue;var a=Math.min(1,pL[i]*2.2),k=pK[i];if(k===0){ctx.fillStyle='rgba(214,186,140,'+(0.5*a)+')';ctx.beginPath();ctx.arc(pX[i],pY[i],4+(1-a)*6,0,7);ctx.fill()}else if(k===1){ctx.fillStyle='rgba(255,246,224,'+(0.55*a)+')';ctx.beginPath();ctx.arc(pX[i],pY[i],3+(1-a)*7,0,7);ctx.fill()}else if(k===2){ctx.fillStyle=(i&1)?'#9a7a5a':'#6e5238';ctx.fillRect(pX[i],pY[i],2,2)}else if(k===4){ctx.fillStyle=(i&1)?'#6ab04c':'#4f9040';ctx.fillRect(pX[i],pY[i],2,2)}else if(k===5){ctx.fillStyle=['#e85446','#ffcf4a','#5aa0e6','#7fcf6a','#ff9ab5'][i%5];ctx.fillRect(pX[i],pY[i],3,2+(i&1))}else if(k===6){var s6=1+Math.ceil(a*3);ctx.fillStyle=a>0.6?'#fff8d0':(a>0.3?'#ffd84a':'#ff9a3a');ctx.fillRect(pX[i]-s6/2,pY[i]-s6/2,s6,s6)}else if(k===8){ctx.fillStyle='rgba(120,108,102,'+(0.42*a)+')';ctx.beginPath();ctx.arc(pX[i],pY[i],2.5+(1-a)*6,0,7);ctx.fill()}else if(k===7){ctx.fillStyle=(i&1)?'#eaf8ff':'#7cc8f0';ctx.fillRect(pX[i],pY[i],3,3)}else if(k>=9){ctx.fillStyle=k===9?'#8fd8ff':(k===10?'#ffa53a':'#ff5fa8');var s9=2+Math.ceil(a*2);ctx.fillRect(pX[i]-s9/2,pY[i]-s9/2,s9,s9)}else{ctx.fillStyle='rgba(255,226,120,'+a+')';ctx.fillRect(pX[i],pY[i],2,2)}}}
var demo=false,vibS={n:0,ok:0,no:0,err:0};
function vibRaw(p){if(!navigator.vibrate)return -1;var q=p;vibS.n++;try{var r=navigator.vibrate(q);if(r)vibS.ok++;else vibS.no++;return r?1:0}catch(e){vibS.err++;return 0}}
function vib(p){if(demo||!opt.vib)return;vibRaw(p)}
function showMsg(t){if(demo)return;els.msg.textContent=t;msgT=1.4}
