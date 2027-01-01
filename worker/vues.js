// Briques communes aux pages de l'espace privé : mise en page, dates, montants, coordonnées.
import { esc, document, STYLE } from './outils.js';

export const TARIF = 70; // € par jour, comme tarifJour dans src/data/site.ts
export const PLACES = 4;
export const LANGUES = { fr: 'français', en: 'anglais', de: 'allemand', it: 'italien', es: 'espagnol' };

const MENU = [['/admin', 'Accueil'], ['/admin/devis', 'Demandes'], ['/admin/clients', 'Clients'], ['/admin/voyages', 'Voyages'], ['/admin/comptabilite', 'Comptabilité'], ['/admin/avis', 'Avis'], ['/admin/compte', 'Compte']];
const SECTION = { '/admin/client': '/admin/clients', '/admin/voyage': '/admin/voyages' };

const STYLE_GESTION = `nav.menu{gap:.4rem;margin-bottom:.5rem}nav.menu a{display:inline-flex;align-items:center;min-height:44px;padding:.3rem .8rem;border-radius:22px;background:#fff;border:1px solid #d9cfc2;text-decoration:none}nav.menu a[aria-current]{background:#24513f;color:#fff;border-color:#24513f}nav.menu span{font-size:.9rem}nav.menu span a{all:revert;color:#24513f}
.tuiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.7rem;margin:1rem 0}.tuile{background:#fff;border-radius:12px;padding:.8rem 1rem;color:inherit;text-decoration:none}.tuile b{display:block;font-size:1.4rem;line-height:1.3}a.tuile{border:1px solid #d9cfc2}
.ligne{display:flex;flex-wrap:wrap;gap:.2rem 1rem;justify-content:space-between;align-items:center;padding:.7rem 0;border-bottom:1px solid #e6ddd2}.ligne:last-child{border:0}.ligne>div{min-width:0;overflow-wrap:anywhere}
.badge{display:inline-block;font-size:.85rem;font-weight:600;padding:.1rem .6rem;border-radius:12px;background:#ece5db;color:#3d352e;white-space:nowrap}.badge.devis{background:#fdf0d5}.badge.confirme{background:#d5eadd;color:#173f29}.badge.termine{background:#dde7f0;color:#1d3a52}.plus{color:#1f6b40}.moins{color:#a03020}.nb{text-align:right;white-space:nowrap}
.defile{overflow-x:auto}dl{display:grid;grid-template-columns:auto 1fr;gap:.2rem 1rem;margin:.6rem 0}dt{color:#5b524b}dd{margin:0;overflow-wrap:anywhere}h2{line-height:1.25}.fort:hover,.lien:hover{background:#1b3f30}.lien{display:inline-flex;align-items:center}.carte h2{margin:.2rem 0 .5rem}td a{white-space:nowrap}.carte>summary{margin:-.5rem 0}`;

export function page(ctx, titre, corps, script = '', status = 200) {
  const ici = SECTION[ctx.chemin] || ctx.chemin;
  const nav = ctx.auteur ? `<nav class="menu" aria-label="Menu">${MENU.map(([h, t]) => `<a href="${h}"${h === ici ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<span>${esc(ctx.auteur)} · <a href="/admin/sortir">Se déconnecter</a></span></nav>` : '';
  return document('fr', titre, STYLE + STYLE_GESTION, `${nav}<main><h1>${esc(titre)}</h1>${corps}</main>`,
    `try{localStorage.setItem('interne','1')}catch(e){}
document.addEventListener('submit',function(e){var f=e.target,q=e.submitter&&e.submitter.dataset.confirmer;if(e.defaultPrevented)return;if(q&&!confirm(q)){e.preventDefault();return}if(f.method==='post'){if(f.dataset.parti)e.preventDefault();f.dataset.parti='1'}});
addEventListener('pageshow',function(){document.querySelectorAll('form[data-parti]').forEach(function(f){delete f.dataset.parti})});${script}`, status);
}

export const bouton = (id, action, texte, confirmer = '') => `<form method="post"><input type="hidden" name="id" value="${id}"><button name="action" value="${action}"${confirmer ? ` data-confirmer="${esc(confirmer)}"` : ''}>${texte}</button></form>`;
export const quand = (utc) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Indian/Antananarivo' }).format(new Date(`${utc.replace(' ', 'T')}Z`));
export const jour = (d, langue = 'fr', style = 'long') => new Intl.DateTimeFormat(langue === 'en' ? 'en-GB' : langue, { dateStyle: style, timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`)).replace(/^1 (?=\p{L})/u, langue === 'fr' ? '1er ' : '1 ');
export const joursEntre = (a) => (a.debut && a.fin && a.fin >= a.debut ? Math.round((Date.parse(a.fin) - Date.parse(a.debut)) / 864e5) + 1 : null);
// La date du jour à Madagascar, au format AAAA-MM-JJ
export const aujourdhui = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Indian/Antananarivo' }).format(new Date());
export const decaler = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const lireDate = (v) => (/^20\d{2}-\d{2}-\d{2}$/.test(v || '') && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v ? v : null);
export const entier = (v, min, max) => { const n = parseInt(v, 10); return Number.isFinite(n) && n >= min ? Math.min(n, max) : null; };

// Les montants sont enregistrés en centimes d'euro, pour des additions exactes
export const nombre = (v) => { const s = String(v ?? '').replace(/[\s\u00a0\u202f€]/g, '').replace(',', '.'); return /^\d{1,11}(\.\d{1,2})?$/.test(s) ? Number(s) : null; };
export const centimes = (v) => { const n = nombre(v); return n === null || n > 1e7 ? null : Math.round(n * 100); };
export const euros = (c, langue = 'fr') => new Intl.NumberFormat(langue === 'en' ? 'en-GB' : langue, { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);
export const champEuros = (c) => (c ? String(c / 100).replace('.', ',') : '');

// Le voyageur écrit parfois son e-mail et son numéro dans le même champ
export function coordonnees(contact) {
  const email = (contact.match(/[^\s@,;<>()]+@[^\s@,;<>()]+\.[^\s@,;<>()]{2,}/) || [''])[0];
  const brut = (contact.replace(email, ' ').match(/\+?\d[\d\s().\/-]{6,}\d/) || [''])[0].replace(/\(0\)/, '').trim();
  let tel = brut.replace(/\D/g, '').replace(/^00/, '');
  if (/^03[2-9]\d{7}$/.test(tel)) tel = `261${tel.slice(1)}`; // mobile malgache
  return { email, tel, indicatif: !tel || !tel.startsWith('0') };
}
export const versMail = (email, objet = '', texte = '') => `mailto:${encodeURIComponent(email).replace('%40', '@')}${objet ? `?subject=${encodeURIComponent(objet)}&amp;body=${encodeURIComponent(texte.replace(/\r?\n/g, '\r\n'))}` : ''}`;
