"""Запускать после любой правки файлов игры: обновляет список и отпечатки в sw.js.
Новый файл игры (мир, картинка, звук) добавить в FILES."""
import base64, hashlib, json, pathlib, re
ROOT = pathlib.Path(__file__).parent
FILES = ['index.html', 'scena.js', 'math.js', 'tech.js', 'lit.js', 'eng.js', 'hist.js', 'sci.js', 'manifest.webmanifest',
         'shrift/rubik-cyrillic-wght-normal.woff2', 'shrift/rubik-latin-wght-normal.woff2',
         'znachki/180.png', 'znachki/192.png', 'znachki/512.png', 'znachki/512-maska.png']
h = {f: 'sha256-' + base64.b64encode(hashlib.sha256((ROOT / f).read_bytes()).digest()).decode() for f in FILES}
sw = ROOT / 'sw.js'
s, n = re.subn(r'/\*spisok\*/.*?/\*konec\*/', lambda m: '/*spisok*/const FILES=' + json.dumps(h, indent=1) + ';/*konec*/', sw.read_text('utf-8'), flags=re.S)
assert n == 1
sw.write_text(s, 'utf-8')
print('sw.js обновлён, файлов:', len(h))
