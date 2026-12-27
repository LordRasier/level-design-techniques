const {make,tick,dt}=require('./sim.cjs');
const {controls}=require('./check-routes.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs');
function run(data,seq){
 const g=make(data);
 let cache=0,high=false,used=false;
 for(const c of seq){
  tick(g,...controls(c));
  const p=g._player;
  if(p._doubleJumpUsed)used=true;
  if(p.onGround&&p.bottom/32<=data.tiles.length-12)high=true;
  if(g._state!=='playing')break;
 }
 const win=g._state==='levelComplete';
 return {win,high,used,cache:win&&g._level.gems.slice(-4).every(t=>t.collected),spike:g._state==='dead'&&g._player.bottom/32-12<=1};
}
function variants(seq){
 const cases=new Set([seq]);
 for(let i=0;i<seq.length;i++){
   if(!(seq[i]%2)||i&&seq[i-1]%2)continue;
   let j=i;while(seq[j]%2)j++;
   for(let dx=-8;dx<=8;dx++)for(const dh of [-6,-3,0,3,6]){
    let a=seq.split('');for(let k=i;k<j;k++)a[k]=String(+a[k]&~1);
    for(let k=Math.max(i+dx,0);k<Math.min(j+dx+dh,a.length);k++)a[k]=String(+a[k]|1);
    cases.add(a.join(''));
   }
 }
 return cases;
}
function jitter(seq,radius,count){
 // Shift all directional and jump edges independently, retaining their order on each channel.
 let state=0xbada55,paths=[];
 const shift=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%(radius*2+1)-radius};
 for(let k=0;k<count;k++){
   let out=Array(seq.length+30).fill(0);
   for(let mask of [1,6]){
    let before=0,start=0;
    for(let i=0;i<seq.length;i++){
     const v=(+seq[i])&mask;
     if(v!==before){
       const edge=Math.max(start,i===0?0:i+shift());
       for(let f=start;f<edge;f++)out[f]|=before;
       start=edge;before=v;
     }
    }
    for(let f=start;f<out.length;f++)out[f]|=before;
   }
   paths.push(out.join(''));
 }
 return paths;
}
function rhythm(n,radius,count=256){
 const b=require('./B/level'+n+'.json'),c=require('./C/level'+n+'.json');
 const out={radius,count,B:0,C:0,onlyC:0,ridge:0,cache:0,highClear:0,cacheClear:0};
 for(const path of jitter(require('./path-B'+n+'.json').seq,radius,count)){
   const a=run(b,path),d=run(c,path);
   if(a.win)out.B++;
   if(d.win)out.C++;
   if(d.win&&!a.win)out.onlyC++;
 }
 for(const kind of ['ridge','cache']){
  const seq=require('./path-C'+n+'-'+kind+'.json').seq;
  for(const path of jitter(seq,radius,count)){
    const t=run(c,path);
    if(t.win)out[kind==='ridge'?'highClear':'cacheClear']++;
    if(kind==='ridge'?t.win&&t.high:t.cache)out[kind]++;
  }
 }
 return out;
}

function measure(n){
 const b=require('./B/level'+n+'.json'),c=require('./C/level'+n+'.json');
 const direct=require('./path-B'+n+'.json').seq;
 const paths=variants(direct);
 const stats={size:paths.size,both:0,onlyB:0,onlyC:0,neither:0};
 for(const path of paths){
   const a=run(b,path),d=run(c,path);
   stats[a.win&&d.win?'both':a.win?'onlyB':d.win?'onlyC':'neither']++;
 }
 const routes={};
 for(const kind of ['ridge','cache']){
  const seq=require('./path-C'+n+'-'+kind+'.json').seq;
  const all=variants(seq),r=routes[kind]={size:all.size,clear:0,high:0,cache:0,spike:0};
  for(const path of all){const t=run(c,path);if(t.win){r.clear++;if(t.high)r.high++;if(t.cache)r.cache++}if(t.spike)r.spike++}
  assert(!run(c,seq).used);
 }
 return {direct:stats,...routes,rhythm:[1,2,3,4].map(r=>rhythm(n,r))};
}
if(require.main===module){
 const out=[measure(1),measure(2)];
 console.log(out);
 for(const {direct,ridge,cache,rhythm} of out){
  assert.equal(direct.onlyC,0,'new clear for an original failure');
  assert(ridge.spike>0&&cache.spike>0,'spike risk');
  // A single shifted press while standing still cannot measure a turn or the approach to a ledge.
  // Report isolated jump tolerance too, even when the high path is more forgiving on that test.
  const sum=key=>rhythm.reduce((a,r)=>a+r[key],0);
  assert(rhythm.every(r=>r.onlyC===0&&r.B===r.C));
  assert(sum('highClear')<sum('C')&&sum('cacheClear')<sum('C'),'full-route perturbation check');
  console.log('All input edges',sum('count'),sum('B'),sum('C'),sum('highClear'),sum('cacheClear'));
 }
 fs.writeFileSync('timing.json',JSON.stringify(out,null,2)+'\n');
}
module.exports={variants,run};
