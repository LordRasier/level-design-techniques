const fs=require('node:fs');
const offset=12;
function explore(n){
 const d=structuredClone(require('./B/level'+n+'.json'));
 d.tiles.unshift(...Array.from({length:offset},()=>Array(60).fill(0)));
 for(const e of [d.playerStart,...d.gems,...d.powerUps,...d.enemies])e.y+=offset;
 const shelf=(x,y,width,tile=2)=>d.tiles[y+offset].fill(tile,x,x+width);
 const gem=(x,y)=>d.gems.push({x,y:y+offset});
 const thorn=(x,y)=>{shelf(x,y,1,1);shelf(x,y-1,1,3)};
 if(n===1){
   // Jump left from the hopper approach. The upper fork follows a crystal seam.
   thorn(17,4);shelf(18,4,1);gem(18,3);
   thorn(20,2);shelf(21,1,2);gem(21,0);gem(22,0);
   thorn(24,-1);
   shelf(25,-1,2);gem(25,-2);gem(26,-2);
   thorn(27,-1);thorn(28,0);shelf(29,2,2);gem(29,1);gem(30,1);
   // A second turn doubles back to a pocket above the entrance.
   shelf(18,-2,2);gem(19,-3);
   shelf(14,-4,3,1);thorn(13,-4);
   shelf(12,-6,1,1);shelf(12,-7,4,1);shelf(12,-5,1,1);shelf(12,-4,1,1);
   for(let x=14;x<=16;x++)gem(x,-5);
   gem(16,-6);
 }else{
   // Three narrow high points. Keep the last approach and patrol below the descent.
   thorn(31,4);shelf(32,4,2);gem(32,3);
   thorn(35,2);shelf(36,1,2);gem(36,0);gem(37,0);
   thorn(39,-1);shelf(40,0,2);gem(40,-1);gem(41,-1);
   thorn(42,0);
   shelf(44,2,3);gem(44,1);gem(45,1);
   // The last summit rises above the skyline. Return across the notch.
   shelf(44,-3,2);gem(44,-4);
   shelf(40,-6,2,1);thorn(39,-6);
   gem(40,-7);gem(41,-7);gem(40,-8);gem(41,-8);
 }
 return d;
}
if(require.main===module){
 fs.mkdirSync('C',{recursive:true});
 for(const n of [1,2])fs.writeFileSync('C/level'+n+'.json',JSON.stringify(explore(n),null,2)+'\n');
}
module.exports={explore,offset};
