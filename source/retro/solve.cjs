const {A,make,tick,keys,report}=require('./sim.cjs');
const cp=o=>Object.assign(Object.create(Object.getPrototypeOf(o)),o);
function clone(g){
 const h=cp(g);
 h._level=cp(g._level); h._level.gems=g._level.gems.map(p=>({...p})); h._level.powerUps=g._level.powerUps.map(p=>({...p}));
 h._camera=cp(g._camera);h._enemies=g._enemies.map(cp);h._player=cp(g._player);
 return h;
}
function advanced(o,move,press){
 const g=clone(o.g);
 // Reset input edges on branch changes.
 for(const [code,on] of [['Space',o.down],['ArrowRight',o.move===1],['ArrowLeft',o.move===-1]]){
   if(keys.isHeld(code)!==!!on)window.dispatchEvent(Object.assign(new Event(on?'keydown':'keyup'),{code}));
 }
 keys.clearFrame();tick(g,move,press);return g;
}
function solve(data,options={}){
 let current=[{g:make(data),down:false,hold:0,move:0,seq:'',cost:0}],best=-1,stall=0;
 const {running=true,limit=190,goal=60,gem=0,noDouble=true}=options;
 for(let i=0;i<850;i++){
  let next=new Map();
  for(const o of current){
   const p=o.g._player;
   let jumps=o.down?((o.hold>=24||p.vy>=0)?[false]:[3,7,11,15,20].includes(o.hold)?[true,false]:[true]):(i===0||p.onGround||p._coyote>.001||(!noDouble&&p.prismaMode&&!p._doubleJumpUsed&&p.vy>-110))?[false,true]:[false];
   const moves=running?[1]:((i%6===0||i===1)?[1,0]:[o.move]);
   for(const move of moves)for(const j of jumps){
     const g=advanced(o,move,j);if(g._state!=='playing'&&g._state!=='levelComplete')continue;
     const a=g._player;
     const seq=o.seq+'0123'[move*2+(j?1:0)];
     const cost=o.cost + (j&&!o.down?1:0)+(move===o.move?0:.6)+(move===0?.05:0);
     if(g._state==='levelComplete'||a.x/32>goal)return {seq,state:report(g)};
     const k=[Math.round(a.x/9),Math.round(a.vx/50),Math.round(a.y/7),Math.round(a.vy/30),!!a.onGround,j,a.prismaMode,a._doubleJumpUsed,a._coyote>0].join(':');
     let quality=a.x - cost*4+g._score*gem+ (a.y<280?.2:0);
     if(a.onGround)quality+=5;
     let old=next.get(k);if(!old||old.quality<quality)next.set(k,{g,seq,move,down:j,hold:j?o.hold+1:0,cost,quality});
   }
  }
  const vals=[...next.values()].sort((a,b)=>b.quality-a.quality);
  if(!vals.length||stall>165)break;
  current=vals.slice(0,limit);
  let maxX=Math.max(...current.map(o=>o.g._player.x));
  if(maxX>best){best=maxX;stall=0}else stall++;
 }
 return {failed:true,max:best/32,last:current[0]?.seq};
}
function group(seq){return Array.from(seq.matchAll(/(.)\1*/g),m=>[m.index,m[0].length,m[1]])}
function prove(data,seq){
 let g=make(data);const points=[];let jumps=0, double=0,landings=[];let t=0;
 for(const n of seq){
  const p=g._player,air=!p.onGround,vy=p.vy;
  const isDouble=p._doubleJumpUsed;
  tick(g,n>=2?1:0,n%2===1);
  if(air&&p.onGround)landings.push([t,Math.round(p.x/3.2)/10,Math.round(p.bottom/32)]);
  if(p.vy===-560)jumps++;
  if(p._doubleJumpUsed&&!isDouble)double++;
  points.push([+p.x.toFixed(2),+p.y.toFixed(2),g._score,g._state,g._lives]);t++;
 }
 return {state:report(g),jumps,double,landings,points,g};
}
if(require.main===module){
 let chosen=process.argv[2]||'A';const ds=chosen==='A'?A:[require('./B/level1.json'),require('./B/level2.json')];
 for(const [id,d]of ds.entries()){
 let s=solve(d);
 if(!s.seq){console.log('Expanding search to include stops at',s.max);s=solve(d,{running:false,limit:id===0?500:240})}
 if(!s.seq){throw new Error('No route beyond '+s.max)}
 let r=prove(d,s.seq);console.log(id+1,s.seq.length,r.jumps,r.double,r.state,JSON.stringify(group(s.seq)),JSON.stringify(r.landings));
 require('fs').writeFileSync('path-'+chosen+(id+1)+'.json',JSON.stringify(s));
 }
}
module.exports={solve,group,prove};
