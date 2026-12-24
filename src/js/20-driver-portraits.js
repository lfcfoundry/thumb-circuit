// ---- v7.73 Driver Bank: 24 painted portraits (128 px) matched to 24 driver names. Pure canvas, no assets. ----
var PBK=[
{id:'juno',n:'Juno',sk:'#f2c29a',hs:0,hc:'#6a4630',eye:0,mo:0,ac:['freckles'],bg:'#fff0b0',su:'#f08a2c'},
{id:'milo',n:'Milo',sk:'#c98d5a',hs:10,hc:'#2e2018',eye:1,mo:1,ac:[],bg:'#d8f2e8',su:'#3fa856'},
{id:'zara',n:'Zara',sk:'#8a5a3a',hs:17,hc:'#1e1612',eye:1,mo:0,ac:['stud'],bg:'#ead8fa',su:'#8a4ac8'},
{id:'kai',n:'Kai',sk:'#e8b78a',hs:5,hc:'#2f9ec8',eye:3,mo:2,ac:['goggles'],bg:'#cfe6ff',su:'#3f78c8'},
{id:'nia',n:'Nia',sk:'#6e4630',hs:20,hc:'#1e1612',eye:2,mo:1,ac:['stud'],bg:'#ffd9a0',su:'#e24a3a'},
{id:'theo',n:'Theo',sk:'#ffd9b8',hs:8,hc:'#c9812e',eye:0,mo:2,ac:['glasses'],bg:'#d8f2c8',su:'#4a9a48'},
{id:'luna',n:'Luna',sk:'#f5c9a8',hs:15,hc:'#2a2a4a',eye:1,mo:0,ac:[],bg:'#e8d8f8',su:'#6a5ad6'},
{id:'ravi',n:'Ravi',sk:'#b97a4c',hs:0,hc:'#1e1612',eye:0,mo:1,ac:['stache'],bg:'#fff0b0',su:'#e8862e'},
{id:'maya',n:'Maya',sk:'#a8683e',hs:4,hc:'#2e2018',eye:2,mo:0,ac:['headband'],bg:'#ffe0e8',su:'#e0507a'},
{id:'finn',n:'Finn',sk:'#ffd0b0',hs:13,hc:'#2f78c8',eye:0,mo:4,ac:['freckles'],bg:'#cfe6ff',su:'#2fa8a0'},
{id:'amara',n:'Amara',sk:'#7a4a30',hs:9,hc:'#1e1612',eye:1,mo:1,ac:[],bg:'#fff0b0',su:'#c8922a'},
{id:'leo',n:'Leo',sk:'#e0a878',hs:3,hc:'#8a5a3a',eye:3,mo:2,ac:['scar'],bg:'#f2dcc8',su:'#6a4a30'},
{id:'suki',n:'Suki',sk:'#f8d8b8',hs:16,hc:'#1e1a2a',eye:2,mo:0,ac:[],bg:'#d8f2e8',su:'#2f9e8a'},
{id:'omar',n:'Omar',sk:'#a0683e',hs:11,hc:'#e24a3a',eye:0,mo:1,ac:['beard','headband'],bg:'#ead8fa',su:'#8a4ac8'},
{id:'ivy',n:'Ivy',sk:'#f2c29a',hs:12,hc:'#3fa856',eye:1,mo:0,ac:['freckles'],bg:'#d8f2c8',su:'#2f7a3a'},
{id:'diego',n:'Diego',sk:'#c48a5a',hs:14,hc:'#e24a3a',eye:3,mo:2,ac:['stache'],bg:'#ffd9a0',su:'#c83a2a'},
{id:'priya',n:'Priya',sk:'#b0784a',hs:2,hc:'#1e1612',eye:1,mo:0,ac:['stud'],bg:'#ffe0e8',su:'#d6507a'},
{id:'jax',n:'Jax',sk:'#ffd9b8',hs:5,hc:'#e8862e',eye:0,mo:4,ac:['bandaid'],bg:'#fff0b0',su:'#4a4a5a'},
{id:'rosa',n:'Rosa',sk:'#d49a6a',hs:18,hc:'#3a2418',eye:2,mo:1,ac:[],bg:'#fde0c8',su:'#e0507a'},
{id:'ezra',n:'Ezra',sk:'#5e3a28',hs:0,hc:'#14100c',eye:0,mo:0,ac:['glasses'],bg:'#d8e8ff',su:'#3a5ab8'},
{id:'tess',n:'Tess',sk:'#f8d0b0',hs:3,hc:'#e8c04a',eye:1,mo:1,ac:[],bg:'#cfe6ff',su:'#2f78c8'},
{id:'malik',n:'Malik',sk:'#7a4a30',hs:12,hc:'#6a4ac8',eye:0,mo:2,ac:[],bg:'#e8d8f8',su:'#5a3a9a'},
{id:'hana',n:'Hana',sk:'#f5d0b0',hs:9,hc:'#c8507a',eye:2,mo:0,ac:[],bg:'#ffe0e8',su:'#e0507a'},
{id:'sam',n:'Sam',sk:'#e8b78a',hs:8,hc:'#4a3228',eye:3,mo:0,ac:['scarf'],bg:'#d8f2e8',su:'#3fa856'}
],pfC={};
function pShade(h,a){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,t=a<0?0:255,p=Math.abs(a);return 'rgb('+Math.round((t-r)*p+r)+','+Math.round((t-g)*p+g)+','+Math.round((t-b)*p+b)+')'}
function pFind(id){for(var i=0;i<PBK.length;i++)if(PBK[i].id===id)return PBK[i];return null}
function pFaceCv(id){if(pfC[id])return pfC[id];var f=pFind(id)||PBK[0],c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),K='#4a3228',has=function(a){return f.ac.indexOf(a)>=0};
 g.lineJoin='round';g.lineCap='round';g.lineWidth=3.2;g.strokeStyle=K;
 function ell(x,y,rx,ry,fill,st){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(fill){g.fillStyle=fill;g.fill()}if(st!==0)g.stroke()}
 function grad(x,y,r,a,b){var q=g.createRadialGradient(x-r*0.3,y-r*0.4,r*0.1,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);return q}
 g.save();g.beginPath();g.arc(64,64,61,0,7);g.clip();
 g.fillStyle=f.bg;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.34)';for(var ra=0;ra<10;ra++){g.beginPath();g.moveTo(64,70);g.arc(64,70,90,ra*0.6283+0.1,ra*0.6283+0.38);g.closePath();g.fill()}
 // shoulders and suit
 g.fillStyle=grad(64,130,46,pShade(f.su,0.18),pShade(f.su,-0.12));g.beginPath();g.ellipse(64,134,50,36,0,0,7);g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.85)';g.fillRect(58,104,12,26);g.fillStyle=f.su;g.fillRect(61,104,6,26);
 g.fillStyle='#fff8e6';g.beginPath();g.moveTo(46,100);g.lineTo(64,118);g.lineTo(82,100);g.lineTo(76,96);g.lineTo(64,106);g.lineTo(52,96);g.closePath();g.fill();g.stroke();
 if(has('scarf')){g.fillStyle='#e24a3a';g.beginPath();g.moveTo(42,98);g.quadraticCurveTo(64,112,86,98);g.lineTo(84,108);g.quadraticCurveTo(64,122,44,108);g.closePath();g.fill();g.stroke()}
 // neck
 g.fillStyle=pShade(f.sk,-0.18);g.fillRect(54,92,20,14);g.beginPath();g.moveTo(54,92);g.lineTo(54,104);g.moveTo(74,92);g.lineTo(74,104);g.stroke();
 // back hair
 var hc=f.hc,hd=pShade(hc,-0.22),hl='rgba(255,255,255,.4)',hs=f.hs;
 g.fillStyle=hc;
 if(hs===1){ell(64,50,46,40,hc)}
 if(hs===2||hs===6||hs===7||hs===15){g.beginPath();g.moveTo(26,60);g.quadraticCurveTo(22,110,36,112);g.lineTo(92,112);g.quadraticCurveTo(106,110,102,60);g.closePath();g.fill();g.stroke()}
 if(hs===3){g.beginPath();g.moveTo(90,44);g.quadraticCurveTo(122,48,112,96);g.quadraticCurveTo(100,80,96,60);g.closePath();g.fill();g.stroke()}
 if(hs===4)ell(64,17,15,13,hc);
 if(hs===9){ell(24,48,13,18,hc);ell(104,48,13,18,hc)}
 if(hs===16){g.beginPath();g.moveTo(26,56);g.quadraticCurveTo(20,100,38,103);g.lineTo(90,103);g.quadraticCurveTo(108,100,102,56);g.closePath();g.fill();g.stroke()}
 if(hs===17){ell(27,32,15,15,hc);ell(101,32,15,15,hc)}
 if(hs===18){for(var cq=0;cq<12;cq++){var an=Math.PI*(0.95+cq*0.1);ell(64+Math.cos(an)*41,64+Math.sin(an)*38,11,11,hc)}ell(24,78,9,9,hc);ell(104,78,9,9,hc)}
 // ears
 ell(29,70,6,8,f.sk);ell(99,70,6,8,f.sk);
 if(has('stud')){ell(29,79,2.6,2.6,'#ffd25a');ell(99,79,2.6,2.6,'#ffd25a')}
 // head
 g.fillStyle=grad(64,68,40,pShade(f.sk,0.22),pShade(f.sk,-0.06));g.beginPath();g.ellipse(64,68,35,37,0,0,7);g.fill();g.stroke();
 g.fillStyle='rgba(0,0,0,.06)';g.beginPath();g.ellipse(64,98,26,7,0,0,7);g.fill();
 // cheeks
 g.fillStyle='rgba(240,104,104,.38)';ell(42,82,7,5,'rgba(240,104,104,.38)',0);ell(86,82,7,5,'rgba(240,104,104,.38)',0);
 if(has('freckles')){g.fillStyle=pShade(f.sk,-0.28);[[38,78],[43,81],[47,77],[81,77],[85,81],[90,78],[41,75],[87,75]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],1.5,0,7);g.fill()})}
 // eyes
 var ex=[48,80],ey=70;ex.forEach(function(x,i){
  if(f.eye===2){g.beginPath();g.arc(x,ey+3,7,Math.PI*1.12,Math.PI*1.88);g.lineWidth=3.6;g.stroke();g.lineWidth=3.2}
  else if(f.eye===3){ell(x,ey,6.5,7.5,'#fff8ec');ell(x+(i?-1:1),ey+1,4.2,4.8,'#4a3228',0);g.fillStyle='#fff';g.beginPath();g.arc(x+(i?-2:0),ey-1,1.4,0,7);g.fill();g.fillStyle=f.sk;g.beginPath();g.rect(x-8,ey-9,16,8);g.fill();g.beginPath();g.moveTo(x-7,ey-1);g.lineTo(x+7,ey-1);g.stroke();g.beginPath();g.moveTo(x-8,ey-(i?9:5));g.lineTo(x+8,ey-(i?5:9));g.lineWidth=3.8;g.stroke();g.lineWidth=3.2}
  else if(f.eye===1){ell(x,ey,8,9.5,'#fff');ell(x,ey+1,5.4,6.6,i?'#3a78c8':'#3a78c8',0);ell(x,ey+1.6,3,3.6,'#1e1612',0);g.fillStyle='#fff';g.beginPath();g.arc(x-2,ey-2,2,0,7);g.fill();g.beginPath();g.arc(x+2,ey+3,1,0,7);g.fill();g.beginPath();g.moveTo(x-8,ey-8);g.quadraticCurveTo(x,ey-12,x+8,ey-8);g.lineWidth=2.4;g.stroke();g.lineWidth=3.2}
  else{ell(x,ey,5.2,6.4,'#2a1e18',0);g.fillStyle='#fff';g.beginPath();g.arc(x-1.6,ey-2,2,0,7);g.fill();g.beginPath();g.arc(x+1.8,ey+2,1,0,7);g.fill();g.beginPath();g.moveTo(x-7,ey-10);g.quadraticCurveTo(x,ey-13,x+7,ey-10);g.lineWidth=2.6;g.stroke();g.lineWidth=3.2}});
 // nose and mouth
 g.lineWidth=2.4;g.beginPath();g.moveTo(62,78);g.quadraticCurveTo(64,83,67,81);g.stroke();g.lineWidth=3.2;
 var m=f.mo;if(m===0){g.beginPath();g.moveTo(53,90);g.quadraticCurveTo(64,100,75,90);g.stroke()}
 else if(m===1){g.beginPath();g.moveTo(52,88);g.quadraticCurveTo(64,104,76,88);g.closePath();g.fillStyle='#fff8ec';g.fill();g.stroke();g.fillStyle='#e0607a';g.beginPath();g.ellipse(64,96,6,3.4,0,0,7);g.fill()}
 else if(m===2){g.beginPath();g.moveTo(54,91);g.quadraticCurveTo(66,98,78,86);g.stroke()}
 else if(m===3){ell(64,93,4,5,'#7a2a2a')}
 else{g.beginPath();g.moveTo(50,87);g.quadraticCurveTo(64,110,78,87);g.closePath();g.fillStyle='#7a2a2a';g.fill();g.stroke();g.fillStyle='#fff8ec';g.fillRect(55,88,18,4)}
 if(has('stache')){g.fillStyle=hd;g.beginPath();g.moveTo(64,86);g.quadraticCurveTo(52,80,44,88);g.quadraticCurveTo(54,92,64,88);g.quadraticCurveTo(74,92,84,88);g.quadraticCurveTo(76,80,64,86);g.fill();g.stroke()}
 if(has('beard')){g.fillStyle=hd;g.beginPath();g.moveTo(29,76);g.quadraticCurveTo(32,112,64,112);g.quadraticCurveTo(96,112,99,76);g.quadraticCurveTo(92,92,80,92);g.quadraticCurveTo(64,84,48,92);g.quadraticCurveTo(36,92,29,76);g.fill();g.stroke();g.strokeStyle=K;g.beginPath();g.moveTo(54,93);g.quadraticCurveTo(64,100,74,93);g.stroke()}
 if(has('braid')){[[106,84],[108,96],[106,108]].forEach(function(p){ell(p[0],p[1],6,8,hc)});ell(106,116,4,3,'#e24a3a')}
 if(has('scar')){g.strokeStyle='#e8b0a0';g.lineWidth=2.6;g.beginPath();g.moveTo(84,58);g.lineTo(92,70);g.stroke();g.strokeStyle=K;g.lineWidth=3.2}
 if(has('bandaid')){g.save();g.translate(88,84);g.rotate(-0.6);g.fillStyle='#f2c898';g.fillRect(-8,-3.4,16,6.8);g.lineWidth=2;g.strokeRect(-8,-3.4,16,6.8);g.restore();g.lineWidth=3.2}
 // front hair and hats
 g.fillStyle=hc;
 function band(y0,col){g.fillStyle=col;g.beginPath();g.moveTo(28,y0+6);g.quadraticCurveTo(64,y0-8,100,y0+6);g.lineTo(100,y0+16);g.quadraticCurveTo(64,y0+2,28,y0+16);g.closePath();g.fill();g.stroke()}
 function top(y,col){g.fillStyle=col||hc;g.beginPath();g.moveTo(29,68);g.quadraticCurveTo(24,32,64,y);g.quadraticCurveTo(104,32,99,68);g.quadraticCurveTo(96,52,84,48);g.quadraticCurveTo(64,56,44,48);g.quadraticCurveTo(32,52,29,68);g.closePath();g.fill();g.stroke()}
 if(hs===0||hs===3||hs===4)top(22);
 else if(hs===1){top(26)}
 else if(hs===2||hs===7){top(24);g.beginPath();g.moveTo(40,50);g.quadraticCurveTo(52,60,64,46);g.quadraticCurveTo(78,60,90,50);g.lineTo(90,44);g.lineTo(40,44);g.closePath();g.fill()}
 else if(hs===5){top(30);g.fillStyle=hc;g.beginPath();g.moveTo(52,36);g.lineTo(56,10);g.lineTo(64,24);g.lineTo(72,8);g.lineTo(76,36);g.closePath();g.fill();g.stroke()}
 else if(hs===6){top(24);ell(24,92,6,14,hc);ell(104,92,6,14,hc)}
 else if(hs===8){top(24);g.beginPath();g.moveTo(34,48);g.quadraticCurveTo(70,28,100,56);g.quadraticCurveTo(82,40,60,50);g.closePath();g.fill();g.stroke()}
 else if(hs===9){top(26)}
 else if(hs===10){g.beginPath();[[32,48],[26,36],[36,24],[48,22],[56,14],[70,14],[80,22],[92,22],[100,34],[98,50]].forEach(function(p,j){j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.quadraticCurveTo(64,40,32,48);g.closePath();g.fill();g.stroke();ell(46,26,9,8,hc);ell(64,18,10,8,hc);ell(84,26,9,8,hc)}
 else if(hs===15){top(24);g.beginPath();g.moveTo(30,66);g.quadraticCurveTo(34,34,70,36);g.quadraticCurveTo(100,40,98,60);g.quadraticCurveTo(76,44,54,56);g.quadraticCurveTo(42,62,30,66);g.closePath();g.fill();g.stroke()}
 else if(hs===16){top(26);g.beginPath();g.moveTo(31,62);g.lineTo(31,50);g.quadraticCurveTo(64,36,97,50);g.lineTo(97,62);g.quadraticCurveTo(64,52,31,62);g.closePath();g.fill();g.stroke()}
 else if(hs===17){top(28)}
 else if(hs===18){top(30);[[44,44],[56,40],[68,40],[80,44]].forEach(function(p){ell(p[0],p[1],8,8,hc)})}
 else if(hs===19){top(24);g.beginPath();g.moveTo(34,50);g.quadraticCurveTo(28,6,70,8);g.quadraticCurveTo(102,12,96,50);g.quadraticCurveTo(80,30,34,50);g.closePath();g.fill();g.stroke();ell(32,72,4,9,hc);ell(96,72,4,9,hc)}
 else if(hs===20){top(22);g.beginPath();g.moveTo(30,52);g.quadraticCurveTo(24,6,64,6);g.quadraticCurveTo(104,6,98,52);g.quadraticCurveTo(80,34,64,38);g.quadraticCurveTo(48,34,30,52);g.closePath();g.fill();g.stroke()}
 else if(hs===11){}
 else if(hs===12){top(30,hc);g.fillStyle=pShade(hc,0.2);g.beginPath();g.moveTo(29,52);g.quadraticCurveTo(64,40,99,52);g.lineTo(99,60);g.quadraticCurveTo(64,48,29,60);g.closePath();g.fill();g.stroke();ell(64,16,6,6,pShade(hc,0.3))}
 else if(hs===13){top(32,hc);g.fillStyle=pShade(hc,-0.12);g.beginPath();g.moveTo(30,54);g.quadraticCurveTo(64,44,98,54);g.quadraticCurveTo(110,58,114,66);g.quadraticCurveTo(80,56,30,64);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(64,38,4,0,7);g.fill()}
 else if(hs===14){g.fillStyle=hc;g.beginPath();g.moveTo(27,72);g.quadraticCurveTo(22,24,64,18);g.quadraticCurveTo(106,24,101,72);g.lineTo(92,70);g.quadraticCurveTo(64,36,36,70);g.closePath();g.fill();g.stroke();g.fillStyle='#fff8ec';g.fillRect(56,18,16,22);g.beginPath();g.rect(56,18,16,22);g.stroke();g.fillStyle='#2a2a3a';g.beginPath();g.moveTo(40,54);g.quadraticCurveTo(64,46,88,54);g.lineTo(86,62);g.quadraticCurveTo(64,54,42,62);g.closePath();g.fill();g.stroke()}
 // highlight sheen on hair
 if(hs!==11&&hs!==14){g.strokeStyle=hl;g.lineWidth=4;g.beginPath();g.arc(64,50,30,Math.PI*1.2,Math.PI*1.42);g.stroke();g.strokeStyle=K;g.lineWidth=3.2}
 if(has('headband')){band(50,'#e24a3a')}
 if(has('goggles')){g.fillStyle='#3a3a4a';g.beginPath();g.moveTo(26,44);g.quadraticCurveTo(64,34,102,44);g.lineTo(102,54);g.quadraticCurveTo(64,44,26,54);g.closePath();g.fill();g.stroke();[44,84].forEach(function(x){ell(x,42,11,9,'#8fd8ff');g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(x-3,39,3,0,7);g.fill()})}
 if(has('glasses')){g.lineWidth=3;[48,80].forEach(function(x){ell(x,70,11,10,'rgba(200,230,255,.28)')});g.beginPath();g.moveTo(59,69);g.lineTo(69,69);g.stroke();g.lineWidth=3.2}
 g.restore();g.beginPath();g.arc(64,64,61,0,7);g.lineWidth=4;g.stroke();
 return pfC[id]=c}
function pFaceEl(id,px){var c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(pFaceCv(id),0,0);c.style.width=c.style.height=px+'px';c.className='face pface';return c}

