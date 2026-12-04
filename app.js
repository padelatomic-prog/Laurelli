import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://kkwronnobryxkogjgsio.supabase.co';
const SUPABASE_KEY = 'sb_publishable_F7WxGBldcaZ8Xg9onVv2Wg_15CM0qUD';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

/* ============================ Icônes ============================ */
const I = {
  dress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="M9 4h6l-.6 3.2c1.8.9 3 2.6 3 4.6 0 1.7-.9 2.7-2 3.4l-.4 3.8H9l-.4-3.8c-1.1-.7-2-1.7-2-3.4 0-2 1.2-3.7 3-4.6Z"/><path d="M12 19v3"/><path d="M9 22h6"/></svg>',
  scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9"/><path d="M14.5 14.5 20 20"/><path d="M8.1 8.1 12 12"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 11h6M9 15h6M9 19h3"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2 2.8 11h2.7v9h5v-6h3v6h5v-9h2.7z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1" fill="currentColor"/><circle cx="3.5" cy="12" r="1" fill="currentColor"/><circle cx="3.5" cy="18" r="1" fill="currentColor"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24H19"/><path d="M8 7h7M8 11h5"/></svg>',
  euro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h9M4 14h9"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z"/></svg>',
  spool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="3" rx="1"/><rect x="6" y="18.5" width="12" height="3" rx="1"/><path d="M8 5.5v13M16 5.5v13M8 9l8 2M8 13l8 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m8 12.5 2.7 2.7L16.5 9.5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8C10 4 7 4 7 6s3 2 5 2c2 0 5 0 5-2s-3-2-5 2Z"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v3h16v-3"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/></svg>'
};

const ILLUS = `<svg class="illus" viewBox="0 0 300 190" fill="none" stroke="#1f2618" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M255 150c-2-30 6-60 22-86" stroke="#4a5a30"/>
  <path d="M262 112c-10-6-14-16-12-26 9 4 14 13 12 26Z" fill="#d1ff97"/>
  <path d="M266 92c-8-8-9-18-5-27 8 6 10 16 5 27Z" fill="#d1ff97"/>
  <path d="M271 74c-5-8-4-17 1-24 6 7 6 15-1 24Z" fill="#d1ff97"/>
  <path d="M260 120c10-4 20-2 26 6-10 5-19 3-26-6Z" fill="#d1ff97"/>
  <path d="M265 97c9-5 18-5 25 1-8 6-17 6-25-1Z" fill="#d1ff97"/>
  <rect x="10" y="150" width="96" height="22" rx="9" fill="#93a97a"/>
  <rect x="18" y="132" width="86" height="22" rx="9" fill="#d1ff97"/>
  <path d="M30 143h60" stroke-dasharray="5 6" stroke-width="2"/>
  <rect x="84" y="160" width="172" height="18" rx="7" fill="#fff"/>
  <path d="M110 160V70a14 14 0 0 1 14-14h104a14 14 0 0 1 14 14v90" fill="#fff"/>
  <path d="M130 160v-52a10 10 0 0 1 10-10h76a10 10 0 0 1 10 10v52" fill="#eef2e6"/>
  <rect x="104" y="58" width="34" height="62" rx="9" fill="#fff"/>
  <path d="M121 120v18M115 138h12"/>
  <path d="M118 138v10" stroke-width="2"/>
  <circle cx="205" cy="80" r="12" fill="#d1ff97"/>
  <path d="M205 72v8l5 4" stroke-width="2"/>
  <rect x="242" y="68" width="10" height="34" rx="4" fill="#93a97a"/>
  <rect x="190" y="30" width="18" height="26" rx="3" fill="#d1ff97"/>
  <path d="M187 30h24M187 56h24"/>
  <path d="M98 170h-6" />
  <path d="M140 170h90" stroke-dasharray="7 6" stroke-width="2"/>
  <g transform="translate(262 148)"><rect x="-12" y="-4" width="24" height="34" rx="3" fill="#d1ff97"/><path d="M-15-4h30M-15 30h30M-8 4h16M-8 11h16M-8 18h16" stroke-width="2"/></g>
  <path d="M150 40l-8-12M160 36l-2-14M140 46l-12-6" stroke="#93a97a" stroke-width="2.4"/>
</svg>`;

const FLOURISH = `<svg class="flourish" viewBox="0 0 220 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 20c40-8 90-8 140 0 20 3 30 4 42 2"/><path d="M190 24c-6-6-12-12-6-16 4-3 8 1 8 5 0-4 4-8 8-5 6 4 0 10-10 16"/></svg>`;

const WAVE = `<svg class="wave" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26C120 66 250 -4 400 22V64H0Z" fill="#d1ff97"/><path d="M0 44C140 78 270 16 400 40V64H0Z" fill="#fbfbf6"/></svg>`;

/* ============================ Constantes ============================ */
const STATUTS = [
  { k: 'En réflexion tissus', short: 'Réflexion', cls: 'st-reflexion', p: 0, icon: 'bulb' },
  { k: 'Matériel dispo', short: 'Matériel prêt', cls: 'st-materiel', p: 25, icon: 'spool' },
  { k: 'En cours', short: 'En cours', cls: 'st-encours', p: 60, icon: 'scissors' },
  { k: 'Terminé', short: 'Terminé', cls: 'st-termine', p: 100, icon: 'check' },
  { k: 'Vendu', short: 'Vendu', cls: 'st-vendu', p: 100, icon: 'bag' },
  { k: 'Offert', short: 'Offert', cls: 'st-offert', p: 100, icon: 'gift' }
];
const ACTIFS = ['En réflexion tissus', 'Matériel dispo', 'En cours', 'Terminé'];
const st = k => STATUTS.find(s => s.k === k) || STATUTS[0];

/* ============================ Utilitaires ============================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' });
const eur = v => v == null || v === '' || isNaN(v) ? '—' : nf.format(Number(v));
const num = v => (v === '' || v == null) ? null : Number(String(v).replace(',', '.'));
const today = () => new Date().toLocaleDateString('sv-SE');
const fdate = d => d ? new Date(d + (d.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('fr-BE', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fdateShort = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'short' }) : '';
const daysUntil = d => d ? Math.round((new Date(d + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5) : null;
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uniq = arr => [...new Set(arr.filter(Boolean).map(s => s.trim()))].sort((a, b) => a.localeCompare(b, 'fr'));

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

const FABRIC_COLORS = [
  ['noir', '#3a3a3a'], ['bordeaux', '#7b2a3a'], ['rouge', '#c0453a'], ['rose', '#e9a3b6'], ['mauve', '#a98bc4'], ['violet', '#7a5aa6'],
  ['bleu roi', '#3550a8'], ['bleu clair', '#9fc3e6'], ['bleu jean', '#5b7aa6'], ['bleu', '#4a73b5'], ['vert', '#6f9a54'], ['ocre', '#c99a3a'],
  ['terra', '#c26a45'], ['orange', '#e48a3c'], ['jaune', '#e8c84a'], ['beige', '#d8c6a6'], ['brun', '#7a5536'], ['ecru', '#efe6d2'],
  ['gris', '#9a9a9a'], ['blanc', '#f4f4f0'], ['noel', '#b8323a'], ['leopard', '#c9964f']
];
function fabricColor(name) {
  const n = norm(name);
  for (const [k, c] of FABRIC_COLORS) if (n.includes(k)) return c;
  let h = 0; for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h} 45% 72%)`;
}
function textOn(bg) {
  if (bg.startsWith('hsl')) return '#1f2618';
  const r = parseInt(bg.slice(1, 3), 16), g = parseInt(bg.slice(3, 5), 16), b = parseInt(bg.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#1f2618' : '#fff';
}

/* ============================ État ============================ */
const S = {
  session: null,
  commandes: [], articles: [], depenses: [],
  loaded: false,
  photos: new Map(),          // path -> {url, exp}
  filter: { statut: 'actives', q: '' },
  finPeriod: 'annee',
  catQ: ''
};

async function loadAll() {
  const [c, a, d] = await Promise.all([
    sb.from('commandes').select('*').order('created_at', { ascending: false }),
    sb.from('articles').select('*').order('nom').order('taille', { nullsFirst: true }),
    sb.from('depenses').select('*').order('date_achat', { ascending: false })
  ]);
  for (const r of [c, a, d]) if (r.error) throw r.error;
  S.commandes = c.data; S.articles = a.data; S.depenses = d.data; S.loaded = true;
}

async function signedUrls(paths) {
  const now = Date.now();
  const need = uniq(paths).filter(p => !S.photos.has(p) || S.photos.get(p).exp < now + 60e3);
  if (need.length) {
    const { data } = await sb.storage.from('photos').createSignedUrls(need, 60 * 60 * 6);
    (data || []).forEach(x => x.signedUrl && S.photos.set(x.path, { url: x.signedUrl, exp: now + 6 * 3600e3 }));
  }
}
const photoUrl = p => p && S.photos.get(p)?.url;

async function hydratePhotos(root = document) {
  const imgs = $$('img[data-photo]', root);
  if (!imgs.length) return;
  await signedUrls(imgs.map(i => i.dataset.photo));
  imgs.forEach(i => { const u = photoUrl(i.dataset.photo); if (u) i.src = u; });
}

/* ============================ Image : compression ============================ */
async function compressImage(file, max = 1400) {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
  } catch { return file; }
}
async function uploadPhoto(cmdId, file, oldPath) {
  const blob = await compressImage(file);
  const path = `commandes/${cmdId}/${Date.now()}.jpg`;
  const { error } = await sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg', upsert: false });
  if (error) throw error;
  const { error: e2 } = await sb.from('commandes').update({ photo_path: path }).eq('id', cmdId);
  if (e2) throw e2;
  if (oldPath) sb.storage.from('photos').remove([oldPath]);
  const c = S.commandes.find(x => x.id === cmdId); if (c) c.photo_path = path;
  return path;
}

/* ============================ Composants ============================ */
function badge(statut) {
  const s = st(statut);
  return `<span class="badge ${s.cls}">${I[s.icon]}${esc(s.short)}</span>`;
}
function thumb(c, size = '') {
  if (c.photo_path) return `<div class="thumb ${size}"><img data-photo="${esc(c.photo_path)}" alt=""></div>`;
  const bg = fabricColor(c.tissu1 || c.article);
  return `<div class="thumb fabric ${size}" style="background-color:${bg};color:${textOn(bg)}">${esc((c.article || '?').trim()[0].toUpperCase())}</div>`;
}
function variantLabel(o) {
  return [o.version && `${o.version}`, o.taille && `T. ${o.taille}`, o.nb_tissus && `${o.nb_tissus} tissu${o.nb_tissus > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
}
function orderCard(c) {
  const s = st(c.statut);
  const d = daysUntil(c.delai);
  const due = c.delai && ACTIFS.includes(c.statut) ? `<span class="due ${d <= 7 ? 'soon' : ''}">${d < 0 ? 'En retard' : d === 0 ? "Aujourd'hui" : 'Pour le ' + fdateShort(c.delai)}</span>` : '';
  const sub = [c.cliente && `<b>${esc(c.cliente)}</b>`, esc([c.tissu1, c.tissu2].filter(Boolean).join(' + ') || variantLabel(c))].filter(Boolean).join(' · ');
  return `<a class="card order" href="#/commande/${c.id}">
    ${thumb(c)}
    <div class="main">
      <div class="title">${esc(c.article)}${c.taille ? ` <span class="muted">${esc(c.taille)}</span>` : ''}${c.quantite > 1 ? ` <span class="muted">×${c.quantite}</span>` : ''}</div>
      <div class="meta">${sub}</div>
      ${ACTIFS.includes(c.statut) ? `<div class="progress-row"><div class="progress"><i style="width:${Math.max(s.p, 4)}%"></i></div><small>${s.p}%</small></div>` : `<div class="meta">${c.date_vente ? fdate(c.date_vente) : ''}${c.prix_vente != null ? ' · ' + eur(c.prix_vente * (c.quantite || 1)) : ''}</div>`}
    </div>
    <div class="right">${badge(c.statut)}${due}</div>
  </a>`;
}
function nav(active) {
  const items = [['accueil', '#/', 'home', 'Accueil'], ['commandes', '#/commandes', 'list', 'Commandes'], ['catalogue', '#/catalogue', 'book', 'Catalogue'], ['finances', '#/finances', 'euro', 'Finances']];
  return `<nav class="nav">${items.map(([k, h, ic, l]) => `<a href="${h}" class="${k === active ? 'on' : ''}">${I[ic]}<span>${l}</span></a>`).join('')}</nav>`;
}
function pageHead(title, { back = false, right = '' } = {}) {
  return `<header class="page-head">
    ${back ? `<button class="icon-btn" data-act="back" aria-label="Retour">${I.back}</button>` : `<img class="mark" src="/icons/icon-192.png" alt="">`}
    <h1>${esc(title)}</h1>${right}
  </header>`;
}
const settingsBtn = `<button class="icon-btn" data-act="settings" aria-label="Paramètres">${I.gear}</button>`;

/* ============================ Vues ============================ */
function viewHome() {
  const actives = S.commandes.filter(c => ACTIFS.includes(c.statut))
    .sort((a, b) => (a.delai || '9999').localeCompare(b.delai || '9999') || ACTIFS.indexOf(b.statut) - ACTIFS.indexOf(a.statut) || b.created_at.localeCompare(a.created_at));
  const n = k => S.commandes.filter(c => c.statut === k).length;
  const late = actives.filter(c => c.delai && daysUntil(c.delai) <= 7 && c.statut !== 'Terminé').length;
  return `
  <section class="hero">
    <div class="hero-top">
      <img class="mark" src="/icons/icon-192.png" alt="Logo Laurelli Couture">
      <div class="brand"><div class="script">Laurelli</div><div class="sub">couture</div></div>
      ${settingsBtn}
    </div>
    ${WAVE}
  </section>
  <section class="welcome">
    <div><h2>Bienvenue&nbsp;!</h2>${FLOURISH}<p>${actives.length ? `${actives.length} pièce${actives.length > 1 ? 's' : ''} sur l'établi.` : 'Prête à créer votre prochaine pièce ?'}</p></div>
    ${ILLUS}
  </section>
  <div class="actions">
    <a class="action std" href="#/nouvelle/standard">${I.dress}<strong>Commande<br>standard</strong><span>Modèle parmi les créations</span></a>
    <a class="action spe" href="#/nouvelle/specifique">${I.scissors}<strong>Commande<br>spécifique</strong><span>Création sur mesure</span></a>
  </div>
  <div class="spacer"></div>
  <div class="strip">
    <span class="pill">${I.bulb.replace('<svg', '<svg width="16" height="16"')}<b>${n('En réflexion tissus')}</b> réflexion</span>
    <span class="pill"><b>${n('Matériel dispo')}</b> matériel prêt</span>
    <span class="pill"><b>${n('En cours')}</b> en cours</span>
    <span class="pill"><b>${n('Terminé')}</b> à livrer</span>
    ${late ? `<span class="pill alert"><b>${late}</b> délai ≤ 7 j</span>` : ''}
  </div>
  <div class="section-title">${I.clipboard}<span>Mes commandes en cours</span><span class="count">${actives.length}</span></div>
  <div class="list grid2">${actives.length ? actives.map(orderCard).join('') : `<div class="empty">${I.check}Aucune commande en cours.</div>`}</div>
  <a class="help-card" href="#/catalogue">${I.ruler}<div><b>Fiches de coupe</b><span>Toutes tes mesures de patron, modèle par modèle.</span></div></a>
  ${nav('accueil')}`;
}

function viewCommandes() {
  const { statut, q } = S.filter;
  const counts = { actives: S.commandes.filter(c => ACTIFS.includes(c.statut)).length, toutes: S.commandes.length };
  STATUTS.forEach(s => counts[s.k] = S.commandes.filter(c => c.statut === s.k).length);
  return `${pageHead('Commandes', { right: settingsBtn })}
  <div class="toolbar">
    <label class="search">${I.search}<input id="q" type="search" placeholder="Cliente, article, tissu…" value="${esc(q)}" autocomplete="off"></label>
    <div class="chips">
      ${[['actives', 'En cours'], ['toutes', 'Toutes'], ...STATUTS.map(s => [s.k, s.short])].map(([k, l]) =>
        `<button class="chip" data-act="filter" data-v="${esc(k)}" aria-pressed="${statut === k}">${esc(l)}<span class="n">${counts[k]}</span></button>`).join('')}
    </div>
  </div>
  <div id="cmd-list"></div>
  <button class="fab" data-act="new-order" aria-label="Nouvelle commande">${I.plus}</button>
  ${nav('commandes')}`;
}
function renderCmdList() {
  const { statut, q } = S.filter;
  let rows = S.commandes.filter(c => statut === 'toutes' ? true : statut === 'actives' ? ACTIFS.includes(c.statut) : c.statut === statut);
  if (q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    rows = rows.filter(c => { const h = norm([c.article, c.cliente, c.tissu1, c.tissu2, c.taille, c.version, c.note, c.cercle, c.id].join(' ')); return terms.every(t => h.includes(t)); });
  }
  const el = $('#cmd-list'); if (!el) return;
  if (!rows.length) { el.innerHTML = `<div class="empty">${I.search}Aucune commande trouvée.</div>`; return; }
  // regroupement par mois (date de vente ou création)
  const groups = new Map();
  for (const c of rows) {
    const key = ACTIFS.includes(c.statut) ? '' : (c.date_vente || c.created_at).slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(c);
  }
  el.innerHTML = [...groups].sort((a, b) => a[0] === '' ? -1 : b[0] === '' ? 1 : b[0].localeCompare(a[0])).map(([k, list]) =>
    `${k ? `<div class="group-h">${new Date(k + '-15').toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' })} · ${list.length}</div>` : '<div class="spacer" style="height:4px"></div>'}
     <div class="list grid2">${list.map(orderCard).join('')}</div>`).join('') + '<div class="spacer"></div>';
  hydratePhotos(el);
}

function cutRows(a) {
  const rows = [['Dimensions finies', a.dimensions], ['Tissu 1', a.tissu1], ['Tissu 2', a.tissu2], ['Doublure', a.doublure], ['Thermocollant', a.thermocollant], ['Accessoires', a.accessoires], ['Particularités', a.particularites], ['Logo', a.logo]]
    .filter(r => r[1]);
  if (!rows.length) return '<p class="muted" style="margin:0">Pas encore de mesures pour ce modèle.</p>';
  return `<table class="cut-table">${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(String(v).replace(/\s*\/\/\s*/g, '\n'))}</td></tr>`).join('')}</table>`;
}

function viewCommande(id) {
  const c = S.commandes.find(x => x.id === Number(id));
  if (!c) return `${pageHead('Commande', { back: true })}<div class="empty">Commande introuvable.</div>${nav('commandes')}`;
  const a = c.article_id && S.articles.find(x => x.id === c.article_id);
  const s = st(c.statut);
  const idx = ACTIFS.indexOf(c.statut);
  const total = c.prix_vente != null ? c.prix_vente * (c.quantite || 1) : null;
  const cost = (c.prix_revient ?? a?.prix_revient);
  return `
  <div class="detail-photo">
    ${c.photo_path ? `<img data-photo="${esc(c.photo_path)}" alt="Photo du tissu">` : `<div class="ph" style="background:${fabricColor(c.tissu1 || c.article)};color:${textOn(fabricColor(c.tissu1 || c.article))}"><div>${I.camera}<div>Ajoute une photo du tissu</div></div></div>`}
    <div class="top"><button class="icon-btn" data-act="back" aria-label="Retour">${I.back}</button><a class="icon-btn" href="#/modifier/${c.id}" aria-label="Modifier">${I.edit}</a></div>
    <label class="photo-btn">${I.camera}<span>${c.photo_path ? 'Changer' : 'Photo'}</span><input type="file" accept="image/*" hidden data-act="photo" data-id="${c.id}"></label>
  </div>
  <div class="detail-body">
    <div class="card detail-card">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div><h1>${esc(c.article)}</h1><div class="sub">Commande #${c.id} · ${c.type === 'specifique' ? 'Sur mesure' : 'Standard'}${variantLabel(c) ? ' · ' + esc(variantLabel(c)) : ''}</div></div>
        ${badge(c.statut)}
      </div>
      <div class="stepper">
        ${ACTIFS.map((k, i) => { const m = st(k); return `<button class="step ${c.statut === k ? 'cur' : (idx > i || !ACTIFS.includes(c.statut)) ? 'done' : ''}" data-act="set-status" data-v="${esc(k)}">${I[m.icon]}${esc(m.short)}</button>`; }).join('')}
      </div>
      <div class="end-steps">
        <button class="step ${c.statut === 'Vendu' ? 'cur' : ''}" data-act="set-status" data-v="Vendu">${I.bag} Vendu</button>
        <button class="step ${c.statut === 'Offert' ? 'cur' : ''}" data-act="set-status" data-v="Offert">${I.gift} Offert</button>
      </div>
      ${ACTIFS.includes(c.statut) ? `<div class="progress-row" style="margin-top:6px"><div class="progress"><i style="width:${Math.max(s.p, 4)}%"></i></div><small>${s.p}%</small></div>` : ''}
    </div>

    <div class="card block">
      <h3>${I.user} Cliente & détails</h3>
      <dl class="kv">
        <dt>Cliente</dt><dd>${esc(c.cliente || '—')}${c.cercle ? ` <span class="tag">${esc(c.cercle)}</span>` : ''}</dd>
        <dt>Tissu 1</dt><dd>${esc(c.tissu1 || '—')}</dd>
        ${c.tissu2 ? `<dt>Tissu 2</dt><dd>${esc(c.tissu2)}</dd>` : ''}
        <dt>Quantité</dt><dd>${c.quantite}</dd>
        <dt>Prix</dt><dd>${eur(c.prix_vente)}${c.quantite > 1 && total != null ? ` <span class="muted">· total ${eur(total)}</span>` : ''}</dd>
        ${cost != null ? `<dt>Coût matière</dt><dd>${eur(cost * (c.quantite || 1))}${total != null ? ` <span class="muted">· marge ${eur(total - cost * (c.quantite || 1))}</span>` : ''}</dd>` : ''}
        ${c.delai ? `<dt>Délai</dt><dd>${fdate(c.delai)}</dd>` : ''}
        ${c.date_vente ? `<dt>${c.statut === 'Offert' ? 'Offert le' : 'Vendu le'}</dt><dd>${fdate(c.date_vente)}</dd>` : ''}
        <dt>Créée le</dt><dd>${fdate(c.created_at.slice(0, 10))}</dd>
      </dl>
      ${c.note ? `<div class="note" style="margin-top:12px">${esc(c.note)}</div>` : ''}
    </div>

    ${a ? `<div class="card block"><h3>${I.ruler} Fiche de coupe · ${esc(a.nom)}${variantLabel(a) ? ' ' + esc(variantLabel(a)) : ''}</h3>${cutRows(a)}</div>` : ''}

    <div class="btn-row">
      <a class="btn soft" href="#/modifier/${c.id}">${I.edit} Modifier</a>
      <button class="btn ghost" data-act="dup" data-id="${c.id}">${I.copy} Dupliquer</button>
    </div>
    <div class="btn-row"><button class="btn danger" data-act="del-order" data-id="${c.id}">${I.trash} Supprimer</button></div>
  </div>
  ${nav('commandes')}`;
}

/* -------- Formulaire commande -------- */
function viewOrderForm(params) {
  const editing = params.id ? S.commandes.find(x => x.id === Number(params.id)) : null;
  const src = editing || (params.dup ? S.commandes.find(x => x.id === Number(params.dup)) : null);
  const preArt = params.article ? S.articles.find(a => a.id === Number(params.article)) : null;
  const c = src ? { ...src } : {
    type: params.type === 'specifique' ? 'specifique' : 'standard', quantite: 1, statut: 'En réflexion tissus'
  };
  if (params.dup) { delete c.id; c.statut = 'En réflexion tissus'; c.date_vente = null; c.photo_path = null; c.delai = null; }
  if (preArt) Object.assign(c, { type: 'standard', article_id: preArt.id, article: preArt.nom, version: preArt.version, taille: preArt.taille, nb_tissus: preArt.nb_tissus, prix_vente: preArt.prix_vente });
  FORM.c = c; FORM.editing = editing; FORM.photo = null;
  const clients = uniq(S.commandes.map(x => x.cliente));
  const cercles = uniq(['Ami', 'Famille', 'Moi', ...S.commandes.map(x => x.cercle)]);
  const tissus = uniq(S.commandes.flatMap(x => [x.tissu1, x.tissu2]));
  const title = editing ? `Commande #${editing.id}` : c.type === 'specifique' ? 'Sur mesure' : 'Nouvelle commande';
  return `${pageHead(title, { back: true })}
  <form class="form" id="order-form" autocomplete="off">
    <div class="seg" role="group">
      <button type="button" data-act="ftype" data-v="standard" aria-pressed="${c.type === 'standard'}">Standard</button>
      <button type="button" data-act="ftype" data-v="specifique" aria-pressed="${c.type === 'specifique'}">Sur mesure</button>
    </div>
    <div class="card fieldset" id="model-zone"></div>

    <div class="card fieldset">
      <h3>Cliente</h3>
      <div class="field"><label for="f-cliente">Nom</label><input id="f-cliente" name="cliente" list="dl-clients" value="${esc(c.cliente)}" placeholder="Ex. Emilie Bauwens"></div>
      <div class="row2">
        <div class="field"><label for="f-cercle">Cercle</label><input id="f-cercle" name="cercle" list="dl-cercles" value="${esc(c.cercle)}" placeholder="Ami, GSK…"></div>
        <div class="field"><label for="f-delai">Délai</label><input id="f-delai" name="delai" type="date" value="${esc(c.delai)}"></div>
      </div>
      <div class="field"><label for="f-note">Notes</label><textarea id="f-note" name="note" placeholder="Pour qui, détails, envies…">${esc(c.note)}</textarea></div>
    </div>

    <div class="card fieldset">
      <h3>Tissus</h3>
      <div class="field"><label for="f-t1">Tissu 1 (extérieur)</label><input id="f-t1" name="tissu1" list="dl-tissus" value="${esc(c.tissu1)}" placeholder="Ex. Velours côtelé ocre"></div>
      <div class="field"><label for="f-t2">Tissu 2 (motif / intérieur)</label><input id="f-t2" name="tissu2" list="dl-tissus" value="${esc(c.tissu2)}" placeholder="Ex. Fleurs ocre"></div>
      <div class="field"><label>Photo du tissu</label>
        <label class="btn ghost" style="justify-content:flex-start">${I.camera}<span id="photo-label">${c.photo_path ? 'Remplacer la photo' : 'Prendre / choisir une photo'}</span><input type="file" accept="image/*" hidden id="f-photo"></label>
      </div>
    </div>

    <div class="card fieldset">
      <h3>Prix & statut</h3>
      <div class="row3">
        <div class="field"><label for="f-qte">Quantité</label><input id="f-qte" name="quantite" type="number" min="1" step="1" inputmode="numeric" value="${esc(c.quantite ?? 1)}"></div>
        <div class="field"><label for="f-prix">Prix / pièce</label><input id="f-prix" name="prix_vente" inputmode="decimal" value="${esc(c.prix_vente ?? '')}" placeholder="€"></div>
        <div class="field"><label for="f-dv">Vendu le</label><input id="f-dv" name="date_vente" type="date" value="${esc(c.date_vente)}"></div>
      </div>
      <div class="field"><label>Statut</label>
        <div class="status-pick">${STATUTS.map(s => `<button type="button" class="badge ${s.cls}" data-act="fstatus" data-v="${esc(s.k)}" aria-pressed="${c.statut === s.k}">${I[s.icon]}${esc(s.short)}</button>`).join('')}</div>
      </div>
    </div>
    <datalist id="dl-clients">${clients.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    <datalist id="dl-cercles">${cercles.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    <datalist id="dl-tissus">${tissus.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-order">${editing ? 'Enregistrer' : 'Créer la commande'}</button></div>
  ${nav('commandes')}`;
}
const FORM = { c: null, editing: null, photo: null, modelName: null };

function renderModelZone() {
  const c = FORM.c, z = $('#model-zone'); if (!z) return;
  if (c.type === 'specifique') {
    z.innerHTML = `<h3>Création sur mesure</h3>
      <div class="field"><label for="f-art">Article</label><input id="f-art" name="article" value="${esc(c.article)}" placeholder="Ex. Etui à casque" list="dl-arts"></div>
      <div class="row2">
        <div class="field"><label for="f-ver">Version / variante</label><input id="f-ver" name="version" value="${esc(c.version)}"></div>
        <div class="field"><label for="f-taille">Taille</label><input id="f-taille" name="taille" value="${esc(c.taille)}"></div>
      </div>
      <datalist id="dl-arts">${uniq([...S.articles.map(a => a.nom), ...S.commandes.map(x => x.article)]).map(v => `<option value="${esc(v)}">`).join('')}</datalist>`;
    return;
  }
  const names = uniq(S.articles.map(a => a.nom));
  const cur = c.article_id && S.articles.find(a => a.id === c.article_id);
  const name = FORM.modelName ?? cur?.nom ?? '';
  const variants = S.articles.filter(a => a.nom === name);
  z.innerHTML = `<h3>Modèle du catalogue</h3>
    <div class="field"><label for="f-model">Modèle</label>
      <select id="f-model"><option value="">— Choisir un modèle —</option>${names.map(n => `<option ${n === name ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>
    ${variants.length ? `<div class="field"><label>Variante</label><div class="model-pick">${variants.map(v => `
      <button type="button" class="model-opt" data-act="fvariant" data-id="${v.id}" aria-pressed="${c.article_id === v.id}">
        <span><b>${esc(variantLabel(v) || 'Modèle unique')}</b>${v.dimensions ? `<br><small>${esc(v.dimensions)}</small>` : ''}</span><b>${eur(v.prix_vente)}</b></button>`).join('')}</div></div>` : ''}
    ${cur ? `<div class="hint">Sélectionné : <b>${esc(cur.nom)}</b> ${esc(variantLabel(cur))}</div>` : ''}`;
  if (variants.length === 1 && c.article_id !== variants[0].id) pickVariant(variants[0].id);
}
function pickVariant(id) {
  const a = S.articles.find(x => x.id === id); const c = FORM.c;
  Object.assign(c, { article_id: a.id, article: a.nom, version: a.version, taille: a.taille, nb_tissus: a.nb_tissus });
  const prix = $('#f-prix'); if (prix && (!prix.value || FORM._autoPrice)) { prix.value = a.prix_vente ?? ''; FORM._autoPrice = true; }
  renderModelZone();
}
function readOrderForm() {
  const f = $('#order-form'); const c = FORM.c; const g = n => f.elements[n]?.value?.trim() || null;
  const out = {
    type: c.type, statut: c.statut,
    cliente: g('cliente'), cercle: g('cercle'), delai: g('delai'), note: g('note'),
    tissu1: g('tissu1'), tissu2: g('tissu2'),
    quantite: Math.max(1, parseInt(g('quantite') || '1', 10)), prix_vente: num(g('prix_vente')), date_vente: g('date_vente')
  };
  if (c.type === 'specifique') {
    Object.assign(out, { article_id: null, article: g('article'), version: g('version'), taille: g('taille'), nb_tissus: c.nb_tissus ?? null });
  } else {
    Object.assign(out, { article_id: c.article_id ?? null, article: c.article, version: c.version ?? null, taille: c.taille ?? null, nb_tissus: c.nb_tissus ?? null });
  }
  if (['Vendu', 'Offert'].includes(out.statut) && !out.date_vente) out.date_vente = today();
  return out;
}
async function saveOrder(btn) {
  const data = readOrderForm();
  if (!data.article) { toast(FORM.c.type === 'standard' ? 'Choisis un modèle du catalogue' : "Indique l'article"); return; }
  btn.disabled = true;
  try {
    let id;
    if (FORM.editing) {
      const { error } = await sb.from('commandes').update(data).eq('id', FORM.editing.id); if (error) throw error;
      id = FORM.editing.id; Object.assign(S.commandes.find(x => x.id === id), data);
    } else {
      const { data: row, error } = await sb.from('commandes').insert(data).select().single(); if (error) throw error;
      id = row.id; S.commandes.unshift(row);
    }
    if (FORM.photo) { toast('Envoi de la photo…'); await uploadPhoto(id, FORM.photo, FORM.editing?.photo_path); }
    toast(FORM.editing ? 'Commande enregistrée' : `Commande #${id} créée`);
    location.replace(`#/commande/${id}`);
  } catch (e) { console.error(e); toast('Erreur : ' + (e.message || 'enregistrement impossible')); btn.disabled = false; }
}

/* -------- Catalogue -------- */
function viewCatalogue() {
  return `${pageHead('Catalogue', { right: settingsBtn })}
  <div class="toolbar"><label class="search">${I.search}<input id="cq" type="search" placeholder="Chercher un modèle…" value="${esc(S.catQ)}"></label></div>
  <div id="cat-list" class="list grid2"></div>
  <div class="spacer"></div>
  <a class="fab" href="#/article-edit/new" aria-label="Nouveau modèle">${I.plus}</a>
  ${nav('catalogue')}`;
}
function renderCatList() {
  const el = $('#cat-list'); if (!el) return;
  const q = norm(S.catQ);
  const groups = new Map();
  for (const a of S.articles) { if (q && !norm(a.nom).includes(q)) continue; if (!groups.has(a.nom)) groups.set(a.nom, []); groups.get(a.nom).push(a); }
  const sold = name => S.commandes.filter(c => c.article === name && ['Vendu', 'Offert'].includes(c.statut)).reduce((s, c) => s + (c.quantite || 1), 0);
  if (!groups.size) { el.innerHTML = `<div class="empty">Aucun modèle.</div>`; return; }
  el.innerHTML = [...groups].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([name, vars]) => {
    const prices = vars.map(v => v.prix_vente).filter(v => v != null);
    const min = Math.min(...prices), max = Math.max(...prices);
    const n = sold(name);
    return `<div class="card model-card">
      <div class="top"><span class="name">${esc(name)}</span><span class="price">${prices.length ? (min === max ? eur(min) : `${eur(min)} – ${eur(max)}`) : '—'}</span></div>
      <div class="muted" style="font-size:13px">${vars.length} variante${vars.length > 1 ? 's' : ''}${n ? ` · ${n} vendu${n > 1 ? 's' : ''}` : ''}</div>
      <div class="vars">${vars.map(v => `<a class="tag ${v.tissu1 ? 'green' : ''}" href="#/article/${v.id}">${esc(variantLabel(v) || 'Voir la fiche')}</a>`).join('')}</div>
    </div>`;
  }).join('');
}
function viewArticle(id) {
  const a = S.articles.find(x => x.id === Number(id));
  if (!a) return `${pageHead('Modèle', { back: true })}<div class="empty">Modèle introuvable.</div>${nav('catalogue')}`;
  const marge = a.prix_vente != null && a.prix_revient != null ? a.prix_vente - a.prix_revient : null;
  const cmds = S.commandes.filter(c => c.article_id === a.id);
  return `${pageHead(a.nom, { back: true, right: `<a class="icon-btn" href="#/article-edit/${a.id}" aria-label="Modifier">${I.edit}</a>` })}
  <div class="form">
    <div class="card detail-card">
      <div class="sub" style="margin:0 0 10px">${esc(variantLabel(a) || 'Modèle unique')}</div>
      <div class="kpis" style="padding:0;grid-template-columns:repeat(3,1fr)">
        <div><div class="kpi-l muted" style="font-size:12px;font-weight:800">PRIX</div><div style="font-size:22px;font-weight:800">${eur(a.prix_vente)}</div></div>
        <div><div class="muted" style="font-size:12px;font-weight:800">COÛT</div><div style="font-size:22px;font-weight:800">${eur(a.prix_revient)}</div></div>
        <div><div class="muted" style="font-size:12px;font-weight:800">MARGE</div><div style="font-size:22px;font-weight:800;color:var(--olive-600)">${eur(marge)}</div></div>
      </div>
    </div>
    <div class="card block" style="margin:0"><h3>${I.ruler} Fiche de coupe</h3>${cutRows(a)}</div>
    <a class="btn primary" href="#/nouvelle/standard?article=${a.id}">${I.plus} Nouvelle commande de ce modèle</a>
    ${cmds.length ? `<div class="group-h" style="margin:8px 4px 0">Commandes de ce modèle · ${cmds.length}</div><div class="list" style="padding:0">${cmds.map(orderCard).join('')}</div>` : ''}
    <button class="btn danger" data-act="del-article" data-id="${a.id}">${I.trash} Supprimer ce modèle</button>
  </div>
  ${nav('catalogue')}`;
}
const ART_FIELDS = [
  ['nom', 'Nom du modèle', 'text'], ['version', 'Version', 'text'], ['taille', 'Taille', 'text'], ['nb_tissus', 'Nb de tissus', 'num'],
  ['prix_vente', 'Prix de vente (€)', 'dec'], ['prix_revient', 'Prix de revient (€)', 'dec'], ['dimensions', 'Dimensions finies', 'text'],
  ['tissu1', 'Tissu 1 (coupe)', 'area'], ['tissu2', 'Tissu 2 (coupe)', 'area'], ['doublure', 'Doublure', 'area'], ['thermocollant', 'Thermocollant', 'area'],
  ['accessoires', 'Accessoires', 'area'], ['particularites', 'Particularités', 'area'], ['logo', 'Logo', 'text']
];
function viewArticleEdit(id) {
  const a = id === 'new' ? {} : S.articles.find(x => x.id === Number(id)) || {};
  const f = ([k, l, t]) => `<div class="field"><label for="a-${k}">${l}</label>${t === 'area'
    ? `<textarea id="a-${k}" name="${k}" style="min-height:60px">${esc(a[k])}</textarea>`
    : `<input id="a-${k}" name="${k}" ${t !== 'text' ? 'inputmode="decimal"' : ''} value="${esc(a[k])}">`}</div>`;
  const [nom, ver, tai, nb, pv, pr, dim, ...cut] = ART_FIELDS;
  return `${pageHead(a.id ? 'Modifier le modèle' : 'Nouveau modèle', { back: true })}
  <form class="form" id="art-form" data-id="${a.id || ''}" autocomplete="off">
    <div class="card fieldset">${f(nom)}<div class="row3">${f(ver)}${f(tai)}${f(nb)}</div><div class="row2">${f(pv)}${f(pr)}</div>${f(dim)}</div>
    <div class="card fieldset"><h3>Fiche de coupe</h3><div class="hint">Astuce : sépare plusieurs pièces avec « // », elles s'afficheront sur des lignes séparées.</div>${cut.map(f).join('')}</div>
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-article">Enregistrer</button></div>
  ${nav('catalogue')}`;
}
async function saveArticle(btn) {
  const fm = $('#art-form'); const id = fm.dataset.id ? Number(fm.dataset.id) : null;
  const d = {};
  for (const [k, , t] of ART_FIELDS) { const v = fm.elements[k].value.trim(); d[k] = v === '' ? null : t === 'num' ? parseInt(v, 10) : t === 'dec' ? num(v) : v; }
  if (!d.nom) { toast('Donne un nom au modèle'); return; }
  btn.disabled = true;
  const q = id ? sb.from('articles').update(d).eq('id', id).select().single() : sb.from('articles').insert(d).select().single();
  const { data, error } = await q;
  if (error) { toast('Erreur : ' + error.message); btn.disabled = false; return; }
  if (id) Object.assign(S.articles.find(x => x.id === id), data); else S.articles.push(data);
  S.articles.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  toast('Modèle enregistré'); location.replace(`#/article/${data.id}`);
}

/* -------- Finances -------- */
function inPeriod(d) {
  if (!d) return false;
  const p = S.finPeriod, t = today();
  if (p === 'tout') return true;
  if (p === 'annee') return d.slice(0, 4) === t.slice(0, 4);
  if (p === 'mois') return d.slice(0, 7) === t.slice(0, 7);
  return true;
}
function viewFinances() {
  const art = id => S.articles.find(a => a.id === id);
  const vendues = S.commandes.filter(c => c.statut === 'Vendu' && inPeriod(c.date_vente));
  const offertes = S.commandes.filter(c => c.statut === 'Offert' && inPeriod(c.date_vente));
  const ca = vendues.reduce((s, c) => s + (c.prix_vente || 0) * (c.quantite || 1), 0);
  const pieces = vendues.reduce((s, c) => s + (c.quantite || 1), 0);
  const cout = [...vendues, ...offertes].reduce((s, c) => s + ((c.prix_revient ?? art(c.article_id)?.prix_revient) || 0) * (c.quantite || 1), 0);
  const deps = S.depenses.filter(d => inPeriod(d.date_achat));
  const totDep = deps.reduce((s, d) => s + (Number(d.prix_total) || 0), 0);
  const aVenir = S.commandes.filter(c => ACTIFS.includes(c.statut)).reduce((s, c) => s + (c.prix_vente || 0) * (c.quantite || 1), 0);
  const byArt = new Map(); vendues.forEach(c => byArt.set(c.article, (byArt.get(c.article) || 0) + (c.prix_vente || 0) * (c.quantite || 1)));
  const top = [...byArt].sort((a, b) => b[1] - a[1]).slice(0, 6); const maxA = top[0]?.[1] || 1;
  const byCercle = new Map(); vendues.forEach(c => byCercle.set(c.cercle || '—', (byCercle.get(c.cercle || '—') || 0) + (c.prix_vente || 0) * (c.quantite || 1)));
  const cercles = [...byCercle].sort((a, b) => b[1] - a[1]); const maxC = cercles[0]?.[1] || 1;
  const label = { mois: 'ce mois-ci', annee: 'cette année', tout: 'depuis le début' }[S.finPeriod];
  return `${pageHead('Finances', { right: settingsBtn })}
  <div class="toolbar" style="top:calc(72px + var(--safe-t))"><div class="chips" style="padding-top:0">
    ${[['mois', 'Ce mois'], ['annee', 'Cette année'], ['tout', 'Tout']].map(([k, l]) => `<button class="chip" data-act="period" data-v="${k}" aria-pressed="${S.finPeriod === k}">${l}</button>`).join('')}
  </div></div>
  <div class="kpis">
    <div class="card kpi big"><div class="l">Bénéfice ${label}</div><div class="v">${eur(ca - totDep)}</div><div class="s">Ventes ${eur(ca)} − dépenses ${eur(totDep)}</div></div>
    <div class="card kpi"><div class="l">Ventes</div><div class="v">${eur(ca)}</div><div class="s">${pieces} pièce${pieces > 1 ? 's' : ''} vendue${pieces > 1 ? 's' : ''}</div></div>
    <div class="card kpi"><div class="l">Dépenses</div><div class="v">${eur(totDep)}</div><div class="s">${deps.length} achat${deps.length > 1 ? 's' : ''}</div></div>
    <div class="card kpi"><div class="l">Coût matière</div><div class="v">${eur(cout)}</div><div class="s">estimé (fiches modèles)</div></div>
    <div class="card kpi"><div class="l">En commande</div><div class="v">${eur(aVenir)}</div><div class="s">à encaisser</div></div>
  </div>
  ${top.length ? `<div class="section-title">${I.bag}<span>Ventes par article</span></div>
  <div class="card block" style="margin:0 16px"><div class="bars">${top.map(([k, v]) => `<div class="bar-row"><span>${esc(k)}</span><div class="b"><i style="width:${v / maxA * 100}%"></i></div><span>${eur(v)}</span></div>`).join('')}</div></div>` : ''}
  ${cercles.length ? `<div class="section-title">${I.user}<span>Ventes par cercle</span></div>
  <div class="card block" style="margin:0 16px"><div class="bars">${cercles.map(([k, v]) => `<div class="bar-row"><span>${esc(k)}</span><div class="b"><i style="width:${v / maxC * 100}%;background:var(--olive-600)"></i></div><span>${eur(v)}</span></div>`).join('')}</div></div>` : ''}
  <div class="section-title">${I.cart}<span>Dépenses</span><span class="count">${deps.length}</span></div>
  ${deps.length ? `<div class="list-wrap"><div class="list tight">${deps.map(d => `<a class="exp" href="#/depense/${d.id}"><span class="a">${esc(d.article)}</span><span class="p">${eur(d.prix_total)}</span><span class="m">${fdate(d.date_achat)} · ${esc(d.fournisseur || '')}${Number(d.quantite) !== 1 ? ` · ${Number(d.quantite)} × ${eur(d.prix_unitaire)}` : ''}</span></a>`).join('')}</div></div>` : `<div class="empty">Aucune dépense ${label}.</div>`}
  <div class="spacer"></div><div class="spacer"></div>
  <a class="fab" href="#/depense/new" aria-label="Nouvelle dépense">${I.plus}</a>
  ${nav('finances')}`;
}
function viewDepense(id) {
  const d = id === 'new' ? { date_achat: today(), quantite: 1 } : S.depenses.find(x => x.id === Number(id));
  if (!d) return `${pageHead('Dépense', { back: true })}<div class="empty">Dépense introuvable.</div>${nav('finances')}`;
  const fournisseurs = uniq(S.depenses.map(x => x.fournisseur));
  return `${pageHead(d.id ? 'Dépense' : 'Nouvelle dépense', { back: true })}
  <form class="form" id="dep-form" data-id="${d.id || ''}" autocomplete="off">
    <div class="card fieldset">
      <div class="field"><label for="d-article">Article acheté</label><input id="d-article" name="article" value="${esc(d.article)}" placeholder="Ex. Velours côtelé ocre 1 m"></div>
      <div class="row2">
        <div class="field"><label for="d-date">Date d'achat</label><input id="d-date" type="date" name="date_achat" value="${esc(d.date_achat)}"></div>
        <div class="field"><label for="d-four">Fournisseur</label><input id="d-four" name="fournisseur" list="dl-four" value="${esc(d.fournisseur)}"></div>
      </div>
      <div class="row3">
        <div class="field"><label for="d-q">Quantité</label><input id="d-q" name="quantite" inputmode="decimal" value="${esc(d.quantite != null ? Number(d.quantite) : '')}"></div>
        <div class="field"><label for="d-pu">Prix unitaire</label><input id="d-pu" name="prix_unitaire" inputmode="decimal" value="${esc(d.prix_unitaire != null ? Number(d.prix_unitaire) : '')}"></div>
        <div class="field"><label for="d-pt">Total TTC</label><input id="d-pt" name="prix_total" inputmode="decimal" value="${esc(d.prix_total != null ? Number(d.prix_total) : '')}"></div>
      </div>
      <div class="field"><label for="d-ref">Référence</label><input id="d-ref" name="ref" value="${esc(d.ref)}"></div>
    </div>
    <datalist id="dl-four">${fournisseurs.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    ${d.id ? `<button type="button" class="btn danger" data-act="del-dep" data-id="${d.id}">${I.trash} Supprimer</button>` : ''}
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-dep">Enregistrer</button></div>
  ${nav('finances')}`;
}
async function saveDepense(btn) {
  const fm = $('#dep-form'); const id = fm.dataset.id ? Number(fm.dataset.id) : null; const g = n => fm.elements[n].value.trim();
  const d = { article: g('article'), date_achat: g('date_achat') || today(), fournisseur: g('fournisseur') || null, ref: g('ref') || null,
    quantite: num(g('quantite')) ?? 1, prix_unitaire: num(g('prix_unitaire')), prix_total: num(g('prix_total')) };
  if (d.prix_total == null && d.prix_unitaire != null) d.prix_total = Math.round(d.quantite * d.prix_unitaire * 100) / 100;
  if (!d.article) { toast("Indique l'article acheté"); return; }
  if (d.prix_total == null) { toast('Indique un prix'); return; }
  btn.disabled = true;
  const { data, error } = id ? await sb.from('depenses').update(d).eq('id', id).select().single() : await sb.from('depenses').insert(d).select().single();
  if (error) { toast('Erreur : ' + error.message); btn.disabled = false; return; }
  if (id) Object.assign(S.depenses.find(x => x.id === id), data); else S.depenses.unshift(data);
  S.depenses.sort((a, b) => b.date_achat.localeCompare(a.date_achat));
  toast('Dépense enregistrée'); location.replace('#/finances');
}

/* ============================ Modales ============================ */
function modal(html) {
  const bg = document.createElement('div'); bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal">${html}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg) bg.remove(); });
  document.body.appendChild(bg); return bg;
}
function confirmBox(text, okLabel = 'Supprimer') {
  return new Promise(res => {
    const m = modal(`<h2>${esc(text)}</h2><p class="muted" style="margin-top:-4px">Cette action est définitive.</p>
      <div class="btn-row"><button class="btn ghost" data-r="0">Annuler</button><button class="btn danger" data-r="1">${esc(okLabel)}</button></div>`);
    m.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { m.remove(); res(b.dataset.r === '1'); } else if (e.target === m) res(false); });
  });
}
function openSettings() {
  const m = modal(`<h2>Paramètres</h2>
    <div class="card" style="overflow:hidden">
      <button class="menu-item" data-m="refresh">${I.refresh} Actualiser les données</button>
      <button class="menu-item" data-m="csv-c">${I.download} Exporter les commandes (Excel)</button>
      <button class="menu-item" data-m="csv-d">${I.download} Exporter les dépenses (Excel)</button>
      <button class="menu-item" data-m="csv-a">${I.download} Exporter le catalogue (Excel)</button>
      <button class="menu-item" data-m="logout">${I.logout} Se déconnecter</button>
    </div>
    <p class="hint" style="margin:14px 4px 0">Connectée : ${esc(S.session?.user?.email)}</p>`);
  m.addEventListener('click', async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; m.remove();
    const k = b.dataset.m;
    if (k === 'refresh') { await loadAll(); route(); toast('Données à jour'); }
    if (k === 'csv-c') exportCsv('commandes', S.commandes, ['id', 'type', 'article', 'version', 'taille', 'quantite', 'nb_tissus', 'tissu1', 'tissu2', 'delai', 'statut', 'cliente', 'note', 'cercle', 'prix_vente', 'date_vente', 'created_at']);
    if (k === 'csv-d') exportCsv('depenses', S.depenses, ['date_achat', 'fournisseur', 'ref', 'article', 'quantite', 'prix_unitaire', 'prix_total']);
    if (k === 'csv-a') exportCsv('catalogue', S.articles, ART_FIELDS.map(f => f[0]));
    if (k === 'logout') { await sb.auth.signOut(); }
  });
}
function exportCsv(name, rows, cols) {
  const cell = v => { if (v == null) return ''; if (typeof v === 'number') return String(v).replace('.', ','); const s = String(v); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const csv = '﻿' + [cols.join(';'), ...rows.map(r => cols.map(c => cell(r[c])).join(';'))].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `laurelli-${name}-${today()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ============================ Connexion ============================ */
async function viewLogin(mode) {
  let ownerExists = true;
  try { const { data } = await sb.rpc('owner_exists'); ownerExists = !!data; } catch { }
  const signup = mode === 'signup' || !ownerExists;
  $('#app').innerHTML = `<div class="login">
    <div class="top"><img src="/icons/icon-192.png" alt=""><div class="script">Laurelli</div><div class="sub">couture</div></div>
    <form class="sheet" id="login-form">
      <h2>${signup ? 'Créer ton accès' : 'Bon retour !'}</h2>
      ${signup ? '<div class="msg">Première ouverture : crée ton compte. Tu seras la seule personne à pouvoir accéder aux données.</div>' : ''}
      <div id="login-msg"></div>
      <div class="field"><label for="l-email">E-mail</label><input id="l-email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="l-pw">Mot de passe</label><input id="l-pw" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" minlength="8" required></div>
      <button class="btn primary" type="submit">${signup ? 'Créer mon compte' : 'Se connecter'}</button>
      ${!signup ? '<button type="button" class="link-btn" id="forgot">Mot de passe oublié ?</button>' : ''}
    </form></div>`;
  const msg = (t, err) => $('#login-msg').innerHTML = `<div class="msg ${err ? 'err' : ''}">${esc(t)}</div>`;
  $('#forgot')?.addEventListener('click', async () => {
    const email = $('#l-email').value.trim(); if (!email) return msg('Indique ton e-mail ci-dessus.', true);
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
    error ? msg(error.message, true) : msg('Un e-mail de réinitialisation t\'a été envoyé.');
  });
  $('#login-form').addEventListener('submit', async e => {
    e.preventDefault();
    const email = $('#l-email').value.trim(), password = $('#l-pw').value;
    const btn = e.submitter; btn.disabled = true;
    if (signup) {
      const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin } });
      btn.disabled = false;
      if (error) return msg(error.message, true);
      if (!data.session) return msg("Compte créé ! Ouvre l'e-mail de confirmation et clique sur le lien, puis reviens ici pour te connecter.");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      btn.disabled = false;
      if (error) return msg(error.message === 'Invalid login credentials' ? 'E-mail ou mot de passe incorrect.' : error.message === 'Email not confirmed' ? "Confirme d'abord ton adresse via l'e-mail reçu." : error.message, true);
    }
  });
}

/* ============================ Routeur ============================ */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, qs] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, params: Object.fromEntries(new URLSearchParams(qs || '')) };
}
function route() {
  if (!S.session || !S.loaded) return;
  const { parts, params } = parseHash();
  const [p0, p1] = parts;
  const app = $('#app');
  let html;
  switch (p0) {
    case undefined: html = viewHome(); break;
    case 'commandes': html = viewCommandes(); break;
    case 'commande': html = viewCommande(p1); break;
    case 'nouvelle': html = viewOrderForm({ ...params, type: p1 }); break;
    case 'modifier': html = viewOrderForm({ id: p1 }); break;
    case 'dupliquer': html = viewOrderForm({ dup: p1 }); break;
    case 'catalogue': html = viewCatalogue(); break;
    case 'article': html = viewArticle(p1); break;
    case 'article-edit': html = viewArticleEdit(p1); break;
    case 'finances': html = viewFinances(); break;
    case 'depense': html = viewDepense(p1); break;
    default: html = viewHome();
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);
  if (p0 === 'commandes') renderCmdList();
  if (p0 === 'catalogue') renderCatList();
  if (p0 === 'nouvelle' || p0 === 'modifier' || p0 === 'dupliquer') { FORM.modelName = null; FORM._autoPrice = !FORM.editing; renderModelZone(); }
  hydratePhotos(app);
}

/* ============================ Événements ============================ */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const act = t.dataset.act;
  if (t.tagName === 'INPUT') return;
  switch (act) {
    case 'back': history.length > 1 ? history.back() : (location.hash = '#/'); break;
    case 'settings': openSettings(); break;
    case 'new-order': location.hash = '#/nouvelle/standard'; break;
    case 'filter': S.filter.statut = t.dataset.v; $$('.chip[data-act=filter]').forEach(c => c.setAttribute('aria-pressed', c === t)); renderCmdList(); break;
    case 'period': S.finPeriod = t.dataset.v; route(); break;
    case 'ftype':
      FORM.c.type = t.dataset.v; $$('[data-act=ftype]').forEach(b => b.setAttribute('aria-pressed', b === t));
      if (FORM.c.type === 'specifique') { FORM.c.article_id = null; } renderModelZone(); break;
    case 'fvariant': pickVariant(Number(t.dataset.id)); break;
    case 'fstatus': {
      FORM.c.statut = t.dataset.v; $$('[data-act=fstatus]').forEach(b => b.setAttribute('aria-pressed', b === t));
      const dv = $('#f-dv'); if (['Vendu', 'Offert'].includes(t.dataset.v) && dv && !dv.value) dv.value = today();
      break;
    }
    case 'save-order': saveOrder(t); break;
    case 'save-article': saveArticle(t); break;
    case 'save-dep': saveDepense(t); break;
    case 'set-status': {
      const id = Number(parseHash().parts[1]); const c = S.commandes.find(x => x.id === id); const v = t.dataset.v;
      if (!c || c.statut === v) return;
      const upd = { statut: v }; if (['Vendu', 'Offert'].includes(v) && !c.date_vente) upd.date_vente = today();
      const { error } = await sb.from('commandes').update(upd).eq('id', id);
      if (error) return toast('Erreur : ' + error.message);
      Object.assign(c, upd); route(); toast(`Statut : ${st(v).short}`); break;
    }
    case 'dup': location.hash = `#/dupliquer/${t.dataset.id}`; break;
    case 'del-order': {
      const id = Number(t.dataset.id); if (!await confirmBox(`Supprimer la commande #${id} ?`)) return;
      const c = S.commandes.find(x => x.id === id);
      const { error } = await sb.from('commandes').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      if (c?.photo_path) sb.storage.from('photos').remove([c.photo_path]);
      S.commandes = S.commandes.filter(x => x.id !== id); toast('Commande supprimée'); location.replace('#/commandes'); break;
    }
    case 'del-article': {
      const id = Number(t.dataset.id); if (!await confirmBox('Supprimer ce modèle du catalogue ?')) return;
      const { error } = await sb.from('articles').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      S.articles = S.articles.filter(x => x.id !== id); S.commandes.forEach(c => { if (c.article_id === id) c.article_id = null; });
      toast('Modèle supprimé'); location.replace('#/catalogue'); break;
    }
    case 'del-dep': {
      const id = Number(t.dataset.id); if (!await confirmBox('Supprimer cette dépense ?')) return;
      const { error } = await sb.from('depenses').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      S.depenses = S.depenses.filter(x => x.id !== id); toast('Dépense supprimée'); location.replace('#/finances'); break;
    }
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'f-model') { FORM.modelName = t.value; FORM.c.article_id = null; renderModelZone(); }
  if (t.id === 'f-photo' && t.files[0]) { FORM.photo = t.files[0]; $('#photo-label').textContent = '✓ ' + t.files[0].name.slice(0, 28); }
  if (t.dataset.act === 'photo' && t.files[0]) {
    const id = Number(t.dataset.id); const c = S.commandes.find(x => x.id === id);
    toast('Envoi de la photo…');
    try { await uploadPhoto(id, t.files[0], c.photo_path); toast('Photo enregistrée'); route(); }
    catch (err) { toast('Erreur photo : ' + err.message); }
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { S.filter.q = t.value; clearTimeout(t._d); t._d = setTimeout(renderCmdList, 120); }
  if (t.id === 'cq') { S.catQ = t.value; renderCatList(); }
  if (t.id === 'f-prix') FORM._autoPrice = false;
  if (t.id === 'd-q' || t.id === 'd-pu') {
    const q = num($('#d-q').value), pu = num($('#d-pu').value);
    if (q != null && pu != null) $('#d-pt').value = Math.round(q * pu * 100) / 100;
  }
});
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && S.session && S.loaded && !/nouvelle|modifier|dupliquer|edit|depense/.test(location.hash)) {
    try { await loadAll(); route(); } catch { }
  }
});

/* ============================ Démarrage ============================ */
async function enter(session) {
  S.session = session;
  const { data: ok, error } = await sb.rpc('claim_owner');
  if (error || !ok) {
    $('#app').innerHTML = `<div class="login"><div class="top"><img src="/icons/icon-192.png" alt=""><div class="script">Laurelli</div></div>
      <div class="sheet"><h2>Accès réservé</h2><div class="msg err">Ce compte (${esc(session.user.email)}) n'a pas accès à cette application.</div>
      <button class="btn ghost" id="lo">Se déconnecter</button></div></div>`;
    $('#lo').onclick = () => sb.auth.signOut();
    return;
  }
  try { await loadAll(); } catch (e) { toast('Erreur de chargement : ' + e.message); return; }
  route();
}
let booted = false;
sb.auth.onAuthStateChange((event, session) => {
  if (event === 'PASSWORD_RECOVERY') { askNewPassword(); return; }
  if (event === 'SIGNED_OUT') { S.session = null; S.loaded = false; viewLogin(); return; }
  if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session) {
    if (S.session?.user?.id === session.user.id && S.loaded) { S.session = session; return; }
    setTimeout(() => enter(session), 0);
  } else if (event === 'INITIAL_SESSION' && !session) viewLogin();
  booted = true;
});
function askNewPassword() {
  const m = modal(`<h2>Nouveau mot de passe</h2><form id="np" class="form" style="padding:0">
    <div class="field"><label for="np1">Mot de passe (8 caractères min.)</label><input id="np1" type="password" minlength="8" autocomplete="new-password" required></div>
    <button class="btn primary">Enregistrer</button></form>`);
  $('#np', m).addEventListener('submit', async e => {
    e.preventDefault(); const { error } = await sb.auth.updateUser({ password: $('#np1', m).value });
    if (error) toast(error.message); else { m.remove(); toast('Mot de passe modifié'); }
  });
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => { }));
