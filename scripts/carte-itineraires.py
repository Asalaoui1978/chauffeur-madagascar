"""Une carte à télécharger par itinéraire et par langue (public/images/carte/<préfixe>-<slug>.jpg).
Trajets : scripts/carte-trajets.json (extrait de src/data/localized.ts). Contour : Natural Earth. Routes : OpenStreetMap / OSRM."""
import json, os, re, textwrap
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patheffects as pe
from PIL import Image
C = json.load(open('scripts/madagascar-contour.json')); R = json.load(open('src/data/routes-geo.json')); D = json.load(open('scripts/carte-trajets.json'))
K = 1 / 0.945
PRE = {'fr': 'carte', 'en': 'map', 'de': 'karte', 'it': 'cartina', 'es': 'mapa'}
NOTE = {'fr': 'Tracé indicatif', 'en': 'Approximate route', 'de': 'Ungefährer Verlauf', 'it': 'Percorso indicativo', 'es': 'Trazado orientativo'}
COL = {'rn7-tana-tulear': '#b4441f', 'cote-ouest-tsingy': '#1565c0', 'sud-est-manakara-pangalanes': '#2e7d4f', 'tana-nosy-be': '#7b3fa0'}
TIT = {
 'rn7-tana-tulear': {'fr': 'Carte de la RN7', 'en': 'RN7 map', 'de': 'Karte der RN7', 'it': 'Cartina della RN7', 'es': 'Mapa de la RN7'},
 'cote-ouest-tsingy': {'fr': 'Carte de la côte Ouest et des Tsingy', 'en': 'West coast and Tsingy map', 'de': 'Karte der Westküste und der Tsingy', 'it': 'Cartina della costa Ovest e degli Tsingy', 'es': 'Mapa de la costa Oeste y los Tsingy'},
 'sud-est-manakara-pangalanes': {'fr': 'Carte du Sud-Est de Madagascar', 'en': 'South-East Madagascar map', 'de': 'Karte des Südostens von Madagaskar', 'it': 'Cartina del Sud-Est del Madagascar', 'es': 'Mapa del Sudeste de Madagascar'},
 'tana-nosy-be': {'fr': 'Carte de la route Tana – Nosy Be', 'en': 'Tana to Nosy Be road map', 'de': 'Karte der Strecke Tana – Nosy Be', 'it': 'Cartina della strada Tana – Nosy Be', 'es': 'Mapa de la ruta Tana – Nosy Be'},
}
N = {'antananarivo': 'Antananarivo', 'ambatolampy': 'Ambatolampy', 'antsirabe': 'Antsirabe', 'ambositra': 'Ambositra', 'ranomafana': 'Ranomafana', 'fianarantsoa': 'Fianarantsoa', 'ambalavao': 'Ambalavao', 'plateau-horombe': 'Horombe', 'isalo': 'Isalo', 'ilakaka': 'Ilakaka', 'zombitse': 'Zombitse', 'tulear': 'Tuléar', 'ifaty': 'Ifaty', 'andavadoaka': 'Andavadoaka', 'morombe': 'Morombe', 'belo-sur-mer': 'Belo-sur-Mer', 'morondava': 'Morondava', 'allee-des-baobabs': 'Allée des Baobabs', 'kirindy': 'Kirindy', 'belo-sur-tsiribihina': 'Belo-sur-Tsiribihina', 'tsingy-de-bemaraha': 'Tsingy de Bemaraha', 'mananjary': 'Mananjary', 'canal-des-pangalanes': 'Pangalanes', 'manakara': 'Manakara', 'ankarafantsika': 'Ankarafantsika', 'mahajanga': 'Mahajanga', 'antsohihy': 'Antsohihy', 'ambanja': 'Ambanja', 'nosy-be': 'Nosy Be'}
XY = {m.group(1): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r"slug: '([^']+)',[\s\S]*?lat: (-?[\d.]+), lng: (-?[\d.]+)", open('src/data/lieux.ts', encoding='utf-8').read())}
LEFT = {'ifaty', 'andavadoaka', 'morombe', 'belo-sur-mer', 'morondava', 'mahajanga', 'nosy-be', 'ambalavao', 'fianarantsoa'}
OFF = {'isalo': (0, 9, 'center'), 'ilakaka': (4, -17, 'center'), 'plateau-horombe': (6, -15, 'left'), 'zombitse': (0, 9, 'center'), 'tulear': (9, -10, 'left'), 'allee-des-baobabs': (10, -9, 'left'), 'morondava': (-9, -8, 'right'), 'ambalavao': (-6, 6, 'right'), 'kirindy': (10, 0, 'left'), 'ranomafana': (4, 9, 'left')}
halo = lambda c='#fff8ee': [pe.withStroke(linewidth=3.2, foreground=c)]
W, H = 7, 9.5
for lang in PRE:
    for it in D[lang]:
        s = it['slug']; col = COL[s]; segs = [g['coords'] for g in R[s]]
        la = [c[0] for g in segs for c in g]; lo = [c[1] for g in segs for c in g]
        legs = []
        for a, b in it['legs']:
            if [a, b] not in legs: legs.append([a, b])
        ph = 0.055 + 0.0245 * len(legs)            # hauteur du tableau des trajets
        top, bot = 0.115, ph + 0.035               # marges titre / tableau, en fraction
        fig = plt.figure(figsize=(W, H), dpi=200, facecolor='#d5e8ef'); ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor('#d5e8ef')
        zh = (max(la) - min(la)) * 1.10 / (1 - top - bot); zw = zh * W / H * K
        need = (max(lo) - min(lo)) * 1.55
        if zw < need: zw = need; zh = zw / K * H / W
        cy = (max(la) + min(la)) / 2 - zh * (bot + (1 - top - bot) / 2 - 0.5); cx = (max(lo) + min(lo)) / 2
        ax.set_xlim(cx - zw / 2, cx + zw / 2); ax.set_ylim(cy - zh / 2, cy + zh / 2); ax.axis('off')
        for ring in C: ax.fill([p[0] for p in ring], [p[1] for p in ring], fc='#fbf0dd', ec='#8a7a66', lw=1, zorder=1)
        for g in segs: ax.plot([c[1] for c in g], [c[0] for c in g], color='#fff', lw=6, zorder=2, solid_capstyle='round')
        for g in segs: ax.plot([c[1] for c in g], [c[0] for c in g], color=col, lw=3.4, zorder=3, solid_capstyle='round')
        for k in dict.fromkeys(it['route']):
            y, x = XY[k]; n = 'Tulear' if k == 'tulear' and lang != 'fr' else N[k]
            dx, dy, ha = OFF.get(k, (-9, -3, 'right') if k in LEFT else (9, -3, 'left'))
            ax.plot(x, y, 'o', ms=7.5, mfc='#1f1a17', mec='#fff', mew=1.3, zorder=5)
            ax.annotate(n, (x, y), (dx, dy), textcoords='offset points', ha=ha, fontsize=10.5, fontweight='bold', color='#1f1a17', path_effects=halo(), zorder=6)
        T = dict(transform=ax.transAxes, zorder=10)
        ax.add_patch(plt.Rectangle((0, 1 - top + 0.012), 1, top, transform=ax.transAxes, fc='#d5e8ef', alpha=.93, zorder=9))
        t = TIT[s][lang]; ax.text(0.04, 0.975, t, fontsize=20 if len(t) < 34 else 17.5, fontweight='bold', family='serif', color='#1f1a17', va='top', **T)
        ax.text(0.04, 0.926, f"{it['distance']} · {it['duree']}", fontsize=10, color='#4d443d', va='top', **T)
        ax.add_patch(plt.Rectangle((0, 0), 1, ph, transform=ax.transAxes, fc='#fffaf3', zorder=9))
        ax.add_patch(plt.Rectangle((0, ph), 1, 0.004, transform=ax.transAxes, fc=col, zorder=9))
        for i, (a, b) in enumerate(legs):
            y = ph - 0.022 - i * 0.0245
            ax.text(0.04, y, a, fontsize=9.4, va='center', color='#1f1a17', **T); ax.text(0.96, y, b, fontsize=9.4, va='center', ha='right', color='#1f1a17', fontweight='bold', **T)
        ax.text(0.04, 0.014, 'chauffeurmadagascar.com', fontsize=9, fontweight='bold', color='#b4441f', va='center', **T)
        ax.text(0.96, 0.014, NOTE[lang] + ' · © OpenStreetMap contributors · Natural Earth', fontsize=6.2, ha='right', va='center', color='#4d443d', **T)
        fig.savefig('/tmp/c.png'); plt.close(fig)
        b = f'public/images/carte/{PRE[lang]}-{s}'
        im = Image.open('/tmp/c.png').convert('RGB'); im.save(b + '.jpg', quality=84, progressive=True); im.save(b + '.webp', quality=80)
        print(b, im.size, os.path.getsize(b + '.jpg') // 1024)
