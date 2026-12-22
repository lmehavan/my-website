// A small mechanical spider. Each tripod-like support group has four legs.
// Feet stay in screen space until it is time to plant them farther ahead.
(()=>{
 const button=document.getElementById('spiderToggle'),canvas=document.getElementById('crawler');
 const g=canvas.getContext('2d'),tau=Math.PI*2;
 const legs=[-1,1].flatMap(side=>[-1.03,-.39,.35,.99].map((angle,i)=>({side,angle,phase:(i+(side>0?1:0))%2/2})));
 let on=false,frame,last=0,time=0,travel=0,box,scale,theta,x,y,goal,waypoints,index,wait;
 const lerp=(a,b,t)=>a+(b-a)*t;
 function place(a,b){
  return [x+scale*(a*Math.cos(theta)-b*Math.sin(theta)),y+scale*(a*Math.sin(theta)+b*Math.cos(theta))];
 }
 function home(leg,ahead=0){
  return place(leg.side*(44*Math.cos(leg.angle)+3),49*Math.sin(leg.angle)-ahead);
 }
 function start(){
  const w=innerWidth,h=innerHeight;
  scale=w<680?.63:.89;box=Math.ceil(160*scale);
  const d=Math.min(2,devicePixelRatio);
  canvas.width=canvas.height=Math.round(box*d);canvas.style.width=canvas.style.height=box+'px';
  const margin=Math.round(59*scale),top=margin+12,bottom=h-margin-14;
  waypoints=[[.9,.48],[.99,.08],[.7,.02],[.32,.14],[0,.03],[.02,.62],[.17,.95],[.52,.97],[.8,.61],[.97,.74],[.96,.24],[.66,.42],[.12,.8],[.01,.38],[.26,.04],[.74,.03]].map(([u,v])=>[margin+u*(w-2*margin),top+v*(bottom-top)]);
  x=w-margin-32;y=h-Math.max(110,margin+80);
  index=0;goal=waypoints[index];theta=Math.atan2(goal[0]-x,y-goal[1]);
  time=travel=wait=last=0;
  legs.forEach(l=>{l.foot=home(l);l.lifting=false});
 }
 function ellipse(x,y,a,b,paint){
  g.fillStyle=paint;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill();
 }
 function alloy(x,y,r){
  const m=g.createRadialGradient(x-r*.44,y-r*.52,0,x,y,r);
  ['#f9f5ff','#b5a1dc','#35255a','#100b21','#251640','#a970ff'].forEach((c,i)=>m.addColorStop([0,.12,.32,.59,.83,1][i],c));
  return m;
 }
 function bone(a,b,r){
  const [x1,y1]=a,[x2,y2]=b;
  g.save();g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));
  const length=Math.hypot(x2-x1,y2-y1),m=g.createLinearGradient(0,-r,0,r);
  ['#ae84ff','#f6eaff','#40365d','#0e0a1f','#814adb'].forEach((c,i)=>m.addColorStop(i/4,c));
  g.beginPath();g.moveTo(0,-r*.67);g.lineTo(length*.31,-r);g.lineTo(length,-r*.28);
  g.lineTo(length,r*.27);g.lineTo(length*.31,r);g.lineTo(0,r*.67);g.closePath();g.fillStyle=m;g.fill();g.restore();
 }
 function draw(){
  const d=canvas.width/box;
  canvas.style.transform='translate3d('+(x-box/2)+'px,'+(y-box/2)+'px,0)';
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,box,box);g.translate(box/2,box/2);g.scale(scale,scale);
  const bob=Math.sin(travel*tau*2)*1.15;
  ellipse(0,6,18,21,'#03000e77');
  for(const l of legs){
   const u=(travel+l.phase)%1;
   let lift=0;
   if(u<.43){
    if(!l.lifting){l.from=l.foot;l.to=home(l,9);l.lifting=true}
    const t=u/.43;
    lift=9*Math.sin(Math.PI*t);
    l.foot=l.from.map((v,i)=>lerp(v,l.to[i],t*t*(3-2*t)));
   }else if(l.lifting){l.lifting=false;l.foot=l.to}
   const p=place(8*l.side,10*l.angle);
   const hip=[(p[0]-x)/scale,(p[1]-y)/scale+bob];
   const foot=[(l.foot[0]-x)/scale,(l.foot[1]-y)/scale-lift*.45];
   // Two 28-unit segments. Project the raised knee toward the viewer.
   const dx=foot[0]-hip[0],dy=foot[1]-hip[1],dz=lift-8;
   const distance=Math.hypot(dx,dy,dz),bend=Math.sqrt(Math.max(0,28*28-distance*distance/4));
   const knee=[hip[0]+dx*.5+dy/distance*bend*l.side*.44,hip[1]+dy*.5-dx/distance*bend*l.side*.44-bend*.43-lift*.6];
   ellipse(foot[0],foot[1]+2,2.4,1.5,'#110e1e88');
   bone(hip,knee,4);bone(knee,foot,3);ellipse(...knee,3.6,3.6,alloy(...knee,3.6));ellipse(...knee,1.45,1.45,'#e6aaff');
  }
  g.rotate(theta);g.translate(0,bob);
  ellipse(0,10,14,17,alloy(0,10,16));ellipse(0,-9,12,12,alloy(0,-9,12));
  g.shadowColor='#bd56ff';g.shadowBlur=d*6;
  for(const s of [-1,1]){
   g.strokeStyle='#c077ff';g.lineWidth=1.65;g.beginPath();g.moveTo(0,23);g.quadraticCurveTo(s*12,14,0,5);g.stroke();
   ellipse(s*4,-14,2.6,2.9,'#faf1ff');ellipse(s*8,-11,1.2,1.4,'#e48dff');
  }
  g.shadowBlur=0;
 }
 function tick(t){
  if(!on||document.hidden)return;
  const dt=Math.min(.042,(t-last)/1000);last=t;time+=dt;
  const dx=goal[0]-x,dy=goal[1]-y;
  let turn=Math.atan2(dx,-dy)-theta;turn=Math.atan2(Math.sin(turn),Math.cos(turn));
  const step=Math.sign(turn)*Math.min(Math.abs(turn),dt*4.8);
  theta+=step;
  wait-=dt;
  const dist=Math.hypot(dx,dy);
  const speed=(100+24*Math.sin(time*3))*scale*Math.max(0,Math.cos(turn))*(wait>0?0:1);
  const length=Math.min(speed*dt,dist);
  x+=length*Math.sin(theta);y-=length*Math.cos(theta);
  travel+=length/(scale*31)+Math.abs(step)*1.34;
  if(dist<9){index=(index+1)%waypoints.length;goal=waypoints[index];wait=index%3===1?.45:0}
  draw();frame=requestAnimationFrame(tick);
 }
 function resume(){cancelAnimationFrame(frame);if(on&&!document.hidden)frame=requestAnimationFrame(tick)}
 button.onclick=()=>{
  on=!on;button.setAttribute('aria-checked',String(on));button.querySelector('span').textContent=on?'On':'Off';
  canvas.hidden=!on;
  if(on)start();resume();
 };
 window.addEventListener('resize',()=>{if(on)start()});
 document.addEventListener('visibilitychange',resume);
})();
