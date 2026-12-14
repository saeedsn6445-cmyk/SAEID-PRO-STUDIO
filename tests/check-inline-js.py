from pathlib import Path
import re, subprocess, tempfile
html = Path('index.html').read_text(encoding='utf-8')
scripts = re.findall(r'<script(?:\s[^>]*)?>(.*?)</script>', html, re.S)
inline = '\n'.join(scripts)
with tempfile.NamedTemporaryFile('w', suffix='.js', encoding='utf-8', delete=False) as f:
    f.write(inline)
    name = f.name
subprocess.run(['node', '--check', name], check=True)
print(f'PASS inline JavaScript syntax ({len(scripts)} inline script blocks)')
