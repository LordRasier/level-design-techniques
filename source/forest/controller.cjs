'use strict';
const MAP={title:'Mosslight House',units:'meters',radius:.38,start:{x:0,z:24},bounds:{xmin:-23,xmax:23,zmin:-36,zmax:30},walls:[
 {x:-4.2,z:-15,w:5.6,d:.35},{x:4.2,z:-15,w:5.6,d:.35},
 {x:-7,z:-22,w:.35,d:14},{x:7,z:-22,w:.35,d:14},{x:0,z:-29,w:14,d:.35},
 {x:0,z:-19,w:.25,d:2},{x:0,z:-25.7,w:.25,d:6.6},
 {x:-5.5,z:-22,w:3,d:.25},{x:-.8,z:-22,w:1.6,d:.25},
 {x:1.3,z:-22,w:2.6,d:.25},{x:6,z:-22,w:2,d:.25}
],furniture:[{x:-5.8,z:-18,w:1.2,d:3},{x:-3.4,z:-19,w:1.6,d:1.4},{x:5.9,z:-18,w:1.5,d:4},{x:3.7,z:-19.4,w:1.7,d:1.4},{x:5.6,z:-27.8,w:2.2,d:1},{x:1.2,z:-26,w:1,d:3},{x:-5.8,z:-26.7,w:1,d:2}],trees:[],traces:[
 {id:'letter',x:-4.4,z:-17.2,title:'A letter never sent',text:'“The river rose again. I left the lantern in the glass room. If you come back, follow its light.”'},
 {id:'boots',x:4.1,z:-17.3,title:'Mud on the kitchen floor',text:'Two pairs of boots. One trail of muddy prints. The table is still set for someone who never returned.'},
 {id:'chart',x:4.2,z:-26,title:'The last weather chart',text:'The keeper marked the floods for thirty years. The final mark points to the glass room, where a seedling still grows.'}
],paths:[[[0,27],[0,16],[1,10],[0,5],[0,-2],[-2,-7],[0,-13],[0,-17]],[[0,14],[-6,12],[-12,9],[-12,2],[-10,-5],[-6,-9],[0,-13]]],goal:{x:-3.8,z:-26.2}};
let seed=1947;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function segDist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
for(let i=0;i<260;i++){let x=rand()*44-22,z=rand()*64-35;if(x>-10&&x<10&&z<-1&&z>-32)continue;if(Math.abs(z-5)<2.4)continue;if(MAP.paths.some(p=>p.slice(1).some((b,j)=>segDist(x,z,p[j],b)<2.7)))continue;if(Math.hypot(x,z-24)<4)continue;MAP.trees.push({x,z,r:.28+rand()*.25,h:5+rand()*4,seed:rand()});}
function blocked(x,z,r=MAP.radius){const b=MAP.bounds;if(x<b.xmin+r||x>b.xmax-r||z<b.zmin+r||z>b.zmax-r)return true;
 if(Math.abs(z-5)<1.45+r && Math.abs(x)>1.8-r && Math.abs(x+12)>2-r)return true;
 for(const o of [...MAP.walls,...MAP.furniture])if(Math.abs(x-o.x)<o.w/2+r&&Math.abs(z-o.z)<o.d/2+r)return true;
 for(const t of MAP.trees)if(Math.hypot(x-t.x,z-t.z)<r+t.r)return true;return false;}
function naturalHeight(x,z){return .08*Math.sin(x*.3)*Math.sin(z*.2);}
function terrainY(x,z){
 const bank=Math.abs(z-5);
 const depth=.26*Math.max(0,Math.min(1,(1.73-bank)/.27));
 return naturalHeight(x,z)-.04-depth;
}
function floor(x,z){
 if(Math.abs(x)<7.3&&z<-14.5&&z>-29.5)return .15;
 if(Math.abs(z-5)<=1.92&&Math.abs(x)<1.8)return .24;
 if(Math.abs(z-5)<=1.77&&Math.abs(x+12)<2)return .09;
 return naturalHeight(x,z);
}
function makeState(){return{x:MAP.start.x,z:MAP.start.z,vx:0,vz:0,y:0,vy:0,found:new Set(),complete:false,returned:false};}
function reset(s){Object.assign(s,makeState());}
function step(s,input,dt){dt=Math.min(dt,1/30);let ix=input.x||0,iz=input.z||0,l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l;}
 const speed=input.run?6:4.1,k=1-Math.exp(-(l?13:18)*dt);s.vx+=(ix*speed-s.vx)*k;s.vz+=(iz*speed-s.vz)*k;
 const n=Math.max(1,Math.ceil(Math.hypot(s.vx,s.vz)*dt/.12));for(let i=0;i<n;i++){let nx=s.x+s.vx*dt/n;if(!blocked(nx,s.z))s.x=nx;else s.vx=0;let nz=s.z+s.vz*dt/n;if(!blocked(s.x,nz))s.z=nz;else s.vz=0;}
 const f=floor(s.x,s.z);if(input.jump&&s.y<=f+.01)s.vy=5.5;s.vy-=16*dt;s.y+=s.vy*dt;if(s.y<f){s.y=f;s.vy=0;}
 if(s.complete&&Math.hypot(s.x-MAP.start.x,s.z-MAP.start.z)<2)s.returned=true;return s;}
function nearTrace(s){return MAP.traces.find(t=>!s.found.has(t.id)&&Math.hypot(s.x-t.x,s.z-t.z)<1.8);}
module.exports={MAP,blocked,floor,terrainY,makeState,step,reset,nearTrace};
