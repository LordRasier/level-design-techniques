"""Batch Workbench rendering. Run on a saved copy in background mode."""
import bpy,sys,time
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:]
out=Path(args[0]).resolve()
start=int(args[1]);step=int(args[2])
ids=set(args[3:])
scenes=[s for s in sorted(bpy.data.scenes,key=lambda s:s.name) if not ids or s.name[:2] in ids]
for s in scenes[start::step]:
    bpy.context.window.scene=s
    folder=out/s.name[:2];folder.mkdir(exist_ok=True,parents=True)
    s.render.filepath=str(folder/'f####')
    s.render.use_overwrite=False
    bpy.ops.render.render(animation=True,scene=s.name)
    print('FINISHED',s.name,time.ctime(),flush=True)
