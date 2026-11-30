import os, sys
HERE=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
OUT=os.environ.get('TCW','/tmp/tcw')
os.makedirs(OUT,exist_ok=True)
src=open(os.path.join(ROOT,'play','index.html')).read()
drv=open(sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'hard-driver.js')).read().strip()
hook="window.__tsSim=function(maxS,dt){dt=dt||1/60;var n=0,mx=maxS/dt;window.__off=[];var po=0;while(st==='run'&&!finished&&n<mx){if(count<=0&&!finished)runTime+=dt*1000;update(dt);n++;var o=Math.abs(car.lat||0)>rw(car.idx||0)+4;if(o&&!po)window.__off.push([Math.round(100*(((car.p%L)+L)%L)/L),car.lap,Math.round(car.sv||0),Math.round(car.lat)]);po=o}return n};\nwindow.__tsInfo=function(){return{p:car.p,L:L,lap:car.lap,lat:car.lat,rwi:rw(car.idx||0),fin:finished,st:st,offT:offT,rt:runTime,rk:rank(),nR:nRam,boost:nBst}};\n"
k="window.__tc={"
assert src.count(k)==1
out=src.replace(k,drv+"\n"+hook+k)
open(os.path.join(OUT,'index.html'),'w').write(out)
