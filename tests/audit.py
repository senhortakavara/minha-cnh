from collections import Counter
from pathlib import Path
import re,unicodedata,json
s=Path('public/index.html').read_text()
q=re.search(r'const raw=`(.*?)`;\nconst bank',s,re.S)[1].splitlines()
normalize=lambda v: ''.join(c for c in unicodedata.normalize('NFKD',v).lower() if c.isalnum())
ids=set()
counts=Counter()
for i,line in enumerate(q,1):
    row=line.split('|')
    assert len(row) in (8,12), (i,line)
    assert 1<=int(row[0])<=8 and 0<=int(row[6])<=3 and all(x.strip() for x in row),(i,row)
    assert len({normalize(x) for x in row[2:6]})==4,(i,row)
    key=normalize(row[1])
    assert key not in ids, (i,row)
    ids.add(key); counts[row[0]]+=1
assert len(q)>=500
assert all(counts[str(i+1)]>=n for i,n in enumerate([3,5,6,4,5,3,2,2]))
manifest=json.loads(Path('public/manifest.webmanifest').read_text())
assert all(Path('public',x['src']).is_file() for x in manifest['icons'])
print(json.dumps(dict(questoes=len(q),por_materia=counts),ensure_ascii=False))
