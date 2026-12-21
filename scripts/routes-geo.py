"""Calcule le tracé routier de chaque itinéraire (src/data/itineraires.ts) à partir des
coordonnées des étapes (src/data/lieux.ts), avec le routeur libre OSRM (données OpenStreetMap).
Résultat : src/data/routes-geo.json, lu par la carte. Lancé par .github/workflows/routes-geo.yml.
Un tronçon que le routeur ne sait pas suivre (bateau, piste absente d'OSM, détour absurde)
reste en ligne droite et est marqué approx = true (affiché en pointillés)."""
import json, math, re, time, urllib.request

lieux = open('src/data/lieux.ts', encoding='utf-8').read()
coords = {m.group(1): (float(m.group(2)), float(m.group(3)))
          for m in re.finditer(r"slug: '([^']+)',[\s\S]*?lat: (-?[\d.]+), lng: (-?[\d.]+)", lieux)}
its = open('src/data/itineraires.ts', encoding='utf-8').read()
routes = {}
for m in re.finditer(r"slug: '([^']+)',[\s\S]*?\n    route: \[([^\]]+)\]", its):
    routes[m.group(1)] = re.findall(r"'([^']+)'", m.group(2))

def dist(a, b):
    r = math.radians
    h = math.sin(r(b[0] - a[0]) / 2) ** 2 + math.cos(r(a[0])) * math.cos(r(b[0])) * math.sin(r(b[1] - a[1]) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))

def osrm(a, b):
    url = f"https://router.project-osrm.org/route/v1/driving/{a[1]},{a[0]};{b[1]},{b[0]}?overview=full&geometries=geojson"
    req = urllib.request.Request(url, headers={'User-Agent': 'chauffeurmadagascar.com (carte des itinéraires)'})
    for essai in range(3):
        try:
            d = json.load(urllib.request.urlopen(req, timeout=30))
            if d.get('code') == 'Ok' and d['routes']:
                return d['routes'][0]
            return None
        except Exception as e:
            print('  nouvel essai :', e); time.sleep(3)
    return None

def simplifier(pts, tol=0.002):
    # Douglas-Peucker (en degrés, ~200 m) pour alléger la page
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]
    def d(p):
        x0, y0 = p; x1, y1 = a; x2, y2 = b
        den = math.hypot(x2 - x1, y2 - y1) or 1e-12
        return abs((y2 - y1) * x0 - (x2 - x1) * y0 + x2 * y1 - y2 * x1) / den
    i, m = max(((i, d(p)) for i, p in enumerate(pts[1:-1], 1)), key=lambda t: t[1])
    if m > tol: return simplifier(pts[:i + 1], tol)[:-1] + simplifier(pts[i:], tol)
    return [a, b]

out = {}
for slug, etapes in routes.items():
    segs = []
    for x, y in zip(etapes, etapes[1:]):
        a, b = coords[x], coords[y]
        r = osrm(a, b); time.sleep(1.2)
        droit = dist(a, b)
        if r and r['distance'] < max(4 * droit, droit + 30000):
            pts = [[round(lat, 4), round(lng, 4)] for lng, lat in r['geometry']['coordinates']]
            segs.append({'de': x, 'a': y, 'km': round(r['distance'] / 1000), 'coords': simplifier(pts), 'approx': False})
            print(f'{slug}: {x} → {y} : {round(r["distance"]/1000)} km par la route')
        else:
            segs.append({'de': x, 'a': y, 'km': None, 'coords': [list(a), list(b)], 'approx': True})
            print(f'{slug}: {x} → {y} : tracé approximatif (ligne droite)', '' if not r else f'(détour {round(r["distance"]/1000)} km)')
    out[slug] = segs
json.dump(out, open('src/data/routes-geo.json', 'w', encoding='utf-8'), separators=(',', ':'))
print('points :', sum(len(s['coords']) for v in out.values() for s in v))
