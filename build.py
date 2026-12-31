"""Build a portable HTML file from the same sources used by index.html."""
from pathlib import Path
import base64
import re
import sys

ROOT = Path(__file__).resolve().parent
MEDIA = {'mp4': 'video/mp4', 'mp3': 'audio/mpeg', 'ttf': 'font/ttf', 'webp': 'image/webp', 'png': 'image/png'}


def embed(match):
    path = ROOT / match[1]
    return 'data:' + MEDIA[path.suffix[1:]] + ';base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def wrap(tag):
    def replace(match):
        content = (ROOT / match[1]).read_text(encoding='utf8')
        return f'<{tag}>\n{content}\n</{tag}>'
    return replace


def build():
    page = (ROOT / 'index.html').read_text(encoding='utf8')
    page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', wrap('style'), page)
    page = re.sub(r'<script src="([^"]+)"></script>', wrap('script'), page)
    return re.sub(r'(?:\.\./)?(media/[\w.-]+\.(?:mp4|mp3|webp|png|ttf))', embed, page)


if __name__ == '__main__':
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'Our-Little-Classroom-Purity-of-Heart.html'
    out.write_text(build(), encoding='utf8')
    print(out, out.stat().st_size)
