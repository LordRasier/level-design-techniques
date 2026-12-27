// Run against the offline release. The probe uses independent double-sided
// triangle intersections, including exits when the camera is inside foliage.
const path=require('node:path'), fs=require('node:fs'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const modules=path.resolve(path.dirname(require.resolve('three')),'../..');
const {chromium}=require('playwright');
const esbuild=require('esbuild');
const {outputFiles}=esbuild.buildSync({stdin:{contents:"import {Raycaster,Vector3,DoubleSide} from 'three';window.probeTools={Raycaster,Vector3,DoubleSide}",resolveDir:__dirname},nodePaths:[modules],bundle:true,write:false,minify:true});
const args=process.argv.slice(2);
const dest=args[0]&&path.resolve(args[0]);
const file=args[1]||path.resolve(__dirname,'../../Forest-House.html');
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-extensions','--disable-sync','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-webgl']});
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1088,height:680}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.requestAnimationFrame=callback=>{window.gameFrame=callback;return 1;};});
  await page.goto(pathToFileURL(file).href);
  await page.addScriptTag({content:outputFiles[0].text});
  const result=await page.evaluate(()=>{
   const {Raycaster,Vector3,DoubleSide}=probeTools;
   const {renderer,scene,camera,player,teleport,reset,MAP,state}=window.__forest;
   let now=performance.now();
   const draw=renderer.render.bind(renderer);
   const tick=(dt=1/30)=>gameFrame(now+=dt*1000);
   tick();
   // Simulate every input and post-movement camera step. Submit only the
   // requested captures to WebGL so that software rendering can run this suite.
   renderer.render=()=>{scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);};
   const colors=['5a5541','35634d','4a7755','607d4e','72905b','385e51'];
   const trees=[];scene.traverse(o=>{if(o.isMesh&&colors.includes(o.material?.color?.getHexString()))trees.push(o);});
   const caster=new Raycaster(),center=new Vector3(),right=new Vector3(),p=new Vector3(),dir=new Vector3();
   const offsets=[-.37,0,.37],levels=[.08,.49,.93];
   let frames=0,bad=0,covered=0,peak=0,worst=null,recovered=0,overlap=0,stale=0;
   const twoSided=new Map(),prevFaded=new Set();
   for(const o of trees)twoSided.set(o.material,o.material.side);
   function inspect(test,i){
    frames++;
    for(const [m] of twoSided)m.side=DoubleSide;
    for(const o of trees){
     if(!o.visible||o.material.opacity<.99)prevFaded.add(o);
     else if(prevFaded.delete(o))recovered++;
     if(o.material.opacity===1&&o.visible&&!o.material.depthWrite)stale++;
    }
    right.setFromMatrixColumn(camera.matrixWorld,0);
    center.copy(player.position);
    let count=0,stack=0;
    for(const dx of offsets)for(const y of levels){
     p.copy(center).addScaledVector(right,dx);p.y+=y;
     dir.subVectors(p,camera.position);caster.far=dir.length()-.025;
     caster.set(camera.position,dir.normalize());
     const hits=caster.intersectObjects(trees,false);
     let opacity=0;
     const objects=new Set();
     for(const hit of hits){
       const o=hit.object;if(objects.has(o))continue;objects.add(o);
       if(o.visible)opacity=1-(1-opacity)*(1-o.material.opacity);
     }
     stack=Math.max(stack,objects.size);
     if(opacity>.02)count++;
    }
    for(const [m,side] of twoSided)m.side=side;
    overlap=Math.max(overlap,stack);
    covered+=count;
    if(count)bad++;
    if(count>peak){peak=count;worst={test,i,position:center.toArray()};}
   }
   const images={};
   function shot(key){draw(scene,camera);images[key]=renderer.domElement.toDataURL('image/png').split(',')[1];}
   function key(code,on){dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}));}
   function place(x,z){
    reset();teleport(x,z);
    for(let j=0;j<20;j++)tick(.05);
   }
   place(0,24);shot('trailhead');
   for(const [k,x,z] of [['trail',0,16],['crossing',0,5],['bank',-12,8],['clearing',-2,-7]]){
    place(x,z);key('KeyQ',true);
    for(let i=0;i<152;i++){
      tick();inspect(k,i);
      if((k==='trail'&&i===75)||(k==='bank'&&i===50)||(k==='crossing'&&i===20))shot(k);
    }
    key('KeyQ',false);
   }
   for(const fps of [30,120]){
     place(0,24);key('KeyW',true);key('ShiftLeft',true);
     for(let i=0;i<fps*5;i++){
       if(i===fps*2){key('Space',true);key('Space',false);}
       tick(1/fps);inspect('sprint'+fps,i);
     }
     key('KeyW',false);key('ShiftLeft',false);
   }
   reset();tick();inspect('reset',0);
   const bases=scene.getObjectByName('Tree bases');
   const solidBases=bases?.visible&&bases.material.opacity===1&&bases.material.depthWrite?bases.count:0;
   return {trees:MAP.trees.length,solidBases,meshes:trees.length,frames,bad,covered,peak,worst,recovered,overlap,stale,images};
  });
  const {images,...metrics}=result;
  console.log(JSON.stringify(metrics));
  if(dest){
   fs.mkdirSync(dest,{recursive:true});
   for(const [name,bytes] of Object.entries(images))fs.writeFileSync(path.join(dest,name+'.png'),Buffer.from(bytes,'base64'));
   fs.writeFileSync(path.join(dest,'metrics.json'),JSON.stringify(metrics,null,2));
  }
  assert.deepEqual(errors,[]);
  assert(metrics.meshes>=metrics.trees*4&&metrics.overlap>=2,'probe must test stacked tree parts');
  assert.equal(metrics.bad,0,'visible tree geometry overlaps the cube');
  assert.equal(metrics.solidBases,metrics.trees,'fading needs a solid ground cue for every trunk collider');
  assert(metrics.recovered>0);assert.equal(metrics.stale,0);
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
