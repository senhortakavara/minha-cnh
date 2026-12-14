from collections import Counter
from pathlib import Path
from PIL import Image
import base64,json,io,hashlib
public=Path('public');files=sorted((public/'placas').glob('*.json'));assert len(files)==10
catalog=[x for p in files for x in json.loads(p.read_text())]
assert Counter(x['group'] for x in catalog)=={'regulamentacao':57,'advertencia':73,'indicacao':95}
assert len({x['code'] for x in catalog})==225
sha=set()
for card in catalog:
 assert card['code'] and card['name'] and card['page'] and 1<=card['volume']<=3
 v=base64.b64decode(card['image'],validate=True)
 h=hashlib.sha256(v).hexdigest()
 assert h not in sha,card['code']
 sha.add(h)
 im=Image.open(io.BytesIO(v))
 assert im.format=='WEBP' and min(im.size)>16 and max(im.size)<=145,(card['code'],im.size)
 im.load()
s=(public/'sw.js').read_text()
for p in files:
 assert './'+str(p.relative_to(public)) in s
print('225 códigos e imagens únicos, 10 arquivos, 3 grupos; referências e cache íntegros.')
