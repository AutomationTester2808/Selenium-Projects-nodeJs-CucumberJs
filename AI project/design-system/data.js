/* Memory Makers – shared data and helpers for style-guide.html and product.html

   Photos: drop files into /images using these names and they appear automatically.
     images/categories/<category key>.jpg      square tile, e.g. images/categories/birthday.jpg
     images/products/<product id>.jpg          square card, e.g. images/products/corporate-stage-backdrop.jpg
     images/products/full/<product id>.jpg     uncropped photo for the package page (falls back to the square one)
     images/styles/<style key>.jpg             e.g. images/styles/arch.jpg
   Missing files fall back to the coloured placeholder. */
const IMG = '../images/';

const CATEGORIES = [
  { key: 'birthday',    label: 'Birthday Decoration', icon: 'cake',     ph: 1 },
  { key: 'corporate',   label: 'Corporate Events',    icon: 'building', ph: 2 },
  { key: 'community',   label: 'Community Events',    icon: 'users',    ph: 3 },
  { key: 'anniversary', label: 'Anniversary Decor',   icon: 'heart',    ph: 4 },
  { key: 'baby-shower', label: 'Baby Shower',         icon: 'baby',     ph: 5 },
  { key: 'premium',     label: 'Premium Decor',       icon: 'crown',    ph: 6 },
];
const STYLES = [
  { key: 'all', label: 'All', icon: 'shapes' }, { key: 'arch', label: 'Arch', icon: 'arch' },
  { key: 'balloon-wall', label: 'Balloon Wall', icon: 'balloon' },
  { key: 'stage', label: 'Stage', icon: 'building' }, { key: 'theme', label: 'Theme', icon: 'sparkle' },
  { key: 'canopy', label: 'Canopy', icon: 'crown' },
];

/* Prices are in euros (placeholder amounts until real prices are confirmed) */
const PRODUCTS = [
  { id: 'race-car-theme-birthday',   title: 'Fast and Furious Birthday',    cat: 'birthday',    style: 'theme',        price: 80, mrp: 100, rating: 4.9, reviews: 554, added: '2026-09-28', badge: 'New', badgeClass: 'badge--soft',
    desc: 'A racing-themed setup with a balloon garland, checkered bunting, a printed backdrop, a giant number and a "START" track runner. Perfect for little speed fans.' },
  { id: 'corporate-stage-backdrop',  title: 'Corporate Stage Backdrop',           cat: 'corporate',   style: 'stage',        price: 100, mrp: 120, rating: 4.9, reviews: 212, added: '2026-07-18', badge: 'Exclusive' },
  { id: 'floral-garland-backdrop',   title: 'Traditional Floral Garland Backdrop', cat: 'community',  style: 'theme',        price: 90, mrp: 110, rating: 5.0, reviews: 182, added: '2026-08-05', badge: 'Customized',
    desc: 'Hanging strings of pink and white flower garlands over a lotus-print centre panel with carved-style side panels. Ideal for festivals, poojas, naming ceremonies, housewarmings and cultural events.' },
  { id: 'baby-shower-wall',          title: 'Baby Shower Wall Decor',             cat: 'baby-shower', style: 'balloon-wall', price: 70, mrp: 80, rating: 4.8, reviews: 440, added: '2026-05-21', badge: 'Best seller', badgeClass: 'badge--brand' },
  { id: 'balloon-garland-birthday',  title:'Dude Perfect Theme Balloon Arch',  cat: 'birthday',    style: 'arch',         price: 80, mrp: 90, rating: 4.8, reviews: 390, added: '2026-04-11',
    desc: 'An organic balloon garland framing a shimmer-fringe backdrop, with hanging balloons, a "Happy Birthday" banner and a custom name or theme sign.' },
  { id: 'office-launch-arch',        title: 'Office Launch Entrance Arch',        cat: 'corporate',   style: 'arch',         price: 100, mrp: 120, rating: 4.7, reviews: 96,  added: '2026-09-12', badge: 'New', badgeClass: 'badge--soft' },
  { id: 'anniversary-canopy',        title: 'Anniversary Canopy Setup',           cat: 'anniversary', style: 'canopy',       price: 90, mrp: 110, rating: 4.9, reviews: 268, added: '2026-06-28' },
  { id: 'red-heart-balloon-wall',    title: 'Heart themed Balloon Wall',             cat: 'anniversary', style: 'balloon-wall', price: 80, mrp: 100, rating: 4.8, reviews: 301, added: '2026-03-30',
    desc: 'A wall of red foil heart balloons on a metallic shimmer backdrop. A striking photo spot for anniversaries, proposals and Valentine\'s Day.' },
  { id: 'kids-theme-party',          title: 'Disney First year Birthday theme',             cat: 'birthday',    style: 'theme',        price: 90, mrp: 110, rating: 4.9, reviews: 512, added: '2026-07-02', badge: 'Best seller', badgeClass: 'badge--brand',
    desc: 'A full stage setup with colourful polka-dot balloon arches and pillars, a draped backdrop, character cut-outs, a name banner and a decorated cake table.' },
  { id: 'community-games-stall',     title: 'Community Games Stall',              cat: 'community',   style: 'theme',        price: 60, mrp: 70, rating: 4.8, reviews: 77,  added: '2026-09-20', badge: 'New', badgeClass: 'badge--soft',
    desc: 'Handmade game stalls, such as a bean-bag toss with score holes, for festivals, neighbourhood events and kids\' activity corners. We can theme the signs in any language.' },
  { id: 'chess-king-of-the-board',   title: 'King of the Board Chess Theme',      cat: 'premium',     style: 'theme',        price: 100, mrp: 130, rating: 5.0, reviews: 64,  added: '2026-08-22', badge: 'Premium', badgeClass: 'badge--gold',
    desc: 'An elegant black-and-gold chess setup: a giant chessboard backdrop framed with ivy and warm fairy lights, gold king and queen medallions, a "King of the Board" sign, decorated pedestals for the cake and a real chess set, gold balloons and a runway mat.' },
  { id: 'gaming-theme-birthday',     title: 'Gaming Theme Birthday Backdrop',     cat: 'birthday',    style: 'theme',        price: 90, mrp: 100, rating: 4.9, reviews: 143, added: '2026-09-25', badge: 'New', badgeClass: 'badge--soft',
    desc: 'A "Game Zone" backdrop with a circuit-board print, a blue shimmer wall, a purple, green and blue balloon garland and game-controller foil balloons.' },
  { id: 'projector-cartoon-party',   title: 'Paw Patrol Theme Birthday',   cat: 'birthday',    style: 'theme',        price: 90, mrp: 100, rating: 4.8, reviews: 96,  added: '2026-09-22',
    desc: 'A projected backdrop with your child\'s favourite cartoon, framed by a colourful balloon arch, bunting and a rainbow foil-fringe curtain. Great for attics and small rooms.' },
  { id: 'simple-green-garland',      title: 'Simple Balloon Garland & Banner',    cat: 'birthday',    style: 'balloon-wall', price: 60, mrp: 70, rating: 4.7, reviews: 211, added: '2026-08-30',
    desc: 'Our quickest setup: a two-tone balloon garland in your choice of colours, a "Happy Birthday" letter banner and warm fairy lights.' },
  { id: 'selfie-photo-frame',        title: 'Giant Selfie Photo Frame',           cat: 'community',   style: 'theme',        price: 70, mrp: 80, rating: 4.7, reviews: 58,  added: '2026-09-15',
    desc: 'A free-standing, life-size photo frame in your team, festival or flag colours. Guests step in for group photos, which makes it ideal for community events and sports days.' },
  { id: 'welcome-baby-canopy',       title: 'Welcome Baby Canopy',                cat: 'baby-shower', style: 'canopy',       price: 80, mrp: 100, rating: 4.7, reviews: 158, added: '2026-05-09' },
];
const DESCRIPTIONS = {
  'birthday': 'A cheerful balloon setup with a name banner, ideal for living rooms and party halls.',
  'corporate': 'A clean, on-brand setup for launches, annual days and office celebrations. We can add your logo and colours.',
  'community': 'Large-format decor for community halls, festivals and neighbourhood gatherings.',
  'anniversary': 'A romantic setup with soft lighting and flowers for a memorable evening.',
  'baby-shower': 'Pastel decor with photo-friendly backdrops for baby showers and welcome-home parties.',
  'premium': 'Our most detailed designs, with premium florals, lighting and custom props.',
};
const INCLUDES = ['Setup and cleanup by our team', 'All decorations, props and fixtures included', 'Ready before the time you choose', 'Colours and name or message customised for you'];
/* ---------- Country: Belgium ---------- */
const COUNTRY = { name: 'Belgium', code: 'BE', dial: '+32', locale: 'en-BE' };
const CITIES = ['Brussels', 'Antwerp', 'Ghent', 'Bruges', 'Leuven', 'Mechelen', 'Liège', 'Namur', 'Charleroi', 'Mons', 'Hasselt', 'Kortrijk', 'Ostend', 'Aalst'];
const TIME_SLOTS = ['09:00 – 12:00', '12:00 – 15:00', '15:00 – 18:00', '18:00 – 21:00'];
// Belgian mobile numbers: 04xx xx xx xx, +32 4xx xx xx xx or 0032 4xx xx xx xx (spaces, dots, dashes and slashes allowed)
const normalizePhone = v => String(v).replace(/[\s./()-]/g, '');
const isPhone = v => /^(?:\+32|0032|0)4\d{8}$/.test(normalizePhone(v));
const formatPhone = v => {
  const d = normalizePhone(v).replace(/^(?:\+32|0032|0)/, '');
  return `+32 ${d.slice(0, 3)} ${d.slice(3, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
};
const PHONE_PLACEHOLDER = '0470 12 34 56';
const PHONE_ERROR = 'Enter a valid Belgian mobile number, e.g. 0470 12 34 56.';

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const icon = (id, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const EUR = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const money = n => EUR.format(n);
const discount = p => Math.round((1 - p.price / p.mrp) * 100);
const catOf = key => CATEGORIES.find(c => c.key === key);
const productOf = id => PRODUCTS.find(p => p.id === id);
const productUrl = p => `product.html?id=${encodeURIComponent(p.id)}`;
const media = (src, alt, ph, ic) =>
  `<div class="ph ${ph ? 'ph--' + ph : ''}" aria-hidden="true">${icon(ic)}</div><img class="media-img" src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const productMedia = p => media(`${IMG}products/${p.id}.jpg`, p.title, catOf(p.cat).ph, 'balloon');
const store = {
  get(k, d) { try { const v = localStorage.getItem('mm-' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mm-' + k, JSON.stringify(v)); } catch {} },
};

function toast(message, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.innerHTML = icon(type === 'error' ? 'alert' : 'check');
  el.append(message);
  $('#toasts').append(el);
  setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 250); }, 2800);
}
function withLoading(btn, ms, done) {
  btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
  setTimeout(() => { btn.classList.remove('is-loading'); btn.removeAttribute('aria-busy'); btn.disabled = false; done(); }, ms);
}
function openModal(id) { const d = document.getElementById(id); if (!d.open) d.showModal(); return d; }
