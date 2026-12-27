// Local comparison shell. Game logic, drawing, sounds and input live in the upstream modules.
import {Game} from './public/src/game.js';
import {FIXED_DT as DT,TILE_SIZE as T} from './public/src/constants.js';
import * as Input from './public/src/input.js';
import {toggleMute,isMuted} from './public/src/audio.js';
import a1 from './public/levels/level1.json';
import a2 from './public/levels/level2.json';
import b1 from './B/level1.json';
import b2 from './B/level2.json';
import A1 from './path-A1.json';
import A2 from './path-A2.json';
import B1 from './path-B1.json';
import B2 from './path-B2.json';
import c1 from './C/level1.json';
import c2 from './C/level2.json';
import ridge1 from './path-C1-ridge.json';
import ridge2 from './path-C2-ridge.json';
import cache1 from './path-C1-cache.json';
import cache2 from './path-C2-cache.json';
import timing from './timing.json';
import results from './results.json';

const levels={A:[a1,a2],B:[b1,b2],C:[c1,c2]},proof={A:[A1,A2],B:[B1,B2],C:[B1,B2],ridge:[ridge1,ridge2],cache:[cache1,cache2]};
const $=id=>document.getElementById(id);
const canvas=$('gameCanvas'),ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const sides=['A','B','C'],names={A:'Original',B:'Redesign',C:'Explore'};
const records=[0,1].map(()=>({A:{tries:0,best:0},B:{tries:0,best:0},C:{tries:0,best:0},secret:0,last:null}));
const motion=['ArrowLeft','ArrowRight','ArrowUp','KeyA','KeyD','KeyW','Space'];
let side='C', index=0, game, mode='ready', frame=0, playback=[], run=null;
let inject=false, frozen=false, last=null, accumulator=0, drewReady=false;
function emit(code,on){
 if(Input.isHeld(code)===!!on)return;
 inject=true;
 try{window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,cancelable:true}))}
 finally{inject=false}
}
function release(){
 for(const c of [...motion,'KeyP','Enter','KeyM'])emit(c,false);
 Input.clearFrame();
 document.querySelectorAll('.touch button').forEach(b=>b.classList.remove('held'));
}
function newGame(v,i,context=ctx){
 const g=new Game(context);
 g._levelData=levels[v];
 g._startLevel(i);
 return g;
}
function put(id,value){const el=$(id);if(el.textContent!==value)el.textContent=value}
function updateBars(){
 const s=records[index].secret;
 put('secret',s===0?'Undiscovered':s+' / 4'+(s===4?'  Found':''));
 $('secret').classList.toggle('found',s===4);

 for(const v of sides){
  const r=records[index][v];
  put('tries'+v,r.tries===0?'No attempts':r.tries+(r.tries===1?' attempt':' attempts'));
  put('best'+v,r.tries===0?'—':r.best===100?'Clear · '+r.score:r.best+'%');
  $('bar'+v).style.width=r.best+'%';
 }
}
function echoButton(){
 const saved=records[index].last,source=saved?.side||side;
 $('echo').disabled=!saved?.inputs.length;
 $('target').disabled=$('echo').disabled;
 for(const opt of $('target').options)opt.disabled=source===opt.value;
 if($('target').dataset.source!==source){
   $('target').value=source==='B'?'C':'B';$('target').dataset.source=source;
 }
 put('echo',saved?'Replay '+source+' inputs':'Replay my inputs');
}
function refresh(){
 for(const v of sides)$('pick'+v).setAttribute('aria-pressed',String(side===v));
 for(const i of [0,1])$('level'+(i+1)).setAttribute('aria-pressed',String(index===i));
 const variant=side+' / '+names[side];
 $('path').hidden=side!=='C';
 $('path').disabled=mode==='watch'||mode==='echo';
 $('watch').dataset.side=side;
 put('layoutHint',side==='C'?'Reach the flag or chase more gems. Each level hides a stash of four. Hold jump to climb higher.':side==='A'?'Original map. Reach the flag, hold jump for height and land on enemies from above.':'Revised terrain. Same controls, enemies and items. Try the first crossing again.');
 const action=mode==='watch'?'Clean run':mode==='echo'?'Your replay':mode==='end'?'Replay over':null;
 $('current').dataset.side=side;put('current',action?side+' / '+action:variant);
 $('ready').hidden=mode!=='ready'&&!frozen;
 put('ready',frozen?'Paused · press P to resume':'Move, jump or press Enter');
 $('pause').disabled=mode==='ready'||mode==='end'||(!action&&!['playing','paused'].includes(game._state));
 $('pause').querySelector('span').textContent=frozen||game._state==='paused'?'Resume':'Pause';
 $('audio').querySelector('span').textContent=isMuted()?'Sound off':'Sound on';
 $('audio').setAttribute('aria-pressed',String(isMuted()));
 $('watch').textContent=mode==='watch'||mode==='echo'?'Stop replay':'▶   Watch route';
 echoButton();updateBars();
}
function diagnose(){
 const i=index,stats=results[i+1];
 put('studyTitle',i===0?'01 / Crystal Caverns':'02 / Skyward Peaks');
 put('finding',i===0?'45 · A lower patrol lane protects the starting tile. 13 · Short takeoff shelves give you room before the hopping enemies. 21 · A two-tile shelf catches a short final jump.':'45 · The first patrol now turns under the starting ledge. 13 · A low step separates takeoff from the first hopper. 29 · Lowering the two high platforms frees four gems that were inside solid blocks.');
 put('measure','Standing still cost two lives after '+(stats.A.idle[0]/60).toFixed(2)+' s in A. B kept all three through the five-second check. Out of 4,536 timings, '+stats.A.cross+' sequences in A and '+stats.B.cross+' in B reached solid ground beyond the first gap.');
 const d=timing[i].direct,upper=proof.ridge[i],secret=proof.cache[i];
 put('finding',$('finding').textContent+' C · '+(i?'Climb back above the prism, cross the spires and turn back at the highest step.':'Turn left above the second gap. Follow the crystal seam back into the pocket before crossing the spiked ledges.'));
 put('measure',$('measure').textContent+' In '+d.size+' direct-route timing tests, B and C had identical outcomes at the flag. The three C demonstrations score '+proof.C[i].state[2]+', '+upper.state[2]+' and '+secret.state[2]+' points.');
 for(const v of sides){
   const map=$('map'+v).getContext('2d'),g=newGame(v,i,map);
   map.fillStyle='#1a1a3d';map.fillRect(0,0,1920,map.canvas.height);
   for(const x of [0,640,1280])for(let y=0;y<map.canvas.height;y+=384){
    map.save();map.beginPath();map.rect(x,y,640,384);map.clip();
    g._level.draw(map,{x,y});map.restore();
   }
   for(const e of g._enemies)e.draw(map);
   g._player.draw(map);
 }
}
function prepare(v=side,i=index){
 if(v!==side||index!==i)$('path').value='direct';
 release();mode='ready';side=v;index=i;frame=0;run=null;frozen=false;
 last=null;accumulator=0;game=newGame(v,i);drewReady=false;
 put('reply',records[i].last?'Replay your last attempt on either other layout.':'Try a run, then replay your exact inputs on another layout.');
 if(!$('diagnosis').hidden)diagnose();
 refresh();paint();
}
function arm(){
 mode='live';frame=0;
 run={side,inputs:[],start:{lives:game._lives,score:game._score,clock:game._timeLeft,player:{...game._player},cam:{...game._camera}}};
 records[index][side].tries++;
 records[index].last=run;
 put('reply','Your movements are being recorded for this attempt. Replays do not count toward your best.');
 refresh();
}
function demo(){
 let prev=false;
 const route=side==='C'&&$('path').value!=='direct'?$('path').value:side;
 const inputs=Array.from(proof[route][index].seq,c=>{
   const jump=!!(+c%2),v=((+c&4)?1:(+c&2))|(jump&&!prev?4:0)|(!jump&&prev?8:0);prev=jump;return v;
 });
 return {inputs};
}
function playBack(kind){
 const take=kind==='watch'?demo():records[index].last;
 if(!take?.inputs.length)return;
 const v=take.side?$('target').value:side;
 prepare(v,index);
 if(take.start){
   const s=take.start;
   game._lives=s.lives;game._score=s.score;game._timeLeft=s.clock;
   const shift=(levels[v][index].playerStart.y-levels[take.side][index].playerStart.y)*T;
   Object.assign(game._player,s.player,{y:s.player.y+shift});
   game._camera.x=s.cam.x;game._camera.y=Math.max(0,s.cam.y+shift);
 }
 playback=take.inputs.slice();mode=kind;
 put('reply',kind==='watch'?'A verified input sequence is playing through the original engine. Press R to take your turn.':'Replaying the same movement and jump inputs from '+take.side+' on '+side+'. The replay stops at the first outcome or the last recorded input.');
 refresh();
}
function feed(mask){
 emit('ArrowLeft',mask&1);emit('ArrowRight',mask&2);
 // Preserve short taps and release timing, even if the original jump used W or Up.
 if(mask&4){emit('Space',false);Input.clearFrame();emit('Space',true)}
 if(mask&8){if(!Input.isHeld('Space')){emit('Space',true);Input.clearFrame()}emit('Space',false)}
}
function pause(){
 if(mode==='watch'||mode==='echo'){frozen=!frozen;refresh();return}
 if(mode!=='live'||!['playing','paused'].includes(game._state))return;
 emit('KeyP',true);game.update(DT);emit('KeyP',false);Input.clearFrame();refresh();paint();
}
function step(){
 if(frozen||mode==='ready'||mode==='end')return;
 if(mode==='watch'||mode==='echo'){
   feed(playback[frame++]);
   game.update(DT);Input.clearFrame();
   if(game._state!=='playing'||frame>=playback.length){
     release();mode='end';paint();
     put('reply',(game._state==='levelComplete'?'Flag reached.':game._state==='dead'?'The replay ended on a hit or fall.':'Input sequence finished with the player alive.')+' Press R to play this layout.');
     refresh();
   }
   return;
 }
 const prior=game._state;
 if(prior==='playing'){
   run.inputs.push((Input.isLeft()?1:0)|(Input.isRight()?2:0)|(Input.jumpJustPressed()?4:0)|(Input.jumpJustReleased()?8:0));
   if(frame++===0)echoButton();
 }
 game.update(DT);Input.clearFrame();
 if(prior==='playing'){
   const r=records[index][side];
   const progress=game._state==='levelComplete'?100:Math.min(99,Math.max(0,Math.floor((game._player.x-T)/(57*T)*100)));
   if(side==='C'){
     const gems=game._level.gems.slice(-4).filter(p=>p.collected).length;
     if(gems>records[index].secret){records[index].secret=gems;updateBars()}
   }
   if(progress===100)r.score=Math.max(r.score||0,game._score-run.start.score);
   if(progress>r.best||progress===100){r.best=progress;updateBars()}
 }
 if(prior!==game._state){
  if(game._state==='dead'||game._state==='levelComplete'){
   put('reply','Saved '+frame+' steps. Choose a layout to replay your inputs.');
  }
  if(game._state==='playing'&&prior!=='paused'){
    index=game._levelIndex;mode='ready';frame=0;run=null;release();drewReady=false;
    if(!$('diagnosis').hidden)diagnose();
    put('reply','Move or jump when ready. Press R for a fresh trial with three lives.');
  }
  refresh();
 }
}
function paint(){
 if(mode==='ready'){
  if(!drewReady){
   // Preview the initial pose in the normal clamped view. No gameplay tick elapses.
   const preview=newGame(side,index);
   preview._camera.update(preview._player.centerX,preview._player.centerY,DT);
   preview._score=game._score;preview._lives=game._lives;preview._timeLeft=game._timeLeft;
   preview.draw();drewReady=true;
  }
 }else game.draw();
 put('clock',(frame*DT).toFixed(2)+' s');
}
function loop(now){
 const dt=last===null?0:Math.max(0,Math.min(.1,(now-last)/1000));last=now;accumulator+=dt;
 while(accumulator+1e-10>=DT){step();accumulator-=DT}
 if(mode!=='end'&&(mode!=='ready'||!drewReady))paint();
 requestAnimationFrame(loop);
}
function switchByKey(e){
 if(inject)return;
 if(e.target?.tagName==='SELECT'){e.stopImmediatePropagation();return}
 const c=e.code;
 if(e.type==='keydown'&&['Space','Enter'].includes(c)&&e.target?.closest?.('button,summary,a')){
   e.stopImmediatePropagation();return;
 }
 if(!motion.includes(c)&&!['Digit1','Digit2','Digit3','KeyR','KeyP','KeyM','Enter','Escape'].includes(c))return;
 if(motion.includes(c)){
   if(mode==='watch'||mode==='echo'){e.preventDefault();e.stopImmediatePropagation();return}
   if(e.type==='keydown'&&!e.repeat){
     if(mode==='end')prepare();
     if(mode==='ready')arm();
   }
   return;
 }
 if(c==='Enter'&&mode==='live'&&!['playing','paused'].includes(game._state))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.type!=='keydown'||e.repeat)return;
 if(c==='Enter'&&mode==='ready'){arm();return}
 if(/^Digit[123]$/.test(c))prepare(sides[+c.slice(-1)-1]);
 if(c==='KeyR'||c==='Escape'||(c==='Enter'&&mode==='end'))prepare();
 if(c==='KeyP'||(c==='Enter'&&game._state==='paused'))pause();
 if(c==='KeyM'){toggleMute();drewReady=false;refresh();paint()}
}
window.addEventListener('keydown',switchByKey,true);window.addEventListener('keyup',switchByKey,true);
window.addEventListener('blur',()=>{
 if(mode==='live'&&game._state==='playing')pause();
 if((mode==='watch'||mode==='echo')&&!frozen)pause();
 if(mode==='live')release();
});
document.addEventListener('visibilitychange',()=>{last=null;accumulator=0});
for(const id of ['path','target'])$(id).addEventListener('change',()=>$(id).blur());
function bind(id,fn){$(id).addEventListener('click',()=>{$(id).blur();fn()})}
for(const v of sides)bind('pick'+v,()=>prepare(v));
for(const i of [0,1])bind('level'+(i+1),()=>prepare(side,i));
bind('pause',pause);bind('reset',()=>prepare());bind('echo',()=>playBack('echo'));
bind('watch',()=>mode==='watch'||mode==='echo'?prepare():playBack('watch'));
bind('audio',()=>{toggleMute();drewReady=false;refresh();paint()});
bind('full',()=>{if(document.fullscreenElement)document.exitFullscreen();else $('stage').requestFullscreen?.()});
bind('details',()=>{
 const panel=$('diagnosis');panel.hidden=!panel.hidden;$('details').setAttribute('aria-expanded',String(!panel.hidden));
 if(!panel.hidden){diagnose();panel.scrollIntoView({block:'nearest',behavior:'smooth'})}
});
for(const b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{
   e.preventDefault();if(mode==='watch'||mode==='echo')return;
   if(mode==='end')prepare();if(mode==='ready')arm();
   b.setPointerCapture(e.pointerId);b.classList.add('held');emit(b.dataset.key,true);
 };
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>{b.classList.remove('held');emit(b.dataset.key,false)};
}
window.compareState=()=>({mode,index,side,frame,x:game._player.x,y:game._player.y,state:game._state,score:game._score,lives:game._lives,muted:isMuted()});
prepare();requestAnimationFrame(loop);
