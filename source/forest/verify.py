"""Run controller and standalone checks from any working directory."""
from pathlib import Path
import subprocess

source = Path(__file__).resolve().parent
subprocess.run(['node', str(source / 'test.cjs')], check=True)
html = (source.parent.parent / 'Forest-House.html').read_text(encoding='utf-8')
assert '<script src=' not in html
assert 'Level-Design.html' in html and 'Mosslight House' in html
assert 'THREE' in html and len(html) > 100000
print('PASS: standalone embedded application and gallery return link')
for name in ['build.cjs','browser-test.cjs','visibility-test.cjs']:
    script=(source/name).read_text(encoding='utf-8')
    for folder in ['work/speed/', 'outputs/Level-Design/', 'work/ld-forest/']:
        assert folder not in script, f'{name} depends on an unpublished workspace'
print('PASS: forest scripts are independent of the original workspace')
