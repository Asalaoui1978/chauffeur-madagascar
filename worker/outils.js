// Petites fonctions partagées par le Worker et l'espace d'administration
export const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function sha(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export function sameKey(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// Jeton secret imprévisible (192 bits)
export const jeton = () => [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, '0')).join('');

// Page HTML hors site public : jamais indexée ni mise en cache, scripts limités à ceux de la page
export function document(langue, titre, style, corps, script = '', status = 200) {
  const nonce = crypto.randomUUID();
  return new Response(`<!doctype html><html lang="${langue}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titre)} – Tripack</title><style>${style}</style></head>
<body>${corps}<script nonce="${nonce}">${script}</script></body></html>`, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer',
      'content-security-policy': `default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
    },
  });
}
export const vers = (adresse, cookie) => new Response(null, { status: 303, headers: { location: adresse, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', ...(cookie ? { 'set-cookie': cookie } : {}) } });

export const STYLE = `*{box-sizing:border-box}body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:auto;padding:1rem;background:#faf6f0;color:#1f1a17}nav{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center}nav span{margin-left:auto}a{color:#24513f}h1{line-height:1.2}
article,.carte{background:#fff;border-radius:12px;padding:1rem;margin:1rem 0}article{border-left:6px solid #e0a03a}article.publie,article.repondu{border-color:#2e7d4f}article.refuse,article.classe{opacity:.7;border-color:#999}
blockquote,.texte{margin:.5rem 0;white-space:pre-wrap;overflow-wrap:anywhere}.b{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.7rem}button,.lien{font:inherit;min-height:44px;padding:.5rem .9rem;border-radius:8px;border:1px solid #8a8178;background:#fff;color:#1f1a17;text-decoration:none;cursor:pointer}.lien,.fort{background:#24513f;color:#fff;border-color:#24513f}
:focus-visible{outline:3px solid #e0a03a;outline-offset:2px}label{display:block;margin:.6rem 0;font-weight:600}label.c{font-weight:400;display:flex;gap:.5rem;align-items:center;margin:.2rem 0;min-height:36px}input:not([type=checkbox]),select,textarea{display:block;width:100%;font:inherit;font-weight:400;padding:.6rem;border:1px solid #8a8178;border-radius:8px;background:#fff;color:inherit}input[type=checkbox]{width:20px;height:20px}fieldset{border:0;padding:0;margin:.8rem 0}legend{font-weight:600;padding:0}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0 1rem}.alerte{background:#fdf0d5;border-radius:8px;padding:.6rem .8rem}.petit{font-size:.9rem;color:#5b524b}table{border-collapse:collapse;width:100%;margin-bottom:1rem}td,th{text-align:left;padding:.3rem .5rem;border-bottom:1px solid #e6ddd2;overflow-wrap:anywhere}.moi{border-left:6px solid #2e7d4f}.eux{border-left:6px solid #e0a03a}details{margin-top:1rem}summary{cursor:pointer;min-height:44px;padding:.6rem 0;font-weight:600}figure{margin:0}figure img{display:block;width:140px;height:140px;object-fit:cover;border-radius:8px;margin-bottom:.4rem}[hidden]{display:none!important}`;
