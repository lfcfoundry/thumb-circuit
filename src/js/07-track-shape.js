/* closed-loop track from control points (units of 100 world px scaled by K) */
var TRK=(function(){
 var K=80,DS=14;
 var P0=[[0,0],[12,0],[23,-3],[30,-10],[28,-18],[20,-19],[14,-25],[18,-33],[9,-39],[-2,-35],[-4,-25],[-11,-18],[-12,-8],[-6,-2]];
 function cr(p0,p1,p2,p3,t){var t2=t*t,t3=t2*t;return [0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
  0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]}
 function build(Q){var P=Q||P0;
  var n=P.length,pts=[],i,k;
  for(i=0;i<n;i++){for(k=0;k<24;k++){var q=cr(P[(i+n-1)%n],P[i],P[(i+1)%n],P[(i+2)%n],k/24);pts.push([q[0]*K,q[1]*K])}}
  var m=pts.length,cl=[0];for(i=1;i<=m;i++){var a=pts[i-1],b=pts[i%m];cl.push(cl[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  var L0=cl[m],N=Math.round(L0/DS),ds=L0/N,x=new Float32Array(N),y=new Float32Array(N),j=0;
  for(i=0;i<N;i++){var s=i*ds;while(cl[j+1]<s)j++;var f=(s-cl[j])/(cl[j+1]-cl[j]),a2=pts[j],b2=pts[(j+1)%m];x[i]=a2[0]+(b2[0]-a2[0])*f;y[i]=a2[1]+(b2[1]-a2[1])*f}
  var tg=new Float32Array(N),nx=new Float32Array(N),ny=new Float32Array(N),cu=new Float32Array(N),raw=new Float32Array(N);
  for(i=0;i<N;i++){var p=(i+N-2)%N,q2=(i+2)%N,dx=x[q2]-x[p],dy=y[q2]-y[p];tg[i]=Math.atan2(dx,-dy);nx[i]=Math.cos(tg[i]);ny[i]=Math.sin(tg[i])}
  for(i=0;i<N;i++){var d=tg[(i+1)%N]-tg[(i+N-1)%N];while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;raw[i]=d/(2*ds)}
  for(i=0;i<N;i++){cu[i]=(raw[(i+N-2)%N]+raw[(i+N-1)%N]+raw[i]+raw[(i+1)%N]+raw[(i+2)%N])/5}
  return {N:N,ds:ds,L:L0,x:x,y:y,tg:tg,nx:nx,ny:ny,cu:cu}}
 return {build:build,P:P0,K:K};
})();
if(typeof module!=='undefined')module.exports=TRK;

