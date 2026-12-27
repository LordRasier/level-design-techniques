import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import physics from './controller.cjs';
import {treeVisibility,updateTrees} from './tree-visibility.js';
const {MAP,makeState,step,reset,nearTrace,floor}=physics;
const $=id=>document.getElementById(id),state=makeState(),keys=new Set();
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fbaaa');scene.fog=new THREE.FogExp2('#91b3a0',.018);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;document.body.prepend(renderer.domElement);
const camera=new THREE.PerspectiveCamera(47,innerWidth/innerHeight,.1,140);const hemi=new THREE.HemisphereLight('#d4ebe0','#3b4631',2.3);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffdb99',3.3);sun.position.set(-22,35,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-37,right:37,top:38,bottom:-38,near:1,far:100});sun.shadow.bias=-.0005;sun.shadow.normalBias=.06;sun.target.position.set(0,0,-5);scene.add(sun,sun.target);
const mats={};function mat(color,roughness=1,extra={}){return new THREE.MeshStandardMaterial({color,roughness,...extra});}function mesh(g,m,x=0,y=0,z=0,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
const boxG=new THREE.BoxGeometry(1,1,1),coneG=new THREE.ConeGeometry(1,1,7),icoG=new THREE.IcosahedronGeometry(1,0);function box(x,y,z,w,h,d,m,parent=scene){const o=mesh(boxG,m,x,y,z,parent);o.scale.set(w,h,d);return o;}function rock(x,z,s=.8){const o=mesh(icoG,mats.rock,x,floor(x,z)+s*.35,z);o.scale.set(s,s*.65,s*.8);o.rotation.set(.4,x,1);return o;}
Object.assign(mats,{ground:mat('#60795a'),path:mat('#b7ad7c'),rock:mat('#657367'),bark:mat('#584f3e'),wood:mat('#777a62'),trim:mat('#b0b18d'),dark:mat('#293d38'),roof:mat('#875c43'),floor:mat('#8e8464'),leaf:mat('#446d50'),lime:mat('#d3ef83',.5,{emissive:'#a3e553',emissiveIntensity:.6}),glass:mat('#84bcb5',.3,{transparent:true,opacity:.35,metalness:.15})});
// A gentle, navigable ground field; no invisible height barriers.
const terrain=new THREE.PlaneGeometry(55,78,70,390);terrain.rotateX(-Math.PI/2);let p=terrain.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,physics.terrainY(p.getX(i),p.getZ(i)-3));terrain.computeVertexNormals();mesh(terrain,mats.ground,0,0,-3);
const rng=(()=>{let s=783;return()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296;};})();
function pathLine(points,width){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],len=Math.hypot(a[0]-b[0],a[1]-b[1]);const o=box((a[0]+b[0])/2,.015,(a[1]+b[1])/2,width,.05,len+.6,mats.path);o.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);}for(const a of points){const o=mesh(new THREE.CylinderGeometry(width/2,width/2,.05,14),mats.path,a[0],.02,a[1]);}}
MAP.paths.forEach((p,i)=>pathLine(p,i?2.6:3.1));
// The stream remains continuous; two authored crossings make the fork meaningful.
const water=mat('#518f91',.2,{metalness:.28,transparent:true,opacity:.86});box(0,-.045,5,51,.06,2.85,water);for(let i=0;i<55;i++){const x=rng()*46-23,z=5+(rng()<.5?-1:1)*(1.65+rng()*.3);if(Math.abs(x)>2.4&&Math.abs(x+12)>2.5)rock(x,z,.35+rng()*.55);}
for(let i=0;i<13;i++)box(0,.13,3.2+i*.3,3.5,.22,.24,mats.wood);for(const x of [-1.65,1.65]){for(const z of [3.3,5,6.7])box(x,.65,z,.15,1.2,.15,mats.dark);box(x,1.08,5,.12,.12,3.7,mats.wood);}box(-12,.03,5,3.9,.12,3.5,mats.path);for(let i=0;i<8;i++){const o=rock(-13.4+(i%3)*1.3,3.5+Math.floor(i/3)*1.2,.6);o.scale.y=.2;}
// Trunks and multi-lobed crowns form clustered groves, with a cleared approach.
const trees=[],occluders=[],roofs=[],houseWalls=[];const leafColors=['#35634d','#4a7755','#607d4e','#72905b','#385e51'];
for(const t of MAP.trees){
  const bark=mat('#5a5541'),leaves=mat(leafColors[Math.floor(t.seed*5)%5]);
  const parts=[mesh(new THREE.CylinderGeometry(t.r*.65,t.r,t.h,7),bark,t.x,t.h/2,t.z)];
  for(let j=0;j<3;j++){
    const crown=mesh(new THREE.IcosahedronGeometry(1,1),leaves,
      t.x+Math.sin(j*2.2+t.seed)*1.2,t.h*(.77+j*.1),t.z+Math.cos(j*2.2)*1.1);
    crown.scale.set(2+t.seed,1.45+t.seed,2+t.seed);
    crown.rotation.y=j;
    parts.push(crown);
  }
  for(let j=0;j<3;j++){
    const branch=box(t.x,t.h*.58,t.z,.16,t.h*.4,.16,bark);
    branch.rotation.z=(j-1)*.7;
    branch.rotation.y=j;
    parts.push(branch);
  }
  trees.push(treeVisibility(t,parts));
}
// Keep the trunk footprint readable even when the canopy covers the lens.
const bases=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1.12,.18,7),mats.bark,trees.length);
bases.name='Tree bases';
const baseTransform=new THREE.Matrix4();
MAP.trees.forEach(({x,z,r},i)=>{
  bases.setMatrixAt(i,baseTransform.makeScale(r,1,r).setPosition(x,floor(x,z)+.04,z));
});
bases.receiveShadow=true;
scene.add(bases);
// Instanced fern-like grasses keep the walk richly dressed without hundreds of draw calls.
function pathDistance(x,z,p){return Math.min(...p.slice(1).map((b,i)=>{const a=p[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}));}
const grassG=new THREE.ConeGeometry(.18,.7,3),grassM=mat('#6b8953');const grass=new THREE.InstancedMesh(grassG,grassM,2400),dummy=new THREE.Object3D();let gi=0;
for(let i=0;i<4500&&gi<2400;i++){const x=rng()*46-23,z=rng()*65-35;if(Math.abs(x)<8&&z<-13&&z>-31)continue;if(Math.abs(z-5)<2)continue;if(MAP.paths.some(p=>pathDistance(x,z,p)<1.8))continue;dummy.position.set(x,floor(x,z)+.22,z);dummy.scale.set(.7+rng(),.4+rng()*.8,.7+rng());dummy.rotation.set((rng()-.5)*.4,rng()*6,(rng()-.5)*.4);dummy.updateMatrix();grass.setMatrixAt(gi++,dummy.matrix);}grass.count=gi;grass.receiveShadow=true;scene.add(grass);
for(let i=0;i<75;i++){let x=rng()*45-22.5,z=rng()*65-35;if(Math.abs(x)<9&&z<-11)continue;if(MAP.paths.some(p=>p.some(a=>Math.hypot(x-a[0],z-a[1])<3)))continue;rock(x,z,.3+rng()*.9);}
for(let i=0;i<45;i++){const x=-2+rng()*4,z=18+rng()*11;mesh(new THREE.ConeGeometry(.13,.12,7),mat(i%2?'#ce995d':'#e3c18c'),x,.16,z);}
// Boundary silhouettes, treefall, stump and an old river sign.
for(let i=0;i<24;i++){rock(-24,-34+i*2.8,2);rock(24,-34+i*2.8,2);}const fallen=mesh(new THREE.CylinderGeometry(.5,.6,7,9),mats.bark,8,.6,-5);fallen.rotation.z=Math.PI/2;fallen.rotation.y=.35;mesh(new THREE.CylinderGeometry(.55,.75,.8,9),mats.bark,-4,.4,15);
function sign(x,z,text,rot=0){box(x,.8,z,.14,1.6,.14,mats.dark);let c=document.createElement('canvas');c.width=512;c.height=128;let ctx=c.getContext('2d');ctx.fillStyle='#596454';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#bec69b';ctx.strokeRect(8,8,496,112);ctx.fillStyle='#e9e9c3';ctx.textAlign='center';ctx.font='28px Georgia';ctx.fillText(text,256,77);const o=mesh(new THREE.BoxGeometry(2.4,.6,.14),[mats.wood,mats.wood,mats.wood,mats.wood,mat('#ffffff',1,{map:new THREE.CanvasTexture(c)}),mats.wood],x,1.55,z);o.rotation.y=rot;}
sign(2.6,12,'KEEPER’S HOUSE  ↑',-.1);sign(-5.2,11,'FERN BANK  ←',.1);
// House: public front rooms, back study and light-filled conservatory.
box(0,-.02,-22,14.5,.3,14.5,mats.rock);for(let i=0;i<30;i++)box(-6.85+i*.47,.16,-22,.43,.08,13.7,i%3?mats.floor:mats.wood);
for(const w of MAP.walls){const m=mat('#7e8d76');const o=box(w.x,1.7,w.z,w.w,3,w.d,m);houseWalls.push(o);occluders.push(o);if(w.z===-15){for(let y=.5;y<3.1;y+=.34){const trim=box(w.x,y,w.z+.19,w.w,.035,.04,mats.dark);houseWalls.push(trim);}}}
for(const x of [-7,7])for(const z of [-15,-29])box(x,1.8,z,.25,3.4,.25,mats.trim);
// Front door opening and its tilted, long-abandoned door.
box(-1.45,1.8,-15,.14,3.35,.25,mats.trim);box(1.45,1.8,-15,.14,3.35,.25,mats.trim);box(0,3.35,-15,3,.18,.3,mats.trim);const door=box(-1.15,1.5,-15.9,.15,2.6,1.5,mat('#385c54'));door.rotation.y=-.35;box(0,.1,-13.8,4,.16,2,mats.wood);
for(const x of [-4.3,4.3]){box(x,1.9,-14.78,1.8,1.65,.08,mats.dark);box(x,1.9,-14.7,1.5,1.4,.05,mats.glass);for(const dx of [-.9,.9])box(x+dx,1.9,-14.6,.12,1.9,.15,mats.trim);for(const y of [1.05,1.9,2.75])box(x,y,-14.6,1.9,.1,.15,mats.trim);let plank=box(x,1.9,-14.4,2,.18,.12,mats.wood);plank.rotation.z=x<0?.3:-.25;}
const roofMat=mat('#80523f');for(const side of [-1,1]){const r=box(side*3.8,4.15,-22,8.5,.22,15.4,roofMat.clone());r.rotation.z=side*-.39;roofs.push(r);for(let j=0;j<12;j++){const r=box(side*3.8,4.23,-29.2+j*1.3,8.5,.06,.055,mats.dark.clone());r.rotation.z=side*-.39;roofs.push(r);}}
for(const z of [-14.3,-29.7]){const shape=new THREE.Shape();shape.moveTo(-7.8,0);shape.lineTo(7.8,0);shape.lineTo(0,3);shape.closePath();const o=mesh(new THREE.ShapeGeometry(shape),mat('#88917b',1,{side:THREE.DoubleSide}),0,2.6,z);roofs.push(o);}
const chimney=box(-4,5.4,-23,1.3,3,1.3,mat('#777866'));roofs.push(chimney);for(let j=0;j<7;j++){const o=box(-4,4.4+j*.4,-23,1.4,.05,1.4,mats.dark.clone());roofs.push(o);}
// Sitting room with an unopened letter.
box(-5.8,.6,-18,1.2,.9,3,mat('#3e665d'));box(-6.2,1,-18,.3,1.3,3,mats.dark);box(-3.4,.62,-19,1.6,.12,1.4,mats.wood);for(const x of [-4,-2.8])for(const z of [-19.5,-18.5])box(x,.35,z,.12,.6,.12,mats.dark);box(-4.4,.2,-17.2,.55,.03,.38,mat('#ddd8ad'));box(-2.4,.24,-16.6,.5,.07,.7,mats.wood).rotation.z=.3;
// Kitchen service path and the abandoned meal.
box(5.9,.7,-18,1.5,1.1,4,mat('#87917a'));box(5.9,1.3,-18,1.65,.12,4.1,mats.trim);for(let j=0;j<4;j++)box(5.08,.8,-19.5+j,.04,.7,.85,mats.wood);box(3.7,.75,-19.4,1.7,.12,1.4,mats.wood);for(let j=0;j<2;j++)mesh(new THREE.CylinderGeometry(.27,.27,.04,12),mats.trim,3.25+j*.8,.85,-19.4);for(const x of [3.9,4.3])box(x,.28,-17.3,.23,.25,.48,mats.dark);
// Study: maps, shelving, a tipped stool and botanical specimens.
box(5.6,.8,-27.8,2.2,.13,1,mats.wood);box(1.2,1.15,-26,1,2,3,mats.dark);for(let j=0;j<3;j++){box(1.2,.5+j*.65,-26,1.05,.08,3.05,mats.wood);for(let k=0;k<10;k++)box(1.45,.75+j*.65,-27.2+k*.25,.48,.38,.16,mat(['#947c51','#608076','#a49d75'][k%3]));}box(4.2,.21,-26,.8,.03,.6,mat('#e3d4a0'));box(5.6,.89,-27.8,1,.03,.5,mat('#c9c59e'));
// Conservatory: the glass roof is broken; warm life gathers in the ruin.
for(let i=0;i<5;i++){box(-6.7+i*1.3,2,-28.7,.06,3.5,.06,mats.trim);box(-6.7+i*1.3,2.2,-28.65,1.1,2.7,.04,mats.glass);}box(-3.8,.35,-26.2,2.4,.45,2.4,mats.rock);box(-3.8,.61,-26.2,2.1,.08,2.1,mat('#514f35'));const sapling=mesh(new THREE.CylinderGeometry(.07,.12,2.1,6),mats.bark,-3.8,1.6,-26.2);for(let j=0;j<5;j++){const o=mesh(icoG,mat('#b7ca68'),-3.8+Math.sin(j*2)*.55,2+j*.15,-26.2+Math.cos(j*2)*.5);o.scale.set(.65,.33,.5);}box(-5.8,.8,-26.7,1,1.2,2,mats.wood);
const glow=new THREE.PointLight('#e3f4a4',3,9,1.5);glow.position.set(-3.8,2.8,-26.2);scene.add(glow);
function lantern(x,z){box(x,.8,z,.1,1.6,.1,mats.dark);box(x,1.6,z,.35,.5,.35,mats.lime);box(x,1.92,z,.52,.12,.52,mats.dark);const l=new THREE.PointLight('#ddf28b',1.2,5,2);l.position.set(x,1.7,z);scene.add(l);}lantern(2.1,-13.6);lantern(-2.1,7.2);lantern(-10,1.8);
// Beveled navy cube, luminous eyes, and three short slanted roof stripes.
const player=new THREE.Group();scene.add(player);const bodyShape=new THREE.Shape();const h=.43,r=.10;bodyShape.moveTo(-h+r,-h);bodyShape.lineTo(h-r,-h);bodyShape.quadraticCurveTo(h,-h,h,-h+r);bodyShape.lineTo(h,h-r);bodyShape.quadraticCurveTo(h,h,h-r,h);bodyShape.lineTo(-h+r,h);bodyShape.quadraticCurveTo(-h,h,-h,h-r);bodyShape.lineTo(-h,-h+r);bodyShape.quadraticCurveTo(-h,-h,-h+r,-h);const bg=new THREE.ExtrudeGeometry(bodyShape,{depth:.74,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.055,bevelThickness:.055,curveSegments:3});bg.translate(0,0,-.37);const body=mesh(bg,mat('#162c3f',.5),0,.48,0,player);const face=new THREE.Group();player.add(face);for(const x of [-.19,.19])box(x,.53,.44,.13,.22,.045,mats.lime,face);for(let i=0;i<3;i++){const o=box(-.22+i*.22,.97,0,.09,.025,.32,mats.lime,player);o.rotation.y=.48;}const shadow=mesh(new THREE.CircleGeometry(.7,24),new THREE.MeshBasicMaterial({color:'#152c24',transparent:true,opacity:.22,depthWrite:false}),0,.02,0);shadow.rotation.x=-Math.PI/2;
const brows=[];for(const x of [-.19,.19]){const o=box(x,.72,.455,.19,.035,.035,mats.lime,face);o.rotation.z=x<0?-.12:.12;brows.push(o);}const smile=mesh(new THREE.TorusGeometry(.10,.018,5,12,Math.PI),mats.lime,0,.36,.455,face);smile.rotation.z=Math.PI;
for(const o of houseWalls)o.material=o.material.clone();
const markers=MAP.traces.map(t=>{const o=mesh(new THREE.OctahedronGeometry(.16),mats.lime,t.x,1.35,t.z);return{o,t};});
// Bake static dressing by material; dynamic and visibility-controlled meshes retain ownership.
const protectedMeshes=new Set([...trees.flatMap(t=>t.parts),...occluders,...roofs,...houseWalls,shadow,...markers.map(m=>m.o)]),batches=new Map();
for(const o of [...scene.children]){if(!o.isMesh||o.isInstancedMesh||protectedMeshes.has(o)||Array.isArray(o.material))continue;o.updateMatrix();let list=batches.get(o.material)||[];list.push(o);batches.set(o.material,list);}
for(const [material,list]of batches){if(list.length<2)continue;const geos=list.map(o=>{let g=o.geometry.clone().applyMatrix4(o.matrix);return g.index?g.toNonIndexed():g;});const g=mergeGeometries(geos,false);if(g){for(const o of list)scene.remove(o);mesh(g,material);}}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
// Floating seed motes add scale; they never carry navigation information.
const pts=new Float32Array(450);for(let i=0;i<150;i++){pts[i*3]=rng()*44-22;pts[i*3+1]=.8+rng()*5;pts[i*3+2]=rng()*62-34;}const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pts,3));const pollen=new THREE.Points(pg,new THREE.PointsMaterial({color:'#f1ecc0',size:.055,transparent:true,opacity:.65,depthWrite:false}));scene.add(pollen);
let cut=true, fadedTrees=0;
let yaw=0,elapsed=0,acc=0,last=performance.now(),toastUntil=0,fieldNotes=false,jumpQueued=false,drag=false,lastX=0;const focus=new THREE.Vector3(0,1,24),target=new THREE.Vector3(),desired=new THREE.Vector3(),ray=new THREE.Raycaster(),faded=new Set();camera.position.set(0,9.5,37);
function toast(title,text,time=7){$('toastTitle').textContent=title;$('toastText').textContent=text;$('toast').classList.add('visible');toastUntil=elapsed+time;}
function examine(){const t=nearTrace(state);if(t){state.found.add(t.id);toast(t.title,t.text);return;}if(state.found.size===3&&Math.hypot(state.x-MAP.goal.x,state.z-MAP.goal.z)<2.5){state.complete=true;toast('The forest kept a promise','The lantern is dark, but the seedling is alive. Carry this small story back to the trailhead — or stay a while.',12);}}
function doReset(){cut=true;reset(state);keys.clear();yaw=0;focus.set(state.x,1,state.z);camera.position.set(state.x,9.5,state.z+13);$('toast').classList.remove('visible');toastUntil=0;}
window.addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(!e.repeat){if(e.code==='KeyF')examine();if(e.code==='KeyR')doReset();if(e.code==='Space')jumpQueued=true;if(e.code==='KeyH'){fieldNotes=!fieldNotes;if(fieldNotes)toast('A place with a past','An old keeper’s path follows the stream. Visitors used the bridge. Gardeners crossed at the fern bank. The front hall joins the sitting room and kitchen. The cross-passage links the study and glass room.',15);else $('toast').classList.remove('visible');}}keys.add(e.code);});window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>{keys.clear();drag=false;jumpQueued=false;});document.addEventListener('visibilitychange',()=>{keys.clear();acc=0;last=performance.now();});$('reset').onclick=doReset;
renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;renderer.domElement.setPointerCapture(e.pointerId);});renderer.domElement.addEventListener('pointermove',e=>{if(drag){yaw-=(e.clientX-lastX)*.006;lastX=e.clientX;}});renderer.domElement.addEventListener('pointerup',()=>drag=false);
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);if(b.dataset.key==='KeyF')examine();};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key);});
function animate(now){requestAnimationFrame(animate);const dt=Math.max(0,Math.min((now-last)/1000,.1));last=now;elapsed+=dt;acc+=dt;if(keys.has('KeyQ'))yaw+=dt*1.25;if(keys.has('KeyE'))yaw-=dt*1.25;
 let x=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),z=(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0);
 while(acc>=1/120){step(state,{x:x*Math.cos(yaw)+z*Math.sin(yaw),z:z*Math.cos(yaw)-x*Math.sin(yaw),run:keys.has('ShiftLeft')||keys.has('ShiftRight'),jump:jumpQueued},1/120);jumpQueued=false;acc-=1/120;}
 const moving=Math.hypot(state.vx,state.vz);player.position.set(state.x,state.y,state.z);if(moving>.1){const angle=Math.atan2(state.vx,state.vz);player.rotation.y+=Math.atan2(Math.sin(angle-player.rotation.y),Math.cos(angle-player.rotation.y))*(1-Math.exp(-12*dt));}body.rotation.z=-Math.sin(elapsed*12)*Math.min(moving*.012,.07);player.scale.y=1+Math.sin(elapsed*12)*Math.min(moving*.006,.03);face.scale.y=elapsed%5>4.86?.25:1;for(let i=0;i<brows.length;i++)brows[i].rotation.z=(i?1:-1)*(.12+Math.sin(elapsed*1.4)*.08);shadow.position.set(state.x,floor(state.x,state.z)+.03,state.z);shadow.scale.setScalar(1+Math.max(0,state.y)*.2);
 const inside=Math.abs(state.x)<7.6&&state.z<-14.8&&state.z>-30,nearHouse=Math.abs(state.x)<10&&state.z<-12;target.set(state.x,1+state.y,state.z);focus.lerp(target,1-Math.exp(-8*dt));const dist=inside?10:12.5;desired.set(focus.x+Math.sin(yaw)*dist,focus.y+(inside?9:8),focus.z+Math.cos(yaw)*dist);camera.position.lerp(desired,1-Math.exp(-6*dt));camera.lookAt(focus.x,focus.y+.1,focus.z-1);
 fadedTrees=updateTrees(trees,camera.position,player.position,dt,cut);cut=false;
 // Architectural cutaways keep their own materials and visibility rules.
 for(const o of faded){if(o.material){o.material.opacity=1;o.material.transparent=false;o.material.depthWrite=true;}}faded.clear();for(const o of roofs){o.visible=!inside;if(o.material){o.material.transparent=nearHouse;o.material.opacity=nearHouse?.82:1;}}
 ray.set(camera.position,focus.clone().sub(camera.position).normalize());ray.far=camera.position.distanceTo(focus)-.4;const hits=ray.intersectObjects(occluders,false);for(const hit of hits){let o=hit.object;if(!o.material)continue;o.material.transparent=true;o.material.opacity=.12;o.material.depthWrite=false;faded.add(o);}if(inside)for(const o of houseWalls){o.material.transparent=true;o.material.opacity=.22;o.material.depthWrite=false;faded.add(o);}
 for(const {o,t}of markers){o.visible=!state.found.has(t.id);o.position.y=1.3+Math.sin(elapsed*2)*.12;o.rotation.y=elapsed;}
 pollen.rotation.y=Math.sin(elapsed*.02)*.025;$('status').textContent=`KEEPER’S TRACES  ${state.found.size} / 3`;
 const zone=inside?(state.z>-22?(state.x<0?'The sitting room':'The kitchen'):(state.x<0?'The glass room':'The keeper’s study')):state.z>9?'The old footpath':state.z>0?'Two ways across':state.z>-12?'The clearing':'Mosslight House';$('zone').textContent=zone;
 const trace=nearTrace(state),atGoal=Math.hypot(state.x-MAP.goal.x,state.z-MAP.goal.z)<2.5;let prompt=trace?'F · Examine '+trace.title.toLowerCase():atGoal&&state.found.size===3&&!state.complete?'F · Tend the last light':'';$('prompt').textContent=prompt;$('prompt').style.display=prompt?'block':'none';
 if(state.returned){$('chapter').textContent='04 / A story carried home';$('hint').textContent='You returned to the trailhead. The house is quiet again. You can keep wandering, or restart the walk.';}else if(state.complete){$('chapter').textContent='03 / The way home';$('hint').textContent='A small promise survives. Return through the house and follow either crossing back to the trailhead.';}else if(inside||state.found.size){$('chapter').textContent='02 / The keeper’s traces';$('hint').textContent=state.found.size===3?'The weather chart points to the glass room. Find the seedling at the back of the house.':'Examine three traces: the unsent letter, the muddy boots, and the last weather chart. Rooms connect through the open hall.';}else{$('chapter').textContent='01 / Follow the light';$('hint').textContent='The keeper’s house stands beyond the stream. Take the timber bridge or wander along the fern bank.';}
 if(elapsed>toastUntil)$('toast').classList.remove('visible');renderer.render(scene,camera);
}
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
window.__forest={state,MAP,step,blocked:physics.blocked,camera,player,scene,renderer,examine,reset:doReset,teleport(x,z){cut=true;state.x=x;state.z=z;state.vx=0;state.vz=0;state.y=floor(x,z);focus.set(x,1,z);camera.position.set(x,10,z+12);},get cameraReport(){const v=player.position.clone().add(new THREE.Vector3(0,.5,0)).project(camera);return{ndc:[v.x,v.y,v.z],faded:faded.size+fadedTrees,fadedTrees,roofVisible:roofs.some(o=>o.visible)};}};
requestAnimationFrame(animate);
