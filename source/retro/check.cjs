const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {A,make,tick,replay}=require('./sim.cjs');
const {prove}=require('./solve.cjs');
const tree=require('./tree.json');
for(const f of tree.tree.filter(f=>f.type==='blob'&&f.path!=='package.json')){
 const bytes=fs.readFileSync('./public/'+f.path);
 assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),f.sha,f.path);
}
function embedded(d){return d.gems.filter(({x,y})=>d.tiles[y][x]===1).length}
function idle(d){let g=make(d),i=0;while(i<300&&g._state==='playing'){tick(g,0);i++}return [i,g._lives]}
assert.deepEqual(A.map(idle),[[43,1],[13,1]]);
assert.deepEqual(A.map(embedded),[0,4]);
console.log('Original source hash and regression checks passed.');
const B=[1,2].map(n=>require('./B/level'+n+'.json'));
for(let i=0;i<2;i++){
 const a=A[i],b=B[i];
 assert.deepEqual(Object.keys(b).sort(),Object.keys(a).sort());
 for(const k of Object.keys(a))if(k!=='tiles')assert.deepEqual(b[k],a[k],k);
 assert.equal(b.gems.length,a.gems.length);
 assert.equal(b.tiles.length,a.tiles.length);
 assert.equal(embedded(b),0);
 for(let y=0;y<a.tiles.length;y++){
  assert.equal(b.tiles[y].length,a.tiles[y].length);
  for(let x=0;x<a.tiles[y].length;x++)if(a.tiles[y][x]>=3||b.tiles[y][x]>=3)assert.equal(b.tiles[y][x],a.tiles[y][x]);
 }
 assert.deepEqual(idle(b),[300,3],'safe entry on '+(i+1));
 let g=make(b);
 for(let frame=0;frame<950;frame++){
  tick(g,0);
  for(const e of g._enemies)assert(e.y<384,'never drop a patrol out of the world');
 }
 for(let v of ['A','B']){
  const data=v==='A'?a:b;
  const {seq}=require('./path-'+v+(i+1)+'.json');
  const r=prove(data,seq);
  assert.deepEqual(r.state.slice(0,2),['levelComplete',3]);
  assert.equal(r.double,0);
  if(v==='B'&&i===0){
    assert(r.landings.some(([t,x,y])=>y===9&&x>=48&&x<=51),'route uses the recovery ledge');
    const control=structuredClone(b);
    for(const x of [49,50])control.tiles[9][x]=a.tiles[9][x];
    const miss=prove(control,seq);
    assert.equal(miss.points.findIndex(p=>p[3]==='dead')+1,446,'same inputs without ledge');
  }
  if(v==='B'&&i===1){
    const freed=r.g._level.gems.filter(g=>a.tiles[g.y][g.x]===1);
    assert.equal(freed.length,4);
    assert(freed.every(g=>g.collected),'the route collects all four exposed gems');
  }
 }
}
console.log('PASS original module hashes, frozen rules and spawns, collision, exits, pickups, 4 full-life routes');
