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
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/></svg>'
};

const ILLUS = `<svg class="illus" viewBox="0 0 300 190" fill="none" stroke="#1f2618" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M255 150c-2-30 6-60 22-86" stroke="#6e5238"/>
  <path d="M262 112c-10-6-14-16-12-26 9 4 14 13 12 26Z" fill="#d1ff97"/>
  <path d="M266 92c-8-8-9-18-5-27 8 6 10 16 5 27Z" fill="#d1ff97"/>
  <path d="M271 74c-5-8-4-17 1-24 6 7 6 15-1 24Z" fill="#d1ff97"/>
  <path d="M260 120c10-4 20-2 26 6-10 5-19 3-26-6Z" fill="#d1ff97"/>
  <path d="M265 97c9-5 18-5 25 1-8 6-17 6-25-1Z" fill="#d1ff97"/>
  <rect x="10" y="150" width="96" height="22" rx="9" fill="#c8a27a"/>
  <rect x="18" y="132" width="86" height="22" rx="9" fill="#d1ff97"/>
  <path d="M30 143h60" stroke-dasharray="5 6" stroke-width="2"/>
  <rect x="84" y="160" width="172" height="18" rx="7" fill="#fff"/>
  <path d="M110 160V70a14 14 0 0 1 14-14h104a14 14 0 0 1 14 14v90" fill="#fff"/>
  <path d="M130 160v-52a10 10 0 0 1 10-10h76a10 10 0 0 1 10 10v52" fill="#f3ebde"/>
  <rect x="104" y="58" width="34" height="62" rx="9" fill="#fff"/>
  <path d="M121 120v18M115 138h12"/>
  <path d="M118 138v10" stroke-width="2"/>
  <circle cx="205" cy="80" r="12" fill="#d1ff97"/>
  <path d="M205 72v8l5 4" stroke-width="2"/>
  <rect x="242" y="68" width="10" height="34" rx="4" fill="#c8a27a"/>
  <rect x="190" y="30" width="18" height="26" rx="3" fill="#d1ff97"/>
  <path d="M187 30h24M187 56h24"/>
  <path d="M98 170h-6" />
  <path d="M140 170h90" stroke-dasharray="7 6" stroke-width="2"/>
  <g transform="translate(262 148)"><rect x="-12" y="-4" width="24" height="34" rx="3" fill="#d1ff97"/><path d="M-15-4h30M-15 30h30M-8 4h16M-8 11h16M-8 18h16" stroke-width="2"/></g>
  <path d="M150 40l-8-12M160 36l-2-14M140 46l-12-6" stroke="#c8a27a" stroke-width="2.4"/>
</svg>`;

const FLOURISH = `<svg class="flourish" viewBox="0 0 220 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 20c40-8 90-8 140 0 20 3 30 4 42 2"/><path d="M190 24c-6-6-12-12-6-16 4-3 8 1 8 5 0-4 4-8 8-5 6 4 0 10-10 16"/></svg>`;

const WAVE = `<svg class="wave" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26C120 66 250 -4 400 22V64H0Z" fill="#d9bf9c"/><path d="M0 44C140 78 270 16 400 40V64H0Z" fill="#f6efe3"/></svg>`;

/* ============================ Constantes ============================ */
const STATUTS = [
  { k: 'En réflexion tissus', short: 'Réflexion', cls: 'st-reflexion', icon: 'bulb' },
  { k: 'Matériel non dispo', short: 'Matériel non dispo', cls: 'st-nondispo', icon: 'cart' },
  { k: 'Matériel dispo', short: 'Matériel dispo', cls: 'st-materiel', icon: 'spool' },
  { k: 'En cours', short: 'En cours', cls: 'st-encours', icon: 'scissors' },
  { k: 'Terminé', short: 'Terminé', cls: 'st-termine', icon: 'check' },
  { k: 'En stock', short: 'En stock', cls: 'st-stock', icon: 'box' },
  { k: 'Vendu', short: 'Vendu', cls: 'st-vendu', icon: 'bag' },
  { k: 'Offert', short: 'Offert', cls: 'st-offert', icon: 'gift' }
];
// Étapes de fabrication (stepper) ; « sur l'établi » = tout sauf Terminé
const ACTIFS = ['En réflexion tissus', 'Matériel non dispo', 'Matériel dispo', 'En cours', 'Terminé'];
const ETABLI = ['En cours', 'Matériel dispo', 'Matériel non dispo', 'En réflexion tissus'];
const FINAUX = ['En stock', 'Vendu', 'Offert'];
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

Object.assign(I, {
  rows: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M9 4v16"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/></svg>',
  calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6.5h8M8 11h.01M12 11h.01M16 11h.01M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 18h.01M12 18h4"/></svg>'
});

const CATS = [['Tissus', '#6b7f48'], ['Mercerie', '#d1a23e'], ['Matériel', '#4a73b5'], ['Marketing', '#a98bc4'], ['Comptable', '#7a5536'], ['Investissement', '#c26a45'], ['Frais de port', '#8fa3a8'], ['Autre', '#bfc3b8']];
const catColor = k => (CATS.find(c => c[0] === k) || CATS[CATS.length - 1])[1];
const SALES_COLOR = '#c4e59a';
const BON_COLOR = '#e3c9a8';
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const THIS_YEAR = today().slice(0, 4);

function store(k, v) {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem('laurelli:' + k));
    localStorage.setItem('laurelli:' + k, JSON.stringify(v));
  } catch { return null; }
}

/* ============================ État ============================ */
const S = {
  session: null,
  commandes: [], articles: [], depenses: [],
  loaded: false,
  photos: new Map(),
  filter: { statuts: [], q: '', year: '', trim: '', month: '', cliente: '', cercle: '' },
  showFilters: false,
  view: { cmd: store('view-cmd') || 'details', cat: store('view-cat') || 'details' },
  fin: { year: THIS_YEAR, cat: '', tab: 'depenses', bonSt: '' },
  bons: [], utilisations: [],
  dash: { year: THIS_YEAR, trim: '', termine: false, offert: false, from: '', to: '' },
  catQ: '',
  params: {}
};

async function loadAll() {
  const [c, a, d, p, bo, bu] = await Promise.all([
    sb.from('commandes').select('*').order('created_at', { ascending: false }),
    sb.from('articles').select('*').order('nom').order('version', { nullsFirst: true }).order('taille', { nullsFirst: true }),
    sb.from('depenses').select('*').order('date_achat', { ascending: false }),
    sb.from('parametres').select('*'),
    sb.from('bons_achat').select('*').order('id', { ascending: false }),
    sb.from('bon_utilisations').select('*').order('id')
  ]);
  for (const r of [c, a, d]) if (r.error) throw r.error;
  S.bons = bo.data || []; S.utilisations = bu.data || [];
  S.params = Object.fromEntries((p.data || []).map(r => [r.cle, r.valeur]));
  S.commandes = c.data; S.articles = sortArticles(a.data); S.depenses = d.data; S.loaded = true;
}
const SIZE_RANK = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'A5', 'A4', 'JDC'];
function sortArticles(list) {
  const r = t => { const i = SIZE_RANK.indexOf(String(t || '').toUpperCase()); return i < 0 ? (t ? 50 : -1) : i; };
  return list.sort((a, b) => a.nom.localeCompare(b.nom, 'fr') || String(a.version || '').localeCompare(String(b.version || ''), 'fr') || r(a.taille) - r(b.taille) || (a.nb_tissus || 0) - (b.nb_tissus || 0));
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
// table : 'commandes' ou 'articles'
async function uploadPhoto(table, id, file, oldPath) {
  const blob = await compressImage(file);
  const path = `${table}/${id}/${Date.now()}.jpg`;
  const { error } = await sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg', upsert: false });
  if (error) throw error;
  const { error: e2 } = await sb.from(table).update({ photo_path: path }).eq('id', id);
  if (e2) throw e2;
  if (oldPath) sb.storage.from('photos').remove([oldPath]);
  const row = (table === 'commandes' ? S.commandes : S.articles).find(x => x.id === id); if (row) row.photo_path = path;
  return path;
}

/* ============================ Calculs ============================ */
const dateRef = c => c.date_vente || (c.created_at || '').slice(0, 10);
const montant = c => (Number(c.prix_vente) || 0) * (c.quantite || 1);
const qte = c => c.quantite || 1;
const artOf = c => c.article_id && S.articles.find(a => a.id === c.article_id);
const coutUnit = c => c.prix_revient ?? artOf(c)?.prix_revient ?? null;
function inPeriod(d, { year = '', trim = '', month = '', from = '', to = '' } = {}) {
  if (from || to) { if (!d) return false; const x = d.slice(0, 10); return (!from || x >= from) && (!to || x <= to); }
  if (!d) return !year && !trim && !month;
  if (year && d.slice(0, 4) !== year) return false;
  const m = Number(d.slice(5, 7));
  if (month && m !== Number(month)) return false;
  if (trim && Math.ceil(m / 3) !== Number(trim)) return false;
  return true;
}
const years = () => uniq([THIS_YEAR, ...S.commandes.map(c => dateRef(c).slice(0, 4)), ...S.depenses.map(d => (d.date_achat || '').slice(0, 4))]).reverse();
function sumBy(rows, key, val) {
  const m = new Map();
  rows.forEach(r => { const k = key(r) || '—'; m.set(k, (m.get(k) || 0) + val(r)); });
  return [...m].sort((a, b) => b[1] - a[1]);
}

/* ============================ Composants ============================ */
function badge(statut) {
  const s = st(statut);
  return `<span class="badge ${s.cls}">${I[s.icon]}${esc(s.short)}</span>`;
}
function thumb(c, size = '') {
  if (c.photo_path) return `<div class="thumb ${size}"><img data-photo="${esc(c.photo_path)}" alt=""></div>`;
  const name = c.tissu1 || c.article || c.nom;
  const bg = c.nom ? '#e6ffc4' : fabricColor(name);
  return `<div class="thumb fabric ${size}" style="background-color:${bg};color:${c.nom ? '#6e5238' : textOn(bg)}">${esc(((c.article || c.nom || '?').trim()[0] || '?').toUpperCase())}</div>`;
}
function variantLabel(o) {
  return [o.version && `${o.version}`, o.taille && `T. ${o.taille}`, o.nb_tissus && `${o.nb_tissus} tissu${o.nb_tissus > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
}
const speTag = `<span class="tag-spe">${I.scissors}Sur mesure</span>`;
function orderCard(c) {
  const s = st(c.statut);
  const d = daysUntil(c.delai);
  const spe = c.type === 'specifique';
  const due = c.delai && ACTIFS.includes(c.statut) ? `<span class="due ${d <= 7 ? 'soon' : ''}">${d < 0 ? 'En retard' : d === 0 ? "Aujourd'hui" : 'Pour le ' + fdateShort(c.delai)}</span>` : '';
  const sub = [c.cliente && `<b>${esc(c.cliente)}</b>`, esc([c.tissu1, c.tissu2].filter(Boolean).join(' + ') || variantLabel(c))].filter(Boolean).join(' · ');
  const foot = ACTIFS.includes(c.statut)
    ? ''
    : `<span class="muted small">${c.date_vente ? fdate(c.date_vente) : ''}${c.prix_vente != null ? (c.date_vente ? ' · ' : '') + '<b>' + eur(montant(c)) + '</b>' : ''}</span>`;
  return `<a class="card order ${spe ? 'spe' : ''}" href="#/commande/${c.id}">
    ${thumb(c)}
    <div class="main">
      <div class="title">${esc(c.article)}${c.taille ? ` <span class="muted">${esc(c.taille)}</span>` : ''}${c.quantite > 1 ? ` <span class="muted">×${c.quantite}</span>` : ''}</div>
      <div class="meta">${sub}</div>
      <div class="foot">${badge(c.statut)}${spe ? speTag : ''}${due}${foot}</div>
    </div>
  </a>`;
}
function orderTable(rows) {
  const tq = rows.reduce((s, c) => s + qte(c), 0), tm = rows.reduce((s, c) => s + montant(c), 0);
  return `<div class="table-wrap"><table class="dt">
    <thead><tr><th>Cliente</th><th>Article</th><th>Taille</th><th class="r">Qté</th><th>Tissu 1</th><th>Tissu 2</th><th>Statut</th><th>Date</th><th class="r">Montant</th></tr></thead>
    <tbody>${rows.map(c => `<tr data-href="#/commande/${c.id}" class="${c.type === 'specifique' ? 'spe' : ''}">
      <td><b>${esc(c.cliente || '—')}</b>${c.note ? `<div class="muted small">${esc(c.note)}</div>` : ''}</td>
      <td>${esc(c.article)}${c.version ? ` <span class="muted">${esc(c.version)}</span>` : ''}${c.type === 'specifique' ? ' <span class="dot-spe" title="Sur mesure"></span>' : ''}</td>
      <td>${esc(c.taille || '')}</td><td class="r">${qte(c)}</td>
      <td>${esc(c.tissu1 || '')}</td><td>${esc(c.tissu2 || '')}</td>
      <td>${badge(c.statut)}</td>
      <td class="nw">${c.date_vente ? fdateShort(c.date_vente) : c.delai ? '→ ' + fdateShort(c.delai) : ''}</td>
      <td class="r nw">${c.prix_vente != null ? eur(montant(c)) : '—'}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td><td>${rows.length} commande${rows.length > 1 ? 's' : ''}</td><td></td><td class="r">${tq}</td><td colspan="4"></td><td class="r nw">${eur(tm)}</td></tr></tfoot>
  </table></div>`;
}
function nav(active) {
  const items = [['accueil', '#/', 'home', 'Accueil'], ['commandes', '#/commandes', 'list', 'Commandes'], ['catalogue', '#/catalogue', 'book', 'Catalogue'], ['finances', '#/finances', 'euro', 'Finances'], ['dashboard', '#/dashboard', 'chart', 'Dashboard']];
  return `<nav class="nav">${items.map(([k, h, ic, l]) => `<a href="${h}" class="${k === active ? 'on' : ''}">${I[ic]}<span>${l}</span></a>`).join('')}</nav>`;
}
function pageHead(title, { back = false, right = '' } = {}) {
  return `<header class="page-head">
    ${back ? `<button class="icon-btn" data-act="back" aria-label="Retour">${I.back}</button>` : `<img class="mark" src="/icons/icon-192.png" alt="">`}
    <h1>${esc(title)}</h1>${right}
  </header>`;
}
const settingsBtn = `<button class="icon-btn" data-act="settings" aria-label="Paramètres">${I.gear}</button>`;
const viewBtn = k => `<button class="icon-btn" data-act="view-toggle" data-k="${k}" aria-label="${S.view[k] === 'liste' ? 'Affichage détaillé' : 'Affichage en liste'}" title="${S.view[k] === 'liste' ? 'Affichage détaillé' : 'Affichage en liste'}">${S.view[k] === 'liste' ? I.cards : I.rows}</button>`;
const chip = (act, k, v, label, on, n) => `<button class="chip" data-act="${act}" data-k="${k}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(label)}${n != null ? `<span class="n">${n}</span>` : ''}</button>`;
const sel = (id, opts, val, all) => `<select id="${id}" class="mini-sel">${all ? `<option value="">${esc(all)}</option>` : ''}${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;

/* ============================ Graphiques (SVG à la taille réelle) ============================ */
const CHARTS = {};
function drawCharts(root = document) {
  $$('[data-chart]', root).forEach(el => {
    const spec = CHARTS[el.dataset.chart]; if (!spec) return;
    const W = Math.max(280, el.clientWidth), H = spec.h || 240;
    el.innerHTML = spec.type === 'finance' ? chartFinance(spec, W, H) : chartActivity(spec, W, H);
  });
}
function niceMax(v) { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
const fmtK = v => v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1).replace('.', ',') + ' k' : Math.round(v).toString();
// Ventes (une barre) vs dépenses (barre empilée par catégorie), par mois
function chartFinance({ months }, W, H) {
  const pl = 38, pr = 8, pt = 14, pb = 26, n = months.length || 1;
  const max = niceMax(Math.max(1, ...months.map(m => Math.max(m.ventes, m.depTotal))));
  const y = v => pt + (H - pt - pb) * (1 - v / max);
  const gw = (W - pl - pr) / n, bw = Math.max(5, Math.min(22, gw * 0.34));
  let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ventes et dépenses par mois" font-family="Nunito,sans-serif" font-size="11">`;
  for (let i = 0; i <= 4; i++) { const v = max * i / 4, yy = y(v); s += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="#e6e9df"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end" fill="#848b7c">${fmtK(v)}</text>`; }
  months.forEach((m, i) => {
    const cx = pl + gw * i + gw / 2;
    if (m.ventes > 0) {
      const va = m.ventesArt ?? m.ventes, vb = m.ventesBons || 0;
      if (va > 0) { const yy = y(va); s += `<rect x="${cx - bw - 1.5}" y="${yy}" width="${bw}" height="${H - pb - yy}" fill="${SALES_COLOR}"><title>Ventes d'articles ${m.label} : ${eur(va)}</title></rect>`; }
      if (vb > 0) { const y1 = y(va + vb), y0 = y(va); s += `<rect x="${cx - bw - 1.5}" y="${y1}" width="${bw}" height="${Math.max(1, y0 - y1)}" fill="${BON_COLOR}"><title>Bons d'achat vendus ${m.label} : ${eur(vb)}</title></rect>`; }
    }
    let acc = 0;
    m.dep.forEach(([cat, v]) => { if (v <= 0) return; const y1 = y(acc + v), y0 = y(acc); s += `<rect x="${cx + 1.5}" y="${y1}" width="${bw}" height="${Math.max(1, y0 - y1)}" fill="${catColor(cat)}"><title>${esc(cat)} ${m.label} : ${eur(v)}</title></rect>`; acc += v; });
    if (gw > 26 || i % 2 === 0) s += `<text x="${cx}" y="${H - 8}" text-anchor="middle" fill="#4b5443" font-weight="700">${esc(m.label)}</text>`;
  });
  return s + '</svg>';
}
// Nombre d'articles (barres) + montant (ligne), par mois
function chartActivity({ months }, W, H) {
  const pl = 30, pr = 40, pt = 22, pb = 26, n = months.length || 1;
  const maxQ = Math.max(4, Math.ceil(Math.max(...months.map(m => m.q), 1) / 4) * 4), maxE = niceMax(Math.max(1, ...months.map(m => m.e)));
  const yq = v => pt + (H - pt - pb) * (1 - v / maxQ), ye = v => pt + (H - pt - pb) * (1 - v / maxE);
  const gw = (W - pl - pr) / n, bw = Math.max(8, Math.min(34, gw * 0.55));
  let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Articles vendus et montant par mois" font-family="Nunito,sans-serif" font-size="11">`;
  for (let i = 0; i <= 4; i++) { const yy = yq(maxQ * i / 4); s += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="#e6e9df"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end" fill="#848b7c">${fmtK(maxQ * i / 4)}</text><text x="${W - pr + 6}" y="${yy + 4}" fill="#6b7f48">${fmtK(maxE * i / 4)} €</text>`; }
  const pts = [];
  months.forEach((m, i) => {
    const cx = pl + gw * i + gw / 2;
    if (m.q > 0) { const yy = yq(m.q); s += `<rect x="${cx - bw / 2}" y="${yy}" width="${bw}" height="${H - pb - yy}" rx="4" fill="#e6ffc4" stroke="#b9dc8c"><title>${m.label} : ${m.q} articles</title></rect>`; if (bw > 14) s += `<text x="${cx}" y="${H - pb - 5}" text-anchor="middle" fill="#4a3726" font-weight="800">${m.q}</text>`; }
    pts.push([cx, ye(m.e), m]);
    if (gw > 26 || i % 2 === 0) s += `<text x="${cx}" y="${H - 8}" text-anchor="middle" fill="#4b5443" font-weight="700">${esc(m.label)}</text>`;
  });
  if (pts.length > 1) s += `<polyline points="${pts.map(p => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="#6e5238" stroke-width="2.5" stroke-linejoin="round"/>`;
  pts.forEach(([x, yy, m]) => { s += `<circle cx="${x}" cy="${yy}" r="3.5" fill="#6e5238"><title>${m.label} : ${eur(m.e)}</title></circle>`; if (m.e > 0 && gw > 34) s += `<text x="${x}" y="${yy - 8}" text-anchor="middle" fill="#4a3726" font-weight="800">${Math.round(m.e)}</text>`; });
  return s + '</svg>';
}
const legend = items => `<div class="legend">${items.map(([l, c]) => `<span><i style="background:${c}"></i>${esc(l)}</span>`).join('')}</div>`;
function barsList(rows, { fmt = v => v, color = 'var(--sage)', extra } = {}) {
  const max = rows[0]?.[1] || 1;
  return `<div class="bars">${rows.map(([k, v], i) => `<div class="bar-row"><span title="${esc(k)}">${esc(k)}</span><div class="b"><i style="width:${v / max * 100}%;background:${color}"></i></div><span class="nw">${fmt(v)}${extra ? ` <small class="muted">${extra(k, i)}</small>` : ''}</span></div>`).join('')}</div>`;
}

/* ============================ Vues ============================ */
function viewHome() {
  const prio = c => ETABLI.indexOf(c.statut);
  const etabli = S.commandes.filter(c => ETABLI.includes(c.statut))
    .sort((a, b) => (a.delai && b.delai ? a.delai.localeCompare(b.delai) : a.delai ? -1 : b.delai ? 1 : 0) || prio(a) - prio(b) || b.created_at.localeCompare(a.created_at));
  const aLivrer = S.commandes.filter(c => c.statut === 'Terminé').sort((a, b) => (a.delai || '9999').localeCompare(b.delai || '9999'));
  const n = k => S.commandes.filter(c => c.statut === k).length;
  const late = etabli.filter(c => c.delai && daysUntil(c.delai) <= 7).length;
  const stock = S.commandes.filter(c => c.statut === 'En stock');
  const pill = (k, label) => `<a class="pill" href="#/commandes?statut=${encodeURIComponent(k)}"><b>${n(k)}</b> ${label}</a>`;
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
    <div class="wt"><h2>Bienvenue&nbsp;!</h2>${FLOURISH}</div>
    <p class="wp">${etabli.length ? `<b>${etabli.length}</b> pièce${etabli.length > 1 ? 's' : ''} sur l'établi.` : 'Prête à créer votre prochaine pièce ?'}</p>
    <img class="illus-photo" src="/illustration.webp" alt="" width="760" height="478">
  </section>
  <div class="actions">
    <a class="action std" href="#/nouvelle/standard">${I.dress}<strong>Commande<br>standard</strong><span>Modèle parmi les créations</span></a>
    <a class="action spe" href="#/nouvelle/specifique">${I.scissors}<strong>Commande<br>spécifique</strong><span>Création sur mesure</span></a>
  </div>
  <div class="spacer"></div>
  <div class="strip">
    ${pill('En cours', 'en cours')}${pill('Matériel dispo', 'matériel dispo')}${pill('Matériel non dispo', 'matériel non dispo')}${pill('En réflexion tissus', 'réflexion')}
    ${late ? `<span class="pill alert"><b>${late}</b> délai ≤ 7 j</span>` : ''}
    ${pill('Terminé', 'à livrer')}${pill('En stock', 'en stock')}
  </div>
  <div class="section-title">${I.clipboard}<span>Sur l'établi</span><span class="count">${etabli.length}</span></div>
  <div class="list grid2">${etabli.length ? etabli.map(orderCard).join('') : `<div class="empty">${I.check}Rien sur l'établi pour l'instant.</div>`}</div>
  ${aLivrer.length ? `<div class="section-title">${I.bag}<span>Terminé · à livrer</span><span class="count">${aLivrer.length}</span></div>
  <div class="list grid2">${aLivrer.map(orderCard).join('')}</div>` : ''}
  ${stock.length ? `<a class="help-card" href="#/commandes?statut=${encodeURIComponent('En stock')}">${I.box}<div><b>${stock.reduce((t, c) => t + qte(c), 0)} pièce(s) en stock</b><span>Valeur de vente : ${eur(stock.reduce((t, c) => t + montant(c), 0))}</span></div></a>` : ''}
  <a class="help-card" href="#/catalogue">${I.ruler}<div><b>Fiches de coupe</b><span>Toutes tes mesures de patron, modèle par modèle.</span></div></a>
  ${nav('accueil')}`;
}
function viewCommandes() {
  const { statuts, q } = S.filter;
  const counts = { toutes: S.commandes.length };
  STATUTS.forEach(s => counts[s.k] = S.commandes.filter(c => c.statut === s.k).length);
  return `${pageHead('Commandes', { right: viewBtn('cmd') + settingsBtn })}
  <div class="toolbar">
    <div class="search-row">
      <label class="search">${I.search}<input id="q" type="search" placeholder="Cliente, article, tissu…" value="${esc(q)}" autocomplete="off"><button type="button" class="search-x" data-act="search-clear" data-for="q" aria-label="Effacer" ${q ? '' : 'hidden'}>${I.close}</button></label>
      <button class="filter-btn" data-act="toggle-filters" aria-expanded="${S.showFilters}">${I.filter}<span>Filtres</span><b id="fcount"></b></button>
    </div>
    <div class="chips">
      ${[['toutes', 'Toutes'], ...STATUTS.map(s => [s.k, s.short])].map(([k, l]) => chip('filter', 'statut', k, l, k === 'toutes' ? !statuts.length : statuts.includes(k), counts[k])).join('')}
    </div>
    <div id="filters-panel"></div>
  </div>
  <div id="cmd-list"></div>
  <button class="fab" data-act="new-order" aria-label="Nouvelle commande">${I.plus}</button>
  ${nav('commandes')}`;
}
function renderFilters() {
  const el = $('#filters-panel'); if (!el) return;
  const f = S.filter;
  const n = ['year', 'trim', 'month', 'cliente', 'cercle'].filter(k => f[k]).length;
  const fc = $('#fcount'); if (fc) fc.textContent = n ? n : '';
  if (!S.showFilters) {
    el.innerHTML = n ? `<div class="active-filters">${[
      f.year && ['year', f.year], f.trim && ['trim', 'T' + f.trim], f.month && ['month', MOIS_LONG[f.month - 1]], f.cliente && ['cliente', f.cliente], f.cercle && ['cercle', f.cercle]
    ].filter(Boolean).map(([k, l]) => `<button class="chip on-x" data-act="fclear" data-k="${k}">${esc(l)} ${I.close}</button>`).join('')}<button class="link-btn small" data-act="fclear" data-k="all">Tout effacer</button></div>` : '';
    return;
  }
  const clients = uniq(S.commandes.map(c => c.cliente)), cercles = uniq(S.commandes.map(c => c.cercle));
  el.innerHTML = `<div class="card filters">
    <div class="frow"><span class="flabel">Période</span>
      ${sel('f-year', years().map(y => [y, y]), f.year, 'Toutes les années')}
      ${sel('f-month', MOIS_LONG.map((m, i) => [i + 1, m]), f.month, 'Tous les mois')}
    </div>
    <div class="chips tight">${chip('fset', 'trim', '', 'Toute l\'année', !f.trim)}${[1, 2, 3, 4].map(t => chip('fset', 'trim', String(t), 'Trim. ' + t, f.trim === String(t))).join('')}</div>
    <div class="frow"><span class="flabel">Cliente</span>${sel('f-cliente', clients.map(c => [c, c]), f.cliente, 'Toutes les clientes')}</div>
    <div class="frow wrap"><span class="flabel">Cercle</span><div class="chips tight">${chip('fset', 'cercle', '', 'Tous', !f.cercle)}${cercles.map(c => chip('fset', 'cercle', c, c, f.cercle === c)).join('')}</div></div>
    <div class="hint">La période s'applique à la date de vente, ou à la date de création pour les commandes pas encore vendues.</div>
    <div class="btn-row" style="margin-top:4px"><button class="btn ghost" data-act="fclear" data-k="all">Effacer les filtres</button><button class="btn primary" data-act="toggle-filters">Voir les commandes</button></div>
  </div>`;
}
function filteredOrders() {
  const f = S.filter;
  let rows = S.commandes.filter(c => !f.statuts.length || f.statuts.includes(c.statut));
  if (f.year || f.trim || f.month) rows = rows.filter(c => inPeriod(dateRef(c), f));
  if (f.cliente) rows = rows.filter(c => c.cliente === f.cliente);
  if (f.cercle) rows = rows.filter(c => c.cercle === f.cercle);
  if (f.q) {
    const terms = norm(f.q).split(/\s+/).filter(Boolean);
    rows = rows.filter(c => { const h = norm([c.article, c.cliente, c.tissu1, c.tissu2, c.taille, c.version, c.note, c.cercle, c.id].join(' ')); return terms.every(t => h.includes(t)); });
  }
  return rows;
}
function renderCmdList() {
  renderFilters();
  const el = $('#cmd-list'); if (!el) return;
  const rows = filteredOrders();
  if (!rows.length) { el.innerHTML = `<div class="empty">${I.search}Aucune commande trouvée.</div>`; return; }
  const tq = rows.reduce((s, c) => s + qte(c), 0), tm = rows.reduce((s, c) => s + montant(c), 0);
  const summary = `<div class="summary"><span><b>${rows.length}</b> commande${rows.length > 1 ? 's' : ''}</span><span><b>${tq}</b> pièce${tq > 1 ? 's' : ''}</span><span><b>${eur(tm)}</b></span></div>`;
  if (S.view.cmd === 'liste') {
    const sorted = [...rows].sort((a, b) => dateRef(b).localeCompare(dateRef(a)));
    el.innerHTML = summary + orderTable(sorted) + '<div class="spacer"></div>';
    return;
  }
  const groups = new Map();
  for (const c of rows) {
    const key = ACTIFS.includes(c.statut) ? '' : c.statut === 'En stock' ? 'stock' : dateRef(c).slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(c);
  }
  const rank = k => k === '' ? 0 : k === 'stock' ? 1 : 2;
  el.innerHTML = summary + [...groups].sort((a, b) => rank(a[0]) - rank(b[0]) || b[0].localeCompare(a[0])).map(([k, list]) => {
    const gq = list.reduce((s, c) => s + qte(c), 0), gm = list.reduce((s, c) => s + montant(c), 0);
    return `<div class="group-h"><span>${k === '' ? "À l'atelier" : k === 'stock' ? 'En stock' : `${MOIS_LONG[Number(k.slice(5, 7)) - 1]} ${k.slice(0, 4)}`}</span><span>${gq} pièce${gq > 1 ? 's' : ''} · ${eur(gm)}</span></div>
     <div class="list grid2">${list.map(orderCard).join('')}</div>`;
  }).join('') + '<div class="spacer"></div>';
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
  const a = artOf(c);
  const s = st(c.statut);
  const idx = ACTIFS.indexOf(c.statut);
  const total = c.prix_vente != null ? montant(c) : null;
  const cost = coutUnit(c);
  const spe = c.type === 'specifique';
  return `
  <div class="detail-photo">
    ${c.photo_path ? `<img data-photo="${esc(c.photo_path)}" alt="Photo du tissu">` : `<div class="ph" style="background:${fabricColor(c.tissu1 || c.article)};color:${textOn(fabricColor(c.tissu1 || c.article))}"><div>${I.camera}<div>Ajoute une photo du tissu</div></div></div>`}
    <div class="top"><button class="icon-btn" data-act="back" aria-label="Retour">${I.back}</button><a class="icon-btn" href="#/modifier/${c.id}" aria-label="Modifier">${I.edit}</a></div>
    <label class="photo-btn">${I.camera}<span>${c.photo_path ? 'Changer' : 'Photo'}</span><input type="file" accept="image/*" hidden data-act="photo" data-table="commandes" data-id="${c.id}"></label>
  </div>
  <div class="detail-body">
    <div class="card detail-card ${spe ? 'spe' : ''}">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div><h1>${esc(c.article)}</h1><div class="sub">Commande #${c.id}${variantLabel(c) ? ' · ' + esc(variantLabel(c)) : ''}</div></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">${badge(c.statut)}${spe ? speTag : ''}</div>
      </div>
      <div class="stepper">
        ${ACTIFS.map((k, i) => { const m = st(k); return `<button class="step ${c.statut === k ? 'cur' : (idx > i || !ACTIFS.includes(c.statut)) ? 'done' : ''}" data-act="set-status" data-v="${esc(k)}">${I[m.icon]}${esc(m.short)}</button>`; }).join('')}
      </div>
      <div class="end-steps">
        ${FINAUX.map(k => `<button class="step ${c.statut === k ? 'cur' : ''}" data-act="set-status" data-v="${esc(k)}">${I[st(k).icon]} ${esc(st(k).short)}</button>`).join('')}
      </div>
      ${!['Vendu', 'Offert'].includes(c.statut) && c.prix_vente != null && resteAPayer(c) > 0.004 ? `<button class="btn primary pay-btn" data-act="pay" data-id="${c.id}">${I.euro} Encaisser · QR virement ${eur(resteAPayer(c))}</button>` : ''}
    </div>

    ${cmdBonBlock(c)}

    ${spe && !a ? `<div class="card block spe-cta"><h3>${I.book} Nouvelle création ?</h3><p style="margin:0 0 12px">Cette pièce n'est pas dans ton catalogue. Ajoute-la avec ses mesures et ses fournitures : le prix de revient se calcule tout seul.</p><a class="btn primary" href="#/article-edit/new?from=${c.id}">${I.plus} Ajouter au catalogue</a></div>` : ''}

    <div class="card block">
      <h3>${I.user} Cliente & détails</h3>
      <dl class="kv">
        <dt>Cliente</dt><dd>${esc(c.cliente || '—')}${c.cercle ? ` <span class="tag">${esc(c.cercle)}</span>` : ''}</dd>
        <dt>Tissu 1</dt><dd>${esc(c.tissu1 || '—')}</dd>
        ${c.tissu2 ? `<dt>Tissu 2</dt><dd>${esc(c.tissu2)}</dd>` : ''}
        <dt>Quantité</dt><dd>${qte(c)}</dd>
        <dt>Prix payé</dt><dd>${eur(c.prix_vente)}${c.quantite > 1 && total != null ? ` <span class="muted">· total ${eur(total)}</span>` : ''}${payeParBon(c) ? ` <span class="muted">· + ${eur(payeParBon(c))} par bon (article ${eur(prixArticle(c))})</span>` : ''}</dd>
        ${cost != null ? `<dt>Coût matière</dt><dd>${eur(cost * qte(c))}${total != null ? ` <span class="muted">· marge ${eur(prixArticle(c) - cost * qte(c))}</span>` : ''}</dd>` : ''}
        ${c.delai ? `<dt>Délai</dt><dd>${fdate(c.delai)}</dd>` : ''}
        ${c.date_vente ? `<dt>${c.statut === 'Offert' ? 'Offert le' : 'Vendu le'}</dt><dd>${fdate(c.date_vente)}</dd>` : ''}
        <dt>Créée le</dt><dd>${fdate(c.created_at.slice(0, 10))}</dd>
      </dl>
      ${c.note ? `<div class="note" style="margin-top:12px">${esc(c.note)}</div>` : ''}
    </div>

    ${a ? `<div class="card block"><h3>${I.ruler} Fiche de coupe · <a href="#/article/${a.id}" class="ulink">${esc(a.nom)}${variantLabel(a) ? ' ' + esc(variantLabel(a)) : ''}</a></h3>${cutRows(a)}</div>` : ''}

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
        <div class="field"><label for="f-prix">Prix payé / pièce</label><input id="f-prix" name="prix_vente" inputmode="decimal" value="${esc(c.prix_vente ?? '')}" placeholder="€"></div>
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
    if (FORM.photo) { toast('Envoi de la photo…'); await uploadPhoto('commandes', id, FORM.photo, FORM.editing?.photo_path); }
    toast(FORM.editing ? 'Commande enregistrée' : `Commande #${id} créée`);
    go(`#/commande/${id}`, true);
  } catch (e) { console.error(e); toast('Erreur : ' + (e.message || 'enregistrement impossible')); btn.disabled = false; }
}

/* -------- Catalogue -------- */
function viewCatalogue() {
  return `${pageHead('Catalogue', { right: viewBtn('cat') + settingsBtn })}
  <div class="toolbar"><label class="search">${I.search}<input id="cq" type="search" placeholder="Chercher un modèle…" value="${esc(S.catQ)}"><button type="button" class="search-x" data-act="search-clear" data-for="cq" aria-label="Effacer" ${S.catQ ? '' : 'hidden'}>${I.close}</button></label></div>
  <div id="cat-list"></div>
  <div class="spacer"></div>
  <a class="fab" href="#/article-edit/new" aria-label="Nouveau modèle">${I.plus}</a>
  ${nav('catalogue')}`;
}
const soldOf = name => S.commandes.filter(c => c.article === name && ['Vendu', 'Offert'].includes(c.statut)).reduce((s, c) => s + qte(c), 0);
function renderCatList() {
  const el = $('#cat-list'); if (!el) return;
  const q = norm(S.catQ);
  const arts = S.articles.filter(a => !q || norm(a.nom + ' ' + (a.version || '') + ' ' + (a.taille || '')).includes(q));
  if (!arts.length) { el.innerHTML = `<div class="empty">Aucun modèle.</div>`; return; }
  if (S.view.cat === 'liste') {
    el.innerHTML = `<div class="table-wrap pad"><table class="dt">
      <thead><tr><th>Modèle</th><th>Variante</th><th class="r">Prix</th><th class="r">Coût</th><th class="r">Marge</th></tr></thead>
      <tbody>${arts.map(a => `<tr data-href="#/article/${a.id}"><td><b>${esc(a.nom)}</b></td><td>${esc(variantLabel(a) || '—')}</td><td class="r nw">${eur(a.prix_vente)}</td><td class="r nw">${eur(a.prix_revient)}</td><td class="r nw"><b>${a.prix_vente != null && a.prix_revient != null ? eur(a.prix_vente - a.prix_revient) : '—'}</b></td></tr>`).join('')}</tbody>
    </table></div>`;
    return;
  }
  const groups = new Map();
  for (const a of arts) { if (!groups.has(a.nom)) groups.set(a.nom, []); groups.get(a.nom).push(a); }
  el.innerHTML = `<div class="list grid2">${[...groups].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([name, vars]) => {
    const prices = vars.map(v => v.prix_vente).filter(v => v != null);
    const min = Math.min(...prices), max = Math.max(...prices);
    const n = soldOf(name);
    const withPhoto = vars.find(v => v.photo_path) || vars[0];
    return `<div class="card model-card">
      <a class="mc-head" href="#/article/${vars[0].id}">
        ${thumb(withPhoto)}
        <div class="main"><div class="name">${esc(name)}</div>
          <div class="muted small">${vars.length} variante${vars.length > 1 ? 's' : ''}${n ? ` · ${n} vendu${n > 1 ? 's' : ''}` : ''}</div></div>
        <span class="price">${prices.length ? (min === max ? eur(min) : `${eur(min)}<small> – ${eur(max)}</small>`) : '—'}</span>
      </a>
      ${vars.length > 1 ? `<div class="vars">${vars.map(v => `<a class="tag ${v.tissu1 ? 'green' : ''}" href="#/article/${v.id}">${esc(variantLabel(v) || 'Modèle de base')}</a>`).join('')}</div>` : ''}
    </div>`;
  }).join('')}</div>`;
  hydratePhotos(el);
}
const lineCost = l => l.t === 'tissu'
  ? (Number(l.n) || 1) * ((Number(l.l) || 0) * (Number(l.h) || 0) / 10000) * (Number(l.prix) || 0) / ((Number(l.laize) || 140) / 100)
  : (Number(l.q) || 0) * (Number(l.pu) || 0);
function costTable(lines) {
  if (!lines?.length) return '';
  const tot = lines.reduce((s, l) => s + lineCost(l), 0);
  return `<table class="cut-table">${lines.map(l => `<tr><th>${esc(l.label || (l.t === 'tissu' ? 'Tissu' : 'Fourniture'))}</th><td>${l.t === 'tissu'
    ? `${l.n > 1 ? l.n + ' × ' : ''}${esc(l.l)}×${esc(l.h)} cm · ${eur(l.prix)}/m (laize ${esc(l.laize || 140)})`
    : `${esc(l.q)} × ${eur(l.pu)}`}<b style="float:right">${eur(lineCost(l))}</b></td></tr>`).join('')}
    <tr><th>Total</th><td><b style="float:right">${eur(tot)}</b></td></tr></table>`;
}
function viewArticle(id) {
  const a = S.articles.find(x => x.id === Number(id));
  if (!a) return `${pageHead('Modèle', { back: true })}<div class="empty">Modèle introuvable.</div>${nav('catalogue')}`;
  const sisters = S.articles.filter(x => x.nom === a.nom);
  const marge = a.prix_vente != null && a.prix_revient != null ? a.prix_vente - a.prix_revient : null;
  const cmds = S.commandes.filter(c => c.article_id === a.id);
  return `
  <div class="detail-photo short">
    ${a.photo_path ? `<img data-photo="${esc(a.photo_path)}" alt="Photo du modèle">` : `<div class="ph" style="background:var(--anis-2)"><div>${I.camera}<div>Ajoute une photo du modèle</div></div></div>`}
    <div class="top"><button class="icon-btn" data-act="back" aria-label="Retour">${I.back}</button><a class="icon-btn" href="#/article-edit/${a.id}" aria-label="Modifier">${I.edit}</a></div>
    <label class="photo-btn">${I.camera}<span>${a.photo_path ? 'Changer' : 'Photo'}</span><input type="file" accept="image/*" hidden data-act="photo" data-table="articles" data-id="${a.id}"></label>
  </div>
  <div class="detail-body">
    <div class="card detail-card">
      <h1>${esc(a.nom)}</h1>
      ${sisters.length > 1 ? `<div class="variant-pick">${sisters.map(v => `<a class="vchip ${v.id === a.id ? 'on' : ''}" href="#/article/${v.id}" ${v.id === a.id ? 'aria-current="true"' : ''}>${esc(variantLabel(v) || 'Modèle de base')}</a>`).join('')}</div>` : `<div class="sub">${esc(variantLabel(a) || 'Modèle unique')}</div>`}
      <div class="trio">
        <div><span>Prix</span><b>${eur(a.prix_vente)}</b></div>
        <div><span>Coût</span><b>${eur(a.prix_revient)}</b></div>
        <div><span>Marge</span><b class="ok">${eur(marge)}</b></div>
      </div>
    </div>
    <div class="card block"><h3>${I.ruler} Fiche de coupe</h3>${cutRows(a)}</div>
    ${a.cout_lignes?.length ? `<div class="card block"><h3>${I.calc} Calcul du prix de revient</h3>${costTable(a.cout_lignes)}</div>` : ''}
    <div class="btn-row"><a class="btn primary" href="#/nouvelle/standard?article=${a.id}">${I.plus} Nouvelle commande de ce modèle</a></div>
    ${cmds.length ? `<div class="group-h" style="margin:18px 4px 8px"><span>Commandes de ce modèle</span><span>${cmds.length}</span></div><div class="list" style="padding:0">${cmds.map(orderCard).join('')}</div>` : ''}
    <div class="btn-row"><a class="btn ghost" href="#/article-edit/new?copy=${a.id}">${I.copy} Nouvelle variante</a><button class="btn danger" data-act="del-article" data-id="${a.id}">${I.trash} Supprimer</button></div>
  </div>
  ${nav('catalogue')}`;
}
const ART_FIELDS = [
  ['nom', 'Nom du modèle', 'text'], ['version', 'Version', 'text'], ['taille', 'Taille', 'text'], ['nb_tissus', 'Nb de tissus', 'num'],
  ['prix_vente', 'Prix de vente (€)', 'dec'], ['prix_revient', 'Prix de revient (€)', 'dec'], ['dimensions', 'Dimensions finies', 'text'],
  ['tissu1', 'Tissu 1 (coupe)', 'area'], ['tissu2', 'Tissu 2 (coupe)', 'area'], ['doublure', 'Doublure', 'area'], ['thermocollant', 'Thermocollant', 'area'],
  ['accessoires', 'Accessoires', 'area'], ['particularites', 'Particularités', 'area'], ['logo', 'Logo', 'text']
];
const AF = { lines: [], auto: true, from: null };
function viewArticleEdit(id, params = {}) {
  let a = id === 'new' ? {} : S.articles.find(x => x.id === Number(id)) || {};
  AF.from = null;
  if (id === 'new' && params.copy) { const src = S.articles.find(x => x.id === Number(params.copy)); if (src) { a = { ...src }; delete a.id; delete a.photo_path; } }
  if (id === 'new' && params.from) {
    const c = S.commandes.find(x => x.id === Number(params.from));
    if (c) { AF.from = c.id; a = { nom: c.article, version: c.version, taille: c.taille, nb_tissus: c.nb_tissus, prix_vente: c.prix_vente, particularites: c.note }; }
  }
  AF.lines = structuredClone(a.cout_lignes || []);
  AF.auto = !a.prix_revient || AF.lines.length > 0;
  const f = ([k, l, t]) => `<div class="field"><label for="a-${k}">${l}</label>${t === 'area'
    ? `<textarea id="a-${k}" name="${k}" style="min-height:60px">${esc(a[k])}</textarea>`
    : `<input id="a-${k}" name="${k}" ${t !== 'text' ? 'inputmode="decimal"' : ''} value="${esc(a[k])}">`}</div>`;
  const [nom, ver, tai, nb, pv, pr, dim, ...cut] = ART_FIELDS;
  return `${pageHead(a.id ? 'Modifier le modèle' : 'Nouveau modèle', { back: true })}
  <form class="form" id="art-form" data-id="${a.id || ''}" autocomplete="off">
    ${AF.from ? `<div class="msg-info">${I.scissors} Création issue de la commande #${AF.from}. Elle sera reliée à ce nouveau modèle.</div>` : ''}
    <div class="card fieldset">${f(nom)}<div class="row3">${f(ver)}${f(tai)}${f(nb)}</div><div class="row2">${f(pv)}${f(pr)}</div>${f(dim)}</div>
    <div class="card fieldset">
      <h3>Calcul du prix de revient</h3>
      <div class="hint">Ajoute chaque pièce de tissu (dimensions de coupe + prix au mètre) et chaque fourniture. Le total remplit le prix de revient.</div>
      <div id="cost-lines"></div>
      <div class="btn-row" style="margin-top:0"><button type="button" class="btn soft" data-act="cost-add" data-t="tissu">${I.plus} Tissu</button><button type="button" class="btn soft" data-act="cost-add" data-t="fourniture">${I.plus} Fourniture</button></div>
      <div class="cost-total"><span>Prix de revient calculé</span><b id="cost-total">${eur(0)}</b></div>
    </div>
    <div class="card fieldset"><h3>Fiche de coupe</h3><div class="hint">Astuce : sépare plusieurs pièces avec « // », elles s'afficheront sur des lignes séparées.</div>${cut.map(f).join('')}</div>
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-article">Enregistrer</button></div>
  ${nav('catalogue')}`;
}
function renderCostLines() {
  const el = $('#cost-lines'); if (!el) return;
  el.innerHTML = AF.lines.map((l, i) => l.t === 'tissu' ? `
    <div class="cost-line" data-i="${i}">
      <div class="cl-head"><input class="cl-label" data-k="label" value="${esc(l.label)}" placeholder="Ex. Extérieur, doublure…"><b class="cl-cost">${eur(lineCost(l))}</b><button type="button" class="icon-mini" data-act="cost-del" data-i="${i}" aria-label="Retirer">${I.close}</button></div>
      <div class="cl-grid">
        <label>Nb<input data-k="n" inputmode="numeric" value="${esc(l.n ?? 1)}"></label>
        <label>Long. cm<input data-k="l" inputmode="decimal" value="${esc(l.l ?? '')}"></label>
        <label>Larg. cm<input data-k="h" inputmode="decimal" value="${esc(l.h ?? '')}"></label>
        <label>€ / mètre<input data-k="prix" inputmode="decimal" value="${esc(l.prix ?? '')}"></label>
        <label>Laize cm<input data-k="laize" inputmode="decimal" value="${esc(l.laize ?? 140)}"></label>
      </div>
    </div>` : `
    <div class="cost-line four" data-i="${i}">
      <div class="cl-head"><input class="cl-label" data-k="label" value="${esc(l.label)}" placeholder="Ex. Zip 30 cm, sangle…"><b class="cl-cost">${eur(lineCost(l))}</b><button type="button" class="icon-mini" data-act="cost-del" data-i="${i}" aria-label="Retirer">${I.close}</button></div>
      <div class="cl-grid two">
        <label>Quantité<input data-k="q" inputmode="decimal" value="${esc(l.q ?? 1)}"></label>
        <label>Prix unitaire €<input data-k="pu" inputmode="decimal" value="${esc(l.pu ?? '')}"></label>
      </div>
    </div>`).join('');
  updateCostTotal();
}
function updateCostTotal() {
  const tot = AF.lines.reduce((s, l) => s + lineCost(l), 0);
  const t = $('#cost-total'); if (t) t.textContent = eur(tot);
  if (AF.auto && AF.lines.length) { const pr = $('#a-prix_revient'); if (pr) pr.value = (Math.round(tot * 100) / 100).toString(); }
}
async function saveArticle(btn) {
  const fm = $('#art-form'); const id = fm.dataset.id ? Number(fm.dataset.id) : null;
  const d = {};
  for (const [k, , t] of ART_FIELDS) { const v = fm.elements[k].value.trim(); d[k] = v === '' ? null : t === 'num' ? parseInt(v, 10) : t === 'dec' ? num(v) : v; }
  d.cout_lignes = AF.lines.filter(l => lineCost(l) > 0 || l.label).map(l => {
    const o = { t: l.t, label: l.label || '' };
    (l.t === 'tissu' ? ['n', 'l', 'h', 'prix', 'laize'] : ['q', 'pu']).forEach(k => o[k] = num(l[k]));
    return o;
  });
  if (!d.cout_lignes.length) d.cout_lignes = null;
  if (!d.nom) { toast('Donne un nom au modèle'); return; }
  btn.disabled = true;
  const { data, error } = id ? await sb.from('articles').update(d).eq('id', id).select().single() : await sb.from('articles').insert(d).select().single();
  if (error) { toast('Erreur : ' + error.message); btn.disabled = false; return; }
  if (id) Object.assign(S.articles.find(x => x.id === id), data); else S.articles.push(data);
  sortArticles(S.articles);
  if (!id && AF.from) {
    const { error: e2 } = await sb.from('commandes').update({ article_id: data.id }).eq('id', AF.from);
    if (!e2) { const c = S.commandes.find(x => x.id === AF.from); if (c) c.article_id = data.id; }
  }
  toast('Modèle enregistré'); go(`#/article/${data.id}`, true);
}

/* -------- Finances -------- */
function finMonths(year) {
  const keys = [];
  if (year) for (let m = 1; m <= 12; m++) keys.push(`${year}-${String(m).padStart(2, '0')}`);
  else {
    const all = [...S.commandes.filter(c => c.statut === 'Vendu').map(c => dateRef(c)), ...S.depenses.map(d => d.date_achat), ...S.bons.map(b => b.date_achat)].filter(Boolean).sort();
    if (all.length) { let [y, m] = all[0].slice(0, 7).split('-').map(Number); const [ey, em] = all[all.length - 1].slice(0, 7).split('-').map(Number); while (y < ey || (y === ey && m <= em)) { keys.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } } }
  }
  return keys.map(k => {
    const ventesArt = S.commandes.filter(c => c.statut === 'Vendu' && dateRef(c).startsWith(k)).reduce((s, c) => s + montant(c), 0);
    const ventesBons = S.bons.filter(b => (b.date_achat || '').startsWith(k)).reduce((s, b) => s + Number(b.montant_initial), 0);
    const ventes = ventesArt + ventesBons;
    const deps = S.depenses.filter(d => (d.date_achat || '').startsWith(k));
    const dep = CATS.map(([cat]) => [cat, deps.filter(d => (d.categorie || 'Autre') === cat).reduce((s, d) => s + (Number(d.prix_total) || 0), 0)]);
    return { key: k, label: year ? MOIS[Number(k.slice(5)) - 1] : `${MOIS[Number(k.slice(5)) - 1]} ${k.slice(2, 4)}`, ventes, ventesArt, ventesBons, dep, depTotal: dep.reduce((s, x) => s + x[1], 0) };
  });
}
function viewFinances() {
  const y = S.fin.year;
  const vendues = S.commandes.filter(c => c.statut === 'Vendu' && inPeriod(dateRef(c), { year: y }));
  const ventesArt = vendues.reduce((s, c) => s + montant(c), 0);
  const bonsPer = S.bons.filter(b => !y || (b.date_achat || '').startsWith(y));
  const ventesBons = bonsPer.reduce((s, b) => s + Number(b.montant_initial), 0);
  const ventes = ventesArt + ventesBons;
  const deps = S.depenses.filter(d => !y || (d.date_achat || '').startsWith(y));
  const totDep = deps.reduce((s, d) => s + (Number(d.prix_total) || 0), 0);
  const cout = vendues.reduce((s, c) => s + (coutUnit(c) || 0) * qte(c), 0);
  const months = finMonths(y);
  CHARTS.fin = { type: 'finance', months, h: 250 };
  const usedCats = CATS.filter(([k]) => deps.some(d => (d.categorie || 'Autre') === k));
  const byCat = sumBy(deps, d => d.categorie || 'Autre', d => Number(d.prix_total) || 0);
  const shown = S.fin.cat ? deps.filter(d => (d.categorie || 'Autre') === S.fin.cat) : deps;
  const label = y ? `en ${y}` : 'depuis le début';
  const head = `${pageHead('Finances', { right: settingsBtn })}
  <div class="toolbar">
    <div class="seg fin-seg" role="group"><button type="button" data-act="fin-tab" data-v="depenses" aria-pressed="${S.fin.tab !== 'bons'}">${I.cart} Dépenses</button><button type="button" data-act="fin-tab" data-v="bons" aria-pressed="${S.fin.tab === 'bons'}">${I.gift} Bons d'achat</button></div>
    <div class="chips">
    ${years().map(yy => chip('fin-year', 'year', yy, yy, y === yy)).join('')}${chip('fin-year', 'year', '', 'Tout', !y)}
  </div></div>`;
  if (S.fin.tab === 'bons') return head + viewBons() + nav('finances');
  return `${head}
  <div class="kpis">
    <div class="card kpi big"><div class="l">Résultat ${label}</div><div class="v">${eur(ventes - totDep)}</div><div class="s">Ventes ${eur(ventes)} − dépenses ${eur(totDep)}</div></div>
    <div class="card kpi"><div class="l">Ventes</div><div class="v">${eur(ventes)}</div><div class="s">articles ${eur(ventesArt)}${ventesBons ? ` + bons ${eur(ventesBons)}` : ''}</div></div>
    <div class="card kpi"><div class="l">Dépenses</div><div class="v">${eur(totDep)}</div><div class="s">${deps.length} achat${deps.length > 1 ? 's' : ''}</div></div>
  </div>
  <div class="section-title">${I.chart}<span>Ventes et dépenses par mois</span></div>
  <div class="card block chart-card" style="margin:0 16px">
    <div class="fig" data-chart="fin" style="height:250px"></div>
    ${legend([['Ventes d\'articles', SALES_COLOR], ...(ventesBons ? [['Bons d\'achat vendus', BON_COLOR]] : []), ...usedCats])}
  </div>
  ${byCat.length ? `<div class="section-title">${I.cart}<span>Dépenses par catégorie</span></div>
  <div class="card block" style="margin:0 16px">${barsList(byCat, { fmt: eur })}<p class="hint" style="margin:12px 0 0">Coût matière estimé des pièces vendues (d'après les fiches modèles) : <b>${eur(cout)}</b></p></div>` : ''}
  <div class="section-title">${I.cart}<span>Dépenses</span><span class="count">${shown.length}</span></div>
  <div class="chips pad-x">${chip('fin-cat', 'cat', '', 'Toutes', !S.fin.cat)}${CATS.filter(([k]) => deps.some(d => (d.categorie || 'Autre') === k)).map(([k]) => chip('fin-cat', 'cat', k, k, S.fin.cat === k, deps.filter(d => (d.categorie || 'Autre') === k).length)).join('')}</div>
  ${shown.length ? `<div class="list-wrap" style="margin-top:8px"><div class="list tight">${shown.map(d => `<a class="exp" href="#/depense/${d.id}"><span class="a"><i class="cat-dot" style="background:${catColor(d.categorie)}"></i>${esc(d.article)}</span><span class="p">${eur(d.prix_total)}</span><span class="m">${fdate(d.date_achat)} · ${esc(d.categorie || 'Autre')}${d.fournisseur ? ' · ' + esc(d.fournisseur) : ''}${Number(d.quantite) !== 1 ? ` · ${Number(d.quantite)} × ${eur(d.prix_unitaire)}` : ''}</span></a>`).join('')}</div></div>
  <p class="hint pad-x" style="margin-top:8px">Total affiché : <b>${eur(shown.reduce((s, d) => s + (Number(d.prix_total) || 0), 0))}</b></p>` : `<div class="empty">Aucune dépense ${label}.</div>`}
  <div class="spacer"></div><div class="spacer"></div>
  <a class="fab" href="#/depense/new" aria-label="Nouvelle dépense">${I.plus}</a>
  ${nav('finances')}`;
}
function viewDepense(id) {
  DEP.file = null; DEP.lines = []; DEP.ticketTotal = null;
  const d = id === 'new' ? { date_achat: today(), quantite: 1, categorie: 'Tissus' } : S.depenses.find(x => x.id === Number(id));
  if (!d) return `${pageHead('Dépense', { back: true })}<div class="empty">Dépense introuvable.</div>${nav('finances')}`;
  const fournisseurs = uniq(S.depenses.map(x => x.fournisseur));
  return `${pageHead(d.id ? 'Dépense' : 'Nouvelle dépense', { back: true })}
  <form class="form" id="dep-form" data-id="${d.id || ''}" autocomplete="off">
    <div class="card fieldset scan-card">
      <label class="btn primary scan-btn">${I.camera}<span>${d.justificatif_path ? 'Remplacer le justificatif' : 'Scanner un ticket ou une facture'}</span><input type="file" accept="image/*,application/pdf,.pdf" hidden id="d-scan"></label>
      <div id="scan-status" class="hint">Photographie le ticket bien à plat : la date, le magasin et le total sont lus automatiquement. Vérifie ensuite les champs.</div>
      <div id="scan-preview">${d.justificatif_path ? `<button type="button" class="justif" data-act="open-photo" data-path="${esc(d.justificatif_path)}">${/\.pdf$/i.test(d.justificatif_path) ? `<span class="pdf-ico">PDF</span>` : `<img data-photo="${esc(d.justificatif_path)}" alt="Justificatif">`}<span>Voir le justificatif</span></button>` : ''}</div>
    </div>
    <div class="card fieldset multi-only" id="dep-lines-card">
      <h3>Articles du ticket</h3>
      <div id="dep-lines"></div>
      <button type="button" class="btn soft" data-act="dl-add">${I.plus} Ajouter une ligne</button>
      <div class="cost-total" id="dep-lines-total"></div>
    </div>
    <div class="card fieldset">
      <div class="field single-only"><label for="d-article">Article acheté</label><input id="d-article" name="article" value="${esc(d.article)}" placeholder="Ex. Velours côtelé ocre 1 m"></div>
      <div class="field single-only"><label>Catégorie</label><div class="cat-pick">${CATS.map(([k, c]) => `<button type="button" class="chip" data-act="dcat" data-v="${esc(k)}" aria-pressed="${(d.categorie || 'Autre') === k}"><i class="cat-dot" style="background:${c}"></i>${esc(k)}</button>`).join('')}</div><input type="hidden" name="categorie" id="d-cat" value="${esc(d.categorie || 'Autre')}"></div>
      <div class="row2">
        <div class="field"><label for="d-date">Date d'achat</label><input id="d-date" type="date" name="date_achat" value="${esc(d.date_achat)}"></div>
        <div class="field"><label for="d-four">Fournisseur</label><input id="d-four" name="fournisseur" list="dl-four" value="${esc(d.fournisseur)}"></div>
      </div>
      <div class="row3 single-only">
        <div class="field"><label for="d-q">Quantité</label><input id="d-q" name="quantite" inputmode="decimal" value="${esc(d.quantite != null ? Number(d.quantite) : '')}"></div>
        <div class="field"><label for="d-pu">Prix unitaire</label><input id="d-pu" name="prix_unitaire" inputmode="decimal" value="${esc(d.prix_unitaire != null ? Number(d.prix_unitaire) : '')}"></div>
        <div class="field"><label for="d-pt">Total TTC</label><input id="d-pt" name="prix_total" inputmode="decimal" value="${esc(d.prix_total != null ? Number(d.prix_total) : '')}"></div>
      </div>
      <div class="field single-only"><label for="d-ref">Référence</label><input id="d-ref" name="ref" value="${esc(d.ref)}"></div>
      ${d.id ? '' : `<button type="button" class="link-btn small single-only" data-act="dl-split">${I.plus} Plusieurs articles sur ce ticket</button>`}
    </div>
    <datalist id="dl-four">${fournisseurs.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    ${d.id ? `<button type="button" class="btn danger" data-act="del-dep" data-id="${d.id}">${I.trash} Supprimer</button>` : ''}
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-dep">Enregistrer</button></div>
  ${nav('finances')}`;
}
async function uploadJustif(ids) {
  if (!DEP.file || !ids.length) return;
  try {
    toast('Envoi du justificatif…');
    const pdf = isPdf(DEP.file);
    const blob = pdf ? DEP.file : await compressImage(DEP.file, 2000);
    const path = `depenses/${ids[0]}/${Date.now()}.${pdf ? 'pdf' : 'jpg'}`;
    const { error: e1 } = await sb.storage.from('photos').upload(path, blob, { contentType: pdf ? 'application/pdf' : 'image/jpeg' });
    if (e1) throw e1;
    const olds = uniq(ids.map(i => S.depenses.find(x => x.id === i)?.justificatif_path));
    const { error: e2 } = await sb.from('depenses').update({ justificatif_path: path }).in('id', ids);
    if (e2) throw e2;
    ids.forEach(i => { const x = S.depenses.find(y => y.id === i); if (x) x.justificatif_path = path; });
    // on ne supprime l'ancien fichier que s'il n'est plus utilisé par une autre dépense
    olds.filter(o => !S.depenses.some(x => x.justificatif_path === o)).forEach(o => sb.storage.from('photos').remove([o]));
  } catch (err) { toast('Justificatif non enregistré : ' + err.message); }
  DEP.file = null;
}
async function saveDepenseLines(btn) {
  const fm = $('#dep-form'); const g = n => fm.elements[n].value.trim();
  const lines = DEP.lines.filter(l => (l.article || '').trim() && num(l.prix_total) != null);
  if (!lines.length) { toast('Ajoute au moins un article avec un prix'); return; }
  const common = { date_achat: g('date_achat') || today(), fournisseur: g('fournisseur') || null };
  const rows = lines.map(l => ({ ...common, article: l.article.trim(), ref: l.ref || null, categorie: l.categorie || 'Autre',
    quantite: num(l.quantite) ?? 1, prix_unitaire: num(l.prix_unitaire) ?? num(l.prix_total), prix_total: num(l.prix_total) }));
  btn.disabled = true;
  const { data, error } = await sb.from('depenses').insert(rows).select();
  if (error) { toast('Erreur : ' + error.message); btn.disabled = false; return; }
  S.depenses.unshift(...data);
  await uploadJustif(data.map(x => x.id));
  S.depenses.sort((a, b) => b.date_achat.localeCompare(a.date_achat));
  toast(`${data.length} dépenses enregistrées`); go('#/finances', true);
}
async function saveDepense(btn) {
  if (DEP.lines.length) return saveDepenseLines(btn);
  const fm = $('#dep-form'); const id = fm.dataset.id ? Number(fm.dataset.id) : null; const g = n => fm.elements[n].value.trim();
  const d = { article: g('article'), categorie: g('categorie') || 'Autre', date_achat: g('date_achat') || today(), fournisseur: g('fournisseur') || null, ref: g('ref') || null,
    quantite: num(g('quantite')) ?? 1, prix_unitaire: num(g('prix_unitaire')), prix_total: num(g('prix_total')) };
  if (d.prix_total == null && d.prix_unitaire != null) d.prix_total = Math.round(d.quantite * d.prix_unitaire * 100) / 100;
  if (!d.article) { toast("Indique l'article acheté"); return; }
  if (d.prix_total == null) { toast('Indique un prix'); return; }
  btn.disabled = true;
  const { data, error } = id ? await sb.from('depenses').update(d).eq('id', id).select().single() : await sb.from('depenses').insert(d).select().single();
  if (error) { toast('Erreur : ' + error.message); btn.disabled = false; return; }
  if (id) Object.assign(S.depenses.find(x => x.id === id), data); else S.depenses.unshift(data);
  await uploadJustif([data.id]);
  S.depenses.sort((a, b) => b.date_achat.localeCompare(a.date_achat));
  toast('Dépense enregistrée'); go('#/finances', true);
}

/* -------- Plusieurs articles sur un même ticket -------- */
function renderDepLines() {
  const fm = $('#dep-form'); if (!fm) return;
  fm.classList.toggle('multi', DEP.lines.length > 0);
  const el = $('#dep-lines'); if (!el) return;
  el.innerHTML = DEP.lines.map((l, i) => `
    <div class="dep-line" data-i="${i}">
      <div class="cl-head"><input class="cl-label" data-k="article" value="${esc(l.article)}" placeholder="Article"><b class="cl-cost">${eur(num(l.prix_total))}</b><button type="button" class="icon-mini" data-act="dl-del" data-i="${i}" aria-label="Retirer">${I.close}</button></div>
      <div class="cl-grid dl-grid">
        <label>Qté<input data-k="quantite" inputmode="decimal" value="${esc(l.quantite ?? 1)}"></label>
        <label>Prix unit.<input data-k="prix_unitaire" inputmode="decimal" value="${esc(l.prix_unitaire ?? '')}"></label>
        <label>Total<input data-k="prix_total" inputmode="decimal" value="${esc(l.prix_total ?? '')}"></label>
        <label>Catégorie<select data-k="categorie">${CATS.map(([k]) => `<option ${k === (l.categorie || 'Autre') ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
      </div>
    </div>`).join('');
  updateDepLinesTotal();
}
function updateDepLinesTotal() {
  const el = $('#dep-lines-total'); if (!el) return;
  const tot = DEP.lines.reduce((t, l) => t + (num(l.prix_total) || 0), 0);
  const diff = DEP.ticketTotal != null ? Math.round((DEP.ticketTotal - tot) * 100) / 100 : 0;
  el.innerHTML = `<span>Total des ${DEP.lines.length} lignes${DEP.ticketTotal != null ? `<small style="display:block;font-weight:700">Total du ticket : ${eur(DEP.ticketTotal)}${Math.abs(diff) >= 0.01 ? ` · écart ${eur(diff)}` : ' ✓'}</small>` : ''}</span><b>${eur(tot)}</b>`;
}

/* -------- Scan de tickets (OCR dans le téléphone, rien n'est envoyé ailleurs) -------- */
const DEP = { file: null, pending: null, lines: [], ticketTotal: null };
const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/';
let _tess;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return _tess ||= new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = TESS + 'tesseract.min.js';
    sc.onload = () => res(window.Tesseract); sc.onerror = () => { _tess = null; rej(new Error('Lecteur de ticket indisponible (connexion ?)')); };
    document.head.appendChild(sc);
  });
}
const amountRe = /(\d{1,4}(?:[ .]\d{3})*[.,]\d{2})(?!\d)/g;
const toAmount = v => Number(String(v).replace(/[ .](?=\d{3}\b)/g, '').replace(',', '.'));
function guessCat(txt) {
  const t = norm(txt);
  if (/tissu|coton|velours|popeline|poplin|lin\b|jersey|ouate|molleton|toile|isotherme|simili|daim|metre/.test(t)) return 'Tissus';
  if (/mercerie|bouton|fermeture|zip|fil\b|bobine|aiguille|elastique|biais|ruban|pression|anneau|mousqueton|sangle|passepoil/.test(t)) return 'Mercerie';
  if (/vistaprint|impression|flyer|carte|etiquette|publicite|badge/.test(t)) return 'Marketing';
  if (/port|livraison|expedition|envoi/.test(t)) return 'Frais de port';
  return null;
}
const sentence = s => { const x = s.toLowerCase().replace(/\s+-\s+/g, '-').replace(/\s+/g, ' ').trim(); return x.charAt(0).toUpperCase() + x.slice(1); };
function parseLines(lines, ticketTotal) {
  const items = []; let pending = null;
  const qtyRe = /(\d+(?:[.,]\d+)?)\s*[xX×*]\s*(\d+[.,]\d{2})/;
  const skip = /total|tva|btw|htva|remise|rendu|change|carte|cb\b|bancontact|visa|maestro|esp[eè]ces|cash|montant|taux|fid[eé]lit|ticket|op[eé]rateur|merci|nb article/i;
  for (const raw of lines) {
    const l = raw.replace(/\s+/g, ' ').trim();
    if (/^(sous[- ]?)?total\b/i.test(l)) break;
    const amounts = [...l.matchAll(amountRe)].map(m => m[1]);
    const q = l.match(qtyRe);
    const letters = (l.match(/[a-zà-ÿ]/gi) || []).length;
    if (q) {
      const before = l.slice(0, l.indexOf(q[0])).replace(/^[a-z]\s/i, '').trim();
      let desc = (before.match(/[a-zà-ÿ]/gi) || []).length >= 3 ? before : pending?.desc;
      const ref = (before.match(/[a-zà-ÿ]/gi) || []).length >= 3 ? (before.match(/^(\d{4,})\s/) || [])[1] : pending?.ref;
      if (!desc) continue;
      desc = desc.replace(/^\d{4,}\s+/, '');
      const qte_ = toAmount(q[1]), pu = toAmount(q[2]);
      const last = amounts.length ? toAmount(amounts[amounts.length - 1]) : null;
      const total = last != null && Math.abs(last - pu) > 0.001 ? last : Math.round(qte_ * pu * 100) / 100;
      items.push({ article: sentence(desc.replace(/\b(eur|€)\b/gi, '')), ref: ref || null, quantite: qte_, prix_unitaire: pu, prix_total: total });
      pending = null; continue;
    }
    if (letters >= 3 && amounts.length && !skip.test(l)) {
      const am = amounts[amounts.length - 1];
      let desc = l.slice(0, l.lastIndexOf(am)).replace(/\b(eur|€)\b/gi, '').trim();
      const ref = (desc.match(/^(\d{4,})\s/) || [])[1];
      desc = desc.replace(/^\d{4,}\s+/, '');
      if ((desc.match(/[a-zà-ÿ]/gi) || []).length >= 3) { const v = toAmount(am); items.push({ article: sentence(desc), ref: ref || null, quantite: 1, prix_unitaire: v, prix_total: v }); pending = null; continue; }
    }
    if (letters >= 3 && !amounts.length && !skip.test(l)) {
      pending = { desc: l, ref: (l.match(/^(\d{4,})\s/) || [])[1] };
    }
  }
  items.forEach(it => it.categorie = guessCat(it.article));
  // Remise globale (ex. -5 %) : répartie sur les lignes pour retomber sur le total payé
  const sum = items.reduce((t, i) => t + i.prix_total, 0);
  if (items.length > 1 && ticketTotal != null && ticketTotal < sum - 0.009 && ticketTotal > sum * 0.5) {
    const f = ticketTotal / sum; let acc = 0;
    items.forEach((it, k) => {
      it.prix_total = k === items.length - 1 ? Math.round((ticketTotal - acc) * 100) / 100 : Math.round(it.prix_total * f * 100) / 100;
      acc += it.prix_total; it.prix_unitaire = Math.round(it.prix_total / (it.quantite || 1) * 100) / 100; it.remise = true;
    });
  }
  return items;
}
function parseReceipt(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const out = {};
  // Total : lignes « total / à payer / montant », hors sous-total et TVA
  let total = null;
  const bad = /sous[- ]?total|tva|btw|htva|hors|rendu|change|remise|r[ée]duction|avantage|[ée]conomi|fid[ée]lit/i;
  // 1) le DERNIER « Total » (après remises) ; 2) sinon la plus grosse ligne total/montant/TTC
  const totals = lines.filter(l => /\btotal\b|net [àa] payer|[àa] payer/i.test(l) && !bad.test(l)).map(l => [...l.matchAll(amountRe)].pop()).filter(Boolean).map(m => toAmount(m[1])).filter(v => v > 0);
  if (totals.length) total = totals[totals.length - 1];
  else for (const l of lines) {
    if (/payer|montant|ttc|net\b|eur\b|€/i.test(l) && !bad.test(l)) {
      const m = [...l.matchAll(amountRe)]; if (m.length) { const v = toAmount(m[m.length - 1][1]); if (v > 0 && (total == null || v > total)) total = v; }
    }
  }
  if (total == null) { const all = [...text.matchAll(amountRe)].map(m => toAmount(m[1])).filter(v => v > 0 && v < 100000); if (all.length) total = Math.max(...all); }
  if (total != null) out.prix_total = Math.round(total * 100) / 100;
  // Date (« 14 novembre 2026 » ou « 14/11/2026 »)
  const MOISRE = ['janv', 'f[ée]v', 'mars', 'avr', 'mai', 'juin', 'juil', 'ao[uû]', 'sept', 'oct', 'nov', 'd[ée]c'];
  const dl = text.match(/(\d{1,2})(?:er)?\s+(janv\w*|f[ée]v\w*|mars|avr\w*|mai|juin|juil\w*|ao[uû]t|sept\w*|oct\w*|nov\w*|d[ée]c\w*)\.?\s+(\d{4})/i);
  if (dl) { const mi = MOISRE.findIndex(m => new RegExp('^' + m, 'i').test(dl[2])); if (mi >= 0) out.date_achat = `${dl[3]}-${String(mi + 1).padStart(2, '0')}-${String(dl[1]).padStart(2, '0')}`; }
  const dm = !out.date_achat && text.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);
  if (dm) {
    let [, dd, mm, yy] = dm; if (yy.length === 2) yy = '20' + yy;
    const iso = `${yy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    if (!isNaN(new Date(iso + 'T12:00:00')) && Number(mm) <= 12 && Number(dd) <= 31) out.date_achat = iso;
  }
  // Magasin : première ligne « textuelle »
  const shop = lines.find(l => (l.match(/[a-zà-ÿ]/gi) || []).length >= 4 && (l.match(/\d/g) || []).length <= 2 && !/ticket|facture|bienvenue|welcome|reçu|recu/i.test(l));
  if (shop) out.fournisseur = shop.replace(/[^\p{L}\p{N} &'.-]/gu, '').trim().replace(/\s+/g, ' ').toLowerCase().replace(/(^|\s)\p{L}/gu, c => c.toUpperCase()).slice(0, 60);
  // Fournisseur déjà connu dans tes dépenses ? (ex. « Mondial Tissus » plutôt que « MT-Mondial Textiles SA »)
  const ntext = norm(text);
  const known = uniq(S.depenses.map(d => d.fournisseur)).filter(f => f.length >= 4 && ntext.includes(norm(f))).sort((a, b) => b.length - a.length)[0];
  if (known) out.fournisseur = known;
  // Lignes d'articles (ex. « 315797 ISOTHERME RECTO - VERSO » puis « r 2 x 12.99EUR 25.98 »)
  out.lines = parseLines(lines, out.prix_total);
  // Catégorie probable
  const t = norm(text);
  if (/tissu|coton|velours|popeline|lin\b|jersey|ouate|molleton|toile|metre/.test(t)) out.categorie = 'Tissus';
  else if (/mercerie|bouton|fermeture|zip|fil\b|bobine|aiguille|elastique|biais|ruban|pression/.test(t)) out.categorie = 'Mercerie';
  else if (/vistaprint|impression|flyer|carte de visite|etiquette|publicite|instagram|facebook/.test(t)) out.categorie = 'Marketing';
  else if (/comptab|fiduciaire|expert/.test(t)) out.categorie = 'Comptable';
  return out;
}
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
const isPdf = f => f && (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''));
let _pdfjs;
async function loadPdfjs() {
  if (!_pdfjs) { _pdfjs = await import(PDFJS + 'pdf.min.mjs'); _pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; }
  return _pdfjs;
}
// Facture PDF : on lit d'abord le texte du PDF (exact) ; si c'est un scan sans texte, on passe la 1re page en image pour l'OCR
async function readPdf(file, status) {
  const pdfjs = await loadPdfjs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  let text = '';
  for (let p = 1; p <= Math.min(doc.numPages, 3); p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const rows = new Map();
    tc.items.forEach(it => { if (!it.str?.trim()) return; const y = Math.round(it.transform[5] / 3); if (!rows.has(y)) rows.set(y, []); rows.get(y).push(it); });
    text += [...rows].sort((a, b) => b[0] - a[0]).map(([, its]) => its.sort((a, b) => a.transform[4] - b.transform[4]).map(i => i.str).join(' ')).join('\n') + '\n';
  }
  if (text.replace(/\s/g, '').length > 40) return { text };
  status.textContent = 'PDF scanné : conversion de la page en image…';
  const page = await doc.getPage(1);
  const vp = page.getViewport({ scale: 2.2 });
  const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
  await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
  return { image: await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)) };
}
async function ocrImage(img, status) {
  const T = await loadTesseract();
  const worker = await T.createWorker('fra', 1, {
    workerPath: TESS + 'worker.min.js',
    corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1',
    langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/fra@1.0.0/4.0.0_best_int',
    logger: m => { if (m.status === 'recognizing text') status.textContent = `Lecture du ticket… ${Math.round(m.progress * 100)} %`; else if (/load|initiali/.test(m.status)) status.textContent = 'Chargement du lecteur (la 1re fois peut prendre quelques secondes)…'; }
  });
  const { data } = await worker.recognize(img);
  await worker.terminate();
  return data.text || '';
}
async function scanReceipt(file) {
  const status = $('#scan-status'), prev = $('#scan-preview');
  DEP.file = file;
  const pdf = isPdf(file);
  prev.innerHTML = pdf
    ? `<div class="justif"><span class="pdf-ico">PDF</span><span>${esc(file.name || 'Facture')} — jointe à la dépense</span></div>`
    : `<div class="justif"><img src="${URL.createObjectURL(file)}" alt="Ticket"><span>Ticket joint à la dépense</span></div>`;
  status.textContent = pdf ? 'Lecture de la facture PDF…' : 'Préparation du lecteur…';
  try {
    let text;
    if (pdf) { const r = await readPdf(file, status); text = r.text ?? await ocrImage(r.image, status); }
    else text = await ocrImage(await compressImage(file, 2000), status);
    const r = parseReceipt(text);

    const fm = $('#dep-form'); if (!fm) return;
    const set = (n, v) => { if (v != null && v !== '') fm.elements[n].value = v; };
    set('date_achat', r.date_achat);
    if (r.fournisseur && !fm.elements.fournisseur.value) set('fournisseur', r.fournisseur);
    if (r.prix_total != null) { set('prix_total', r.prix_total); if (!fm.elements.prix_unitaire.value) set('prix_unitaire', r.prix_total); if (!fm.elements.quantite.value) set('quantite', 1); }
    if (!fm.elements.article.value && r.fournisseur) set('article', 'Achat ' + r.fournisseur);
    if (r.categorie) { $('#d-cat').value = r.categorie; $$('[data-act=dcat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === r.categorie)); }
    if (r.lines.length > 1) {
      DEP.ticketTotal = r.prix_total ?? null;
      DEP.lines = r.lines.map(l => ({ ...l, categorie: l.categorie || r.categorie || 'Autre' }));
      renderDepLines();
    }
    const found = [r.date_achat && 'date', r.fournisseur && 'magasin', r.prix_total != null && 'total'].filter(Boolean);
    status.innerHTML = found.length ? `✓ Lu : ${found.join(', ')}${DEP.lines.length ? ` et <b>${DEP.lines.length} articles</b>${DEP.lines.some(l => l.remise) ? ' (remise du ticket répartie sur les lignes)' : ''}` : ''}. <b>Vérifie les champs</b> avant d'enregistrer.` : 'Je n\'ai pas réussi à lire ce ticket. Remplis les champs à la main ; le ticket sera quand même joint.';
  } catch (err) {
    status.textContent = err.message + ' — le ticket sera quand même joint à la dépense.';
  }
}

/* -------- Dashboard -------- */
function viewDashboard() {
  const D0 = S.dash;
  const custom = !!(D0.from || D0.to);
  const D = custom ? { ...D0, year: '', trim: '' } : { ...D0, from: '', to: '' };
  const statuts = ['Vendu', ...(D.termine ? ['Terminé'] : []), ...(D.offert ? ['Offert'] : [])];
  const sales = S.commandes.filter(c => statuts.includes(c.statut) && inPeriod(dateRef(c), D));
  const caArt = sales.reduce((s, c) => s + montant(c), 0);
  const caBons = S.bons.filter(b => inPeriod(b.date_achat, D)).reduce((s, b) => s + Number(b.montant_initial), 0);
  const ca = caArt + caBons;
  const nb = sales.reduce((s, c) => s + qte(c), 0);
  const paniers = new Set(sales.map(c => (c.cliente || '?') + '|' + dateRef(c))).size;
  const clients = new Set(sales.map(c => c.cliente).filter(Boolean)).size;
  const dep = S.depenses.filter(d => inPeriod(d.date_achat, D)).reduce((s, d) => s + (Number(d.prix_total) || 0), 0);
  // Mois de la période
  let mks = [];
  if (custom) {
    const f = (D.from || [...sales.map(c => dateRef(c))].sort()[0] || today()).slice(0, 7), t = (D.to || today()).slice(0, 7);
    let [y, m] = f.split('-').map(Number); const [ey, em] = t.split('-').map(Number);
    while ((y < ey || (y === ey && m <= em)) && mks.length < 60) { mks.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } }
  } else if (D.year) { const ms = D.trim ? [1, 2, 3].map(i => (D.trim - 1) * 3 + i) : [...Array(12).keys()].map(i => i + 1); mks = ms.map(m => `${D.year}-${String(m).padStart(2, '0')}`); }
  else mks = uniq(sales.map(c => dateRef(c).slice(0, 7)));
  if (D.year && !D.trim) { // on retire les mois vides de début et de fin
    const has = k => sales.some(c => dateRef(c).startsWith(k));
    while (mks.length > 1 && !has(mks[0])) mks.shift();
    while (mks.length > 1 && !has(mks[mks.length - 1]) && mks[mks.length - 1] > today().slice(0, 7)) mks.pop();
  }
  CHARTS.act = { type: 'activity', h: 240, months: mks.map(k => { const r = sales.filter(c => dateRef(c).startsWith(k)); return { label: D.year && !custom ? MOIS[Number(k.slice(5)) - 1] : `${MOIS[Number(k.slice(5)) - 1]} ${k.slice(2, 4)}`, q: r.reduce((s, c) => s + qte(c), 0), e: r.reduce((s, c) => s + montant(c), 0) }; }) };
  // Les achats du cercle « Moi » (pour moi, mes enfants…) ne comptent pas dans les classements de clientes
  const ext = sales.filter(c => norm(c.cercle) !== 'moi');
  const byClientE = sumBy(ext, c => c.cliente, montant), byClientQ = sumBy(ext, c => c.cliente, qte), byClientN = sumBy(ext, c => c.cliente, () => 1);
  const topCercle = sumBy(ext, c => c.cercle, qte);
  const byCercleQ = sumBy(sales, c => c.cercle, qte), byCercleE = new Map(sumBy(sales, c => c.cercle, montant));
  const byArtE = sumBy(sales, c => c.article, montant), byArtQ = sumBy(sales, c => c.article, qte);
  // « Le plus vendu » = acheté par le plus de clientes différentes (un gros achat d'une seule personne ne compte qu'une fois)
  const artClients = new Map();
  sales.forEach(c => { if (!artClients.has(c.article)) artClients.set(c.article, new Set()); artClients.get(c.article).add(norm(c.cliente) || '#' + c.id); });
  const qOfArt = new Map(byArtQ);
  const popular = [...artClients].map(([k, set]) => [k, set.size, qOfArt.get(k) || 0]).sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  const stock = S.commandes.filter(c => c.statut === 'En stock');
  const stockQ = stock.reduce((t, c) => t + qte(c), 0), stockV = stock.reduce((t, c) => t + montant(c), 0), stockC = stock.reduce((t, c) => t + (coutUnit(c) || 0) * qte(c), 0);
  const stockByArt = sumBy(stock, c => c.article + (c.taille ? ' ' + c.taille : ''), qte), stockValByArt = new Map(sumBy(stock, c => c.article + (c.taille ? ' ' + c.taille : ''), montant));
  const qOf = new Map(byArtQ);
  // Rentabilité unitaire moyenne (prix − coût matière) par article
  const margins = new Map();
  sales.forEach(c => { const cu = coutUnit(c); if (cu == null || c.prix_vente == null) return; const m = margins.get(c.article) || { s: 0, n: 0 }; m.s += prixArticle(c) - cu * qte(c); m.n += qte(c); margins.set(c.article, m); });
  const bestMargin = [...margins].map(([k, m]) => [k, m.s / m.n, m.s]).sort((a, b) => b[1] - a[1])[0];
  const kpi = (l, v, s = '') => `<div class="card kpi"><div class="l">${l}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ''}</div>`;
  const hero = (l, name, v) => `<div class="card hero-kpi"><div class="l">${l}</div><div class="name">${esc(name || '—')}</div><div class="v">${v}</div></div>`;
  const periodLabel = custom ? `${D.from ? 'du ' + fdate(D.from) : 'jusqu\''}${D.to ? ' au ' + fdate(D.to) : ' à aujourd\'hui'}` : D.year ? (D.trim ? `T${D.trim} ${D.year}` : D.year) : 'depuis le début';
  return `${pageHead('Dashboard', { right: settingsBtn })}
  <div class="toolbar">
    <div class="chips" style="padding-top:0">${years().map(y => chip('dset', 'year', y, y, !custom && D.year === y)).join('')}${chip('dset', 'year', '', 'Tout', !custom && !D.year)}</div>
    <div class="date-range"><span class="flabel">Du</span><input type="date" id="d-from" value="${esc(D0.from || '')}"><span class="flabel">au</span><input type="date" id="d-to" value="${esc(D0.to || '')}">${custom ? `<button class="icon-mini" data-act="drange-clear" aria-label="Effacer les dates">${I.close}</button>` : ''}</div>
    ${D.year && !custom ? `<div class="chips tight">${chip('dset', 'trim', '', 'Année', !D.trim)}${[1, 2, 3, 4].map(t => chip('dset', 'trim', String(t), 'Trim ' + t, String(D.trim) === String(t))).join('')}</div>` : ''}
    <div class="chips tight"><span class="flabel">Compter aussi</span>${chip('dtoggle', 'termine', '1', 'Terminé', D.termine)}${chip('dtoggle', 'offert', '1', 'Offert', D.offert)}</div>
  </div>

  <div class="dash-h">${I.chart}<span>Activité</span><small>${esc(periodLabel)}</small></div>
  <div class="kpis five">
    <div class="card kpi big"><div class="l">Entrées</div><div class="v">${eur(ca)}</div><div class="s">${caBons ? `Articles ${eur(caArt)} + bons d'achat ${eur(caBons)} · ` : ''}Résultat après dépenses : <b>${eur(ca - dep)}</b> (dépenses ${eur(dep)})</div></div>
    ${kpi('Articles vendus', nb)}${kpi('Panier moyen', eur(paniers ? caArt / paniers : 0), `${paniers} achat${paniers > 1 ? 's' : ''}`)}${kpi('Clientes', clients)}
  </div>
  <div class="card block chart-card" style="margin:12px 16px 0">
    <h3 style="margin-bottom:6px">Articles vendus et total des ventes par mois</h3>
    <div class="fig" data-chart="act" style="height:240px"></div>
    ${legend([['Nb d\'articles', '#e6ffc4'], ['Ventes (€)', '#6e5238']])}
  </div>

  <div class="dash-h">${I.user}<span>Clientes</span></div>
  <div class="hero-kpis">
    ${hero('Meilleure cliente', byClientE[0]?.[0], eur(byClientE[0]?.[1] || 0))}
    ${hero('Plus fidèle', byClientN[0]?.[0], (byClientN[0]?.[1] || 0) + ' commandes')}
    ${hero('Cercle principal', topCercle[0]?.[0], (topCercle[0]?.[1] || 0) + ' articles')}
  </div>
  <div class="card block" style="margin:12px 16px 0"><h3>Articles par cercle</h3>${byCercleQ.length ? barsList(byCercleQ, { color: 'var(--olive-600)', extra: k => eur(byCercleE.get(k) || 0) }) : '<p class="muted">Aucune vente.</p>'}</div>
  <div class="card block" style="margin:12px 16px 0"><h3>Top clientes <small class="muted">(hors cercle « Moi »)</small></h3>${byClientE.length ? barsList(byClientE.slice(0, 8), { fmt: eur, extra: k => (byClientN.find(x => x[0] === k)?.[1] || 0) + ' cmd · ' + (byClientQ.find(x => x[0] === k)?.[1] || 0) + ' art.' }) : '<p class="muted">Aucune vente.</p>'}</div>

  <div class="dash-h">${I.bag}<span>Produits</span></div>
  <div class="hero-kpis two">
    ${hero('Le plus vendu', popular[0]?.[0], popular[0] ? `${popular[0][1]} clientes · ${popular[0][2]} pièces` : '—')}
    ${hero('Le plus rentable', bestMargin?.[0], bestMargin ? `+${eur(bestMargin[1])} / pièce` : '—')}
  </div>
  <div class="card block" style="margin:12px 16px 0"><h3>Ventes par article</h3>${byArtE.length ? barsList(byArtE, { fmt: eur, extra: k => (qOf.get(k) || 0) + ' pc' }) : '<p class="muted">Aucune vente.</p>'}</div>

  <div class="dash-h">${I.box}<span>Stock</span><small>aujourd'hui</small></div>
  <div class="kpis five">
    <div class="card kpi"><div class="l">Pièces en stock</div><div class="v">${stockQ}</div></div>
    <div class="card kpi"><div class="l">Valeur de vente</div><div class="v">${eur(stockV)}</div></div>
    <div class="card kpi"><div class="l">Coût matière</div><div class="v">${eur(stockC)}</div></div>
  </div>
  ${stock.length ? `<div class="card block" style="margin:12px 16px 0"><h3>Stock par article</h3>${barsList(stockByArt, { color: '#c8a27a', extra: k => eur(stockValByArt.get(k) || 0) })}<a class="btn ghost" style="margin-top:12px;width:100%" href="#/commandes?statut=${encodeURIComponent('En stock')}">Voir les pièces en stock</a></div>` : '<p class="hint pad-x">Aucune pièce au statut « En stock ». Le stock n\'est jamais compté dans les ventes.</p>'}
  <p class="hint pad-x" style="margin-top:14px">Les montants comptent les commandes « Vendu » à leur date de vente${D.termine || D.offert ? ', plus ' + [D.termine && '« Terminé »', D.offert && '« Offert »'].filter(Boolean).join(' et ') : ''}. Les prix sont les prix réellement payés (prix d'ami compris), pas ceux du catalogue. Le plus vendu = l'article acheté par le plus de clientes différentes. Rentabilité = prix payé − prix de revient (hors temps de travail).</p>
  <div class="spacer"></div>
  ${nav('dashboard')}`;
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
      <label class="menu-item scan-item">${I.camera}<span><b>Scanner un ticket</b><small>Photo ou facture PDF → nouvelle dépense</small></span><input type="file" accept="image/*,application/pdf,.pdf" hidden id="set-scan"></label>
      <button class="menu-item" data-m="pay">${I.euro} Paiement par QR code (IBAN)</button>
      <button class="menu-item" data-m="refresh">${I.refresh} Actualiser les données</button>
      <button class="menu-item" data-m="csv-c">${I.download} Exporter les commandes (Excel)</button>
      <button class="menu-item" data-m="csv-d">${I.download} Exporter les dépenses (Excel)</button>
      <button class="menu-item" data-m="csv-a">${I.download} Exporter le catalogue (Excel)</button>
      <button class="menu-item" data-m="csv-b">${I.download} Exporter les bons d'achat (Excel)</button>
      <button class="menu-item" data-m="csv-u">${I.download} Exporter les utilisations de bons (Excel)</button>
      <button class="menu-item" data-m="logout">${I.logout} Se déconnecter</button>
    </div>
    <p class="hint" style="margin:14px 4px 0">Connectée : ${esc(S.session?.user?.email)}</p>`);
  m.addEventListener('click', async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; m.remove();
    const k = b.dataset.m;
    if (k === 'pay') openPaySettings();
    if (k === 'refresh') { await loadAll(); route(); toast('Données à jour'); }
    if (k === 'csv-c') exportCsv('commandes', S.commandes.map(c => ({ ...c, prix_article_total: c.prix_vente != null ? prixArticle(c) : null, paye_par_bon: payeParBon(c) || null, prix_paye_total: c.prix_vente != null ? r2(montant(c)) : null, bons_utilises: cmdUtils(c).map(u => bonById(u.bon_id)?.reference).join(' ') })), ['id', 'type', 'article', 'version', 'taille', 'quantite', 'nb_tissus', 'tissu1', 'tissu2', 'delai', 'statut', 'cliente', 'note', 'cercle', 'prix_vente', 'prix_article_total', 'paye_par_bon', 'prix_paye_total', 'bons_utilises', 'date_vente', 'created_at']);
    if (k === 'csv-b') exportCsv('bons-achat', S.bons.map(b => ({ ...b, montant_utilise: bonUsed(b), solde: bonSolde(b), statut: BON_ST[bonStatut(b)].l })), ['reference', 'acheteur', 'beneficiaire', 'date_achat', 'date_validite', 'montant_initial', 'montant_utilise', 'solde', 'statut', 'note']);
    if (k === 'csv-u') exportCsv('bons-utilisations', S.utilisations.map(u => { const c = S.commandes.find(x => x.id === u.commande_id); return { ...u, bon: bonById(u.bon_id)?.reference, commande: u.commande_num, article: c?.article || '(commande supprimée)', cliente: c?.cliente, etat: u.annule_le ? 'Annulée' : 'Active', annule_le: u.annule_le ? u.annule_le.slice(0, 10) : null }; }), ['bon', 'date_utilisation', 'commande', 'article', 'cliente', 'montant', 'etat', 'annule_le']);
    if (k === 'csv-d') exportCsv('depenses', S.depenses, ['date_achat', 'categorie', 'fournisseur', 'ref', 'article', 'quantite', 'prix_unitaire', 'prix_total']);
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

/* ============================ Paiement par QR (virement SEPA / EPC) ============================ */
let _qrLib;
function loadQrLib() {
  if (window.qrcode) return Promise.resolve(window.qrcode);
  return _qrLib ||= new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = '/qrcode.js';
    s.onload = () => res(window.qrcode); s.onerror = () => { _qrLib = null; rej(new Error('QR indisponible hors ligne')); };
    document.head.appendChild(s);
  });
}
const cleanIban = v => String(v || '').replace(/\s+/g, '').toUpperCase();
const fmtIban = v => cleanIban(v).replace(/(.{4})/g, '$1 ').trim();
function ibanValid(v) {
  const s = cleanIban(v);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  const r = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, c => c.charCodeAt(0) - 55);
  let m = 0; for (const ch of r) m = (m * 10 + Number(ch)) % 97;
  return m === 1;
}
const ascii = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\x7E]/g, '');
// Format EPC069-12 (QR « Scan & Pay » reconnu par les apps bancaires belges et européennes)
function epcPayload({ nom, iban, bic, montant, texte }) {
  return ['BCD', '002', '1', 'SCT', (bic || '').trim().toUpperCase(), ascii(nom).slice(0, 70), cleanIban(iban),
    montant > 0 ? 'EUR' + Number(montant).toFixed(2) : '', '', '', ascii(texte).slice(0, 140)].join('\n');
}
async function qrSvg(text) {
  const qrcode = await loadQrLib();
  const q = qrcode(0, 'M'); q.addData(text, 'Byte'); q.make();
  return q.createSvgTag({ cellSize: 6, margin: 3, scalable: true });
}
const payCfg = () => S.params.paiement || {};

function openPaySettings(after) {
  const p = payCfg();
  const m = modal(`<h2>Paiement par QR code</h2>
    <p class="muted" style="margin-top:-4px">Ces infos servent à créer le QR code que ta cliente scanne avec l'app de sa banque. Elles restent dans ta base, réservée à vos comptes.</p>
    <form id="pay-form" class="form" style="padding:0" autocomplete="off">
      <div class="field"><label for="p-nom">Nom du bénéficiaire (tel qu'à la banque)</label><input id="p-nom" value="${esc(p.nom || '')}" placeholder="Ex. Laurence Dupont" required></div>
      <div class="field"><label for="p-iban">IBAN</label><input id="p-iban" value="${esc(fmtIban(p.iban || ''))}" placeholder="BE00 0000 0000 0000" autocapitalize="characters" required></div>
      <div class="field"><label for="p-bic">BIC <span class="muted">(facultatif)</span></label><input id="p-bic" value="${esc(p.bic || '')}" autocapitalize="characters"></div>
      <div class="field"><label for="p-com">Début de la communication</label><input id="p-com" value="${esc(p.prefixe ?? 'Laurelli Couture')}"></div>
      <div id="p-err"></div>
      <button class="btn primary">Enregistrer</button>
    </form>`);
  $('#p-iban', m).addEventListener('change', e => { e.target.value = fmtIban(e.target.value); });
  $('#pay-form', m).addEventListener('submit', async e => {
    e.preventDefault();
    const v = { nom: $('#p-nom', m).value.trim(), iban: cleanIban($('#p-iban', m).value), bic: $('#p-bic', m).value.trim().toUpperCase(), prefixe: $('#p-com', m).value.trim() };
    if (!ibanValid(v.iban)) { $('#p-err', m).innerHTML = '<div class="msg-err">Cet IBAN ne semble pas valide. Vérifie les chiffres.</div>'; return; }
    const { error } = await sb.from('parametres').upsert({ cle: 'paiement', valeur: v, updated_at: new Date().toISOString() });
    if (error) { toast('Erreur : ' + error.message); return; }
    S.params.paiement = v; m.remove(); toast('Coordonnées bancaires enregistrées');
    if (after) after();
  });
}

async function openPayment(id) {
  const c = S.commandes.find(x => x.id === id); if (!c) return;
  if (!payCfg().iban) { openPaySettings(() => openPayment(id)); return; }
  const others = S.commandes.filter(x => x.id !== id && c.cliente && x.cliente === c.cliente && !['Vendu', 'Offert'].includes(x.statut) && x.prix_vente != null && resteAPayer(x) > 0.004);
  const sel = new Set([id]);
  const m = modal(`<div class="pay">
    <h2>Paiement${c.cliente ? ' · ' + esc(c.cliente) : ''}</h2>
    <div class="qr-box" id="qr-box"><div class="muted">Création du QR code…</div></div>
    <div class="pay-amount"><label for="pay-m">Montant</label><div class="amt"><input id="pay-m" inputmode="decimal"><span>€</span></div></div>
    <div class="pay-com" id="pay-com"></div>
    ${others.length ? `<div class="pay-others"><div class="flabel" style="margin-bottom:6px">Ajouter d'autres commandes de ${esc(c.cliente)}</div>
      ${[c, ...others].map(o => `<label class="pay-line"><input type="checkbox" value="${o.id}" ${o.id === id ? 'checked' : ''}><span>${esc(o.article)}${o.taille ? ' ' + esc(o.taille) : ''}${qte(o) > 1 ? ' ×' + qte(o) : ''} <small class="muted">#${o.id} · ${esc(st(o.statut).short)}${payeParBon(o) ? ' · bon −' + eur(payeParBon(o)) : ''}</small></span><b>${eur(resteAPayer(o))}</b></label>`).join('')}</div>` : ''}
    <div class="pay-help"><b>Comment payer :</b> ta cliente ouvre <b>l'app de sa banque</b> (KBC, Belfius, ING, BNP Paribas Fortis, Argenta…), choisit la fonction de scan de QR code de l'app et valide le virement.<br><span class="muted">L'appareil photo du téléphone ou l'app Bancontact Pay ne savent pas lire ce QR code : ils affichent « lien invalide ».</span></div>
    <div class="btn-row" style="margin-top:8px"><button class="btn ghost" data-r="copy-iban">${I.copy} Copier l'IBAN</button><button class="btn ghost" data-r="copy-com">${I.copy} Copier la com.</button></div>
    <div class="btn-row"><button class="btn ghost" data-r="close">Fermer</button><button class="btn primary" data-r="sold">${I.bag} Payé : marquer vendu</button></div>
    <button class="link-btn small" data-r="cfg">Modifier mes coordonnées bancaires</button>
  </div>`);
  const amt = $('#pay-m', m);
  let manual = false;
  const items = () => S.commandes.filter(x => sel.has(x.id));
  const texte = () => `${payCfg().prefixe ?? 'Laurelli Couture'} ${items().map(x => `#${x.id}`).join(' ')} ${items().length === 1 ? c.article : items().length + ' articles'}`.trim();
  async function refresh() {
    if (!manual) amt.value = items().reduce((s, x) => s + resteAPayer(x), 0).toFixed(2).replace('.', ',');
    const val = num(amt.value) || 0;
    $('#pay-com', m).innerHTML = `<span>Communication</span><b>${esc(ascii(texte()))}</b><span>Bénéficiaire</span><b>${esc(payCfg().nom)} · ${esc(fmtIban(payCfg().iban))}</b>`;
    try { $('#qr-box', m).innerHTML = await qrSvg(epcPayload({ ...payCfg(), montant: val, texte: texte() })); }
    catch (err) { $('#qr-box', m).innerHTML = `<div class="msg-err">${esc(err.message)}</div>`; }
  }
  amt.addEventListener('input', () => { manual = true; clearTimeout(amt._t); amt._t = setTimeout(refresh, 250); });
  m.addEventListener('change', e => { if (e.target.type === 'checkbox') { const v = Number(e.target.value); e.target.checked ? sel.add(v) : sel.delete(v); manual = false; refresh(); } });
  m.addEventListener('click', async e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    if (b.dataset.r === 'close') m.remove();
    if (b.dataset.r === 'copy-iban' || b.dataset.r === 'copy-com') {
      const txt = b.dataset.r === 'copy-iban' ? cleanIban(payCfg().iban) : ascii(texte());
      try { await navigator.clipboard.writeText(txt); toast('Copié : ' + txt); } catch { toast(txt); }
    }
    if (b.dataset.r === 'cfg') { m.remove(); openPaySettings(() => openPayment(id)); }
    if (b.dataset.r === 'sold') {
      b.disabled = true;
      const ids = [...sel]; const d = today();
      // Si le montant encaissé diffère (prix d'ami, réduction…), on enregistre le prix réellement payé
      const paid = num(amt.value), base = items().reduce((t, x) => t + resteAPayer(x), 0);
      const withBon = items().some(x => payeParBon(x) > 0);
      const factor = !withBon && paid != null && base > 0 && Math.abs(paid - base) > 0.004 ? paid / base : 1;
      for (const x of items()) {
        const upd = { statut: 'Vendu', date_vente: x.date_vente || d };
        if (factor !== 1) upd.prix_vente = Math.round(Number(x.prix_vente) * factor * 100) / 100;
        if (factor !== 1 && items().length === 1) upd.prix_vente = Math.round(paid / qte(x) * 100) / 100;
        const { error } = await sb.from('commandes').update(upd).eq('id', x.id);
        if (error) { toast('Erreur : ' + error.message); b.disabled = false; return; }
        Object.assign(x, upd);
      }
      m.remove(); toast(ids.length > 1 ? `${ids.length} commandes vendues` : 'Commande vendue'); route();
    }
  });
  refresh();
}

/* ============================ Bons d'achat ============================ */
// Le solde et le statut ne sont jamais stockés : ils sont recalculés à partir des utilisations non annulées.
const BON_ST = {
  actif: { l: 'Actif', cls: 'st-vendu' },
  partiel: { l: 'Partiellement utilisé', cls: 'st-materiel' },
  epuise: { l: 'Épuisé', cls: 'st-stock' },
  expire: { l: 'Expiré', cls: 'st-nondispo' }
};
const r2 = v => Math.round((Number(v) || 0) * 100) / 100;
const utilsActives = () => S.utilisations.filter(u => !u.annule_le);
const bonUsed = b => r2(utilsActives().filter(u => u.bon_id === b.id).reduce((t, u) => t + Number(u.montant), 0));
const bonSolde = b => r2(Number(b.montant_initial) - bonUsed(b));
const bonExpire = b => b.date_validite && b.date_validite < today();
function bonStatut(b) {
  const s = bonSolde(b);
  if (s <= 0.004) return 'epuise';
  if (bonExpire(b)) return 'expire';
  return bonUsed(b) > 0 ? 'partiel' : 'actif';
}
const bonBadge = b => { const k = bonStatut(b); return `<span class="badge ${BON_ST[k].cls}">${I.gift}${BON_ST[k].l}</span>`; };
const cmdUtils = c => utilsActives().filter(u => u.commande_id === c.id);
const payeParBon = c => r2(cmdUtils(c).reduce((t, u) => t + Number(u.montant), 0));
// Le montant d'un bon utilisé est DÉDUIT du prix payé (prix_vente) par la base : prix_vente = ce que la cliente paie encore
const resteAPayer = c => r2(Math.max(0, montant(c)));
const prixArticle = c => r2(montant(c) + payeParBon(c));
async function refreshCmd(id) {
  const { data } = await sb.from('commandes').select('*').eq('id', id).single();
  const c = S.commandes.find(x => x.id === id); if (data && c) Object.assign(c, data);
}
const bonById = id => S.bons.find(b => b.id === id);
const bonsUtilisables = () => S.bons.filter(b => bonSolde(b) > 0.004 && !bonExpire(b));

function viewBons() {
  const f = S.fin.bonSt || '';
  const list = S.bons.filter(b => !f || bonStatut(b) === f);
  const circulation = S.bons.filter(b => !bonExpire(b)).reduce((t, b) => t + Math.max(0, bonSolde(b)), 0);
  const y = S.fin.year;
  const vendusPeriode = S.bons.filter(b => !y || (b.date_achat || '').startsWith(y));
  const counts = Object.fromEntries(Object.keys(BON_ST).map(k => [k, S.bons.filter(b => bonStatut(b) === k).length]));
  return `
  <div class="kpis">
    <div class="card kpi big"><div class="l">Solde des bons en circulation</div><div class="v">${eur(circulation)}</div><div class="s">Marchandise encore due aux bénéficiaires (bons non expirés)</div></div>
    <div class="card kpi"><div class="l">Bons vendus ${y ? 'en ' + y : ''}</div><div class="v">${eur(vendusPeriode.reduce((t, b) => t + Number(b.montant_initial), 0))}</div><div class="s">${vendusPeriode.length} bon${vendusPeriode.length > 1 ? 's' : ''} · compté${vendusPeriode.length > 1 ? 's' : ''} dans les ventes</div></div>
    <div class="card kpi"><div class="l">Déjà utilisés</div><div class="v">${eur(S.bons.reduce((t, b) => t + bonUsed(b), 0))}</div><div class="s">dans des commandes</div></div>
  </div>
  <p class="hint pad-x" style="margin-top:10px">Un bon est compté dans les ventes le jour de son achat (même s'il expire sans être utilisé). Quand il sert, son montant est déduit du prix payé de la commande : rien n'est compté deux fois.</p>
  <div class="chips pad-x">${chip('bon-st', 'st', '', 'Tous', !f, S.bons.length)}${Object.entries(BON_ST).map(([k, v]) => chip('bon-st', 'st', k, v.l, f === k, counts[k])).join('')}</div>
  ${list.length ? `<div class="list grid2" style="margin-top:10px">${list.map(b => `
    <a class="card bon-card" href="#/bon/${b.id}">
      <div class="bon-ref">${esc(b.reference)}</div>
      <div class="main">
        <div class="title">${esc(b.beneficiaire || '—')}</div>
        <div class="meta">Offert par ${esc(b.acheteur || '—')} · ${fdate(b.date_achat)}</div>
        <div class="foot">${bonBadge(b)}<span class="muted small">jusqu'au ${fdate(b.date_validite)}</span></div>
      </div>
      <div class="bon-solde"><b>${eur(bonSolde(b))}</b><small>sur ${eur(b.montant_initial)}</small></div>
    </a>`).join('')}</div>` : `<div class="empty">${I.gift}${S.bons.length ? 'Aucun bon avec ce statut.' : 'Aucun bon d\'achat pour l\'instant.'}</div>`}
  <div class="spacer"></div><div class="spacer"></div>
  <a class="fab" href="#/bon-edit/new" aria-label="Nouveau bon d'achat">${I.plus}</a>`;
}

function viewBon(id) {
  const b = bonById(Number(id));
  if (!b) return `${pageHead('Bon d\'achat', { back: true })}<div class="empty">Bon introuvable.</div>${nav('finances')}`;
  const hist = S.utilisations.filter(u => u.bon_id === b.id).sort((a, c) => (c.date_utilisation || '').localeCompare(a.date_utilisation || '') || c.id - a.id);
  const used = bonUsed(b), solde = bonSolde(b);
  return `${pageHead(b.reference, { back: true, right: `<a class="icon-btn" href="#/bon-edit/${b.id}" aria-label="Modifier">${I.edit}</a>` })}
  <div class="form">
    <div class="card detail-card bon-detail">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div><div class="sub" style="margin:0">Bon d'achat pour</div><h1>${esc(b.beneficiaire || '—')}</h1><div class="sub">Offert par ${esc(b.acheteur || '—')}</div></div>
        ${bonBadge(b)}
      </div>
      <div class="trio">
        <div><span>Montant</span><b>${eur(b.montant_initial)}</b></div>
        <div><span>Utilisé</span><b>${eur(used)}</b></div>
        <div><span>Solde</span><b class="ok">${eur(solde)}</b></div>
      </div>
      <div class="progress" style="margin-top:12px"><i style="width:${Math.min(100, used / Number(b.montant_initial) * 100)}%"></i></div>
      <dl class="kv" style="margin-top:14px">
        <dt>Acheté le</dt><dd>${fdate(b.date_achat)}</dd>
        <dt>Valable jusqu'au</dt><dd>${fdate(b.date_validite)}${bonExpire(b) ? ' <span class="tag">expiré</span>' : ''}</dd>
        ${b.note ? `<dt>Note</dt><dd>${esc(b.note)}</dd>` : ''}
      </dl>
    </div>
    <div class="card block" style="margin:0">
      <h3>${I.clipboard} Historique des utilisations</h3>
      ${hist.length ? `<div class="hist">${hist.map(u => {
        const c = u.commande_id && S.commandes.find(x => x.id === u.commande_id);
        return `<div class="hist-row ${u.annule_le ? 'annule' : ''}">
          <div><b>${fdate(u.date_utilisation)}</b> · ${c ? `<a class="ulink" href="#/commande/${c.id}">Commande #${u.commande_num} · ${esc(c.article)}</a>` : `Commande #${u.commande_num} <span class="muted">(supprimée)</span>`}
          ${u.annule_le ? `<div class="muted small">Annulée le ${fdate(u.annule_le.slice(0, 10))}</div>` : ''}</div>
          <b class="nw">${u.annule_le ? '<s>' + eur(u.montant) + '</s>' : '− ' + eur(u.montant)}</b></div>`;
      }).join('')}</div>` : '<p class="muted" style="margin:0">Ce bon n\'a pas encore été utilisé.</p>'}
    </div>
    ${!S.utilisations.some(u => u.bon_id === b.id) ? `<button class="btn danger" data-act="del-bon" data-id="${b.id}">${I.trash} Supprimer ce bon</button>` : '<p class="hint" style="margin:0">Un bon déjà utilisé ne peut pas être supprimé : son historique doit rester. Annule ses utilisations si besoin.</p>'}
  </div>
  ${nav('finances')}`;
}

function viewBonEdit(id) {
  const b = id === 'new' ? { date_achat: today() } : bonById(Number(id)) || {};
  const clients = uniq(S.commandes.map(c => c.cliente).concat(S.bons.flatMap(x => [x.acheteur, x.beneficiaire])));
  const oneYear = d => { const x = new Date(d + 'T12:00:00'); x.setFullYear(x.getFullYear() + 1); return x.toLocaleDateString('sv-SE'); };
  return `${pageHead(b.id ? 'Modifier ' + b.reference : 'Nouveau bon d\'achat', { back: true })}
  <form class="form" id="bon-form" data-id="${b.id || ''}" autocomplete="off">
    <div class="card fieldset">
      ${b.id ? '' : '<div class="hint">La référence (BA-001, BA-002…) est créée automatiquement à l\'enregistrement.</div>'}
      <div class="row2">
        <div class="field"><label for="b-ach">Acheteur</label><input id="b-ach" name="acheteur" list="dl-cl" value="${esc(b.acheteur)}" placeholder="Qui l'achète"></div>
        <div class="field"><label for="b-ben">Bénéficiaire</label><input id="b-ben" name="beneficiaire" list="dl-cl" value="${esc(b.beneficiaire)}" placeholder="Qui va l'utiliser"></div>
      </div>
      <div class="row2">
        <div class="field"><label for="b-date">Date d'achat</label><input id="b-date" type="date" name="date_achat" value="${esc(b.date_achat)}"></div>
        <div class="field"><label for="b-val">Valable jusqu'au</label><input id="b-val" type="date" name="date_validite" value="${esc(b.date_validite || oneYear(b.date_achat))}"></div>
      </div>
      <div class="field"><label for="b-mt">Montant du bon (€)</label><input id="b-mt" name="montant_initial" inputmode="decimal" value="${esc(b.montant_initial ?? '')}" placeholder="Ex. 50"></div>
      ${b.id && bonUsed(b) > 0 ? `<div class="hint">Déjà utilisé : ${eur(bonUsed(b))}. Le montant ne peut pas descendre en dessous.</div>` : ''}
      <div class="field"><label for="b-note">Note</label><textarea id="b-note" name="note" style="min-height:60px" placeholder="Occasion, message…">${esc(b.note)}</textarea></div>
    </div>
    <datalist id="dl-cl">${clients.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
  </form>
  <div class="sticky-save"><button class="btn primary" style="width:100%" data-act="save-bon">Enregistrer</button></div>
  ${nav('finances')}`;
}
async function saveBon(btn) {
  const fm = $('#bon-form'); const id = fm.dataset.id ? Number(fm.dataset.id) : null; const g = n => fm.elements[n].value.trim();
  const d = { acheteur: g('acheteur') || null, beneficiaire: g('beneficiaire') || null, date_achat: g('date_achat') || today(), date_validite: g('date_validite') || null, montant_initial: num(g('montant_initial')), note: g('note') || null };
  if (!d.montant_initial || d.montant_initial <= 0) { toast('Indique le montant du bon'); return; }
  if (!d.beneficiaire && !d.acheteur) { toast('Indique au moins l\'acheteur ou le bénéficiaire'); return; }
  btn.disabled = true;
  const { data, error } = id ? await sb.from('bons_achat').update(d).eq('id', id).select().single() : await sb.from('bons_achat').insert(d).select().single();
  if (error) { toast(error.message); btn.disabled = false; return; }
  if (id) Object.assign(bonById(id), data); else S.bons.unshift(data);
  toast(id ? 'Bon modifié' : `Bon ${data.reference} créé`); go(`#/bon/${data.id}`, true);
}

// Bloc « Paiement » dans la fiche commande
function cmdBonBlock(c) {
  if (c.prix_vente == null) return '';
  const us = cmdUtils(c), total = prixArticle(c), paid = payeParBon(c), reste = resteAPayer(c);
  const canUse = reste > 0.004 && bonsUtilisables().some(b => !us.some(u => u.bon_id === b.id));
  if (!us.length && !canUse) return '';
  return `<div class="card block">
    <h3>${I.gift} Bon d'achat</h3>
    ${us.length ? `<div class="hist">${us.map(u => { const b = bonById(u.bon_id); return `<div class="hist-row">
      <div><a class="ulink" href="#/bon/${b.id}"><b>${esc(b.reference)}</b></a> · ${esc(b.beneficiaire || '')}<div class="muted small">${fdate(u.date_utilisation)}</div></div>
      <div class="hist-act"><b class="nw">− ${eur(u.montant)}</b><button class="link-btn small" data-act="bon-edit-util" data-id="${u.id}">Modifier</button><button class="link-btn small danger-l" data-act="bon-cancel-util" data-id="${u.id}">Annuler</button></div></div>`; }).join('')}</div>` : ''}
    <dl class="kv pay-split" style="margin-top:${us.length ? 12 : 0}px">
      <dt>Prix de l'article</dt><dd>${eur(total)}</dd>
      <dt>Payé par bon</dt><dd>− ${eur(paid)}</dd>
      <dt>Prix payé</dt><dd><b>${eur(reste)}</b></dd>
    </dl>
    ${canUse ? `<button class="btn soft" style="width:100%;margin-top:12px" data-act="bon-use" data-id="${c.id}">${I.gift} Utiliser un bon d'achat</button>` : ''}
  </div>`;
}

// Fenêtre : utiliser (ou modifier) un bon sur une commande
function openBonUse(cmdId, utilId) {
  const c = S.commandes.find(x => x.id === cmdId); if (!c) return;
  const edit = utilId ? S.utilisations.find(u => u.id === utilId) : null;
  const used = cmdUtils(c).filter(u => !edit || u.id !== edit.id);
  const choices = edit ? [bonById(edit.bon_id)] : bonsUtilisables().filter(b => !used.some(u => u.bon_id === b.id));
  if (!choices.length) { toast('Aucun bon disponible'); return; }
  const resteHors = r2(montant(c) + (edit ? Number(edit.montant) : 0)); // prix payé avant cette utilisation
  const dispo = b => r2(bonSolde(b) + (edit && edit.bon_id === b.id ? Number(edit.montant) : 0));
  const maxFor = b => r2(Math.min(dispo(b), resteHors));
  let cur = choices[0];
  const m = modal(`<h2>${edit ? 'Modifier l\'utilisation' : 'Utiliser un bon d\'achat'}</h2>
    <p class="muted" style="margin-top:-4px">Commande #${c.id} · ${esc(c.article)} · ${eur(montant(c))}</p>
    <div class="field"><label>Bon</label>
      <div class="bon-pick">${choices.map((b, i) => `<label class="pay-line"><input type="radio" name="bon" value="${b.id}" ${i === 0 ? 'checked' : ''} ${edit ? 'disabled' : ''}><span><b>${esc(b.reference)}</b> · ${esc(b.beneficiaire || b.acheteur || '')}<small class="muted" style="display:block">valable jusqu'au ${fdate(b.date_validite)}</small></span><b>${eur(dispo(b))}</b></label>`).join('')}</div>
    </div>
    <div class="pay-amount"><label for="bu-m">Montant à déduire</label><div class="amt"><input id="bu-m" inputmode="decimal"><span>€</span></div></div>
    <div class="hint" id="bu-max"></div>
    <dl class="kv pay-split" id="bu-calc" style="margin:12px 0"></dl>
    <div id="bu-err"></div>
    <div class="btn-row"><button class="btn ghost" data-r="close">Annuler</button><button class="btn primary" data-r="ok">${edit ? 'Enregistrer' : 'Confirmer'}</button></div>`);
  const inp = $('#bu-m', m);
  const calc = () => {
    const v = num(inp.value) || 0, mx = maxFor(cur);
    $('#bu-max', m).textContent = `Maximum : ${eur(mx)} (solde du bon ${eur(dispo(cur))}, prix à payer ${eur(resteHors)})`;
    const solde = r2(dispo(cur) - v);
    $('#bu-calc', m).innerHTML = `<dt>Prix de l'article</dt><dd>${eur(prixArticle(c))}</dd><dt>Payé par bon</dt><dd>− ${eur(prixArticle(c) - resteHors + v)}</dd><dt>Prix payé</dt><dd><b>${eur(Math.max(0, resteHors - v))}</b></dd><dt>Bon ${esc(cur.reference)}</dt><dd>${solde <= 0.004 ? '<b>épuisé</b>' : 'reste ' + eur(solde)}</dd>`;
    $('#bu-err', m).innerHTML = v > mx + 0.004 ? '<div class="msg-err">Le montant dépasse le maximum autorisé.</div>' : '';
  };
  inp.value = String(edit ? Number(edit.montant) : maxFor(cur)).replace('.', ',');
  calc();
  inp.addEventListener('input', calc);
  m.addEventListener('change', e => { if (e.target.name === 'bon') { cur = bonById(Number(e.target.value)); inp.value = String(maxFor(cur)).replace('.', ','); calc(); } });
  m.addEventListener('click', async e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    if (b.dataset.r === 'close') { m.remove(); return; }
    const v = r2(num(inp.value));
    if (!v || v <= 0) { $('#bu-err', m).innerHTML = '<div class="msg-err">Indique un montant.</div>'; return; }
    if (v > maxFor(cur) + 0.004) { calc(); return; }
    b.disabled = true;
    const q = edit
      ? sb.from('bon_utilisations').update({ montant: v }).eq('id', edit.id).select().single()
      : sb.from('bon_utilisations').insert({ bon_id: cur.id, commande_id: c.id, commande_num: c.id, montant: v, date_utilisation: today() }).select().single();
    const { data, error } = await q;
    if (error) { $('#bu-err', m).innerHTML = `<div class="msg-err">${esc(error.message)}</div>`; b.disabled = false; return; }
    if (edit) Object.assign(edit, data); else S.utilisations.push(data);
    await refreshCmd(c.id);
    m.remove(); toast(edit ? 'Utilisation modifiée' : `${eur(v)} déduits du bon ${cur.reference}`); route();
  });
}
async function cancelBonUse(utilId) {
  const u = S.utilisations.find(x => x.id === utilId); if (!u) return;
  const b = bonById(u.bon_id);
  if (!await confirmBox(`Annuler l'utilisation de ${eur(u.montant)} du bon ${b.reference} ?`, 'Annuler l\'utilisation')) return;
  const { data, error } = await sb.from('bon_utilisations').update({ annule_le: new Date().toISOString() }).eq('id', u.id).select().single();
  if (error) { toast(error.message); return; }
  Object.assign(u, data); if (u.commande_id) await refreshCmd(u.commande_id);
  toast(`Solde du bon ${b.reference} rétabli`); route();
}

/* ============================ Navigation (retour fiable) ============================ */
const NAV = { stack: [] };
function parentOf(h) {
  const [p0, p1] = h.replace(/^#\/?/, '').split('?')[0].split('/');
  switch (p0) {
    case 'commande': return '#/commandes';
    case 'modifier': case 'dupliquer': return `#/commande/${p1}`;
    case 'article': return '#/catalogue';
    case 'article-edit': return p1 === 'new' ? '#/catalogue' : `#/article/${p1}`;
    case 'depense': return '#/finances';
    case 'bon': return '#/finances';
    case 'bon-edit': return p1 === 'new' ? '#/finances' : `#/bon/${p1}`;
    default: return '#/';
  }
}
function trackNav() {
  const h = location.hash || '#/';
  const st_ = NAV.stack;
  if (st_[st_.length - 1] === h) return;
  if (st_[st_.length - 2] === h) { st_.pop(); return; } // retour du navigateur / bouton Android
  st_.push(h); if (st_.length > 60) st_.shift();
}
function goBack() {
  const cur = location.hash || '#/';
  NAV.stack.pop();
  const prev = NAV.stack[NAV.stack.length - 1];
  const target = prev && prev !== cur ? prev : parentOf(cur);
  if (!prev) NAV.stack.push(target);
  location.replace(target);
}
function go(h, replace = false) {
  if (replace) NAV.stack.pop();
  replace ? location.replace(h) : (location.hash = h);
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
  trackNav();
  const { parts, params } = parseHash();
  const [p0, p1] = parts;
  const app = $('#app');
  let html;
  switch (p0) {
    case undefined: html = viewHome(); break;
    case 'commandes': if (params.statut) S.filter.statuts = [params.statut]; html = viewCommandes(); break;
    case 'commande': html = viewCommande(p1); break;
    case 'nouvelle': html = viewOrderForm({ ...params, type: p1 }); break;
    case 'modifier': html = viewOrderForm({ id: p1 }); break;
    case 'dupliquer': html = viewOrderForm({ dup: p1 }); break;
    case 'catalogue': html = viewCatalogue(); break;
    case 'article': html = viewArticle(p1); break;
    case 'article-edit': html = viewArticleEdit(p1, params); break;
    case 'finances': html = viewFinances(); break;
    case 'depense': html = viewDepense(p1); break;
    case 'dashboard': html = viewDashboard(); break;
    case 'bon': S.fin.tab = 'bons'; html = viewBon(p1); break;
    case 'bon-edit': S.fin.tab = 'bons'; html = viewBonEdit(p1); break;
    default: html = viewHome();
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);
  if (p0 === 'commandes') renderCmdList();
  if (p0 === 'catalogue') renderCatList();
  if (p0 === 'article-edit') renderCostLines();
  if (p0 === 'depense' && DEP.pending) { const f = DEP.pending; DEP.pending = null; scanReceipt(f); }
  if (p0 === 'nouvelle' || p0 === 'modifier' || p0 === 'dupliquer') { FORM.modelName = null; FORM._autoPrice = !FORM.editing; renderModelZone(); }
  drawCharts(app);
  hydratePhotos(app);
}
let _rz; window.addEventListener('resize', () => { clearTimeout(_rz); _rz = setTimeout(() => drawCharts(), 150); });

/* ============================ Événements ============================ */
document.addEventListener('click', async e => {
  const row = e.target.closest('tr[data-href]');
  if (row && !e.target.closest('a,button')) { location.hash = row.dataset.href; return; }
  const t = e.target.closest('[data-act]'); if (!t) return;
  const act = t.dataset.act;
  if (t.tagName === 'INPUT') return;
  switch (act) {
    case 'back': goBack(); break;
    case 'settings': openSettings(); break;
    case 'new-order': location.hash = '#/nouvelle/standard'; break;
    case 'view-toggle': { const k = t.dataset.k; S.view[k] = S.view[k] === 'liste' ? 'details' : 'liste'; store('view-' + k, S.view[k]); route(); break; }
    case 'filter': {
      const v = t.dataset.v, f = S.filter;
      if (v === 'toutes') f.statuts = [];
      else f.statuts = f.statuts.includes(v) ? f.statuts.filter(x => x !== v) : [...f.statuts, v];
      $$('.chip[data-act=filter]').forEach(c => c.setAttribute('aria-pressed', c.dataset.v === 'toutes' ? !f.statuts.length : f.statuts.includes(c.dataset.v)));
      renderCmdList(); break;
    }
    case 'toggle-filters': S.showFilters = !S.showFilters; $('[data-act=toggle-filters].filter-btn')?.setAttribute('aria-expanded', S.showFilters); renderCmdList(); break;
    case 'fset': S.filter[t.dataset.k] = t.dataset.v; if (t.dataset.k === 'trim' && t.dataset.v) S.filter.month = ''; renderCmdList(); break;
    case 'fclear': if (t.dataset.k === 'all') Object.assign(S.filter, { year: '', trim: '', month: '', cliente: '', cercle: '' }); else S.filter[t.dataset.k] = ''; renderCmdList(); break;
    case 'fin-year': S.fin.year = t.dataset.v; route(); break;
    case 'fin-cat': S.fin.cat = t.dataset.v; route(); window.scrollTo(0, document.body.scrollHeight); break;
    case 'dset': S.dash[t.dataset.k] = t.dataset.v; S.dash.from = S.dash.to = ''; if (t.dataset.k === 'year' && !t.dataset.v) S.dash.trim = ''; route(); break;
    case 'drange-clear': S.dash.from = S.dash.to = ''; route(); break;
    case 'dtoggle': S.dash[t.dataset.k] = !S.dash[t.dataset.k]; route(); break;
    case 'dcat': $('#d-cat').value = t.dataset.v; $$('[data-act=dcat]').forEach(b => b.setAttribute('aria-pressed', b === t)); break;
    case 'ftype':
      FORM.c.type = t.dataset.v; $$('[data-act=ftype]').forEach(b => b.setAttribute('aria-pressed', b === t));
      if (FORM.c.type === 'specifique') { FORM.c.article_id = null; } renderModelZone(); break;
    case 'fvariant': pickVariant(Number(t.dataset.id)); break;
    case 'fstatus': {
      FORM.c.statut = t.dataset.v; $$('[data-act=fstatus]').forEach(b => b.setAttribute('aria-pressed', b === t));
      const dv = $('#f-dv'); if (['Vendu', 'Offert'].includes(t.dataset.v) && dv && !dv.value) dv.value = today();
      break;
    }
    case 'cost-add': AF.lines.push(t.dataset.t === 'tissu' ? { t: 'tissu', label: '', n: 1, l: '', h: '', prix: '', laize: 140 } : { t: 'fourniture', label: '', q: 1, pu: '' }); AF.auto = true; renderCostLines(); $$('.cost-line .cl-label').pop()?.focus(); break;
    case 'cost-del': AF.lines.splice(Number(t.dataset.i), 1); renderCostLines(); break;
    case 'dl-add': DEP.lines.push({ article: '', quantite: 1, prix_unitaire: '', prix_total: '', categorie: $('#d-cat')?.value || 'Autre' }); renderDepLines(); $$('.dep-line .cl-label').pop()?.focus(); break;
    case 'dl-del': DEP.lines.splice(Number(t.dataset.i), 1); if (DEP.lines.length === 1) { const l = DEP.lines[0], fm = $('#dep-form'); fm.elements.article.value = l.article; fm.elements.quantite.value = l.quantite ?? 1; fm.elements.prix_unitaire.value = l.prix_unitaire ?? ''; fm.elements.prix_total.value = l.prix_total ?? ''; DEP.lines = []; } renderDepLines(); break;
    case 'dl-split': {
      const fm = $('#dep-form'); const g = n => fm.elements[n].value.trim();
      DEP.lines = [{ article: g('article'), ref: g('ref') || null, quantite: num(g('quantite')) ?? 1, prix_unitaire: g('prix_unitaire'), prix_total: g('prix_total'), categorie: g('categorie') || 'Autre' },
        { article: '', quantite: 1, prix_unitaire: '', prix_total: '', categorie: g('categorie') || 'Autre' }];
      renderDepLines(); $$('.dep-line .cl-label').pop()?.focus(); break;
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
    case 'pay': openPayment(Number(t.dataset.id)); break;
    case 'fin-tab': S.fin.tab = t.dataset.v; route(); break;
    case 'search-clear': { e.preventDefault(); const inp = $('#' + t.dataset.for); if (inp) { inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); } break; }
    case 'bon-st': S.fin.bonSt = t.dataset.v; route(); break;
    case 'save-bon': saveBon(t); break;
    case 'bon-use': openBonUse(Number(t.dataset.id)); break;
    case 'bon-edit-util': { const u = S.utilisations.find(x => x.id === Number(t.dataset.id)); if (u) openBonUse(u.commande_id, u.id); break; }
    case 'bon-cancel-util': cancelBonUse(Number(t.dataset.id)); break;
    case 'del-bon': {
      const id = Number(t.dataset.id); const b = bonById(id);
      if (!await confirmBox(`Supprimer le bon ${b.reference} ?`)) return;
      const { error } = await sb.from('bons_achat').delete().eq('id', id); if (error) return toast(error.message);
      S.bons = S.bons.filter(x => x.id !== id); toast('Bon supprimé'); go('#/finances', true); break;
    }
    case 'open-photo': { await signedUrls([t.dataset.path]); const u = photoUrl(t.dataset.path); if (u) window.open(u, '_blank'); break; }
    case 'del-order': {
      const id = Number(t.dataset.id); const c = S.commandes.find(x => x.id === id);
      const pb = c ? payeParBon(c) : 0;
      if (!await confirmBox(`Supprimer la commande #${id} ?${pb ? ` Les ${eur(pb)} payés par bon d'achat seront rendus au bon.` : ''}`)) return;
      const { error } = await sb.from('commandes').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      if (c?.photo_path) sb.storage.from('photos').remove([c.photo_path]);
      S.commandes = S.commandes.filter(x => x.id !== id);
      if (pb) { const { data } = await sb.from('bon_utilisations').select('*').order('id'); if (data) S.utilisations = data; }
      toast('Commande supprimée'); go('#/commandes', true); break;
    }
    case 'del-article': {
      const id = Number(t.dataset.id); if (!await confirmBox('Supprimer ce modèle du catalogue ?')) return;
      const a = S.articles.find(x => x.id === id);
      const { error } = await sb.from('articles').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      if (a?.photo_path) sb.storage.from('photos').remove([a.photo_path]);
      S.articles = S.articles.filter(x => x.id !== id); S.commandes.forEach(c => { if (c.article_id === id) c.article_id = null; });
      toast('Modèle supprimé'); go('#/catalogue', true); break;
    }
    case 'del-dep': {
      const id = Number(t.dataset.id); if (!await confirmBox('Supprimer cette dépense ?')) return;
      const { error } = await sb.from('depenses').delete().eq('id', id); if (error) return toast('Erreur : ' + error.message);
      S.depenses = S.depenses.filter(x => x.id !== id); toast('Dépense supprimée'); go('#/finances', true); break;
    }
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.closest?.('.dep-line') && t.dataset.k === 'categorie') DEP.lines[Number(t.closest('.dep-line').dataset.i)].categorie = t.value;
  if (t.id === 'f-model') { FORM.modelName = t.value; FORM.c.article_id = null; renderModelZone(); }
  if (t.id === 'f-photo' && t.files[0]) { FORM.photo = t.files[0]; $('#photo-label').textContent = '✓ ' + t.files[0].name.slice(0, 28); }
  if (t.id === 'd-from' || t.id === 'd-to') { S.dash[t.id === 'd-from' ? 'from' : 'to'] = t.value; if (S.dash.from && S.dash.to && S.dash.from > S.dash.to) [S.dash.from, S.dash.to] = [S.dash.to, S.dash.from]; route(); }
  if (t.id === 'f-year') { S.filter.year = t.value; renderCmdList(); }
  if (t.id === 'f-month') { S.filter.month = t.value; if (t.value) S.filter.trim = ''; renderCmdList(); }
  if (t.id === 'f-cliente') { S.filter.cliente = t.value; renderCmdList(); }
  if (t.id === 'd-scan' && t.files[0]) scanReceipt(t.files[0]);
  if (t.id === 'set-scan' && t.files[0]) { DEP.pending = t.files[0]; $('.modal-bg')?.remove(); if (location.hash === '#/depense/new') route(); else go('#/depense/new'); }
  if (t.dataset.act === 'photo' && t.files[0]) {
    const id = Number(t.dataset.id), table = t.dataset.table;
    const row = (table === 'commandes' ? S.commandes : S.articles).find(x => x.id === id);
    toast('Envoi de la photo…');
    try { await uploadPhoto(table, id, t.files[0], row?.photo_path); toast('Photo enregistrée'); route(); }
    catch (err) { toast('Erreur photo : ' + err.message); }
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q' || t.id === 'cq') { const x = t.parentElement.querySelector('.search-x'); if (x) x.hidden = !t.value; }
  if (t.id === 'q') { S.filter.q = t.value; clearTimeout(t._d); t._d = setTimeout(renderCmdList, 120); }
  if (t.id === 'cq') { S.catQ = t.value; renderCatList(); }
  if (t.id === 'f-prix') FORM._autoPrice = false;
  if (t.id === 'a-prix_revient') AF.auto = false;
  const dl = t.closest('.dep-line');
  if (dl && t.dataset.k) {
    const l = DEP.lines[Number(dl.dataset.i)]; l[t.dataset.k] = t.value;
    if (t.dataset.k === 'quantite' || t.dataset.k === 'prix_unitaire') { const q = num(l.quantite), pu = num(l.prix_unitaire); if (q != null && pu != null) { l.prix_total = (Math.round(q * pu * 100) / 100).toString(); const pt = $('[data-k=prix_total]', dl); if (pt) pt.value = l.prix_total; } }
    $('.cl-cost', dl).textContent = eur(num(l.prix_total)); updateDepLinesTotal();
  }
  const cl = t.closest('.cost-line');
  if (cl && t.dataset.k) {
    const l = AF.lines[Number(cl.dataset.i)]; l[t.dataset.k] = t.value;
    $('.cl-cost', cl).textContent = eur(lineCost(l)); updateCostTotal();
  }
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
