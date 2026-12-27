const assert=require('node:assert/strict');
const fs=require('node:fs');
const {trial}=require('./check-routes.cjs');
for(const n of [1,2]){
 const data=require('./C/level'+n+'.json'),base=require('./B/level'+n+'.json');
 const direct=trial(data,require('./path-B'+n+'.json').seq);
 let last=direct;
 const off=data.tiles.length-base.tiles.length;
 const extras=data.gems.slice(base.gems.length);
 const vault=extras.slice(-4);
 const visible=(g,t)=>g.cam.some(([x,y])=>t.x*32+32>x&&t.x*32<x+640&&t.y*32+32>y&&t.y*32<y+400);
 assert(vault.every(t=>!visible(direct,t)),'cache outside normal route view');
 assert(visible(direct,extras[0]),'entry clue is visible');
 for(const id of ['ridge','cache']){
   let fn='./path-C'+n+'-'+id+'.json';
   assert(fs.existsSync(fn),'missing '+id+' route');
   const {seq}=require(fn),result=trial(data,seq),game=result.g;
   assert.equal(game._state,'levelComplete');
   assert.equal(game._lives,3);
   assert.equal(result.trace.length,seq.length);
   assert(result.land.some(([t,x,y])=>y===4)&&result.land.some(([t,x,y])=>y===1));
   assert(result.land.some(([t,x,y])=>y<=0));
   assert(result.positions.some(([x,y,ground])=>ground&&x>=(n===1?30:46)&&x<53&&y>=6));
   assert(game._score>last.g._score&&result.gems>last.gems,'better reward than '+last.g._score);
   assert(result.trace.length>last.trace.length,'longer detour');
   const found=game._level.gems.slice(-4).filter(g=>g.collected).length;
   assert.equal(found,id==='cache'?4:0);
   if(id==='cache')assert(vault.every(t=>visible(result,t)));
   console.log(n,id,seq.length,'steps',result.gems,'gems',game._score,'points',found,'cache gems');
   last=result;
 }
}
