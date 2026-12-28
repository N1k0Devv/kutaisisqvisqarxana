from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse,unquote
from xml.etree import ElementTree as ET
import sys,json,re
base = Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
domain = 'https://www.qutstone.com/'
pages = {}
old = {'produqti1.html'}
def json_ld(s):
 m=re.search(r'<script type="application/ld\+json">(.*?)</script>',s,re.S)
 return m[1] if m else ''
class Checks(HTMLParser):
 def __init__(self):
  super().__init__()
  self.ids=set();self.links=[];self.h1=0;self.images=0;self.phones=set();self.canonical=''
 def handle_starttag(self,t,att):
  a=dict(att)
  if t=='h1':self.h1+=1
  if 'id' in a:
   assert a['id'] not in self.ids,(f,a['id'])
   self.ids.add(a['id'])
  if t=='img':
   self.images+=1
   assert 'alt' in a
  if a.get('rel')=='canonical':self.canonical=a['href']
  if a.get('href','').startswith('tel:'):self.phones.add(a['href'])
  self.links.extend(a[k] for k in ['src','href','action'] if k in a)
  for setting in a.get('srcset','').split(','):
   if setting.strip():self.links.append(setting.split()[0])
for f in base.glob('*.html'):
 if f.name in old:
  to=re.search(r'content="0; url=/([^"]+)"',f.read_text())[1]
  assert (base/to).is_file() and domain+to in f.read_text(), f
  continue
 p=Checks();s=f.read_text()
 p.feed(s);p.close()
 assert p.h1==1 and p.images>=2, f
 assert p.phones=={'tel:+995599229733','tel:+995595638828'}, f
 assert not re.search(r'YOUR_SERVICE_ID|YOUR_TEMPLATE_ID|localhost|127\.0\.0\.1|\bundefined\b|\[\[|\]\]|\{(phone|hours|lead|colors|price)\}|href="index\.html',s.replace(json_ld(s),'')), f
 if f.name!='404.html':
  data=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',s,re.S)[1])
  assert data['@graph'][0]['telephone']=='+995599229733'
  assert p.canonical==domain+('' if f.name=='index.html' else f.name)
  assert data['@graph'][2]['url']==p.canonical
  assert '[[' not in json_ld(s) and '{' not in ''.join(re.findall(r'"text":"(.*?)"',json_ld(s))), f
  for item in data['@graph']:
   if item['@type']=='Product':assert item['offers']['lowPrice']>0, f
 pages[f.name]=p
assert len(pages)==18
assert {v.text for v in ET.parse(base/'sitemap.xml').iter() if v.tag.endswith('}loc')}=={p.canonical for p in pages.values() if p.canonical}
checked=0
for name,p in pages.items():
 for url in p.links:
  u=urlparse(url)
  if u.scheme:continue
  path=unquote(u.path) or name
  if path=='/':path='index.html'
  assert (base/path).is_file(),(name,url)
  if u.fragment: assert u.fragment in pages[path].ids,(name,url)
  checked+=1
for match in re.findall('url\\((.*?)\\)',(base/'style.css').read_text()):
 assert (base/match).is_file(),match
print(len(pages),'pages,',checked,'local links and assets,',sum(p.images for p in pages.values()),'image tags. Metadata, sitemap, internal targets and both phone numbers verified.')
