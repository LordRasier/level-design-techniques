"""Rebuild the editable spatial blockout with actual samples from the controller test."""
import sys,json,math
from pathlib import Path
import bpy
from mathutils import Vector
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here))
import build as B
from build import key,mat,rgb
forest=here.parent/'forest'
M=json.loads((forest/'map.json').read_text(encoding='utf8'))
route=json.loads((forest/'walk.json').read_text(encoding='utf8'))
s=B.s=bpy.context.scene
s.name='Mosslight House'
r=s.render;r.engine='BLENDER_WORKBENCH';r.resolution_x=1280;r.resolution_y=800;r.resolution_percentage=100
r.image_settings.file_format='PNG';r.fps=30;s.frame_start=1;s.frame_end=len(route)
s.view_settings.view_transform='Standard';s.view_settings.exposure=.85;s.display.render_aa='8'
s.world=bpy.data.worlds.new('Morning');s.world.color=rgb('1E3842')
def setup(sh):
    sh.color_type='MATERIAL';sh.light='STUDIO';sh.show_shadows=False;sh.show_object_outline=False
    sh.show_cavity=True;sh.cavity_type='WORLD';sh.curvature_ridge_factor=.6;sh.curvature_valley_factor=.7
    sh.show_specular_highlight=False
setup(s.display.shading)
s['Scale']='Meters. World X = game X. World Y = negative game Z.'
s['Source']='map.json and walk.json, controller route sampled at 30 fps.'
s['Purpose']='Study of walls, circulation, and crossings. Inspect in orthographic view or switch to Walkthrough.'
def layer(name):
    B.col=B.group(name)
def primitive(kind):
    if kind=='box':bpy.ops.mesh.primitive_cube_add(size=1)
    elif kind=='tree':bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1)
    elif kind=='gem':bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1)
    else:bpy.ops.mesh.primitive_cylinder_add(vertices=10,radius=1,depth=1)
    o=bpy.context.object;d=o.data;bpy.data.objects.remove(o,do_unlink=True)
    return d
prims={k:primitive(k) for k in ('box','tree','gem','pole')}
meshes={}
def shape(name,x,z,h,w,d,t,c,kind='box',parent=None):
    if (kind,c) not in meshes:
        m=prims[kind].copy();m.materials.append(mat(c));meshes[kind,c]=m
    o=B.obj(name,meshes[kind,c],(x,-z,h),parent)
    o.scale=(w,d,t)
    return o
def stick(name,x,z,h,w,d,t,c):return shape(name,x,z,h,w,d,t,c,'pole')
layer('01   Forest and river')
shape('North bank',0,-16.25,-.46,46,39.5,.87,'65845B')
shape('South bank',0,18.25,-.46,46,23.5,.87,'648858')
shape('Stream',0,5,-.15,46,3,.24,'4CA6AD')
for i,o in enumerate(M['trees']):
    x=o['x'];z=o['z'];h=o['h'];a=o['r'];k=o['seed']
    stick('Tree / %03d'%i,x,z,h*.42,a,a,h*.84,'624D3E')
    for j in range(3):
        tree=shape('Canopy',x+math.sin(2.2*j+k)*1.04,z+math.cos(j*2.2)*1.16,h*(.77+j*.10),1.95+k,1.95+k,1.35+k,['35634D','4A7755','607D4E','72905B','385E51'][int(k*5)%5],'tree')
        tree.rotation_euler.z=j
layer('02   Paths and crossings')
for j,path in enumerate(M['paths']):
    color=['D2BD8D','BDB389'][j];width=[3.1,2.6][j]
    for a,b in zip(path,path[1:]):
        x,z=a;u,v=b;heading=math.atan2(-(v-z),u-x)
        o=shape('Main path' if not j else 'Fern bank',(x+u)*.5,(z+v)*.5,.005-j*.005,math.hypot(u-x,v-z),width,.044,color)
        o.rotation_euler.z=heading;stick('Path turn',x,z,.012-j*.005,width/2,width/2,.029,color)
for i in range(13):shape('Bridge board',0,3.2+i*.3,.13,3.5,.248,.22,'986B46')
for x in [-1.65,1.65]:
    for z in [3.3,5,6.7]:shape('Post',x,z,.65,.15,.15,1.2,'695438')
    shape('Rail',x,5,1.08,.12,3.7,.12,'A2724A')
shape('Ford',-12,5,.03,3.9,3.5,.12,'CABD95')
for n in range(9):
    shape('Gravel',-13.45+(n%3)*1.34,3.75+n//3*1.18,.086,.42,.35,.076,'878981','tree')
layer('03   Keeper’s house')
shape('Foundation',0,-22,.04,14.5,14.5,.22,'826148')
for i in range(30):shape('Planks',-6.85+i*.47,-22,.15,.437,13.7,.034,'A6885D' if i%3 else '98704F')
for i,w in enumerate(M['walls']):
    shape('Wall / %02d'%i,w['x'],w['z'],1.7,w['w'],w['d'],3,'8A9B81')
for x in [-4.3,4.3]:
    shape('Dark window',x,-14.774,1.79,1.87,.12,1.74,'30444A')
    for i in [-1,1]:
        plank=shape('Boarded window',x,-14.67,1.8+.42*i,2.33,.11,.2,'896542')
        plank.rotation_euler.y=i*.19
for x in [-1.45,1.45]:shape('Door frame',x,-15,1.75,.19,.46,3.36,'D7C291')
shape('Door lintel',0,-15,3.34,3.1,.46,.2,'D7C291')
shape('Doorstep',0,-14.24,.093,3.6,1.34,.19,'9C905E')
for i,w in enumerate(M['furniture']):shape('Cabinet / %02d'%i,w['x'],w['z'],.64,w['w'],w['d'],.99,'805940')
stick('Lantern',2.14,-14.38,.81,.08,.08,1.62,'314139')
shape('Light',2.14,-14.38,1.69,.34,.34,.45,'FFE595')
layer('04   Roof • collapses on entry')
roof=B.pivot('Roof group',(0,22,3.15))
for side in [-1,1]:
    p=shape('Roof plane',side*3.8,0,1.05,8.5,15.4,.24,'934E37',parent=roof)
    p.rotation_euler.y=side*.39
shape('Chimney',4.04,1.4,1,1.12,1.27,4,'795043',parent=roof)
for end in (-7.53,7.53):
    p=B.Shapes();p.poly('8A9B81',end,[(-7.64,-.39),(0,2.59),(7.64,-.39)])
    p.flat('Gable',roof)
layer('05   Traces and glass room')
for q in M['traces']:
    o=shape(q['title'],q['x'],q['z'],1.2,.21,.21,.38,'FFD565','gem')
    o['Story']=q['text']
x,z=M['goal']['x'],M['goal']['z']
shape('Planter',x,z,.43,1.68,1.84,.56,'603E29')
stick('Last seedling',x,z,1.03,.063,.063,1.06,'4F6130')
for j in range(4):
    a=math.pi*.5*j
    shape('Leaf',x+.31*math.cos(a),z-.29*math.sin(a),1.13+.21*j,.46,.44,.24,'C1E546','tree')
layer('06   Pilot and walkthrough')
feet=B.pivot('Pilot • Feet')
body=B.pivot('Pilot proportions',par=feet);body.scale=(.4,)*3
B.pilot.create('Pilot',body,B.block,B.Shapes,B.rounded,B.pivot,B.key,B.LIME,chase=True)
def camera(name,loc,target,scale):
    data=bpy.data.cameras.new(name)
    data.type='ORTHO';data.ortho_scale=scale
    o=B.obj(name,data,loc)
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o
s.camera=camera('Whole route',(0,-54,102),(0,3,0),105.5)
walk=camera('Walkthrough',(0,-10,12),(0,0,.8),18)
old=False;last_angle=0
seen=set()
for f,(x,z,y) in enumerate(route,1):
    feet.location=(x,-z,y);key(feet,'location',f)
    if f>1:
        u,v,_=route[f-2]
        if math.hypot(x-u,z-v)>.003:
            goal=math.atan2(x-u,z-v)
            last_angle+=math.atan2(math.sin(goal-last_angle),math.cos(goal-last_angle))*.35
    feet.rotation_euler.z=last_angle;key(feet,'rotation_euler',f)
    walk.location=(x,-z-10,y+12);key(walk,'location',f)
    inside=z<-14.8
    if f==1 or old!=inside:
        if f!=1:key(roof,'scale',f-1)
        roof.scale=(.0001,)*3 if inside else (1,)*3
        key(roof,'scale',f)
        s.timeline_markers.new('Entry' if inside else ('Start' if f==1 else 'Leave'),frame=f)
        old=inside
    for t in M['traces']+[dict(M['goal'],title='Seedling'),dict(x=-12,z=5,title='Return ford'),dict(x=0,z=5,title='Bridge')]:
        if t['title'] not in seen and math.hypot(x-t['x'],z-t['z'])<1.4:
            seen.add(t['title']);s.timeline_markers.new(t['title'],frame=f)
s.timeline_markers.new('Trailhead',frame=len(route))
s.frame_set(1)
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':
        v=a.spaces.active;v.overlay.show_overlays=False;setup(v.shading)
        v.region_3d.view_perspective='CAMERA';v.region_3d.view_camera_zoom=0
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(here.parents[1]/'Forest-House.blend'),compress=True)
