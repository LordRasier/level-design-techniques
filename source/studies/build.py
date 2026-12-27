"""Build the paired native Blender motion studies from their reference samples."""
import bpy,math,sys,os,json
from math import pi,cos,sin,sqrt,atan2
from pathlib import Path
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
import pilot
if not bpy.app.background or bpy.data.filepath or bpy.data.is_dirty:
    raise RuntimeError('Use background mode with --factory-startup and no input file')
bpy.ops.wm.read_factory_settings(use_empty=True)
fontfiles=[]
for face in ('arialbd.ttf','consolab.ttf'):
    path=Path(os.environ.get('WINDIR',''))/'Fonts'/face
    fontfiles.append(bpy.data.fonts.load(str(path)) if path.is_file() else None)

def group(name,parent=None):
    c=bpy.data.collections.new(name)
    (parent or s.collection).children.link(c)
    return c
def obj(name,d,loc=(0,0,0),par=None,c=None):
    o=bpy.data.objects.new(name,d)
    (c if c is not None else col).objects.link(o)
    o.parent=par;o.location=loc
    return o
def pivot(name,loc=(0,0,0),par=None,c=None):
    o=obj(name,None,loc,par,c)
    o.empty_display_size=.14
    return o
def key(o,k,f,i=-1):o.keyframe_insert(data_path=k,index=i,frame=f)
def data_color(v):
    return ((v+.055)/1.055)**2.4 if v>.04045 else v/12.92
def rgb(h):return tuple(data_color(int(h[i:i+2],16)/255) for i in (0,2,4))
mats={}
def mat(h):
    if h not in mats:
        m=bpy.data.materials.new('#'+h)
        m.diffuse_color=(*rgb(h),1);mats[h]=m
    return mats[h]
class Shapes:
    def __init__(self):self.v=[];self.f=[];self.c=[]
    def poly(self,h,y,points):
        start=len(self.v)
        self.v.extend((x,y,z) for x,z in points)
        self.f.append(tuple(range(start,len(self.v))));self.c.append(h)
    def rect(self,h,y,x,z,w,t):
        self.poly(h,y,[(x,z),(x+w,z),(x+w,z+t),(x,z+t)])
    def disk(self,h,y,x,z,rx,rz=None,n=48):
        self.poly(h,y,[(x+cos(2*pi*i/n)*rx,z+sin(2*pi*i/n)*(rz or rx)) for i in range(n)])
    def stripe(self,h,y,x,z,w,t,slant):
        self.poly(h,y,[(x,z),(x+w,z),(x+w+slant,z+t),(x+slant,z+t)])
    def flat(self,name,par=None,loc=(0,0,0)):
        m=bpy.data.meshes.new(name);m.from_pydata(self.v,[],self.f)
        colors=list(dict.fromkeys(self.c))
        for h in colors:m.materials.append(mat(h))
        mi={h:i for i,h in enumerate(colors)}
        m.polygons.foreach_set('material_index',[mi[h] for h in self.c]);m.update()
        return obj(name,m,loc,par)
def rounded(w,h,rad,n=6):
    return [(x+rad*cos(a+i*pi/2/n),z+rad*sin(a+i*pi/2/n)) for x,z,a in
        [(w/2-rad,h/2-rad,0),(-w/2+rad,h/2-rad,pi/2),(-w/2+rad,-h/2+rad,pi),(w/2-rad,-h/2+rad,1.5*pi)] for i in range(n+1)]
def block(name,parent,w,h,d,rad,bevel,x,y,z,colors):
    rings=[(w-bevel*2,h-bevel*2,max(.01,rad-bevel),-d*.5),
           (w,h,rad,-d*.5+bevel),(w,h,rad,d*.5-bevel),
           (w-bevel*2,h-bevel*2,max(.01,rad-bevel),d*.5)]
    vs=[(xx,yy,zz) for ww,hh,rr,yy in rings for xx,zz in rounded(ww,hh,rr)]
    n=len(vs)//4;fs=[tuple(range(n)),tuple(reversed(range(3*n,4*n)))];ci=[0,0]
    for j in range(3):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n
            fs.append((a,a+n,b+n,b))
            light=vs[a][2]/h+vs[b][2]/h-.4*(vs[a][0]+vs[b][0])/w
            ci.append((1 if light>.57 else 2 if light>0 else 3) if j!=1 else (1 if vs[a][2]>.49*h else 3))
    m=bpy.data.meshes.new(name);m.from_pydata(vs,[],fs)
    for c in colors:m.materials.append(mat(c))
    m.polygons.foreach_set('material_index',ci);m.update()
    return obj(name,m,(x,y,z),parent)
def label(text,x,z,h,tint,face=0,align='L',depth=-9,width=16):
    cr=bpy.data.curves.new('Lettering','FONT')
    if fontfiles[face] is not None:
        cr.font=fontfiles[face]
    cr.body=text
    cr.space_character=1.1 if face==0 else 1.02
    cr.resolution_u=6
    tn=obj('Type',cr);dg=bpy.context.evaluated_depsgraph_get()
    mesh=bpy.data.meshes.new_from_object(tn.evaluated_get(dg))
    bpy.data.objects.remove(tn,do_unlink=True);bpy.data.curves.remove(cr)
    xx=[v.co.x for v in mesh.vertices];zz=[v.co.y for v in mesh.vertices]
    k=min(h/(max(zz)-min(zz)),width/(max(xx)-min(xx)))
    off=min(xx) if align=='L' else max(xx) if align=='R' else .5*(min(xx)+max(xx))
    mid=.5*(min(zz)+max(zz))
    for v in mesh.vertices:
        v.co=Vector(((v.co.x-off)*k,0,(v.co.y-mid)*k))
    mesh.materials.append(mat(tint));mesh.update()
    return obj(text,mesh,(x,depth,z),board)

INK='101F2A';NAVY='1E3543';ICE='D8F4F0';WHITE='FFFEEF';YELLOW='FFBD55';LIME='D2FA32'
def line(sh,c,d,x,z,a,b,w):
    k=w*.5/max(.00001,math.hypot(b-z,a-x))
    p=(b-z)*k;q=(a-x)*k
    sh.poly(c,d,[(x+p,z-q),(a+p,b-q),(a-p,b+q),(x-p,z+q)])
def badge(sh,x,z,w,t,color=INK,depth=-7):
    sh.poly(color,depth,[(x,z),(x+w-.155,z),(x+w,z+t),(x+.155,z+t)])
def slash(sh,x,z,h,c,d=-7):
    for i in range(3):sh.stripe(c,d,x+i*h*.45,z,h*.24,h,h*.46)
def setup(sh):
    sh.light='FLAT';sh.color_type='MATERIAL'
    sh.show_shadows=False;sh.show_cavity=False;sh.show_specular_highlight=False;sh.show_object_outline=False
def mountains(sh,o):
    sh.rect('AADFD9',8,0,o,16,6.6)
    for i in range(40):
        f=i/39
        c=''.join('%02x'%round(a+(b-a)*f) for a,b in zip((220,238,216),(135,209,217)))
        sh.rect(c,7.95,0,o+1.5+.125*i,16,.126)
    sh.disk(WHITE,7.84,12.63,o+4.45,.62)
    for x,z,w in [(.9,4.1,1.13),(5.7,4.75,.74),(10,4.56,1.8),(13.65,3.57,.86)]:
        sh.stripe('F6FFF5',7.7,x,o+z,w,.047,.164)
        sh.stripe('E8F9F3',7.7,x+.21,o+z+.092,w*.58,.033,.126)
    for j,(x,z,r) in enumerate([(1.1,3.27,4.3),(8,3.55,5.2),(14.7,3.36,4.4),(4.28,4.18,5.8),(11.4,3.05,5.3)]):
        y=7.5-.22*j
        sh.poly('84B7C3' if j<3 else '75ABBA',y,[(x-r,o+1),(x-.78*r,o+z*.51),(x-.26*r,o+z-.51),(x,o+z),(x+r,o+1)])
        sh.poly('6296A9',y-.03,[(x,o+z),(x+.13*r,o+z-.77),(x+.06*r,o+z-.87),(x+.28*r,o+1),(x+r,o+1)])
        sh.poly('F6FBEB',y-.06,[(x-.26*r,o+z-.51),(x,o+z),(x+.19*r,o+z-(z-1)*.19),(x+.06*r,o+z-.31),(x,o+z-.39),(x-.06*r,o+z-.32),(x-.11*r,o+z-.47)])
    for i,c in enumerate(['507E94','39697C']):
        sh.poly(c,6-i*.2,[(0,o)]+[(k,o+1.88-i*.38+.24*sin(k*1.68+i*2.34)+.14*cos(k*.9)) for k in range(17)]+[(16,o)])
    # The lower silhouette replaces the bright shoreline and lane-like highlights.
    # All foreground geometry is a straight elevation, with no visible top plane.
    far=[(0,1.35),(1.35,1.24),(3.25,1.37),(5,1.06),(6.8,1.25),(8.75,1.02),
         (10.45,1.28),(12.35,1.12),(14.3,1.43),(16,1.25)]
    sh.poly('67A3AA',5.42,[(0,o)]+[(x,o+h) for x,h in far]+[(16,o)])
    near=[(0,1.14),(1.8,1.02),(4.15,.94),(6.6,1.08),(9.3,.87),(11.85,1.01),(13.5,.98),(16,1.19)]
    sh.poly('82BCB4',5.15,[(0,o)]+[(x,o+h) for x,h in near]+[(16,o)])
    # Keep the center quiet. Edge clusters give the track scale.
    for x,h in [(.04,.66),(.33,.4),(.65,.79),(1.02,.52),(1.36,.34),(1.62,.41),
                (13.9,.38),(14.13,.48),(14.64,.69),(14.93,.43),(15.28,.55),(15.72,.84),(16,.58)]:
        for base,top,r in [(0,.69,.36),(.31,1,.27)]:
            sh.poly('559299',4.87,[(x-r*h,o+.69+base*h),(x,o+.69+top*h),(x+r*h,o+.69+base*h)])
    sh.poly('649F9E',4.72,[(0,o),(0,o+.88),(1.27,o+.79),(3.2,o+.68),(8,o+.55),
                           (13.18,o+.68),(15,o+.81),(16,o+.88),(16,o)])
def box(x,z,w,h,y=0,d=1.15,c='31596A',top='659CA0',name='Terrain',par=None):
    m=bpy.data.meshes.new(name)
    m.from_pydata([(a*w/2,b*d/2,q*h/2) for q in (-1,1) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]],[],[(0,3,2,1),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)])
    for color in [c,top,'203B4A']:m.materials.append(mat(color))
    m.polygons.foreach_set('material_index',[2,0,2,0,2,1]);m.update()
    return obj(tag+name,m,(x,y,z),par or land)
def pad(l,r,z=0,y=0,d=1.55,t=.68,hue=None):
    x=(l+r)/2;w=r-l
    g=pivot(tag+'Ledge',(x,y,z),land)
    box(0,-t*.5-.055,w,t-.11,0,d,'264355','3C6670',par=g)
    box(0,-.17,w+.012,.18,0,d+.012,'3E736F','59978D',par=g)
    box(0,-.055,w+.025,.11,0,d+.024,'90CDA2',hue or '79B7A2',par=g)
    if oblique and w>4 and d>2:
        for v in [-1,1]:
            box(0,.004,w-.22,.008,v*(d*.5-.12),.055,'A1D6A9','B5DFB4',par=g)
            for k in range(1,int(w)):
                if k%3==0:box(k-w/2,.004,.13,.013,v*(d*.5-.29),.062,'548E84','508980',par=g)
    if t>.45:
        for i in range(1,int(w/1.65)+1):
            box(-w/2+w*i/(int(w/1.65)+1),-.37,.052,.12,-d/2-.008,.014,'50818A','50818A',par=g)
    return g
def pillar(x,z=0,h=1.5,y=0,w=.48,d=1.15,c='335669'):
    root=pivot(tag+'Pillar',(x,y,z),land)
    box(0,h*.5,w,h,0,d,c,'74A1A4',par=root)
    box(0,h-.085,w+.07,.18,0,d+.06,'517C88','9ABCB6',par=root)
    return root
def gate(x,z=0,y=1.05,c=LIME,h=1.57,w=1.53):
    root=pivot(tag+'Doorway',(x,y,z),land)
    box(0,h/2,w,h,0,.32,'2A5261','91B3A9',par=root)
    box(0,h*.44,w*.74,h*.88,-.173,.03,INK,INK,par=root)
    box(0,h-.15,w+.07,.21,-.18,.3,'446D78','6A9BA3',par=root)
    box(0,h-.14,w*.58,.09,-.35,.05,c,c,par=root)
    for i in [-1,1]:box(i*w*.38,h*.39,.052,h*.78,-.22,.08,c,c,par=root)
    return root
def gem(x,z=.83,y=0,c=YELLOW,r=.28):
    g=pivot(tag+'Crystal',(x,y,z),land)
    sh=Shapes()
    for j,colr in enumerate([INK,c]):
        u=r*(1-.16*j);sh.poly(colr,-j*.02,[(0,u*1.35),(u,0),(0,-u*1.35),(-u,0)])
    sh.poly(WHITE,-.045,[(0,.95*r),(0,-.1*r),(-.65*r,0)])
    sh.flat(tag+'Facets',g)
    g.rotation_euler.x=-ang
    return g
def flag(x,z=0,y=.52,c=LIME):
    root=pivot(tag+'Checkpoint',(x,y,z),land)
    box(0,.78,.064,1.56,0,.085,INK,WHITE,par=root)
    p=Shapes();p.poly(c,-.07,[(.03,1.55),(.71,1.55),(.54,1.34),(.71,1.13),(.03,1.13)])
    p.flat(tag+'Pennant',root)
    return root
RED='F46D50';PALE='F4E9BF'
def spikes(l,r,z=0,y=-.2):
    sh=Shapes();n=max(2,int((r-l)/.36));w=(r-l)/n
    for i in range(n):
        x=l+w*i
        sh.poly('8C4342',y,[(x,z),(x+.5*w,z+.48),(x+w,z)])
        sh.poly('FF805B',y-.033,[(x,z+.07),(x+.5*w,z+.48),(x+.86*w,z+.07)])
    sh.flat(tag+'Spikes',land)
def mark(x,z=0,y=0,w=.2,d=1.55,c=LIME):
    box(x,z-.045,w,.12,y,d+.05,c,c,'Mark')
def move(o,*steps):
    for f,x,z,*tail in steps:
        o.location.x=x;o.location.z=z
        if tail:o.location.y=tail[0]
        key(o,'location',f)
    return o
def runner(path):
    feet=pivot(tag+'Feet',(0,0,0),land)
    body=pivot(tag+'Squash',(0,0,0),feet)
    pilot.create(tag[:-3],body,block,Shapes,rounded,pivot,key,LIME,chase=oblique)
    if oblique:
        circle=Shapes();circle.disk('477F76',0,0,0,.61,.49)
        shadow=circle.flat(tag+'Contact',feet,(0,.03,.013));shadow.rotation_euler.x=pi/2
    size=.414 if oblique else .49
    points=[tuple(list(p)+[0]*(5-len(p))) for p in path]
    if points[-1][0]<120:points.append((120,*points[-1][1:4],0))
    for f in range(1,121):
        a,b=next((a,b) for a,b in zip(points,points[1:]) if a[0]<=f<=b[0])
        t=(f-a[0])/(b[0]-a[0])
        jump=b[4]
        x,z,y=[a[i]+(b[i]-a[i])*t for i in (1,2,3)]
        if jump<0:z=a[2]+(b[2]-a[2])*t*t
        else:z+=4*jump*t*(1-t)
        feet.location=(x,y,z);key(feet,'location',f)
        if oblique:
            shadow.scale=(.001,.001,.001) if jump!=0 and .04<t<.96 else (1,1,1)
            key(shadow,'scale',f)
        strain=sum((-.105*math.exp(-((f-v[0]+2)/2.4)**2)+.105*math.exp(-((f-v[0]-3)/2.2)**2)-.13*math.exp(-((f-q[0]-1)/2.2)**2)) for v,q in zip(points,points[1:]) if q[4]>0)
        stretch=1+strain+.022*sin(f*.39)*min(1,abs(a[1]-b[1]))+.009*sin(.17*f)
        body.scale=(size/sqrt(stretch),size,size*stretch);key(body,'scale',f)
def split_depth(scene):
    # Move the lower backdrop between tracks so that missed jumps cannot
    # reappear in the next view. The side camera is orthographic.
    if scene['Dimension']!='2D' or scene.name[:2] not in '01 05 06 10 12 13 14 15 21 52'.split():return
    panel=next(o for o in scene.objects if o.name.startswith('Alpine backdrop and frame'))
    for face in panel.data.polygons:
        verts=[panel.data.vertices[j] for j in face.vertices]
        if min(v.co.y for v in verts)>4 and max(v.co.z for v in verts)<7.72:
            for v in verts:
                v.co.y-=6.55
                v.co.z=min(v.co.z,7.46)
    panel.data.update()
    for letter,offset in [('A',2.83),('B',-3.55)]:
        scene.objects[scene.name[:2]+' '+letter+' • Origin'].location.y=offset
    if scene.name[:2]=='13':
        # Retain the exact width and move only the approach edge.
        for o in scene.objects:
            if o.name.startswith('13 A • Ledge') and o.location.x>8:
                o.location.x+=.255
                o.scale.x=(15.78-9.52)/(15.78-10.03)

def scene(card,first):
    global s,board,col,ang,tag,land,oblique
    sn=card['id']+'  '+card['title']
    s=bpy.context.scene if first else bpy.data.scenes.new(sn)
    bpy.context.window.scene=s;s.name=sn
    oblique=card['dim']=='3D';ang=.616 if oblique else 0
    i=int(card['id']);col=group(card['id']+' • Design board')
    board=pivot(card['id']+' • Camera plane');board.rotation_euler.x=-ang
    r=s.render;r.engine='BLENDER_WORKBENCH';r.resolution_x=896;r.resolution_y=840;r.resolution_percentage=100
    r.fps=30;s.frame_start=1;s.frame_end=120;r.filepath='//frames/%02d/f####'%i
    r.image_settings.file_format='PNG';r.image_settings.color_mode='RGB';r.image_settings.compression=2
    s.view_settings.view_transform='Standard';s.display.render_aa='5';s.display.viewport_aa='5'
    setup(s.display.shading)
    s.world=bpy.data.worlds.new('Slate');s.world.color=rgb(INK)
    r.dither_intensity=0;r.film_transparent=False;r.use_compositing=False
    cam=bpy.data.cameras.new('Orthographic');cam.type='ORTHO';cam.ortho_scale=16;cam.passepartout_alpha=1
    s.camera=obj('Track',cam,(8,-39,7.5),board);s.camera.rotation_euler=(pi/2,0,0)
    s['Check']=card['test'];s['A']=card['a'];s['B']=card['b'];s['Dimension']=card['dim']
    sh=Shapes();sh.rect(INK,-7.1,0,13.91,16,1.1);sh.rect(LIME,-7.2,0,13.9,16,.04)
    slash(sh,.36,14.28,.39,LIME,-7.9)
    label(card['id'],1.21,14.48,.37,LIME,1)
    sh.rect('567280',-8,1.89,14.19,.025,.57)
    label(card['title'].upper(),2.13,14.46,.41,WHITE,width=10.55)
    label('LEVEL',15.65,14.66,.221,ICE,align='R')
    label('DESIGN',15.65,14.28,.26,LIME,align='R')
    sh.rect(INK,-7.1,0,7.42,16,.09)
    sh.rect(INK,-7.1,0,0,16,1.05)
    label('OBSERVE',.39,.535,.22,LIME,1)
    label(card['caption'],2.34,.53,.284,WHITE,width=13.32)
    for side,lo,c in [('A',7.5,YELLOW),('B',1.05,LIME)]:
        mountains(sh,lo)
        title=card[side.lower()].upper()
        badge(sh,.28,lo+5.62,1.42+.238*len(title),.58)
        badge(sh,.24,lo+5.62,.82,.58,c,-7.35)
        label(side,.64,lo+5.91,.34,INK,align='C')
        label(title,1.196,lo+5.91,.237,WHITE,width=.238*len(title))
        badge(sh,13.03,lo+5.62,2.73,.58)
        label(card['dim']+('  /  PLAN' if oblique else '  /  SIDE'),14.42,lo+5.91,.209,c,1,'C')
    sh.flat('Alpine backdrop and frame',board)
    for side,lo in [('A',7.5),('B',1.05)]:
        tag=card['id']+' '+side+' • '
        col=group(tag+card[side.lower()])
        base=lo+(2.55 if oblique else 1.32)
        land=pivot(tag+'Origin',(0,sin(ang)*base,cos(ang)*base))
        B=side=='B'
        path=layout(i,B)
        runner(path)
    split_depth(s)
    s.frame_set(1)
def layout(i,B):
    def crusher(x):
        g=pillar(x,1.5,1.55,0,1.07,1.3,'884D4B')
        box(0,.08,1.15,.175,0,1.39,RED,'FFAD74',par=g)
        return move(g,*[(f,x,z*1.42 if i==4 else z) for f,z in [(1,1.79),(16,.05),(29,1.79),(46,1.79),(57,.05),(70,1.79),(89,1.79),(102,.05),(116,1.79)]])
    if i==1:
        pad(0,4);pad(7,10);pad(13,16);flag(14.6)
        if B:pad(4,7,-.44)
        return [(1,1),(17,3.35),(35,5.62,-.44,0,1.27),(55,7.9,0,0,1.06),(75,9.3),(102,13.82,0,0,1.63),(116,14.5)] if B else [(1,1),(17,3.35),(35,5.62,-.44,0,1.27),(39,5.79,-1.95,0,-1),(40,1),(57,3.35),(81,7.88,0,0,1.68),(105,9.28)]
    if i==2:
        pad(0,16);crusher(8);flag(14.7)
        pillar(5.35,0,.44 if B else 3.22,-1,.64,.17)
        if B:pillar(5.35,2.83,.39,-1,.64,.17)
        return [(1,1),(22,3.75),(34,3.75),(52,6.72),(67,6.72),(84,9.6),(115,14.1)]
    if i in (3,7):
        ends=[1.2,2.1,3.] if B else [3.,2.1,1.2]
        if i==7:ends=[1.14]*4
        l=0;path=[(1,1)];f=1
        for j,gap in enumerate(ends):
            r=l+([2.8,2,2][j] if i==3 else ([2.22,1.46,3.66,1.46][j] if B else [2.22,2.18,2.22,2.18][j]))
            pad(l,r);f+=round((r-.5-path[-1][1])*6);path.append((f,r-.5))
            f+=round((gap+1.)*6.1);l=r+gap;path.append((f,l+.5,0,0,.54+.345*gap))
        pad(l,16);flag(15.36);path.append((110,14.74));return path
    if i==4:
        pad(0,3);pad(4.66,6.6);pad(8.23,11.26);pad(12.83,16)
        if B:pad(3,4.66)
        crusher(4.35);crusher(11.88);flag(15.25)
        return [(1,.88),(19,2.36),(37,5.28,0,0,0 if B else 1.03),(45,5.98),(64,8.8,0,0,1.14),(76,10.6),(95,13.44,0,0,.94),(112,14.7)]
    if i==5:
        pad(0,5.82);pad(8.9,16);mark(4.73,w=1.04,c=YELLOW);flag(14.8)
        if B:
            move(pad(5.82,8.9),(36,7.36,0),(51,7.36,-2.3))
        else:
            pad(5.82,8.9);move(pillar(8.5,h=2.45),(36,8.5,0),(53,8.5,-3.28))
        return [(1,1),(34,4.7),(45,5.15),(76,9.58,0,0,1.73 if B else 0),(112,14)]
    if i==6:
        pad(0,12.2);flag(11.48)
        if B:pillar(11.93,h=.98)
        move(gem(6,1.8),(1,6,1.8),(48,9.53,.64),(65,11.42,.56),(86,10.32 if B else 13.47,.62 if B else -2.5))
        return [(1,1),(26,4.16),(55,7.43,0,0,1.6),(86,10.32),(113,10.69)]
    if i in (8,9,11):
        pad(0,16,0,0,5.3 if i==9 else 3.35)
        if i==8:
            for x in [2.8,5.37,11.35 if B else 7.9,13.8 if B else 10.4]:spikes(x-.42,x+.42)
            return [(1,.85),(9,1.81),(23,3.76,0,0,.91),(27,4.43),(41,6.31,0,0,.98),(47,6.88),(61,7.9 if B else 8.9,0,0,0 if B else .92),(65,8 if B else 9.45),(79,10.35 if B else 11.42,0,0,0 if B else .96),(93,12.32 if B else 13.21,0,0,.9 if B else 0),(97,12.86 if B else 13.79),(112,14.8,0,0,.97 if B else 0)]
        if i==9:
            for x,y in [(2.7,1.24),(7.9,-1.1),(12,1.1),(14,-1.35),(5,-1.5)]+([] if B else [(4,1),(6.36,.08),(7.7,1.98),(9.14,.24),(10.6,1.42),(10.8,-2)]):pillar(x,0,.97,y,1,1.05)
            return [(1,1),(30,5.32),(47,5.32,0,1.28),(66,9.7,0,1.28),(88,9.7,0,-.9),(116,14.82,0,.05)]
        x=5 if B else 11
        box(x,.35,.76,.7,.15,.7,'157777','63CAB3');box(x,.36,.46,.12,-.22,.05,WHITE);box(x,.36,.12,.46,-.23,.05,WHITE)
        spikes(6.99,9)
        return [(1,1),(40,6.14),(70,9.76,0,0,1.49),(111,14.3)]
    if i==10:
        for j,(l,r) in enumerate([(0,2.7),(2.7,5.2),(5.2,7.6),(7.6,11.1),(13.5,16)]):pad(l,r,.56*min(j,3),t=.8+min(j,3)*.56)
        flag(8.55,1.68) if B else flag(1.3)
        return [(1,1.3),(9,2.12),(19,3.36,.56,0,.51),(25,4.54,.56),(35,5.91,1.12,0,.46),(41,6.94,1.12),(51,8.28,1.68,0,.44),(65,10.49,1.68),(78,12.17,.04,0,.52),(82,12.34,-2.02,0,-1),(83,8.55 if B else 1.3,1.68 if B else 0)]+([(98,10.45,1.68),(119,14.16,1.68,0,.95)] if B else [(92,2.12),(102,3.36,.56,0,.51),(108,4.54,.56),(118,5.91,1.12,0,.46)])
    if i in (12,13,14,15,16,17):
        left=4.15 if i==12 and not B else 0;right=10.03 if i==13 and not B else 9.52
        end=11.14 if i==14 and not B else 15.78
        thickness=.14 if i==16 and not B else 1.
        pad(left,6.08,t=thickness);pad(right,end,t=thickness)
        if i==15:
            z=3.07 if B else 1.7;pillar(7.74,z,.47,0,3.1)
        if i==17 and B:
            for x in (5.02,5.34,5.66):mark(x,w=.17)
        if i==12:flag(left+.22)
        else:gem(7.78,2.28)
        start=4.75 if i==12 and not B else 1.14
        if i==15 and not B:return [(1,start),(36,5.38),(43,6.12,.61,0,.065),(57,6.42,-2,0,-1),(58,start),(93,5.39)]
        if i==12 and not B:return [(1,start),(36,5.38),(65,8.21,-.67,0,1.64),(70,8.34,-2,0,-1),(71,start),(108,5.33)]
        path=[(1,start),(36,5.38),(68,10.23,0,0,1.78)]
        if i==14 and not B:return path+[(78,11.76),(90,12.51,-2,0,-1),(91,start),(120,4.96)]
        return path+[(105,14.17)]
    if i==18:
        pad(0,4.75,1.68,t=2.48);pad(4.75,8.44,-.44);pad(8.44,11.12,1.68,t=2.48);pad(13.39,16,1.68,t=2.48)
        if B:gem(6.61,.6)
        return [(1,1.06,1.68),(31,4.08,1.68),(45,5.37,1.68),(64,6.6,-.44,0,-1),(99,7.65,-.44)]
    if i==19:
        pad(0,3.3);pad(12.66,16);flag(14.9)
        if B:
            box(8,-.38,7.45,.075,.94,.07,PALE,PALE)
            for x in (4.3,11.7):box(x,-.38,.19,.25,.91,.16,YELLOW)
        move(pad(3.15,5.45),(1,7.5,0),(27,4.3,0),(86,11.7,0),(120,7.75,0))
        return [(1,.94),(16,2.68),(27,4.3,0,0,.86),(86,11.7),(99,13.32,0,0,.85),(112,14.44)]
    if i==20:
        pad(0,3);pad(13,16);flag(15.26)
        move(pad(3,5.3),(1,4.15,0),(23,4.15,0),(51,6.5,0),(86,6.5,0),(120,4.15,0))
        move(pad(10.7,13),(1,9.5 if not B else 11.85,0),(51,9.5 if B else 11.85,0),(66,9.5 if B else 11.85,0),(94,11.85 if B else 9.5,0),(120,11.85 if B else 9.5,0))
        return [(1,.93),(12,2.35),(23,4.15,0,0,.82),(51,6.5)]+([(66,9.5,0,0,1.15),(94,11.85),(106,13.6,0,0,.71),(118,14.85)] if B else [(86,6.5),(104,9.5,0,0,1.15)])
    if i==21:
        pad(0,5,1);pad(10,16,1);flag(14.45,1)
        if B:pad(5,10,-.48)
        return [(1,1,1),(32,4.38,1),(61,8.18,-.48,0,1.61)]+([(75,9.31,-.48),(99,10.87,1,0,.77),(119,13.2,1)] if B else [(67,8.58,-2,0,-1),(68,1,1),(101,4.38,1)])
    def trail(x,y,a,b,w=.52,z=.02,c='CFCEA1'):
        m=box((x+a)/2,z-.01,math.hypot(a-x,b-y)+w*.42,.02,(y+b)/2,w,c,c,'Path')
        m.rotation_euler.z=atan2(b-y,a-x)
        return m
    def trace(pts,w=.66,c='CACAA1',z=.023):
        for (x,y),(a,b) in zip(pts,pts[1:]):trail(x,y,a,b,w,z,c)
    def foe(x,y=0,z=0):
        g=pivot(tag+'Sentinel',(x,y,z),land)
        box(0,.48,1.04,.96,0,.95,'853F41','E46547',par=g)
        box(0,.55,1.09,.28,-.495,.108,INK,INK,par=g)
        box(0,.56,.63,.11,-.562,.021,'FF6B55',RED,par=g)
        box(0,.18,.26,.07,-.49,.022,YELLOW,YELLOW,par=g)
        return g
    def beacon(x,y,z=0):
        pillar(x,z,1.57,y,.86,.89)
        box(x,z+1.54,1.13,.16,y,1.16,INK,'5E818F')
        box(x,z+1.88,.75,.55,y,.72,'FEEA85','FFFEDB')
        box(x,z+2.17,1.15,.16,y,1.18,INK,'46767D')
    if i==22:
        pad(0,16,d=5.8)
        for x,y in [(5.7,2),(10.4,-1.58),(2.7,1.42)]:pillar(x,0,1,y,1.08,1.11)
        trace([(7,0),(9.9,2),(14.7,2)],.46 if B else .76)
        trace([(1,-1.4),(4,-1.4),(7,0),(14.7,0)],1.22 if B else .76,'F5DFAB' if B else 'CACAA1')
        for y in (0,2):gate(14.69,0,y,h=1.12,w=1.25)
        return [(1,1,0,-1.4),(25,4,0,-1.4),(52,7),(65,7),(112,14.5)]
    if i==23:
        pad(0,4.68);pad(6.3,9.41,.92);pad(11,16,1.84);pad(10.6,16,-.25)
        if B:
            for x,z in [(4.97,1.59),(5.63,2.05),(6.32,2.1),(9.7,2.59),(10.44,3.06),(11.2,2.91)]:gem(x,z,r=.153)
        gate(14.56,1.84)
        return [(1,1.15),(27,4.04),(47,7,.92,0,1.04),(63,8.83,.92),(84,11.68,1.84,0,1.04),(110,14.37,1.84)]
    if i in (24,25,27):
        pad(0,16,d=5.62)
        trace([(1,-1.36),(5,-1.36),(8,-.47),(11,-.47),(14,1.16)])
        for j,x in enumerate([3.1,8.03,13.91]):
            active=j==2
            c=(LIME if B or j==0 else [LIME,RED,YELLOW][j]) if i==24 else (WHITE if B and active and i==25 else '53767D')
            gate(x,0,1.78,c,h=1.66,w=2.25)
            if i==24:
                if B or j==0:gem(x,1.01,1.38,LIME,.23)
                elif j==1:box(x,1,.42,.45,1.38,.08,c)
                else:box(x,1,.66,.15,1.38,.08,c)
            if i==25 and B and active:
                box(x,.687,1.52,1.37,1.56,.063,'FFDB7D',WHITE)
                trail(12.4,-.07,14,1.52,1.27,.03,'FFE4A3')
        if i==27:
            x=13.82 if B else 3.18
            cart=box(x,.341,1,.59,1,.82,'A55730',YELLOW,'Cart')
            move(cart,*[(f,x+u,.345) for f,u in [(1,-1.2),(27,1.2),(57,-1.2),(87,1.2),(120,-1.2)]])
        return [(1,1,0,-1.36),(32,5,0,-1.36),(58,8,0,-.47),(79,11,0,-.47),(112,13.99,0,1.04)]
    if i==26:
        pad(0,16)
        for j,x in enumerate([2.8,6.27,9.74,13.21]):
            high=B and j==2;gate(x,c=PALE,h=2.86 if high else 2.12,w=2.39)
            if high:gem(x,2.21,.54,LIME,.26)
        return [(1,.99),(24,3.5),(57,6.42),(89,9.74),(111,9.74)]
    if i==28:
        pad(0,4.4,1.72,t=2.41);pad(4.4,9.91,-.11);pad(9.91,11.37,.49,t=1.34);pad(11.37,12.96,1.11,t=2);pad(12.96,16,1.72,t=2.42);flag(14.95,1.72)
        if B:pad(7.78,9.04,1.72,t=.32)
        return [(1,1,1.72),(17,3.8,1.72)]+([(39,8.38,1.72,0,1.4),(64,13.57,1.72,0,1.48),(73,14.62,1.72)] if B else [(33,5.53,-.11,0,-1),(55,9.29,-.11),(69,10.63,.49,0,.72),(84,12.1,1.11,0,.76),(101,13.76,1.72,0,.77),(113,14.8,1.72)])
    if i==29:
        pad(0,16);spikes(5.4,6.96);spikes(9,10.73);gem(8,.82);flag(14.92)
        if B:pad(4.38,11.83,1.85,t=.32)
        return [(1,1),(27,3.82)]+([(46,5.71,1.85,0,.75),(76,11.17,1.85),(100,13.3,0,0,.54),(111,14.31)] if B else [(35,4.71),(56,7.84,0,0,1.23),(62,8.33),(86,11.69,0,0,1.32),(111,14.5)])
    if i==30:
        pad(0,16);gate(14.75)
        for j in range(4):pillar(8.34+j*1.32,h=2.45,w=1.28)
        gem(8.23,.91,-.29 if B else .26)
        if B:
            sh=Shapes()
            for a,b in zip([(8.2,.15),(8.44,.6),(8.18,1.14)],[(8.44,.6),(8.18,1.14),(8.53,1.82)]):line(sh,PALE,-.62,*a,*b,.056)
            sh.flat(tag+'Seam',land);gem(7.75,.86,-.664,r=.19)
        return [(1,1),(56,6.78),(76,7.06),(94,6.03),(112,7.03)]
    if i==31:
        pad(0,16);gate(14.63);x=4.37 if B else 11.31
        keygem=gem(x,.64,-.61,LIME,.32)
        barrier=pillar(8.68,h=2.67,w=.67);box(0,1.3,.44,.39,-.61,.09,YELLOW,par=barrier)
        if B:
            move(keygem,(29,x,.64),(37,x,1.52),(41,x,1.52));keygem.scale=(1,)*3;key(keygem,'scale',35);keygem.scale=(0,)*3;key(keygem,'scale',42)
            move(barrier,(50,8.68,0),(63,8.68,-3.46))
        return [(1,1),(29,4.37),(55,7.57),(65,7.57),(111,14.44 if B else 3.1)]
    if i==32:
        pad(0,6.79,2.09,t=2.78);pad(6.8,16,-.18);gate(14.55,-.18)
        if not B:pillar(8.48,-1.28,3.38,-1.05,3.42,.28)
        return [(1,1,2.09),(36,6.12,2.09),(51,6.12,2.09),(62,7.49,2.09),(77,8.15,-.18,0,-1),(115,14.19,-.18)]
    if i in (33,34,35):
        pad(0,16,d=5.85)
        trace([(1.3,-.2),(3.42,-.2),(5,1.68),(11.6,1.68),(13.53,-.2)])
        trace([(3.42,-.2),(5,-1.61),(11.6,-1.61),(13.53,-.2)])
        if i==33:
            gem(13.58,.85);flag(1.88)
            wall=pillar(8,0,.61,-1.68,.7,2.15)
            if B:move(wall,(56,8,0),(67,8,-1))
            return [(1,1.3),(12,3.42),(23,5,0,1.68),(47,11.6,0,1.68),(60,13.53)]+([(71,11.6,0,-1.61),(95,5,0,-1.61),(106,3.42),(114,1.52)] if B else [(78,11.6,0,1.68),(102,5,0,1.68),(113,3.42),(120,1.52)])
        if i==34:
            if B:
                pad(4.61,12.14,1.26,1.68,1.37,.38)
                for x in [5.14,8.42,11.67]:pillar(x,0,1.06,1.68)
            z=1.26 if B else 0;gate(14.33)
            return [(1,1.3),(19,3.42),(40,5.42,z,1.68,.55 if B else 0),(82,11.42,z,1.68),(101,13.34,0,0,.46 if B else 0),(117,14.32)]
        pillar(8,h=.78,w=5.46,d=1.26)
        gem(11.56 if B else 5,.68,1.68 if B else -1.61)
        return [(1,1.3),(15,3.42),(30,5,0,1.68 if B else -1.61),(73,11.6,0,1.68 if B else -1.61),(95,13.53),(114,14.8)]
    if i in (36,37,38,39,40,41,42,43,44):
        if i==36:
            pad(0,5.23,.48,-.48,3.5,1.17);pad(10.23,16,.26,.6,3.62,1.12)
            pad(5.24,10.2,0,-.35,1.54);beacon(13.48,1.02,.26)
            pillar(13.37,0,.49 if B else 3.91,-.91,3.35,.59)
            return [(1,1,.48),(33,4.53,.48,0),(55,6.1,0,-.35,.28),(87,9.63,0,-.35),(104,11.09,.26,0,.32),(117,11.91,.26)]
        if i==37:
            pad(0,16,d=5.64);beacon(8.51,1.58)
            trace([(1,1.44),(4.41,1.44),(5.38,-1.49),(11,-1.49),(12,1.44),(15,1.44)])
            for x in [3.36,8.51,13.55]:
                pillar(x,0,.73 if B and x==8.51 else (3.31 if x==8.51 else 1.08),-.32,2.82,.9)
            return [(1,1,0,1.44),(25,4.41,0,1.44),(42,5.38,0,-1.49),(78,11,0,-1.49),(96,12,0,1.44),(116,15,0,1.44)]
        if i==38:
            pad(0,16,d=5.5);gate(11.75,0,1.8,h=2.18,w=2.39)
            for x in ([5.35,7.66,9.9,13.6] if B else [6,9.82,11.62,13.43]):pillar(x,0,2.24,-.17,.88,1.07)
            trace([(1,-1.67),(11.72,-1.67),(11.72,1.24)])
            return [(1,1,0,-1.67),(58,8,0,-1.67),(90,11.7,0,-1.67),(110,11.7,0,1.22 if B else -1.13)]
        if i==39:
            pad(0,16,d=5.43);gate(13.56,0,1.92,h=1.52)
            trace([(1,-1.37),(8.18,-1.37),(13.54,1.48)],.83)
            trace([(8.18,-1.37),(14.68,-1.37)],.74)
            for j,x in enumerate([2.37,4.47,6.57,8.67,10.77,12.87]):
                o=pillar(x,0,.83,.28+(max(0,j-2)*.65 if B else 0),1.33,.44)
                if j>=2 and B:o.rotation_euler.z=.52
            return [(1,1,0,-1.37),(58,8.18,0,-1.37),(72,8.18,0,-1.37),(113,13.54,0,1.48)]
        if i==40:
            pad(0,16,d=5.05)
            pad(10.9,16,1.63,0,3.9,1.63);gate(14.66,1.63,.72,h=1.32)
            path=[(1,1),(36,5.54)]
            for j in range(5):
                l=6.42+j*.9;h=(j+1)*.272
                pad(l,l+.9,h,0,1.54,h)
                path.append((47+j*10,l+.45,h,0,.14))
            pillar(8.61,h=.29 if B else 2.52,y=-1.33,w=4.92,d=.54)
            return path+[(96,11.49,1.63,0,.22),(116,14.16,1.63)]
        if i==41:
            pad(0,16,d=5.55);gem(11.59,1.17,1.29,LIME,.47)
            pillar(11.59,h=.52 if B else 2.76,y=-.14,w=4.3,d=.65)
            trace([(1,-1.47),(8.22,-1.47),(8.22,1.17),(14.8,1.17)])
            trail(8.22,-1.47,15,-1.47)
            return [(1,1,0,-1.47),(55,8.22,0,-1.47),(69,8.22,0,-1.47),(83,8.22,0,1.17),(115,12.56,0,1.17)]
        if i==42:
            pad(0,6,0,-.87,3.13);pad(9.32,16,0,.49,3.94)
            gem(10.25,1.97,1.04,LIME,.32)
            if B:
                for r,c in [(.67,INK),(.58,'B2D2B3'),(.32,LIME)]:
                    sh=Shapes();sh.disk(c,0,0,0,r)
                    o=sh.flat(tag+'Landing disc',land,(10.25,1.04,.032-.035*r));o.rotation_euler.x=pi/2
            return [(1,1,0,-.87),(38,5.35,0,-.87),(78,10.25,0,1.04,1.99),(95,10.25,0,1.04),(118,14.34,0,.09)]
        if i==43:
            path=[(1,1)]
            for j,h in enumerate([0,0,0,.45,.9,1.35,1.35,1.35] if B else [0,.34,.17,.72,.63,1.03,.88,1.35]):
                pad(j*2,j*2+2,h,0,3.85,.72+h)
                if j:path.extend([(j*15-4,j*2-.52,path[-1][2] if len(path)>1 else 0),(j*15+4,j*2+.52,h,0,.25)])
                if j in (1,6):gate(1+j*2,h,1.51,h=1.3)
            return path+[(118,15.21,1.35)]
        if i==44:
            pad(0,12.75 if B else 16,0,-1.16,1.8)
            if B:
                pad(1,13.7,1.54,.91,1.61,.37);flag(1.74,1.54,.97)
                for j in range(3):pad(12.81,14.88,.385*(j+1),-.96+j*.64,.65,.5+.385*(j+1))
                for x in [3.53,7.1,10.75]:pillar(x,0,1.19,.86)
                return [(1,1,0,-1.19),(47,12.36,0,-1.19),(54,13.89,.385,-.96,.15),(60,13.89,.77,-.32,.15),(67,13.89,1.155,.32,.15),(74,13.08,1.54,.91,.15),(117,2.24,1.54,.91)]
            flag(14.82,0,-1.29);return [(1,1,0,-1.19),(117,14.39,0,-1.19)]
    if i==45:
        pad(0,16);x=12.56 if B else 5.72
        foe(x);missile=box(x,.51,.56,.22,-.59,.24,RED)
        move(missile,(24,x-.51,.51),(84,x-13.1,.51))
        return [(1,1),(13,2.05),(27,2.45),(44,3.38,0,0,1.19),(78,4.21,0,0,1.2),(110,4.35)]
    if i==52:
        pad(0,16);foe(14.65)
        if B:
            for j in range(3):
                piece=pillar(8.77,j*.54,.53,0,.88,1,'AE7141')
                move(piece,(68,8.77,j*.54),(76,8.88+.53*j,1+j*.78),(90,10+j*.41,-2.5))
        for t in [5,52,89]:
            shot=box(13.91,.54,.61,.2,-.53,.197,RED)
            end=9.49 if B and t<68 else -.68
            move(shot,(t-1,16.63,.54),(t,13.91,.54),(t+round((14-end)*2.15),end,.54),(t+round((14-end)*2.15)+1,end,-2.1))
        return [(1,1.2),(31,5.62),(55,7.31),(68,7.79),(86,8.46),(116,12.79)]
    pad(0,16,d=5.96)
    if i==46:
        if B:pad(0,4.55,1.65,0,3.3,1.65)
        pillar(4.24,h=1.47,y=-1.26,w=1.64,d=.76)
        move(foe(8),*[(f,8,0,y) for f,y in [(1,2),(31,-2),(61,2),(91,-2),(120,2)]])
        gate(14.49)
        h=1.65 if B else 0
        return [(1,1.19,h),(23,3.86,h),(45,3.86,h),(60,5.4,0,0,-1 if B else 0),(81,8,0,1.36),(115,14.34)]
    if i==47:
        if B:
            for x,d,c in [(5.18,5.9,YELLOW),(8.97,4.39,RED)]:
                for a,b in [((x,-d/2),(x,d/2)),((x,d/2),(15.88,d/2)),((x,-d/2),(15.88,-d/2))]:trail(*a,*b,.13,.04,c)
        for x in [5.13,8.98]:
            for y in [-2.31,2.31]:pillar(x,0,.73,y)
        foe(13.93);return [(1,1.05),(30,4.28),(45,4.28),(70,8.21),(82,8.21),(114,11.76)]
    if i==48:
        for y in [-1,1]:
            pillar(8,0,1.17,y*(1.87 if B else 2.67),2.32,2.22 if B else .64)
        foe(14.54)
        for y in [-1.65,0,1.65]:
            v=y*.13 if B else y;trace([(1,y),(5,y),(7,v),(9,v),(11,y),(14,y)],.21)
        return [(1,.98,0,-1.65),(33,5,0,-1.65),(53,7,0,-.21 if B else -1.65),(70,9,0,-.21 if B else -1.65),(87,11,0,-1.65),(114,14,0,-1.65)]
    if i in (49,53):
        pillar(8,0,1.06,0,6.45,1.91)
        if not B:pillar(11,0,1.36,1.92,.54,2.08)
        if i==49:
            flag(2.63,0,-1.62)
            return [(1,3,0,-1.83),(34,12.66,0,-1.83),(50,12.66,0,1.84)]+([(87,3,0,1.84),(108,3,0,-1.83)] if B else [(65,11.88,0,1.84),(81,12.66,0,-1.83),(117,3,0,-1.83)])
        foe(13.72,0);trail(4,-1.81,13.5,-1.81,.094,.051,RED)
        return [(1,1.16),(17,3.32),(38,3.32,0,1.91 if B else -1.91),(94,13.65,0,1.91 if B else -1.91),(114,13.65,0,1.02 if B else -1.08)]
    if i==50:
        foe(15.1,1.8)
        for x in [3.18,7.84 if B else 4.82,12.47]:pillar(x,h=.91,y=.66,w=1.42,d=.58)
        return [(1,1),(22,3.18),(31,3.18),(62,7.84 if B else 4.82),(71,7.84 if B else 4.82),(114,12.47)]
    if i==51:
        foe(14.47);flag(1.55)
        trail(8.68 if B else 1.31,0,14,0,.114,.034,RED)
        pillar(8,h=1.23,y=.12 if B else 2,w=1.14,d=2.29 if B else 1.85)
        return [(1,1.5),(36,6.25),(54,6.81,0,-1.86),(77,9.35,0,-1.86),(96,10.55),(111,12.56)]
    if i==54:
        pad(6,10,1.36,0,3.3,1.36);foe(8,0,1.36)
        for j in range(3):
            z=(j+1)*.34;pad(3+j,4+j,z,0,1.82,z)
            if B:pad(12-j,13-j,z,0,1.82,z)
        return [(1,1.13),(23,2.46),(38,3.5,.34,0,.25),(53,4.5,.68,0,.25),(68,5.5,1.02,0,.25),(83,6.52,1.36,0,.25),(109,6.92,1.36)]
    if i==55:
        for x,y in [(1.15,-.42),(14.86,-.42)]:foe(x,y)
        if B:pillar(8,h=1.43,y=1.51,w=6.72,d=1)
        flag(8.1,0,.39)
        trail(1.76,-.42,14.13,-.42,.13,.045,RED)
        if not B:trail(8,2.97,8,.18,.13,.043,RED)
        return [(1,3.5,0,-1.96),(39,8,0,-.55),(57,8),(77,9.78),(104,6.71),(120,8)]
    raise ValueError(i)

if __name__ == '__main__':
    args=sys.argv[sys.argv.index('--')+1:]
    dest=Path(args[0]).resolve()
    cards=json.loads(Path(__file__).with_name('cards.json').read_text(encoding='utf-8'))
    selected=[card for card in cards if len(args)==1 or card['id'] in args[1:]]
    for j,card in enumerate(selected):scene(card,j==0)
    bpy.context.window.scene=bpy.data.scenes[selected[0]['id']+'  '+selected[0]['title']]
    for a in bpy.context.screen.areas:
        if a.type=='VIEW_3D':
            v=a.spaces.active;v.overlay.show_overlays=False;setup(v.shading)
            v.region_3d.view_perspective='CAMERA';v.region_3d.view_camera_zoom=0
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
