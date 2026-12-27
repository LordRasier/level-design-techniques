const fs=require('fs'),assert=require('assert/strict'),path=require('path'),{pathToFileURL}=require('url');
const root=path.resolve(__dirname,'../..');
const gallery=path.join(root,'Level-Design.html');
assert(fs.existsSync(gallery),'Gallery is missing');
const {chromium}=require(require.resolve('playwright',{paths:[path.join(root,'source/forest'),__dirname]}));
(async()=>{
const br=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-extensions','--no-first-run','--disable-sync']});
try{
  const page=await br.newPage({offline:true,viewport:{width:1280,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(gallery).href);
  const n=()=>page.locator('button.study').count();
  assert.equal(await n(),55);
  const waitClip=()=>page.waitForFunction(()=>document.querySelector('video').readyState>=2&&document.querySelector('video').duration===4);
  await waitClip();
  await page.waitForFunction(()=>document.querySelector('video').currentTime>.05);
  await page.locator('#play').click();
  assert(await page.locator('video').evaluate(v=>v.paused));
  const t=await page.locator('video').evaluate(v=>v.currentTime);
  await page.locator('#nextframe').click();
  const u=await page.locator('video').evaluate(v=>v.currentTime);
  assert(Math.abs(u-t-1/30)<.001||t>3.96);
  await page.locator('#rate').selectOption('0.5');
  await page.locator('#query').fill('return loop');assert.equal(await n(),1);
  await page.locator('.study').first().click();await waitClip();
  assert.match(page.url(),/#33$/);
  assert.equal(await page.locator('video').evaluate(v=>v.playbackRate),.5);
  await page.locator('#query').fill('zzzz');assert.equal(await n(),0);
  await page.locator('#clear').click();assert.equal(await n(),55);
  await page.locator('#dim').selectOption('3D');assert.equal(await n(),29);
  await page.locator('#dim').selectOption('2D');assert.equal(await n(),26);
  await page.locator('#clear').click();
  await page.locator('.study').last().click();await waitClip();
  assert.match(page.url(),/#55$/);
  assert.equal(await page.locator('#game').getAttribute('href'),'Forest-House.html');
  const playtest=page.locator('#retro');
  assert.equal(await playtest.getAttribute('href',{timeout:1800}),'Retro-Platformer/Pixel-Hop-ABC.html');
  assert(await playtest.isVisible());
  await page.locator('.study').nth(21).click();await waitClip();
  const dir=process.argv[2];if(dir)await page.screenshot({path:path.resolve(dir,'gallery-desktop.png')});
  for(const width of [390,768,1134,1600]){
    await page.setViewportSize({width,height:895});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+'px overflow');
    if(dir&&width===390)await page.screenshot({path:path.resolve(dir,'gallery-phone.png')});
  }
  await playtest.click();
  await page.waitForURL('**/Pixel-Hop-ABC.html');
  assert.equal(await page.locator('#pickC').getAttribute('aria-pressed'),'true');
  for (const id of ['A','B','C']){
    await page.locator('#pick'+id).click();
    assert.equal(await page.locator('#pick'+id).getAttribute('aria-pressed'),'true');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS offline video playback, 55 items, frame advance, filters, rate, hash and width checks');
}finally{await br.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
