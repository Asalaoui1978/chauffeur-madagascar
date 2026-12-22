"""Dessine la carte de Madagascar à télécharger (public/images/carte/), une image par langue.
Contour : Natural Earth (domaine public). Routes : src/data/routes-geo.json (OpenStreetMap / OSRM)."""
import json, os
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patheffects as pe
from PIL import Image
C = json.load(open('scripts/madagascar-contour.json')); R = json.load(open('src/data/routes-geo.json'))
K = 1 / 0.945  # correction de latitude (cos 19°)
COL = {'rn7-tana-tulear': '#b4441f', 'cote-ouest-tsingy': '#1565c0', 'sud-est-manakara-pangalanes': '#2e7d4f', 'tana-nosy-be': '#7b3fa0'}
# nom, lat, lng, décalage du texte (points), alignement, grande ville
P = [('Antananarivo', -18.879, 47.508, 9, 5, 'left', 1), ('Andasibe', -18.938, 48.418, 7, -3, 'left', 0), ('Antsirabe', -19.865, 47.033, 8, -3, 'left', 1),
 ('Ambositra', -20.531, 47.244, 8, -2, 'left', 0), ('Ranomafana', -21.258, 47.459, 6, 8, 'left', 0), ('Fianarantsoa', -21.453, 47.086, -8, 1, 'right', 1),
 ('Ambalavao', -21.833, 46.933, -8, -5, 'right', 0), ('Isalo', -22.553, 45.407, 2, 8, 'center', 0), ('Ilakaka', -22.683, 45.217, 5, -13, 'center', 0),
 ('Tuléar', -23.35, 43.669, 9, -10, 'left', 1), ('Ifaty', -23.15, 43.62, -8, 0, 'right', 0), ('Anakao', -23.667, 43.65, -8, -6, 'right', 0),
 ('Andavadoaka', -22.07, 43.24, -8, -6, 'right', 0), ('Morombe', -21.739, 43.366, -8, 0, 'right', 0), ('Belo-sur-Mer', -20.733, 44.0, -8, -4, 'right', 0),
 ('Morondava', -20.284, 44.318, -8, -4, 'right', 1), ('Kirindy', -20.07, 44.66, 8, -3, 'left', 0), ('Belo-sur-Tsiribihina', -19.7, 44.55, 8, -3, 'left', 0),
 ('Tsingy de Bemaraha', -19.14, 44.8, 8, -1, 'left', 0), ('Mananjary', -21.23, 48.34, 8, -7, 'left', 0), ('Manakara', -22.14, 48.01, 8, -3, 'left', 0),
 ('Ankarafantsika', -16.31, 46.81, 8, -6, 'left', 0), ('Mahajanga', -15.72, 46.32, -7, 6, 'right', 1), ('Antsohihy', -14.88, 47.99, 8, -4, 'left', 0),
 ('Ambanja', -13.68, 48.45, 8, -5, 'left', 0), ('Nosy Be', -13.4, 48.27, -8, 2, 'right', 1), ('Antsiranana (Diego)', -12.28, 49.29, 8, 2, 'left', 0),
 ('Toamasina', -18.15, 49.4, 8, -3, 'left', 0), ('Fort-Dauphin', -25.03, 46.99, 8, -8, 'left', 0)]
T = {
 'fr': ('Carte de Madagascar', 'Les routes et les étapes à visiter', ['RN7 : Tana – Tuléar', 'Côte Ouest et Tsingy', 'Sud-Est : Mananjary, Manakara', 'Nord : Tana – Nosy Be'], 'Canal du\nMozambique', 'Océan\nIndien', 'Pointillés : tracé approximatif'),
 'en': ('Map of Madagascar', 'Roads and places to visit', ['RN7: Tana – Tulear', 'West coast and Tsingy', 'South-East: Mananjary, Manakara', 'North: Tana – Nosy Be'], 'Mozambique\nChannel', 'Indian\nOcean', 'Dashed: approximate route'),
 'de': ('Karte von Madagaskar', 'Straßen und Sehenswürdigkeiten', ['RN7: Tana – Tulear', 'Westküste und Tsingy', 'Südosten: Mananjary, Manakara', 'Norden: Tana – Nosy Be'], 'Straße von\nMosambik', 'Indischer\nOzean', 'Gestrichelt: ungefährer Verlauf'),
 'it': ('Cartina del Madagascar', 'Le strade e le tappe da vedere', ['RN7: Tana – Tulear', 'Costa Ovest e Tsingy', 'Sud-Est: Mananjary, Manakara', 'Nord: Tana – Nosy Be'], 'Canale del\nMozambico', 'Oceano\nIndiano', 'Tratteggio: percorso indicativo'),
 'es': ('Mapa de Madagascar', 'Carreteras y lugares que visitar', ['RN7: Tana – Tulear', 'Costa Oeste y Tsingy', 'Sudeste: Mananjary, Manakara', 'Norte: Tana – Nosy Be'], 'Canal de\nMozambique', 'Océano\nÍndico', 'Discontinua: trazado aproximado'),
}
FILES = {'fr': 'carte-madagascar', 'en': 'map-madagascar', 'de': 'karte-madagaskar', 'it': 'cartina-madagascar', 'es': 'mapa-madagascar'}
os.makedirs('public/images/carte', exist_ok=True)
halo = lambda w=3, c='#fff8ee': [pe.withStroke(linewidth=w, foreground=c)]
for lang, (titre, sous, leg, ouest, est, note) in T.items():
    fig = plt.figure(figsize=(7, 10), dpi=200, facecolor='#d5e8ef'); ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor('#d5e8ef')
    for ring in C: ax.fill([p[0] for p in ring], [p[1] for p in ring], fc='#fbf0dd', ec='#8a7a66', lw=1, zorder=1)
    # le Sud-Est partage la RN7 au départ : dessiné en premier, la RN7 passe dessus
    for s in ['sud-est-manakara-pangalanes', 'tana-nosy-be', 'cote-ouest-tsingy', 'rn7-tana-tulear']:
        for g in R[s]:
            ax.plot([c[1] for c in g['coords']], [c[0] for c in g['coords']], color=COL[s], lw=2.6, ls=(0, (2, 1.4)) if g['approx'] else '-', solid_capstyle='round', zorder=3)
    for n, la, lo, dx, dy, ha, big in P:
        n = {'Tuléar': 'Tuléar' if lang == 'fr' else 'Tulear'}.get(n, n)
        ax.plot(lo, la, 'o', ms=6.5 if big else 4.6, mfc='#1f1a17', mec='#fff', mew=1, zorder=5)
        ax.annotate(n, (lo, la), (dx, dy), textcoords='offset points', ha=ha, fontsize=9.6 if big else 8.2, fontweight='bold' if big else 'normal', color='#1f1a17', path_effects=halo(), zorder=6)
    ax.set_ylim(-26.35, -10.3); h = 16.05; w = h * 0.7 * K; ax.set_xlim(46.6 - w / 2, 46.6 + w / 2); ax.set_aspect(K); ax.axis('off')
    ax.text(0.04, 0.965, titre, transform=ax.transAxes, fontsize=23, fontweight='bold', family='serif', color='#1f1a17', va='top')
    ax.text(0.04, 0.922, sous, transform=ax.transAxes, fontsize=11.5, color='#4d443d', va='top')
    for i, (s, l) in enumerate(zip(COL, leg)):
        y = 0.872 - i * 0.023
        ax.plot([0.04, 0.09], [y, y], transform=ax.transAxes, color=COL[s], lw=3); ax.text(0.105, y, l, transform=ax.transAxes, fontsize=9.2, va='center', color='#1f1a17')
    if any(g['approx'] for v in R.values() for g in v): ax.text(0.04, 0.774, note, transform=ax.transAxes, fontsize=7.6, color='#4d443d')
    ax.text(0.13, 0.56, ouest, transform=ax.transAxes, fontsize=12, style='italic', color='#5b8798', ha='center'); ax.text(0.87, 0.36, est, transform=ax.transAxes, fontsize=12, style='italic', color='#5b8798', ha='center')
    x0, y0, km = 48.9, -25.75, 200; d = km / (111.32 * 0.9)  # échelle à ~25° S corrigée
    ax.plot([x0, x0 + d], [y0, y0], color='#1f1a17', lw=2); ax.text(x0 + d / 2, y0 + .1, f'≈ {km} km', ha='center', fontsize=8.5)
    ax.text(0.04, 0.018, 'chauffeurmadagascar.com', transform=ax.transAxes, fontsize=9.5, fontweight='bold', color='#b4441f')
    ax.text(0.04, 0.006, '© OpenStreetMap contributors · Natural Earth', transform=ax.transAxes, fontsize=6.2, color='#4d443d')
    b = f'public/images/carte/{FILES[lang]}'
    fig.savefig('/tmp/c.png'); plt.close(fig)
    im = Image.open('/tmp/c.png').convert('RGB'); im.save(b + '.jpg', quality=86, progressive=True); im.save(b + '.webp', quality=82)
    print(b, im.size, os.path.getsize(b + '.jpg') // 1024, 'Ko')
