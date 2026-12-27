const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {makeState,MAP,step,nearTrace,terrainY,floor}=require('./controller.cjs');
const source=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const game=source('game.js');
assert.equal(typeof terrainY,'function','Stream bed needs its own visual height');
for(let x=-23;x<=23;x+=.25)for(let z=3.55;z<=6.45;z+=.05)assert(terrainY(x,z)<-.016,'exposed bed at '+[x,z]);
assert.equal(floor(0,5),.24);assert.equal(floor(-12,5),.09);
assert(game.includes('terrainY(p.getX(i),p.getZ(i)-3)'));
assert(!game.includes('around the hearth'));
assert(!source('LEVEL.md').includes('after the interior turn'));
assert.deepEqual(JSON.parse(source('map.json')),MAP);
const s=makeState();let ticks=0;const motion=[[s.x,s.z,s.y]];
function go(x,z){
  for(let i=0;i<1200;i++){
    const dx=x-s.x,dz=z-s.z,l=Math.hypot(dx,dz);
    if(l<.14)return;
    step(s,{x:dx/Math.max(l,.72),z:dz/Math.max(l,.72)},1/90);ticks++;
    if(ticks%3===0)motion.push([s.x,s.z,s.y]);
  }
  throw Error('Stopped at '+[s.x,s.z]+' heading for '+[x,z]);
}
const visit=id=>{const t=nearTrace(s);assert.equal(t?.id,id);s.found.add(t.id);};
go(0,14);go(0,5);go(0,-2);go(-2,-7);go(0,-13);go(0,-16.6);
go(-4.1,-17);visit('letter');go(0,-16.6);go(4,-17);visit('boots');
go(2,-17);go(2,-21);go(3.8,-21);go(3.8,-25.6);visit('chart');go(3.8,-21);go(-2.7,-21);go(-2.7,-24.8);
assert(Math.hypot(s.x-MAP.goal.x,s.z-MAP.goal.z)<2.5);s.complete=s.found.size===3;
go(-2.7,-21);go(-1.31,-21);go(-1.31,-16.7);go(0,-16.6);go(0,-13);
for(const p of MAP.paths[1].slice().reverse())go(...p);
go(0,24);assert(s.returned&&s.complete);
if(process.argv.includes('--export')){
  fs.writeFileSync(path.join(__dirname,'walk.json'),JSON.stringify(motion.map(a=>a.map(v=>+v.toFixed(5)))));
}
console.log('PASS: river visibility, crossing elevations, map, field notes, uninterrupted controller path via bridge, three traces, goal and ford return',ticks,'ticks');
