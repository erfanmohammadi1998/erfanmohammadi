"""Regenerate deterministic display-size derivatives; original SEO/gallery URLs stay intact.
Requires Pillow. The existing ignored .tools/python directory is supported on this machine.
Run after npm run build when adding/changing project cover images.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / '.tools/python'))
from PIL import Image, ImageOps

node = root / '.tools/node/package/bin/node.exe'
node = str(node) if node.exists() else 'node'
covers = json.loads(subprocess.check_output([node, '--input-type=module', '-e',
    "import {projects} from './dist-ssr/entry-server.js'; console.log(JSON.stringify(projects.map(p=>p.cover)))"], cwd=root))
sources = list(dict.fromkeys(covers + ['/erfan-mohammadi.jpg']))
directory = root / 'public/media/responsive'
directory.mkdir(parents=True, exist_ok=True)
manifest = {}
for source in sources:
    original = root / 'public' / source.lstrip('/')
    digest = hashlib.sha256(original.read_bytes()).hexdigest()[:10]
    with Image.open(original) as loaded:
        image = ImageOps.exif_transpose(loaded).convert('RGBA' if loaded.mode == 'RGBA' else 'RGB')
        width, height = image.size
        targets = [60, 120, 180] if source == '/erfan-mohammadi.jpg' else [320, 640, 960, 1280]
        variants = []
        for target in targets:
            if target > width:
                continue
            filename = f'{digest}-{target}.webp'
            destination = directory / filename
            resized = image.resize((target, round(height * target / width)), Image.Resampling.LANCZOS)
            resized.save(destination, 'WEBP', quality=82, method=6)
            variants.append({'width': target, 'src': f'/media/responsive/{filename}'})
        manifest[source] = {'width': width, 'height': height, 'variants': variants}
(root / 'src/data/responsive-images.json').write_text(json.dumps(manifest, separators=(',', ':')) + '\n', encoding='utf-8')
print(f'Generated responsive display images for {len(sources)} sources; originals preserved.')
