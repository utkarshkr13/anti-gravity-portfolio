"""Copy the current Vite entry and its transitive chunks, excluding old builds."""
from pathlib import Path
import re
import shutil

source = Path('assets/glass')
dest = Path('public/assets/glass')
dest.mkdir(parents=True, exist_ok=True)
pending = ['portfolio-glass.js', 'portfolio-glass.css']
seen = set()
while pending:
    name = pending.pop()
    if name in seen:
        continue
    seen.add(name)
    path = source / name
    shutil.copyfile(path, dest / name)
    pending.extend(re.findall(r'\./([A-Za-z0-9_-]+\.mjs)', path.read_text(encoding='utf8')))
print(sorted(seen))
