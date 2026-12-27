// Run the actual game modules at the shipping tick rate without a display.
const path=require('node:path');
global.window=new EventTarget();
const {Game}=require('./public/src/game.js');
const keys=require('./public/src/input.js');
const audio=require('./public/src/audio.js');
const {FIXED_DT:dt}=require('./public/src/constants.js');
const A=[1,2].map(n=>require('./public/levels/level'+n+'.json'));
if(!audio.isMuted())audio.toggleMute();
function set(code,down){
 if(keys.isHeld(code)===!!down)return;
 window.dispatchEvent(Object.assign(new Event(down?'keydown':'keyup'),{code}));
}
function make(data){
 set('ArrowLeft',false);set('ArrowRight',false);set('Space',false);keys.clearFrame();
 const g=new Game(null);g._levelData=[data];g._startLevel(0);return g;
}
function tick(g,x=1,jump=false){
 set('ArrowLeft',x<0);set('ArrowRight',x>0);set('Space',jump);g.update(dt);keys.clearFrame();
}
function report(g){const p=g._player;return [g._state,g._lives,g._score,+(p.x/32).toFixed(2),+(p.bottom/32).toFixed(2),p.onGround?'floor':Math.round(p.vy),p.prismaMode?'prisma':'',g._level.gems.filter(z=>z.collected).length]}
function replay(d,seq,until=750,watch=()=>{}){
 let g=make(d),t=0;
 for(;t<until&&g._state==='playing';t++){
  const j=seq.some(([start,len])=>t>=start&&t<start+len);
  tick(g,1,j);watch(g,t);
 }
 return {g,t,state:report(g)};
}
module.exports={A,make,tick,report,replay,keys,dt};
if(require.main===module)for(const d of A){
 console.log(d.name,d.tiles.map(row=>row.length));
 for(let y=0;y<12;y++){
  let r=d.tiles[y].map(z=>' #=^F'[z]);
  for(const [p,s] of [[d.gems,'*'],[d.powerUps,'P'],[d.enemies,'!'],[[d.playerStart],'@']])for(const v of p)if(v.y===y)r[v.x]=s;
  if(r.some(z=>z!==' '))console.log(y,r.join(''));
 }
 for(const x of [0,1]){
 let g=make(d),t=0;while(t<600&&g._state==='playing'){tick(g,x);t++}
 console.log('move',x,'ticks',t,report(g));
 }
 let summaries={};for(let i=0;i<120;i++){
 let r=replay(d,[[i,40]],120);
 const desc=r.state.slice(0,2).join('.')+' x'+Math.floor(r.state[3]);let a=summaries[desc]??=[];a.push(i);
 }
 console.log(Object.entries(summaries).map(([k,a])=>[k,a[0],a.at(-1)]))
}
