#!/usr/bin/python3 -I
"""Forced SSH command on ARTS-CN-PKX-01. Accept only the site's static files."""
import os
import re
import sys
import tarfile
import tempfile
from pathlib import Path
from shutil import copyfileobj

root = Path('/website/sites/www.restart.org.cn/index')
pages = {'index.html', 'favicon.ico', 'about/index.html', 'gadgets/index.html',
         'labmems/index.html', 'projects/index.html'}
remaining = 64 * 1024 * 1024
with tempfile.TemporaryDirectory(dir=root.parent) as tmp:
    stage = Path(tmp)
    with tarfile.open(fileobj=sys.stdin.buffer, mode='r|') as archive:
        for entry in archive:
            name = entry.name
            remaining -= entry.size
            if (not entry.isfile() or remaining < 0 or entry.size < 0 or
                    (name not in pages and not re.fullmatch(r'assets/[\w.-]+\.(js|css|svg|png|webp|woff2?)', name))):
                sys.exit('Invalid deployment entry')
            target = stage / name
            target.parent.mkdir(exist_ok=True)
            with archive.extractfile(entry) as source, target.open('xb') as dest:
                copyfileobj(source, dest)
            target.chmod(0o644)
    if not all((stage / page).is_file() for page in pages):
        sys.exit('Incomplete build')
    # Keep old hashed assets available for cached HTML. Publish homepage last.
    for file in [*(stage / 'assets').iterdir(), *(stage / p for p in pages - {'index.html'}), stage / 'index.html']:
        dest = root / file.relative_to(stage)
        if dest.parent.resolve() != dest.parent:
            sys.exit('Unexpected site path')
        os.replace(file, dest)
