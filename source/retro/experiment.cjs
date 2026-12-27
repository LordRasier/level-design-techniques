// Common input grid. Same scheduled rightward runs on both maps, no planner.
const {A,replay,tick,make}=require('./sim.cjs');
const {redesign}=require('./redesign.cjs');
const {idle}=require('./probe.cjs');
const {prove}=require('./solve.cjs');
const assert=require('node:assert/strict');
function trial(d,i){
 let trials=0,cross=0,onLedge=0,early=0;
 const next=i===0?14:12;
 for(let launch=0;launch<=40;launch+=2)
 for(const hold of [4,12,24])
 for(const offset of [30,36,42,48,54,60,66,72])
 for(const hold2 of [8,16,24])
 for(const last of [34,44,54]){
    const seq=[[launch,hold],[launch+offset,hold2],[launch+offset+last,20]];
    let safe=false,pass=false;
    const end=replay(d,seq,183,(g,t)=>{
      const p=g._player;
      if(g._state!=='playing'||!p.onGround)return;
      if(p.bottom<=8*32&&p.right<=d.enemies[1].x*32+1)safe=true;
      if(p.centerX/32>=next && g._level.isSolid(Math.floor(p.centerX/32),Math.round(p.bottom/32)))pass=true;
    });
    if(end.t<=30)early++;
    if(safe)onLedge++;
    if(pass)cross++;
    trials++;
 }
 return {trials,cross,onLedge,early};
}
const results={};
for(const i of [0,1]){
 results[i+1]={};
 for(const v of ['A','start','land','startLand','B']){
   const d=v==='A'?A[i]:redesign(i,v==='B'?undefined:v==='startLand'?['start','land']:[v]);
   const row={idle:idle(d).slice(0,2),...trial(d,i)};
   if(v==='A'||v==='B'){
     const {seq}=require('./path-'+v+(i+1)+'.json');
     let proof=prove(d,seq);assert.equal(proof.state[0],'levelComplete');
     row.ticks=seq.length;row.lives=proof.state[1];row.double=proof.double;
     row.pickups=proof.g._level.gems.filter(t=>t.collected).map(t=>[t.x,t.y]);
   }
   results[i+1][v]=row;console.log(i+1,v,JSON.stringify(row));
 }
}
require('fs').writeFileSync('results.json',JSON.stringify(results,null,2)+'\n');
