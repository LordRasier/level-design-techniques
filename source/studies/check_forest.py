"""Verify the authored game blockout with Blender in background mode."""
import bpy,json
from pathlib import Path
p=Path(__file__).resolve().parent
m=json.loads((p.parent/'forest/map.json').read_text(encoding='utf8'))
s=bpy.context.scene
assert s.name=='Mosslight House'
assert len([o for o in s.objects if o.name.startswith('Wall /')])==len(m['walls'])
for i,item in enumerate(m['walls']):
    wall=s.objects['Wall / %02d'%i]
    assert abs(wall.location.x-item['x'])<1e-4 and abs(wall.location.y+item['z'])<1e-4
assert len([o for o in s.objects if o.name.startswith('Tree /')])==len(m['trees'])
assert s.camera and 'Walkthrough' in s.objects and 'Pilot • Shell' in s.objects
samples=[tuple((s.frame_set(t),s.objects['Pilot • Feet'].location.copy())[1]) for t in range(1,s.frame_end,5)]
assert min(v[0] for v in samples)<-11 and max(v[1] for v in samples)>25
assert all(min((v[0]-t['x'])**2+(v[1]+t['z'])**2 for v in samples)<1.8**2 for t in m['traces'])
s.frame_set(s.frame_end)
assert abs(s.objects['Pilot • Feet'].location.y+24)<.2
print('PASS blockout, wall mapping, trees, cameras, pilot, three traces and return')
