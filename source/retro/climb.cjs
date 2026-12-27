const {make,tick,report}=require('./sim.cjs');
const {controls,trial}=require('./check-routes.cjs');
const {offset}=require('./explore.cjs');
const fs=require('node:fs');
function climb(n,cache,verbose=false){
 const data=require('./C/level'+n+'.json'),base=require('./path-B'+n+'.json').seq;
 const g=make(data),p=g._player;
 let seq='';
 const x=()=>p.centerX/32,y=()=>p.bottom/32-offset;
 const log=()=>{if(verbose)console.log(seq.length,+x().toFixed(2),+y().toFixed(2),+p.vx.toFixed(1),g._score,g._state)};
 const put=(v,jump=false)=>{
   if(g._state!=='playing')throw Error('Run ended early '+seq.length+' '+x()+' '+y());
   tick(g,v,jump);seq+='012345'[(v>0?2:v<0?4:0)+(jump?1:0)];
 };
 const settle=(frames=8)=>{for(let i=0;i<frames;i++)put(0)};
 const steer=(goal)=>{
  let dx=goal-x(),v=Math.abs(p.vx);
  const brake=(v*v/2800-v/120)/32;
  return (Math.abs(dx)<.05||Math.sign(dx)===Math.sign(p.vx)&&Math.abs(dx)<=brake+.06)?0:Math.sign(dx);
 };
 function leg(target,row,hold=24,rest=10){
   let t=0;
   do{put(steer(target),t++<hold)}while(!p.onGround&&t<105);
   log();
   if(y()!==row)throw Error('miss at '+target+' expected '+row);
   for(let i=0;i<rest;i++)put(steer(target));
   log();
 }
 function walk(target,frames){
   for(let i=0;i<frames;i++)put(steer(target));
   log();
 }
 for(const c of base.slice(0,n===1?177:296))put(...controls(c));
 settle(14);log();
 if(n===1){
   leg(18.55,4);leg(21.8,1);
   if(cache){leg(19,-2);leg(14.6,-4,24,22);walk(16.76,31);leg(19,-2,4);leg(21.8,1,4)}
   leg(26,-1);leg(30,2,8);
 }else{
   leg(32.75,4);walk(33.35,15);leg(36.95,1);
   leg(41,0);
   if(cache){leg(44.8,-3);leg(40.65,-6,24,18);leg(44.8,-3,7);walk(46.6,22)}
   if(cache){
    while(!p.onGround)put(steer(45));
    walk(45,20);
   }else leg(45,2,12);
 }
 return {g,seq,data};
}
function buildPath(n,cache){
 const {seq,data}=climb(n,cache);
 const base=require('./path-B'+n+'.json').seq;
 let end;
 if(n===1){
   const run='2'.repeat(36)+base.slice(293);
   end='0'.repeat(16)+run.slice(0,156)+'3'.repeat(22)+'2'.repeat(120);
 }else{
   end='2'.repeat(47)+base.slice(408)+'2'.repeat(20);
 }
 const p=seq+end,run=trial(data,p);
 if(run.g._state!=='levelComplete')throw Error('Path failed');
 return {seq:p.slice(0,run.trace.length),state:report(run.g)};
}
if(require.main===module)for(const n of [1,2])for(const cache of [false,true]){
 const id=cache?'cache':'ridge';
 fs.writeFileSync('path-C'+n+'-'+id+'.json',JSON.stringify(buildPath(n,cache))+'\n');
}
module.exports={climb,buildPath};
