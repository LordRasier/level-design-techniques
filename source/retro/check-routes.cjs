const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {make,tick}=require('./sim.cjs');
const halves=['effd55e4591d7018b6fbc0cdea2aa9beefb2eade72ce093c1f2c1db0e48b9fd0','5fe0c983ab1880642efa8db49738bf9d495eaf3b399572eb4218181004f92246'];
function controls(c){return [(+c&2)?1:(+c&4)?-1:0,!!(+c&1)]}
function trial(data,seq){
 const g=make(data),h=(data.tiles.length-12)*32,trace=[],land=[],cam=[],enemies=[],positions=[];
 for(const c of seq){
  const p=g._player,air=!p.onGround;
  tick(g,...controls(c));
  if(air&&p.onGround)land.push([trace.length,Math.floor(p.centerX/32),(p.bottom-h)/32]);
  trace.push([Math.round(p.x*100),Math.round((p.y-h)*100+1e-8),g._state,g._lives,g._score]);
  cam.push([g._camera.x,g._camera.y]);
  positions.push([p.centerX/32,(p.bottom-h)/32,p.onGround]);
  enemies.push(g._enemies.map(e=>[e.x,Math.round((e.y-h)*100+1e-8),!!e.alive]));
  if(g._state!=='playing')break;
 }
 return {trace,land,g,cam,enemies,positions,gems:g._level.gems.filter(t=>t.collected).length};
}
if(require.main===module)for(const n of [1,2]){
 const b=require('./B/level'+n+'.json');
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync('B/level'+n+'.json')).digest('hex'),halves[n-1]);
 const path='./C/level'+n+'.json';assert(fs.existsSync(path),'C map required for level '+n);
 const c=require(path),off=c.tiles.length-b.tiles.length;
 assert(off>=8 && c.tiles.every(row=>row.length===60));
 assert.equal(c.timeLimit,b.timeLimit);
 assert.equal(c.name,b.name);
 for(const field of ['enemies','powerUps','gems','playerStart']){
   let before=[].concat(b[field]),now=[].concat(c[field]);
   assert.deepEqual(now.slice(0,before.length),before.map(v=>({...v,y:v.y+off})));
   if(field!=='gems')assert.equal(now.length,before.length);
 }
 for(let y=0;y<12;y++)for(let x=0;x<60;x++)
   if(y>=5||b.tiles[y][x]||x<17)assert.equal(c.tiles[y+off][x],b.tiles[y][x]);
 assert(c.gems.length>=b.gems.length+7);
 assert.equal(new Set(c.gems.map(e=>e.x+','+e.y)).size,c.gems.length);
 for(const gem of c.gems)assert.equal(c.tiles[gem.y][gem.x],0);
 const base=require('./path-B'+n+'.json').seq;
 const original=trial(b,base),direct=trial(c,base);
 assert.equal(direct.g._state,'levelComplete');
 assert.deepEqual(direct.trace,original.trace,'direct route changes');
 assert.deepEqual(direct.enemies,original.enemies);
 assert.equal(direct.gems,original.gems);
 console.log('C'+n+' direct matches B in position, enemies, lives and score at each of '+base.length+' ticks');
}
module.exports={controls,trial};
