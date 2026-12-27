const assert = require('node:assert/strict');
const {makeState,step,blocked,MAP,nearTrace,reset} = require('./controller.cjs');
let s=makeState();
for(let i=0;i<120;i++)step(s,{x:0,z:-1},1/120);
assert(s.z<MAP.start.z-3 && s.z>MAP.start.z-6,'walk speed in measured bounds');
let a=makeState(),b=makeState();
for(let i=0;i<120;i++){step(a,{x:1,z:0},1/120);step(b,{x:1,z:1},1/120)}
assert(Math.abs(Math.hypot(b.x-MAP.start.x,b.z-MAP.start.z)-(a.x-MAP.start.x))<0.01,'diagonal normalized');
s={...makeState(),x:0,z:-14};for(let i=0;i<500;i++)step(s,{x:0,z:-1},1/120);
assert(s.z<-16,'front doorway is traversable');
s={...makeState(),x:5,z:-14};for(let i=0;i<240;i++)step(s,{x:0,z:-1},1/120);
assert(s.z>-15+MAP.radius,'solid front wall blocks player');
const tree=MAP.trees[0];assert(blocked(tree.x,tree.z),'trunk has collision');
assert(!MAP.trees.some(t=>Math.abs(t.x)<9&&t.z<-1&&t.z>-15),'house approach retains a clear landmark view');
assert(blocked(25,0),'world boundary blocks escape');
// Independent flood fill of configuration space proves all rooms and return are connected.
const cell=.25,key=(x,z)=>x+','+z,start=[0,96],queue=[start],seen=new Set([key(...start)]);
for(let i=0;i<queue.length;i++){const [x,z]=queue[i];for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz,k=key(nx,nz);if(!seen.has(k)&&!blocked(nx*cell,nz*cell)){seen.add(k);queue.push([nx,nz]);}}}
for(const t of MAP.traces)assert(seen.has(key(Math.round(t.x/cell),Math.round(t.z/cell))),'reachable trace '+t.id);
for(const p of [{x:-12,z:5},{x:0,z:5},{x:0,z:-17},{x:4,z:-25},{x:-4,z:-25},MAP.start])assert(seen.has(key(Math.round(p.x/cell),Math.round(p.z/cell))),'route/return reachable '+JSON.stringify(p));
s=makeState();for(const t of MAP.traces){s.x=t.x;s.z=t.z;assert.equal(nearTrace(s).id,t.id);s.found.add(t.id);}assert.equal(s.found.size,3);
reset(s);assert.equal(s.found.size,0);assert.equal(s.z,MAP.start.z);
console.log('PASS: movement bounds, normalized input, front door, wall/tree/boundary collision, both stream crossings, all traces, room loop and return ('+seen.size+' navigable samples), trace proximity, reset');
