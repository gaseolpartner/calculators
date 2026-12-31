# -*- coding: utf-8 -*-
"""검색엔진용 사이트맵(sitemap.xml) 만들기
새 화면을 추가하면 저장소 맨 위에서  python3 tools/build-sitemap.py  를 한 번 실행한다.
"""
import os, re, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://gaseolpartner.github.io/calculators/'

urls = []
for f in sorted(os.listdir(ROOT)):
    if not f.endswith('.html') or f.startswith('google'):
        continue
    if 'noindex' in open(os.path.join(ROOT, f), encoding='utf-8').read():
        continue
    urls.append(BASE + ('' if f == 'index.html' else urllib.parse.quote(f)))
urls.sort(key=lambda u: (u != BASE, u))
with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n') as w:
    w.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + ''.join('<url><loc>%s</loc></url>\n' % u for u in urls) + '</urlset>\n')
print('화면 %d개' % len(urls))
