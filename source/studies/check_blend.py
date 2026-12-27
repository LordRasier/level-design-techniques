"""Batch checks for the paired movement cards. Run in an isolated Blender process."""
import sys, math
from pathlib import Path
import bpy
base = Path(__file__).resolve().parent
ids = set(sys.argv[sys.argv.index('--')+1:]) if '--' in sys.argv else set()
if not ids: ids = {f'{i:02}' for i in range(1,56)}
assert {s.name[:2] for s in bpy.data.scenes} == ids, 'Missing or extra level studies'
assert len(bpy.data.scenes) == len(ids)
for s in bpy.data.scenes:
    bpy.context.window.scene = s
    assert s.camera and s.render.fps == 30 and s.frame_end == 120 and s.frame_start == 1
    assert s['Check'] and s['A'] != s['B'] and s['Dimension'] in ('2D','3D')
    assert s.render.resolution_x == 896 and s.render.resolution_y == 840
    for side in 'AB':
        tag = s.name[:2] + ' ' + side + ' • '
        root = s.objects[tag+'Feet']
        assert root.animation_data.action and root.parent
        assert all(tag+part in s.objects for part in ['Shell','Glass','Eye L','Eye R','Smile','Brow R','Roof slash 3'])
        assert len([x for x in s.objects if x.name.startswith(tag+'Terrain')]) >= 1
        xs=[]; zs=[]; blink=[]
        for f in [1,12,30,42,60,75,90,102,111,120]:
            s.frame_set(f)
            xs.append(root.location.x); zs.append(root.location.z)
            blink.append(s.objects[tag+'Eye L'].scale.z)
            assert all(math.isfinite(v) for v in root.location) and -1 < xs[-1] < 17
        assert max(xs)-min(xs) > .35 or max(zs)-min(zs)>.35, tag
        assert min(blink)<max(blink)-.3, tag+' face'
    s.frame_set(1)
print('PASS',len(ids),'paired scenes, motion, faces, terrain, cameras')
