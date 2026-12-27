const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const html=path.resolve(__dirname,'Pixel-Hop-ABC.html');
assert(fs.existsSync(html),'Missing playable comparison');
const {chromium}=require('playwright');
const shots=process.argv[2];if(shots)fs.mkdirSync(shots,{recursive:true});
const {prove}=require('./solve.cjs');
const {A}=require('./sim.cjs');
const {trial}=require('./check-routes.cjs');
const B=[1,2].map(n=>require('./B/level'+n+'.json'));
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-extensions','--disable-background-networking','--no-first-run','--mute-audio']});
try{
 const page=await browser.newPage({offline:true,viewport:{width:1312,height:868}}),errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))requests.push(r.url())});
 await page.addInitScript(()=>{window.requestAnimationFrame=fn=>{window.drawStep=fn;return 1};window.last=0;window.advance=n=>{while(n-->0)window.drawStep(window.last+=1000/60)};});
 await page.goto(pathToFileURL(html).href);assert.deepEqual(errors,[]);
 const el=id=>page.locator('#'+id);
 const click=async id=>el(id).evaluate(e=>e.click());
 const tick=async n=>page.evaluate(n=>window.advance(n),n);
 const snap=()=>page.evaluate(()=>window.compareState());
 const photo=async name=>{if(shots)await page.screenshot({path:path.resolve(shots,name+'.png')})};
 await tick(2);assert.equal((await snap()).mode,'ready');await photo('opening');assert.equal((await snap()).side,'C');assert(await el('diagnosis').isHidden());
 await page.keyboard.press('1');await tick(2);
 await page.keyboard.down('ArrowRight');await tick(6);await page.keyboard.up('ArrowRight');
 assert.equal((await snap()).mode,'live');
 await page.keyboard.press('p');await tick(2);const paused=await snap();assert.equal(paused.state,'paused');
 await tick(3);assert.equal((await snap()).x,paused.x);
 await page.keyboard.press('p');await tick(3);assert.equal((await snap()).state,'playing');
 await page.keyboard.press('r');await page.keyboard.down('d');await tick(23);await page.keyboard.up('d');
 assert.equal((await snap()).state,'dead');assert.equal((await snap()).lives,1);
 await click('echo');await tick(28);
 const echo=await snap();assert.equal(echo.side,'B');assert.equal(echo.mode,'end');assert.equal(echo.lives,3);
 assert.equal(echo.frame,19);assert.equal(echo.state,'playing');
 await page.keyboard.press('1');assert.equal((await snap()).side,'A');
 await page.keyboard.press('2');assert.equal((await snap()).side,'B');
 await click('audio');assert.equal((await snap()).muted,true);
 await page.keyboard.press('3');assert.equal((await snap()).side,'C');
 for(const i of [0,1])for(const [side,route] of [['A','direct'],['B','direct'],['C','direct'],['C','ridge'],['C','cache']]){
   await click('level'+(i+1));await click('pick'+side);
   if(side==='C')await el('path').selectOption(route);
   await click('watch');
   const code=side==='C'?(route==='direct'?'B'+(i+1):'C'+(i+1)+'-'+route):side+(i+1);
   const {seq}=require('./path-'+code+'.json');
   const expected=trial(side==='C'?require('./C/level'+(i+1)+'.json'):(side==='A'?A:B)[i],seq);
   const check={points:expected.trace.map(([x,y,s,l,score])=>[x/100,y/100+(side==='C'?384:0),score,s,l])};
   const trace=await page.evaluate(n=>{const out=[];for(let t=0;t<n+4;t++){advance(1);const r=compareState();if(r.frame)out[r.frame-1]=[Math.round(r.x*100+1e-8)/100,Math.round((r.y-(r.side==='C'?384:0))*100+1e-8)/100+(r.side==='C'?384:0),r.score,r.state,r.lives];}return out},seq.length);
   assert.deepEqual(trace,check.points,side+(i+1)+' replay');
   const end=await snap();assert.equal(end.state,'levelComplete');assert.equal(end.lives,3);
   if(side==='C'&&route==='cache')assert.equal(await el('secret').innerText(),'Undiscovered','demo cannot unlock secrets');
   await click('pick'+side);await tick(1);
   await page.keyboard.press('Enter');
   assert.equal((await snap()).mode,'live','Enter starts the trial without a direction');
   const manual=await page.evaluate(seq=>{
     const held=new Set(),out=[];
     function key(code,down){
       if(held.has(code)===down)return;
       down?held.add(code):held.delete(code);
       window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,cancelable:true}));
     }
     for(const c of seq){
       key('ArrowRight',!!(+c&2));key('ArrowLeft',!!(+c&4));key('Space',!!(+c%2));advance(1);
       const r=compareState();out.push([Math.round(r.x*100+1e-8)/100,Math.round((r.y-(r.side==='C'?384:0))*100+1e-8)/100+(r.side==='C'?384:0),r.score,r.state,r.lives]);
     }
     key('ArrowRight',false);key('Space',false);return out;
   },seq);
   assert.deepEqual(manual,check.points,side+(i+1)+' keyboard');
   assert.match(await el('best'+side).innerText(),new RegExp('Clear.*'+end.score));
   if(side==='C'&&route==='cache')assert.match(await el('secret').innerText(),/4\s*\/\s*4/);
   if(side==='B'||side==='C'&&route==='direct'){
     const dest=side==='B'?'C':'B';
     await el('target').selectOption(dest);await click('echo');await tick(510);
     const r=await snap();assert.equal(r.side,dest);assert.equal(r.state,'levelComplete');assert.equal(r.score,end.score);
   }
   console.log(side+(i+1),route,'all',seq.length,'steps match the unbundled game via replay and keyboard');
   await click('pick'+side);await tick(1);await page.keyboard.press('Enter');await tick(300);
   assert.equal((await snap()).lives,side==='A'?1:3,'idle test');

 }
 await click('pickC');await click('level2');await el('path').selectOption('cache');await click('watch');
 await tick(398);await photo('climb');await tick(170);await photo('summit');await tick(280);
 await click('pickC');await click('level1');await el('path').selectOption('cache');await click('watch');
 await tick(390);await photo('vault');await tick(550);
 await click('pickC');await click('level2');await tick(2);await photo('skyward');
 await click('details');await tick(2);await el('mapC').scrollIntoViewIfNeeded();await photo('diagnosis');
 assert(await el('mapC').evaluate(c=>c.height===768&&c.getContext('2d').getImageData(0,0,1920,320).data.some((v,i)=>i%4===0&&v>150)));
 for(const width of [1440,1134,960,768,390,340]){
   await page.setViewportSize({width,height:874});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+'px overflow');
   if(width===390)await photo('phone');
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
 console.log('PASS offline, replays, manual attempts, shortcuts, pause, cross-layout replay, widths and no network use');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
