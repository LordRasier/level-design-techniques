const {A,make,tick,replay}=require('./sim.cjs'),{redesign}=require('./redesign.cjs');
function idle(d){
 let g=make(d),t=0,m=1e6,xx=[100,-100];
 while(t<300&&g._state==='playing'){
   tick(g,0);let e=g._enemies[0];m=Math.min(m,e.x-g._player.right);xx=[Math.min(xx[0],e.x),Math.max(xx[1],e.x)];t++;
 }
 return [t,g._lives,Math.round(m),...xx.map(x=>(x/32).toFixed(1))];
}
function sweep(d,end=112){
 // Hold right from frame zero. Sample possible first press and hold duration.
 let ok=0,no=0,per={},record={};const boundary=d.enemies[1].x*32;
 for(let h of [4,8,12,16,20,24])for(let i=0;i<60;i++){
  let landed=false,under=false;
  const {g}=replay(d,[[i,h]],end,(g,t)=>{
    const p=g._player;
    if(p.onGround&&t>i+2&&p.bottom<=8*32&&p.x+p.w<=boundary+1&&g._state==='playing')landed=true;
    if(t>i+2&&p.onGround&&p.x>=4*32&&p.bottom<=10*32&&g._state==='playing')under=true;
  });
  if(landed)ok++;
  if(under)no++;
  per[h]=(per[h]||0)+Number(landed)
  record[g._state]=(record[g._state]||0)+1;
 }
 return {beforeHopper:ok,progress:no,per,record};
}
if(require.main===module)for(let i=0;i<2;i++)for(let j of ['A','start','land','both','full']){
 let d=j==='A'?A[i]:redesign(i,j==='full'?undefined:j==='both'?['start','land']:[j]);
 console.log(i+1,j,idle(d),JSON.stringify(sweep(d)));
}
module.exports={sweep,idle};
