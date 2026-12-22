"""Carte touristique illustrée de Madagascar : pictogrammes, vraies photos reliées aux lieux, animaux marins dessinés.
Contour : Natural Earth. Routes : OpenStreetMap / OSRM. Pictogrammes : game-icons.net (CC BY 3.0). Lémurien et animaux marins : dessinés pour le site."""
import json, sys, html, base64, io, random
from PIL import Image
from playwright.sync_api import sync_playwright
C = json.load(open('scripts/madagascar-contour.json')); R = json.load(open('src/data/routes-geo.json')); I = json.load(open('scripts/carte-icones.json'))
W, H, S = 2200, 2520, 146
X = lambda lo: 1085 + (lo - 46.9) * S * .945
Y = lambda la: 1235 - (la + 18.8) * S
T = 'public/images/threepac/'; M = 'public/images/wm/'; A = 'scripts/photos-carte/'
LEMUR = '<g fill="#fff"><path d="M120 60c-45 0-70 40-60 90 6 28 20 45 36 52C80 330 150 430 256 460c106-30 176-130 160-258 16-7 30-24 36-52 10-50-15-90-60-90-30 0-52 18-62 42-46-20-102-20-148 0-10-24-32-42-62-42z"/></g><g fill="BG"><path d="M176 180c-34 2-62 30-60 66 2 34 30 58 62 54 30-4 50-30 48-62-2-34-22-60-50-58zM336 180c34 2 62 30 60 66-2 34-30 58-62 54-30-4-50-30-48-62 2-34 22-60 50-58z"/><path d="M256 330c-26 0-44 14-44 32s20 38 44 38 44-20 44-38-18-32-44-32z"/></g><g fill="#ffd54a"><circle cx="174" cy="240" r="36"/><circle cx="338" cy="240" r="36"/></g><g fill="BG"><circle cx="174" cy="240" r="14"/><circle cx="338" cy="240" r="14"/></g>'
CAT = {'parc': ('#2e7d4f', 'Parcs et lémuriens', 'lemur'), 'nature': ('#b4441f', 'Grands paysages', 'canyon'), 'mer': ('#0f7f9b', 'Plages et lagons', 'palmier'), 'culture': ('#7b4a9e', 'Villes et culture', 'village')}
# nom, précision, lat, lng, catégorie, icône, côté du texte (r/l/b/t), décalage de la pastille
P = [
 ('Diego-Suarez', 'Baie et plages', -12.28, 49.29, 'mer', 'palmier', 'r', 0, 0), ("Montagne d'Ambre", 'Forêt et cascades', -12.6, 49.15, 'parc', 'lemur', 'l', -10, 10),
 ('Ankarana', 'Tsingy et grottes', -12.95, 49.12, 'nature', 'pics', 'r', 8, 26), ('Nosy Be', 'Plages, plongée et tortues vertes', -13.33, 48.26, 'mer', 'palmier', 'l', 0, 0),
 ('Masoala', 'Forêt et mer', -15.65, 50.1, 'parc', 'lemur', 'r', 0, 0), ('Mahajanga', 'Le baobab géant et le Cirque rouge', -15.72, 46.32, 'mer', 'palmier', 'l', 0, 0),
 ('Ankarafantsika', 'Sifakas et lac', -16.31, 46.81, 'parc', 'lemur', 'r', 0, 0), ('Île Sainte-Marie', 'Baleines à bosse, juillet à septembre', -16.95, 49.87, 'mer', 'baleine', 'b', 36, 0),
 ('Andasibe', "Forêt humide et chant de l'indri", -18.94, 48.42, 'parc', 'lemur', 'r', 0, 0), ('Antananarivo', 'La capitale', -18.88, 47.51, 'culture', 'village', 'l', 0, 0),
 ('Antsirabe', 'Thermes et pousse-pousse', -19.87, 47.03, 'culture', 'village', 'r', 0, 0), ('Ambositra', 'Sculpture sur bois', -20.53, 47.25, 'culture', 'village', 'l', 0, 0),
 ('Ranomafana', 'Forêt, lémurs et eaux chaudes', -21.24, 47.46, 'parc', 'lemur', 'r', 16, 0), ('Fianarantsoa', 'Vieille ville', -21.45, 47.09, 'culture', 'village', 'l', -8, -16),
 ("Réserve d'Anja", 'Makis catta', -21.85, 46.84, 'parc', 'lemur', 'l', -22, 8), ('Andringitra', 'Randonnée', -22.2, 46.95, 'nature', 'canyon', 'b', 0, 26),
 ('Manakara', 'Canal des Pangalanes en pirogue', -22.14, 48.01, 'mer', 'palmier', 'r', 6, 0), ("Parc de l'Isalo", 'Canyons et piscines naturelles', -22.55, 45.4, 'nature', 'canyon', 'b', 0, 0),
 ('Tsingy de Bemaraha', 'Forêt de pierre, UNESCO', -19.14, 44.8, 'nature', 'pics', 'l', 0, 0), ('Forêt de Kirindy', 'Le fossa, grand prédateur', -20.0, 44.68, 'parc', 'lemur', 'r', 8, -12),
 ('Allée des Baobabs', 'Au lever ou au coucher du soleil', -20.25, 44.42, 'nature', 'baobab', 'l', -4, 6), ('Belo-sur-Mer', 'Goélettes en bois', -20.74, 44.0, 'mer', 'goelette', 'l', 0, 10),
 ('Andavadoaka', 'Lagon et pêcheurs vezo', -22.07, 43.24, 'mer', 'palmier', 'b', 0, 0), ('Ifaty', 'Plongée', -23.1, 43.62, 'mer', 'palmier', 'l', 0, 0),
 ('Anakao', 'Village de pêcheurs vezo', -23.67, 43.65, 'mer', 'palmier', 'l', 0, 6), ('Fort-Dauphin', 'Baies et plages', -25.03, 46.99, 'mer', 'palmier', 'r', 0, 0),
]
# vignette : lieu -> (x, y, photo, cadrage en fraction (g, h, d, b), crédit)
VW, VP, VC = 300, 184, 60
V = {
 'Nosy Be': (560, 330, A + 'tortue-verte.jpg', (0, .05, 1, .95), 'Diego Delso'), 'Mahajanga': (90, 560, M + 'the-baobab-mahajanga-1600.jpg', (0, 0, 1, 1), 'M1'),
 'Tsingy de Bemaraha': (50, 880, M + 'tsingy-de-bemaraha-madagascar-1600.jpg', (0, .1, 1, 1), 'Cactus0625'), 'Forêt de Kirindy': (50, 1150, A + 'fossa.jpg', (0, .1, 1, .95), 'Rod Waddington'),
 'Allée des Baobabs': (50, 1420, M + 'walking-the-avenue-of-the-baobabs-1600.jpg', (0, 0, 1, 1), 'Gavin Evans'), 'Belo-sur-Mer': (50, 1690, M + 'boutre-belo-sur-mer-madagascar-1600.jpg', (.08, .1, 1, 1), 'krishna naudin'),
 'Anakao': (50, 1960, T + 'anakao-pirogues.jpg', (0, .15, 1, 1), ''), "Parc de l'Isalo": (50, 2230, M + 'isalo-national-park-01-1600.jpg', (0, .1, 1, .9), 'Bernard Gagnon'),
 'Île Sainte-Marie': (1850, 760, A + 'baleine.jpg', (.3, .42, .85, .93), 'Lemurbaby'), 'Andasibe': (1850, 1040, T + 'andasibe.jpg', (0, 0, 1, 1), ''),
 'Antsirabe': (1850, 1310, M + 'antsirabe-pousse-pousse-1600.jpg', (0, .1, 1, .95), 'M2'), 'Ranomafana': (1850, 1580, M + 'namorona-river-in-ranomafana-national-park-2013-1-1600.jpg', (0, .15, 1, .95), 'Smiley.toerist'),
 'Manakara': (1850, 1850, M + 'nosy-varika-bridge-1-1600.jpg', (0, .1, 1, .95), 'Hardscarf'), "Réserve d'Anja": (1850, 2120, M + 'ring-tailed-lemur-lemur-catta-in-tree-1600.jpg', (0, .12, 1, .9), 'Charles J. Sharp'),
}
def photo(p, box):
    im = Image.open(p).convert('RGB'); w, h = im.size; im = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    w, h = im.size; r = VW / VP
    if w / h > r: d = (w - h * r) / 2; im = im.crop((int(d), 0, int(w - d), h))
    else: d = (h - w / r) / 2; im = im.crop((0, int(d), w, int(h - d)))
    b = io.BytesIO(); im.resize((VW * 2, VP * 2), Image.LANCZOS).save(b, 'JPEG', quality=88); return base64.b64encode(b.getvalue()).decode()
path = lambda ring, z='Z': 'M' + 'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a, b in ring) + z
isle = ' '.join(path(r) for r in C); routes = ' '.join(path([(c[1], c[0]) for c in g['coords']], '') for s in R for g in R[s])
def glyph(k, col, x, y, r):
    g = LEMUR.replace('BG', col) if k == 'lemur' else f'<g fill="#fff">{I[k]}</g>'; q = r * 1.36
    return f'<g transform="translate({x - q / 2:.1f} {y - q / 2:.1f}) scale({q / 512:.4f})">{g}</g>'
# --- animaux marins (dessins originaux, repère 300 x 170)
random.seed(4)
SEA = {
 'baleine': '<path d="M52 34c-4-14-16-20-26-16M56 34c0-16 10-24 22-22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M186 49c8-13 18-16 28-14-3 9-1 18 4 26z" fill="#234b60"/><path d="M16 92C24 56 88 38 150 42c52 3 88 20 112 37 6-14 18-28 38-33-3 16-7 28-17 39 10 8 15 20 17 34-17-4-30-12-38-24-26 14-62 27-112 31C92 130 34 124 16 92z" fill="#2f5f78"/><path d="M16 92c18 32 76 38 134 34 22-2 42-6 58-11-48 2-120-2-192-23z" fill="#e4f0f3"/><path d="M34 104c40 12 92 17 140 15M50 114c36 8 74 11 112 9" stroke="#a9c5cf" stroke-width="2.4" fill="none"/><path d="M106 108c6 28 26 50 62 56-6-22-16-42-30-56z" fill="#234b60"/><path d="M112 114c7 20 20 36 42 45" stroke="#e4f0f3" stroke-width="3" fill="none"/><circle cx="58" cy="90" r="4" fill="#fff"/><circle cx="58" cy="90" r="2.4" fill="#12303e"/>',
 'dauphin': '<path d="M126 26c4-16 18-26 36-26-8 10-10 22-6 34z" fill="#3a7690"/><path d="M8 96c-6-4-5-9 4-11 11-2 17-7 23-15C62 32 122 14 172 35c40 17 64 48 78 78 13 0 25 7 31 20-13-1-24-3-33-3-5 9-14 15-27 15 6-10 9-18 10-26-19-26-46-42-82-46-40-4-78 6-105 17-13 5-26 9-36 6z" fill="#4a8ba6"/><path d="M42 91c28-11 66-21 107-17 20 2 38 8 53 17-18-19-48-30-84-30-34 0-62 10-82 22-6 4-14 6-24 8 8 4 20 4 30 0z" fill="#e4f0f3"/><path d="M92 74c0 20 10 34 28 40 0-16-2-30-8-42z" fill="#3a7690"/><circle cx="50" cy="70" r="3.4" fill="#12303e"/>',
 'tortue': '<g transform="rotate(-24 150 85)"><path d="M104 52C86 18 56 6 34 14c10 22 32 44 62 56zM104 118c-18 34-48 46-70 38 10-22 32-44 62-56zM196 60c18-14 34-18 48-12-8 16-24 26-42 28zM196 110c18 14 34 18 48 12-8-16-24-26-42-28z" fill="#7fa65a"/><path d="M92 85c-8-16-30-22-46-14-10 5-10 23 0 28 16 8 38 2 46-14z" fill="#8fb868"/><circle cx="58" cy="76" r="3" fill="#1f2d17"/><circle cx="58" cy="94" r="3" fill="#1f2d17"/><ellipse cx="152" cy="85" rx="68" ry="50" fill="#5d7a3a"/><ellipse cx="152" cy="85" rx="59" ry="42" fill="#8a6b3b"/><path d="M118 67l22-12 22 12v36l-22 12-22-12zM162 67l22-10 22 14v28l-22 14-22-10M118 67L98 72M118 103l-20-5M140 55V44M140 115v11M184 57l4-9M184 113l4 9" fill="none" stroke="#d9c08a" stroke-width="3"/></g>',
 'requin': '<path d="M160 45c8-18 20-25 34-28-4 14-2 26 4 36z" fill="#2f6173"/><path d="M8 72C16 44 78 36 140 42c50 5 90 16 122 29 7-18 21-37 39-46-4 25-10 41-19 52 5 11 9 21 13 32-17-6-27-16-35-25-40 13-80 20-130 21C68 107 14 100 8 72z" fill="#3b7489"/><path d="M8 72c6 28 60 35 122 33 34-1 64-5 92-11-60 3-150 0-214-22z" fill="#dcebee"/><path d="M96 92c8 24 24 38 50 44-4-18-10-34-22-46z" fill="#2f6173"/>' + ''.join(f'<circle cx="{x + random.uniform(-3, 3):.0f}" cy="{y + random.uniform(-2, 2):.0f}" r="{random.uniform(2, 3.4):.1f}" fill="#e8f5f7"/>' for x in range(40, 240, 14) for y in (52, 63, 74) if not (x < 60 and y < 60) and not (x > 180 and y < 60)) + '<path d="M70 70v18M78 71v18M86 72v17" stroke="#24505f" stroke-width="2.4"/><circle cx="30" cy="66" r="3" fill="#12303e"/>',
 'raie': '<path d="M150 20C110 24 60 40 10 84c40-8 78-2 104 18 12 10 24 18 36 20 12-2 24-10 36-20 26-20 64-26 104-18-50-44-100-60-140-64z" fill="#33566b"/><path d="M128 22c-6-12-8-18-4-20 8 4 14 12 18 20M172 22c6-12 8-18 4-20-8 4-14 12-18 20" fill="#33566b"/><path d="M150 120c4 18 2 34-6 50" stroke="#33566b" stroke-width="4" fill="none"/><path d="M96 50c14 2 26 8 34 18M204 50c-14 2-26 8-34 18" stroke="#dbe9ec" stroke-width="7" fill="none" stroke-linecap="round"/>',
}
def animal(k, x, y, s, flip=False, rot=0, o=1):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({-s if flip else s} {s}) translate(-150 -85)" opacity="{o}">{SEA[k]}</g>'
def poissons(x, y, col, flip=1):
    q = random.Random(x); return ''.join(f'<g transform="translate({x + dx} {y + dy}) scale({flip * q.uniform(.8, 1.15):.2f})"><path d="M0 0c10-10 26-10 36 0-10 10-26 10-36 0z" fill="{col}"/><path d="M33 0l13-8v16z" fill="{col}"/><circle cx="9" cy="-1.5" r="1.8" fill="#fff"/></g>' for dx, dy in [(0, 0), (52, -22), (58, 18), (108, -4), (112, 34), (30, 44)])
mer = lambda x, y, *l: ''.join(f'<text x="{x}" y="{y + i * 24}" class="m" text-anchor="middle">{t}</text>' for i, t in enumerate(l))
FR = {'file': 'carte-touristique-madagascar', 't': ['Carte touristique', 'de Madagascar'], 'st': 'Les lieux à voir, en photos', 'cat': [c[1] for c in CAT.values()], 'route': 'Routes de Patrick',
 'sea': ['Baleines à bosse', 'Requin-baleine', 'Dauphins', 'Raie manta', 'Tortue marine'], 'ocean': ['Océan Indien', 'Canal du', 'Mozambique'], 'notes': ['Photos', 'Pictogrammes', 'Tracés indicatifs'],
 'pdf': 'Tripack, chauffeur-guide avec 4x4 · dès 50 € par jour · WhatsApp +261 34 70 909 09', 'p': [[q[0], q[1]] for q in P]}
LANGS = {'fr': FR, **json.load(open('scripts/carte-touristique-textes.json'))}
def dessine(L):
    random.seed(4)
    lines, marks, vign = [], [], []
    for (n, d, la, lo, c, ic, side, dx, dy), (nom, det) in zip(P, L['p']):
        x, y, r, col = X(lo) + dx, Y(la) + dy, 28, CAT[c][0]
        marks.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{col}" stroke="#fff" stroke-width="4.5" filter="url(#s)"/>' + glyph(ic, col, x, y, r))
        if n in V:
            vx, vy, src, box, _ = V[n]; g = vx < x
            ax, ay = (vx + VW + 6 if g else vx - 6), vy + (VP + VC) / 2
            lines.append(f'<path d="M{ax} {ay}L{x:.1f} {y:.1f}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M{ax} {ay}L{x:.1f} {y:.1f}" stroke="{col}" stroke-width="3.4" stroke-linecap="round"/><circle cx="{ax}" cy="{ay}" r="7" fill="{col}" stroke="#fff" stroke-width="3"/>')
            vign.append(f'<g transform="translate({vx} {vy})"><rect x="-8" y="-8" width="{VW + 16}" height="{VP + VC + 16}" rx="16" fill="#fffdf8" filter="url(#s)"/><rect x="-8" y="{VP}" width="{VW + 16}" height="5" fill="{col}"/><image width="{VW}" height="{VP}" href="data:image/jpeg;base64,{photo(src, box)}" clip-path="url(#v)"/><text x="6" y="{VP + 32}" class="vn">{html.escape(nom)}</text><text x="6" y="{VP + 54}" class="vd">{html.escape(det)}</text></g>')
        else:
            tx, ty, an = {'r': (x + r + 10, y - 3, 'start'), 'l': (x - r - 10, y - 3, 'end'), 'b': (x, y + r + 27, 'middle'), 't': (x, y - r - 34, 'middle')}[side]
            marks.append(f'<text x="{tx:.1f}" y="{ty:.1f}" text-anchor="{an}" class="n">{html.escape(nom)}</text><text x="{tx:.1f}" y="{ty + 22:.1f}" text-anchor="{an}" class="d">{html.escape(det)}</text>')
    LX, LY = 1800, 120
    leg = ''.join(f'<circle cx="{LX}" cy="{LY + i * 62}" r="24" fill="{c}" stroke="#fff" stroke-width="4"/>{glyph(k, c, LX, LY + i * 62, 24)}<text x="{LX + 42}" y="{LY + 9 + i * 62}" class="l">{t}</text>' for i, ((c, _, k), t) in enumerate(zip(CAT.values(), L['cat'])))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs><linearGradient id="sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9e7ee"/><stop offset="1" stop-color="#8fc7d8"/></linearGradient>
<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#123" flood-opacity=".32"/></filter>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="48"/></filter><clipPath id="c"><path d="{isle}"/></clipPath><clipPath id="v"><path d="M0 {VP}V10a10 10 0 0 1 10-10H{VW - 10}a10 10 0 0 1 10 10V{VP}z"/></clipPath></defs>
<rect width="{W}" height="{H}" fill="url(#sea)"/>
<g fill="none" stroke="#fff" stroke-linejoin="round"><path d="{isle}" stroke-width="80" opacity=".15"/><path d="{isle}" stroke-width="40" opacity=".25"/></g>
<path d="{isle}" fill="#f3dfb6"/>
<g clip-path="url(#c)"><g filter="url(#b)"><path d="{path([(49.6,-12),(50.9,-15.3),(49.7,-18),(48.6,-21),(47.6,-24.9),(46.9,-24.9),(47.5,-21.6),(48.3,-18.5),(49,-15.5),(48.6,-13)])}" fill="#9cc588"/><path d="{path([(47.6,-17.6),(47.9,-19),(47.2,-21.8),(46.4,-22.2),(46.3,-20),(46.8,-18)])}" fill="#e3b586"/><path d="{path([(43,-22.6),(45,-23.6),(46.8,-24.6),(46.6,-26),(43,-25.6)])}" fill="#d9c98a"/></g></g>
<path d="{isle}" fill="none" stroke="#a98b5d" stroke-width="2.4"/>
<path d="{routes}" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/><path d="{routes}" fill="none" stroke="#c0633d" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
{animal('baleine', 1700, 1180 - 560, .95, True, -8)}{mer(1690, 730, L['sea'][0])}
{animal('requin', 300, 425, .95, False, 4)}{mer(300, 515, L['sea'][1])}
{animal('dauphin', 640, 850, .66, True)}{animal('dauphin', 535, 905, .52, True)}{mer(640, 965, L['sea'][2])}
{animal('raie', 1520, 2150, .68, False, 10)}{mer(1520, 2240, L['sea'][3])}
{animal('tortue', 445, 2112, .55, False)}{mer(432, 2186, L['sea'][4])}
{animal('baleine', 1330, 2350, .85, False, -4)}
{poissons(1590, 1500, '#e08a3c')}{poissons(385, 1912, '#e9b93a')}{poissons(1920, 560, '#3b7489')}
{''.join(lines)}{''.join(vign)}{''.join(marks)}
<text x="60" y="140" class="t">{L['t'][0]}</text><text x="60" y="226" class="t">{L['t'][1]}</text><text x="62" y="284" class="st">{L['st']}</text>{leg}
<path d="M{LX - 24} {LY + 250}h48" stroke="#c0633d" stroke-width="6" stroke-linecap="round"/><text x="{LX + 42}" y="{LY + 259}" class="l">{html.escape(L['route'])}</text>
<text x="900" y="2400" class="o" text-anchor="middle">{L['ocean'][0]}</text><text x="470" y="1566" class="o" text-anchor="middle" style="font-size:26px">{L['ocean'][1]}</text><text x="470" y="1597" class="o" text-anchor="middle" style="font-size:26px">{L['ocean'][2]}</text>
<text x="{W - 50}" y="2440" class="u" text-anchor="end">chauffeurmadagascar.com</text>
<text x="{W - 50}" y="2470" class="k" text-anchor="end">{L['notes'][0]} : Diego Delso, Lemurbaby, Lukys, Cactus0625, Rod Waddington, Gavin Evans, krishna naudin, Bernard Gagnon, Smiley.toerist, Hardscarf, Charles J. Sharp (Wikimedia Commons, CC) ; Tripack</text>
<text x="{W - 50}" y="2492" class="k" text-anchor="end">© OpenStreetMap contributors · Natural Earth · {L['notes'][1]} : game-icons.net (CC BY 3.0) · {L['notes'][2]}</text>
</svg>'''
    return svg
css = '*{margin:0}text{font-family:"DejaVu Sans",sans-serif;fill:#1f1a17}.n{font-size:24px;font-weight:700}.d{font-size:18px;fill:#3d352e}.n,.d,.m{paint-order:stroke;stroke:#fff8ee;stroke-width:5.5px;stroke-linejoin:round}.vn{font-size:22px;font-weight:700}.vd{font-size:15px;fill:#4d443d}.m{font-size:18px;font-style:italic;fill:#1d4f63;stroke:#d3ebf1}.t{font-family:"DejaVu Serif",serif;font-weight:700;font-size:78px}.st{font-size:28px;fill:#3d4f56}.l{font-size:25px}.o{font-style:italic;font-size:32px;fill:#3f7f93}.u{font-size:28px;font-weight:700;fill:#b4441f}.k{font-size:13.5px;fill:#24434f}'
PDF = """@page{size:A4;margin:0}html,body{width:210mm;height:290mm;overflow:hidden;background:#fff}svg{display:block;width:202mm;height:231.4mm;margin:0 4mm;padding-top:10mm;box-sizing:content-box}p{font:700 11pt "DejaVu Sans",sans-serif;color:#1f1a17;text-align:center;margin-top:9mm}p.u{color:#b4441f;font-size:17pt;margin-top:4mm}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for code, L in LANGS.items():
        assert len(L['p']) == len(P), code
        svg = dessine(L); out = f"public/images/carte/{L['file']}"
        q = b.new_page(viewport={'width': W, 'height': H}); q.set_content(f'<style>{css}</style>{svg}'); q.wait_for_timeout(400)
        # débordement des textes dans les vignettes
        for t in q.evaluate("[...document.querySelectorAll('.vn,.vd')].filter(e=>e.getComputedTextLength()>296).map(e=>e.textContent)"): print('TROP LONG', code, t)
        q.screenshot(path='/tmp/t.png'); im = Image.open('/tmp/t.png').convert('RGB')
        im.save(out + '.jpg', quality=84, progressive=True); im.resize((1300, round(1300 * H / W)), Image.LANCZOS).save(out + '.webp', quality=80)
        q.set_content(f"<style>{css}{PDF}</style>{svg}<p>{html.escape(L['pdf'])}</p><p class=u>chauffeurmadagascar.com</p>"); q.wait_for_timeout(300); q.pdf(path=out + '.pdf', format='A4', print_background=True, prefer_css_page_size=True)
        q.close(); print(out)
    b.close()
