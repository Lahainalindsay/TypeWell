from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
from datetime import date
from urllib.parse import urlsplit, unquote
import json,re,xml.etree.ElementTree as E
class Page(HTMLParser):
 def __init__(self):super().__init__();self.title='';self.intitle=False;self.meta={};self.canon=[];self.h1=0;self.img=[];self.links=[];self.text=[];self.skip=0;self.hreflang={};self.schemas=[];self.schema=None;self.sources=[];self.title_count=0;self.has_breadcrumb=False;self.ids=set();self.main_count=0;self.schema_errors=[];self.lang=None;self.robots=[];self.dates=[]
 def handle_starttag(self,t,a):
  d=dict(a)
  if d.get("id"):self.ids.add(d["id"])
  if t=='html':self.lang=d.get('lang')
  if t=='main':self.main_count+=1
  if t=='title':self.intitle=True;self.title_count+=1
  if t=='nav' and d.get('aria-label','').casefold()=='breadcrumb':self.has_breadcrumb=True
  if t in ['script','style']:self.skip+=1
  if t=='script' and d.get('type')=='application/ld+json':self.schema=''
  if t=='link' and d.get('rel')=='alternate' and d.get('hreflang'):self.hreflang[d['hreflang']]=d.get('href')
  if t=='meta':self.meta[d.get('name',d.get('property',''))]=d.get('content','')
  if t=='meta' and d.get('name')=='robots':self.robots.append(d.get('content',''))
  if t=='link' and d.get('rel')=='canonical':self.canon.append(d.get('href'))
  if t=='h1':self.h1+=1
  if t=='time' and d.get('datetime'):self.dates.append(d['datetime'])
  if t=='img':self.img.append(d)
  if t=='source':self.sources.append(d)
  if t=='a':self.links.append(d.get('href',''))
 def handle_endtag(self,t):
  if t=='title':self.intitle=False
  if t=='script' and self.schema is not None:
   try:
    value=json.loads(self.schema)
    if not isinstance(value,dict) or not isinstance(value.get('@graph',[]),list) or any(not isinstance(node,dict) for node in value.get('@graph',[])):
     raise ValueError('expected a JSON-LD object or graph')
    self.schemas.append(value)
   except ValueError as issue: self.schema_errors.append(str(issue))
   self.schema=None
  if t in ['script','style']:self.skip=max(0,self.skip-1)
 def handle_data(self,d):
  if self.intitle:self.title+=d
  if self.schema is not None:self.schema+=d
  if not self.skip:self.text.append(d)
root=Path('out');pages={}; errors=[]
for p in root.rglob('*.html'):
 q=Page();q.feed(p.read_text());pages['/'+str(p.relative_to(root)).replace('index.html','')]=q
sitemap = E.parse(root / 'sitemap.xml')
origin = 'https://wpmtest.app'
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9', 'xhtml': 'http://www.w3.org/1999/xhtml'}
entries = sitemap.findall('s:url', ns)
urls = [entry.findtext('s:loc', namespaces=ns).removeprefix(origin) for entry in entries]
if len(urls) != len(set(urls)):
 errors.append(('sitemap.xml', 'duplicate page URLs'))
print('PAGES',len(pages),'SITEMAP',len(urls))
for path,p in pages.items():
 if path.startswith(('/404','/_not-found')):continue
 problems=[]
 if p.title_count != 1 or not 1 <= len(p.title) <= 60:problems.append('expected one title of 1–60 characters')
 if p.title == 'WPMTest — Typing Tests and Practice':problems.append('using default title')
 if not 70 <= len(p.meta.get('description','')) <= 160:problems.append('expected description of 70–160 characters')
 if p.canon and p.meta.get('og:url') != p.canon[0]:problems.append('missing or mismatched og:url')
 if not p.schemas:problems.append('missing JSON-LD')
 problems.extend('invalid JSON-LD: '+issue for issue in p.schema_errors)
 if path != '/' and (not p.has_breadcrumb or not any(node.get('@type') == 'BreadcrumbList' for schema in p.schemas for node in schema.get('@graph',[schema]))):
  problems.append('missing visible breadcrumb or BreadcrumbList')
 if p.h1!=1:problems.append('h1='+str(p.h1))
 if p.main_count!=1:problems.append('main landmarks='+str(p.main_count))
 if len(p.canon)!=1:problems.append('canonical count='+str(len(p.canon)))
 if not p.meta.get('description'):problems.append('missing description')
 if path not in urls and path != '/typing-test/' and 'noindex' not in p.meta.get('robots',''):problems.append('missing sitemap')
 for img in p.img:
  if 'alt' not in img:problems.append('missing image alt '+str(img))
  if img.get('src','').startswith('/') and not (Path('public')/img['src'].lstrip('/')).is_file():problems.append('missing image '+img['src'])
 for source in p.img + p.sources:
  for candidate in source.get('srcset', '').split(','):
   if candidate and not (root / candidate.split()[0].lstrip('/')).is_file():
    problems.append('missing responsive image '+candidate.strip())
 if problems: errors.extend((path, problem) for problem in problems); print(path,problems)
for key in ['title','description','canonical']:
 counts=Counter((p.title if key=='title' else p.meta.get(key,'') if key=='description' else str(p.canon)) for path,p in pages.items() if not path.startswith(('/404','/_not-found')) and (key != 'canonical' or path != '/typing-test/'))
 print('DUPLICATE',key,[(k,v) for k,v in counts.items() if v>1])
print('SITEMAP missing files',[u for u in urls if u not in pages])
print('BROKEN INTERNAL LINKS',sorted(set((path,h) for path,p in pages.items() for h in p.links if h.startswith('/') and h.split('#')[0].split('?')[0] not in pages and not (root/h.split('#')[0].split('?')[0].lstrip('/')).is_file() and h.split('#')[0].split('?')[0]!=''))[:60])

if pages['/typing-test/'].canon != pages['/'].canon or '/typing-test/' in urls:
 errors.append(('/typing-test/', 'expected a canonical alias of the homepage outside the sitemap'))
for path, page in pages.items():
 if path.startswith(('/404', '/_not-found')) and (page.title_count != 1 or page.title != 'Page Not Found | WPMTest'):
  errors.append((path, 'expected one 404-specific title'))
 if path.startswith(('/404', '/_not-found')) and (page.robots != ['noindex'] or 'googlebot' in page.meta):
  errors.append((path, 'expected one noindex directive on the error page'))

for hub, prefix, count in [
 ('/learn/', '/learn/', 6),
 ('/typing-personality-test/', '/typing-personality-test/profile/', 9)
]:
 targets = {path for path in urls if path.startswith(prefix) and path != hub}
 if len(targets) != count or not targets.issubset(pages[hub].links):
  errors.append((hub, 'missing crawlable links to '+str(sorted(targets.difference(pages[hub].links)))))
alternates = pages['/'].hreflang
if alternates.get('en') != 'https://wpmtest.app/' or alternates.get('x-default') != 'https://wpmtest.app/':
 errors.append(('/', 'missing canonical English hreflang'))
if set(alternates) != {'en', 'fr', 'it', 'hi', 'es', 'de', 'pt-BR', 'ru', 'x-default'}:
 errors.append(('/', 'unexpected search hreflang language set'))
for path in ('/progress/', '/settings/'):
 page = pages[path]
 if page.robots != ['noindex, follow'] or path in urls or page.meta.get('googlebot'):
  errors.append((path, 'utility page must stay out of search with crawlable outgoing links'))
for alternate in set(alternates.values()):
 path = alternate.removeprefix('https://wpmtest.app')
 if path not in pages or pages[path].hreflang != alternates:
  errors.append((path, 'incomplete reciprocal hreflang'))
for path, page in pages.items():
 nodes = [node for schema in page.schemas for node in schema.get('@graph', [schema])]
 kinds = {node.get('@type') for node in nodes}
 if path == '/' and any(sum(node.get('@type') == kind for node in nodes) != 1
                        for kind in ('WebSite', 'Organization', 'WebApplication')):
  errors.append((path, 'expected one WebSite, Organization and WebApplication entity'))
 if (path.startswith('/blog/') or path == '/privacy/') and 'WebApplication' in kinds:
  errors.append((path, 'WebApplication schema on an editorial or legal page'))
 article_nodes = [node for node in nodes if node.get('@type') in ('Article', 'BlogPosting')]
 editorial_page = page.meta.get('og:type') == 'article' or (path.startswith('/blog/') and path != '/blog/')
 if editorial_page and len(article_nodes) != 1:
  errors.append((path, 'expected one editorial Article or BlogPosting entity'))
 for article_node in article_nodes:
  canonical = article_node.get('mainEntityOfPage')
  if isinstance(canonical, dict):
   canonical = canonical.get('@id')
  if [canonical] != page.canon or article_node.get('url', canonical) != canonical:
   errors.append((path, 'article entity URL differs from the page canonical'))
  for field in ('headline', 'description', 'publisher', 'image'):
   if not article_node.get(field):
    errors.append((path, 'missing article ' + field))
  for field in ('datePublished', 'dateModified'):
   if field not in article_node:
    continue
   value = article_node[field]
   try:
    if not isinstance(value, str) or date.fromisoformat(value).isoformat() != value:
     raise ValueError()
   except ValueError:
    errors.append((path, 'expected an ISO calendar date for article ' + field))
  visible_date = article_node.get('dateModified') or article_node.get('datePublished')
  if visible_date and visible_date not in page.dates:
   errors.append((path, 'article date does not match a visible time element'))
 if path.startswith('/blog/') and path.endswith('-language-revival/'):
  article = next((node for node in nodes if node.get('@type') == 'Article'), {})
  if not {'datePublished', 'publisher', 'author'}.issubset(article) or 'BreadcrumbList' not in kinds:
   errors.append((path, 'incomplete revival article schema'))

# The header, footer, and section hubs should expose every public page in two
# steps from the home page. Error routes and noindex destinations are excluded.
def internal_pages(page):
 targets = set()
 for href in page.links:
  parsed = urlsplit(href)
  if parsed.netloc in ('', 'wpmtest.app') and parsed.path in pages:
   targets.add(parsed.path)
 return targets

first_hop = internal_pages(pages['/'])
within_two_hops = first_hop.union(*(internal_pages(pages[path]) for path in first_hop))
for path in sorted(set(pages) - within_two_hops - {'/', '/404.html', '/404/', '/_not-found/'}):
 if 'noindex' not in pages[path].meta.get('robots',''):
  errors.append((path, 'not linked within two clicks of the homepage'))

# The generated export is the contract crawlers receive. Fail on regressions.
for key in ['title', 'description', 'canonical']:
 values=[p.title if key=='title' else p.meta.get(key,'') if key=='description' else str(p.canon) for path,p in pages.items() if not path.startswith(('/404','/_not-found')) and (key != 'canonical' or path != '/typing-test/')]
 errors.extend(('duplicate '+key, value) for value,count in Counter(values).items() if count>1)
for path, entry in zip(urls, entries):
 url = entry.findtext('s:loc', namespaces=ns)
 if not url.startswith(origin + '/') or not path.endswith('/') or urlsplit(url).query or urlsplit(url).fragment:
  errors.append((url, 'expected a canonical production sitemap URL'))
 if path not in pages:
  errors.append((url, 'missing sitemap page'))
  continue
 page = pages[path]
 if 'noindex' in page.meta.get('robots', '') or page.canon != [url]:
  errors.append((url, 'sitemap page is non-indexable or canonicalizes elsewhere'))
 sitemap_alternates = {link.get('hreflang'): link.get('href') for link in entry.findall('xhtml:link', ns)}
 if sitemap_alternates != page.hreflang:
  errors.append((url, 'HTML and sitemap language alternates differ'))

filipino_path = '/fil/filipino-typing-test/'
if pages[filipino_path].lang != 'fil-PH' or pages[filipino_path].hreflang or filipino_path not in urls:
 errors.append((filipino_path, 'expected an indexable Filipino document outside the hreflang group'))

hawaiian_path = '/haw/hawaiian-typing-test/'
if pages[hawaiian_path].lang != 'en' or pages[hawaiian_path].hreflang or origin + hawaiian_path in alternates.values():
 errors.append((hawaiian_path, 'Hawaiian practice uses an English interface and is a standalone test'))

for entry in (root / 'llms.txt').read_text().splitlines():
 for url in re.findall(r'\]\((https://[^)]+)\)', entry):
  if urlsplit(url).netloc == urlsplit(origin).netloc and url.removeprefix(origin) not in urls:
   errors.append(('llms.txt', 'noncanonical or unlisted URL ' + url))
for path,p in pages.items():
 for href in p.links:
  target=href.split('#')[0].split('?')[0]
  if target.startswith('/') and target not in pages and not (root/target.lstrip('/')).is_file(): errors.append((path,'unresolved internal link '+href))
 for key in ['og:image','twitter:image']:
  image=p.meta.get(key,'')
  if image.startswith('https://wpmtest.app/') and not (Path('public')/image.removeprefix('https://wpmtest.app/')).is_file(): errors.append((path,'missing social image '+image))
# Validate fragment targets too; a successful page response can hide a broken
# keyboard-setup, sources or practice action.
for path, page in pages.items():
 for href in page.links:
  parsed = urlsplit(href)
  if parsed.netloc not in ('', 'wpmtest.app') or not parsed.fragment: continue
  destination = parsed.path or path
  if destination in pages and unquote(parsed.fragment) not in pages[destination].ids:
   errors.append((path, 'unresolved anchor '+href))
print('SEO export audit:',len(errors),'errors')
for path, issue in errors:
 print(path, issue)

# Validate every published image sitemap reference against the page and export.
image_ns = {'s':ns['s'], 'image':'http://www.google.com/schemas/sitemap-image/1.1'}
for entry in sitemap.findall('s:url', image_ns):
 path = entry.find('s:loc', image_ns).text.removeprefix('https://wpmtest.app')
 for image in entry.findall('image:image/image:loc', image_ns):
  source = image.text.removeprefix('https://wpmtest.app')
  if source not in {img.get('src') for img in pages[path].img}:
   raise SystemExit(f'Image sitemap references image not on page: {path} {source}')
  if not (root/source.lstrip('/')).is_file():
   raise SystemExit(f'Image sitemap references missing exported asset: {source}')
print('Image sitemap audit passed')

raise SystemExit(1 if errors else 0)
