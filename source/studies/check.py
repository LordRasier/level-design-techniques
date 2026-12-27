"""Check the index and the rendered deliverables with Python 3.11+ and FFmpeg."""
import subprocess,sys,json,re
from pathlib import Path
base=Path(__file__).resolve().parent
root=base.parents[1]
cards=json.loads((base/'cards.json').read_text(encoding='utf-8'))
assert [c['id'] for c in cards]==[f'{i:02}' for i in range(1,56)]
assert len({c['title'] for c in cards})==55
assert all(c['a']!=c['b'] and c['test'] and c['sym'] and len(c['caption'])<97 for c in cards)
if '--all' in sys.argv:
    gallery=(root/'Level-Design.html').read_text(encoding='utf-8')
    assert (root/'Level-Design.blend').stat().st_size>100000
    for card in cards:
        src=root/'Clips'/(card['slug']+'.mp4')
        assert src.is_file() and src.name in gallery
        assert (root/'GIFs'/(card['slug']+'.gif')).is_file()
        data=json.loads(subprocess.check_output(['ffprobe','-v','error','-of','json','-show_streams',str(src)]))['streams'][0]
        assert (data['width'],data['height'],int(data['nb_frames']))==(896,840,120),src.name
        assert float(data['duration'])==4 and data['codec_name']=='h264'
print('PASS',len(cards),'study records')
