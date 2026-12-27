const {A}=require('./sim.cjs');
const fs=require('node:fs');
function redesign(index,stages=['start','land','reward']){
 const d=structuredClone(A[index]);
 function line(y,l,r,id=2){for(let x=l;x<=r;x++)d.tiles[y][x]=id;}
 if(stages.includes('start')){
   // Lower the patrol bay by a tile. The existing step keeps the patrol off spawn.
   const l=index===0?3:2, r=index===0?5:4;
   line(10,l,r,0);line(11,l,r,1);
 }
 if(stages.includes('land')){
   if(index===0){
     line(8,5,8);       // practice approach over the first lip
     line(7,20,21);     // room to land before the second hopper
     line(7,34,35);     // repeat the approach once
     line(9,49,50);     // short catch shelf at the unmarked final gap
   }else{
     line(8,4,7);
     line(7,19,21);
     line(7,33,35);
     line(7,48,49);
   }
 }
 if(stages.includes('reward') && index===1){
    // The original row of gems now sits directly above the solid ledges.
    for(const [left,right] of [[14,16],[42,45]]){
      line(5,left,right,0);
      line(6,left,right,1);
    }
 }
 return d;
}
if(require.main===module){
 fs.mkdirSync('B',{recursive:true});
 for(const i of [0,1])fs.writeFileSync('B/level'+(i+1)+'.json',JSON.stringify(redesign(i),null,2)+'\n');
}
module.exports={redesign};
