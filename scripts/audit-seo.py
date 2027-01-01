# Audit SEO technique du site construit (dist/).
import pathlib, re, html, collections, os
root = pathlib.Path('dist'); pages = sorted(root.rglob('index.html'))
titles = collections.defaultdict(list); descs = collections.defaultdict(list)
issues = collections.defaultdict(list); urls = set()
for f in pages:
    rel = '/' + str(f.parent.relative_to(root)).replace('.', '') + '/'
    rel = rel.replace('//', '/'); urls.add(rel)
for f in pages:
    t = f.read_text(); rel = '/' + str(f.parent.relative_to(root)) + '/'; rel = rel.replace('/./', '/')
    m = re.search(r'<title>(.*?)</title>', t, re.S); ti = html.unescape(m.group(1).strip()) if m else ''
    titles[ti].append(rel)
    if not ti: issues['titre manquant'].append(rel)
    elif len(ti) > 65: issues['titre > 65 car.'].append(f'{rel} ({len(ti)}) {ti}')
    elif len(ti) < 25: issues['titre < 25 car.'].append(f'{rel} ({len(ti)})')
    m = re.search(r'<meta name="description" content="([^"]*)"', t); d = html.unescape(m.group(1)) if m else ''
    descs[d].append(rel)
    if not d: issues['description manquante'].append(rel)
    elif len(d) > 165: issues['description > 165 car.'].append(f'{rel} ({len(d)})')
    elif len(d) < 70: issues['description < 70 car.'].append(f'{rel} ({len(d)})')
    n1 = len(re.findall(r'<h1[\s>]', t))
    if n1 != 1: issues[f'nombre de h1 ≠ 1'].append(f'{rel} ({n1})')
    if 'rel="canonical"' not in t: issues['canonical manquant'].append(rel)
    if 'noindex' in t: issues['noindex'].append(rel)
    for img in re.findall(r'<img\b[^>]*>', t):
        if 'alt=""' in img and 'lightbox' in t: continue
        if not re.search(r'\balt="[^"]+"', img): issues['image sans alt'].append(rel); break
    for img in re.findall(r'<img\b[^>]*>', t):
        if 'width=' not in img or 'height=' not in img: issues['image sans width/height (CLS)'].append(rel); break
    if 'application/ld+json' not in t: issues['pas de données structurées'].append(rel)
    words = len(re.sub(r'<[^>]+>', ' ', re.sub(r'(?s)<(script|style|header|footer|nav)[^>]*>.*?</\1>', ' ', t)).split())
    if words < 250: issues['contenu < 250 mots'].append(f'{rel} ({words})')
    for href in re.findall(r'href="(/[^"#?]*)', t):
        if href.endswith(('.jpg','.png','.webp','.svg','.xml','.txt','.ico','.css','.js','.mp4','.pdf','.json','.webmanifest')): continue
        if href.startswith('/admin'): continue  # espace privé servi par le Worker
        h = href if href.endswith('/') else href + '/'
        if h not in urls: issues['lien interne cassé'].append(f'{rel} → {href}')
# Contrôle des langues : 5 versions + x-default, liens réciproques, <html lang> cohérent, og:locale
alts = {}
for f in pages:
    t = f.read_text(); rel = ('/' + str(f.parent.relative_to(root)) + '/').replace('/./', '/').replace('//', '/')
    alts[rel] = {l: re.sub(r'^https?://[^/]+', '', h) for l, h in re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', t)}
    seg = rel.split('/')[1]; attendu = seg if seg in ('en', 'de', 'it', 'es') else 'fr'
    m = re.search(r'<html lang="([^"]+)"', t)
    if not m or m.group(1) != attendu: issues['langue <html> incorrecte'].append(rel)
    m = re.search(r'<link rel="canonical" href="https://chauffeurmadagascar\.com([^"]*)"', t)
    if not m or m.group(1) != rel: issues['canonical ≠ page'].append(rel)
for rel, a in alts.items():
    if not a:
        issues['sans hreflang'].append(rel); continue
    if set(a) != {'fr', 'en', 'de', 'it', 'es', 'x-default'}: issues['hreflang incomplet'].append(f'{rel} {sorted(a)}')
    if rel not in a.values(): issues['hreflang sans auto-référence'].append(rel)
    for l, h in a.items():
        if h not in alts: issues['hreflang vers page inexistante'].append(f'{rel} → {h}')
        elif l != 'x-default' and alts[h] != a: issues['hreflang non réciproque'].append(f'{rel} ↔ {h}')
print('hreflang :', sum(1 for a in alts.values() if len(a) == 6), 'pages avec 5 langues + x-default')
for k, v in titles.items():
    if len(v) > 1: issues['titre en double'].append(f'{k[:70]} : {v[:3]}')
for k, v in descs.items():
    if len(v) > 1 and k: issues['description en double'].append(f'{k[:60]} : {v[:3]}')
big = [(p.stat().st_size // 1024, str(p)) for p in root.rglob('*') if p.suffix.lower() in ('.jpg','.jpeg','.png','.webp') and p.stat().st_size > 300_000]
for s, p in sorted(big, reverse=True): issues['image > 300 Ko'].append(f'{p} ({s} Ko)')
print(f'{len(pages)} pages')
for k, v in sorted(issues.items(), key=lambda x: -len(x[1])):
    uniq = list(dict.fromkeys(v))
    print(f'\n## {k} : {len(uniq)}')
    for x in (uniq if k.startswith('titre') else uniq[:25]): print('  ', x)
