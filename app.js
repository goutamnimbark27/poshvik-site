const HERO_SLIDES = [
  {
    theme: 'slide-mint',
    eyebrow: 'POSHVIK LAUNCH • FLAT ₹600 / KG',
    headline: 'Cook it.<br/>Plate it.<br/>Celebrate it.',
    sub: 'Pure Red Chilli, Salem Turmeric & Roasted Coriander. Cool-ground below 35°C, zip-lock sealed.',
    cta: 'Explore Spices →'
  },
  {
    theme: 'slide-pink',
    eyebrow: '• स्वाद भी, पोषण भी •',
    headline: 'Pure spices.<br/>Zero fillers.<br/>Every kitchen.',
    sub: 'Single-origin Indian spices ground cold to lock natural colour, essential oils & bold tadka aroma.',
    cta: 'Shop Bestsellers →'
  },
  {
    theme: 'slide-orange',
    eyebrow: 'PHASE 1 TRIO • ₹600 / KG',
    headline: 'Chilli, Haldi<br/>& Dhaniya.<br/>Nothing else.',
    sub: 'Launching with the 3 pillars of every Indian kitchen — Dry Fruits, Chakki Atta, Rice & Chai coming soon.',
    cta: 'Grab Trio Deal →'
  }
];

const FLAVOURS = [
  { title: 'Red Chilli', color: '#f9d8d5', img: './assets/spice-chilli.jpg?v=2', target: 'red-chilli' },
  { title: 'Turmeric Powder', color: '#fef0b3', img: './assets/spice-turmeric.jpg?v=2', target: 'turmeric' },
  { title: 'Coriander Powder', color: '#d4f5df', img: './assets/spice-coriander.jpg?v=2', target: 'coriander' },
  { title: 'Kitchen Trio', color: '#fde3c8', img: './assets/spice-turmeric.jpg?v=2', target: 'starter-trio' },
  { title: 'Dry Fruits (Soon)', color: '#e9defa', img: './assets/poshvik-mandala.jpg', target: null },
  { title: 'Atta & Chai (Soon)', color: '#d9ecff', img: './assets/poshvik-mandala.jpg', target: null }
];

const PRODUCTS = [
  {
    id: 'red-chilli',
    name: 'Red Chilli Powder',
    bg: '#ff7a2f',
    meta: 'GUNTUR & BYADGI • ★ 4.9 (1,248)',
    image: './assets/spice-chilli.jpg?v=2',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ],
    desc: 'Stemless whole red chillies cool-ground below 35°C. Vibrant natural crimson colour with zero Sudan dye.'
  },
  {
    id: 'turmeric',
    name: 'Salem Turmeric Powder',
    bg: '#8c52ff',
    meta: '3.5%+ CURCUMIN • ★ 4.9 (1,580)',
    image: './assets/spice-turmeric.jpg?v=2',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ],
    desc: 'Single-origin Salem heirloom haldi fingers—deep golden colour and zero starch fillers.'
  },
  {
    id: 'starter-trio',
    name: 'Essential Kitchen Trio',
    bg: '#48b8f0',
    meta: 'CHILLI + HALDI + DHANIYA • ★ 5.0 (2,140)',
    image: './assets/spice-turmeric.jpg?v=2',
    packs: [
      { label: '3×100g', price: 180 },
      { label: '3×200g', price: 360 },
      { label: '3×500g', price: 900 },
      { label: '3×1kg', price: 1800 }
    ],
    desc: 'All three Poshvik launch spices together in resealable zip-lock pouches at flat ₹600/kg.'
  },
  {
    id: 'coriander',
    name: 'Roasted Coriander',
    bg: '#f26b8a',
    meta: 'KOTA DHANIYA • ★ 4.8 (942)',
    image: './assets/spice-coriander.jpg?v=2',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ],
    desc: 'Parrot-green coriander seeds lightly roasted and stone-milled for sweet, citrusy Indian gravies.'
  },
  {
    id: 'chilli-1kg',
    name: 'Family Pack Red Chilli',
    bg: '#58c9b9',
    meta: '1 KG VALUE PACK • ★ 4.9 (640)',
    image: './assets/spice-chilli.jpg?v=2',
    packs: [
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 },
      { label: '2 kg', price: 1200 }
    ],
    desc: 'Stock-up family pack of pure Guntur & Byadgi Lal Mirch at flat ₹600/kg.'
  }
];

const ACCORDION_STEPS = [
  { title: 'Sourcing & selection', body: 'We procure single-origin whole spices directly from Guntur, Salem, and Kota—never mixed mandi lots.' },
  { title: 'Cleaning & sorting', body: 'Every batch is cleaned, destemmed, and gravity-sorted so only pure whole pods and seeds reach the mill.' },
  { title: 'Cool grinding', body: 'High-heat mills burn volatile oils. Our cool-grinding (< 35°C) locks natural colour, heat, and aroma.' },
  { title: 'Quality checks', body: 'Tested for zero artificial dyes (Sudan red / lead chromate), zero starch fillers, and moisture balance.' },
  { title: 'Packing', body: 'Sealed in moisture-barrier zip-lock pouches so every spoon stays as fresh as the day it was ground.' }
];

const DISHES = [
  { name: 'Dal Tadka', tag: 'BOLD & AROMATIC', img: './assets/spice-chilli.jpg?v=2', id: 'red-chilli' },
  { name: 'Haldi Doodh', tag: 'WARM & HEALING', img: './assets/spice-turmeric.jpg?v=2', id: 'turmeric' },
  { name: 'Aloo Gobhi', tag: 'HEARTY & HOMELY', img: './assets/spice-coriander.jpg?v=2', id: 'coriander' },
  { name: 'Paneer Curry', tag: 'RICH & VIBRANT', img: './assets/spice-chilli.jpg?v=2', id: 'starter-trio' },
  { name: 'Rajma Chawal', tag: 'COMFORTING CLASSIC', img: './assets/spice-turmeric.jpg?v=2', id: 'starter-trio' }
];

const LESSONS = [
  { tag: 'LESSON 01 • SPICE BASICS', title: 'Why Cool-Grinding Below 35°C Changes Your Tadka', desc: 'Traditional high-speed grinders heat spices up to 85°C, evaporating delicate essential oils. Cool grinding keeps aroma intact.' },
  { tag: 'PHASE 2 • COMING SOON', title: 'Dry Fruits & Chakki Fresh Atta Launching Next', desc: 'After Red Chilli, Turmeric & Coriander, Poshvik expands to Kashmiri Almonds, Cashews & MP Sharbati Chakki Atta.' },
  { tag: 'PHASE 3 • COMING SOON', title: 'Aged Basmati Rice & Signature Masala Chai', desc: '2-year aged Himalayan foothills Basmati and Assam CTC Masala Chai blended with green cardamom.' }
];

const state = {
  slide: 0,
  bsCenter: 2,
  lesson: 0,
  openAcc: 1,
  search: '',
  selectedPack: { 'red-chilli': 3, 'starter-trio': 2, turmeric: 3, coriander: 3, 'chilli-1kg': 1 },
  cart: JSON.parse(localStorage.getItem('poshvik_zoff_v2_cart') || '[]')
};

const $ = (s) => document.querySelector(s);

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

function renderHero(idx) {
  state.slide = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[state.slide];
  $('#heroCarousel').className = `hero-carousel ${s.theme}`;
  $('#heroEyebrow').textContent = s.eyebrow;
  $('#heroHeadline').innerHTML = s.headline;
  $('#heroSub').textContent = s.sub;
  $('#heroCta').textContent = s.cta;
  $('#heroCounter').textContent = `0${state.slide + 1} / 0${HERO_SLIDES.length}`;
}

function renderFlavours() {
  $('#flavourGrid').innerHTML = FLAVOURS.map(
    (f) => `
      <div class="flavour-card" onclick="${f.target ? `openQuickView('${f.target}', this)` : `showToast('${f.title} launching in Phase 2/3!')`}">
        <div class="flavour-top" style="background:${f.color};">
          <img src="${f.img}" alt="${f.title}" loading="lazy" />
        </div>
        <div class="flavour-foot">
          <span>${f.title}</span>
          <span>&rarr;</span>
        </div>
      </div>
    `
  ).join('');
}

window.moveBestsellers = function (delta) {
  state.bsCenter = (state.bsCenter + delta + PRODUCTS.length) % PRODUCTS.length;
  renderBestsellers();
};

function renderBestsellers() {
  const q = state.search.trim().toLowerCase();
  const n = PRODUCTS.length;
  const order = q
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q))
    : [-2, -1, 0, 1, 2].map((offset) => ({
        offset,
        product: PRODUCTS[(state.bsCenter + offset + n) % n]
      }));

  if (q) {
    $('#bestsellerGrid').innerHTML = order
      .map((p) => renderBsCard(p, 0))
      .join('');
  } else {
    $('#bestsellerGrid').innerHTML = order
      .map(({ offset, product }) => renderBsCard(product, offset))
      .join('');
  }
  const counterEl = $('#bsCounter');
  if (counterEl) counterEl.textContent = `0${state.bsCenter + 1} / 0${n}`;
}

function renderBsCard(p, offset) {
  const idx = state.selectedPack[p.id] ?? 0;
  const pk = p.packs[idx];
  const posClass = offset === 0 ? 'pos-center' : Math.abs(offset) === 1 ? 'pos-near' : 'pos-outer';
  return `
    <article class="bs-card ${posClass}" onclick="openQuickView('${p.id}', this)">
      <div class="bs-media" style="background:${p.bg};">
        <div class="bs-sun"></div>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="bs-title">${p.name}</div>
      <div class="bs-meta">${pk.label} &bull; ${p.meta}</div>
      <div class="bs-price">₹${pk.price}</div>
      <button class="btn-orange-3d" style="width:100%;padding:10px;" onclick="event.stopPropagation(); addToCart('${p.id}')">Add +</button>
    </article>
  `;
}

function renderAccordion() {
  $('#accList').innerHTML = ACCORDION_STEPS.map(
    (a, i) => `
      <div class="acc-item ${state.openAcc === i ? 'open' : ''}">
        <button class="acc-head" onclick="toggleAcc(${i})">
          <span>${a.title}</span>
          <span>${state.openAcc === i ? '✕' : '+'}</span>
        </button>
        <div class="acc-body">${a.body}</div>
      </div>
    `
  ).join('');
}

window.toggleAcc = function (i) {
  state.openAcc = state.openAcc === i ? -1 : i;
  renderAccordion();
};

function renderDishes() {
  $('#dishGrid').innerHTML = DISHES.map(
    (d) => `
      <div class="dish-card" onclick="openQuickView('${d.id}')">
        <div class="dish-img-box"><img src="${d.img}" alt="${d.name}" loading="lazy" /></div>
        <div style="font-size:1.15rem;font-weight:800;">${d.name}</div>
        <div class="mono" style="font-size:0.7rem;opacity:0.9;">${d.tag}</div>
      </div>
    `
  ).join('');
}

function renderLesson(idx) {
  state.lesson = (idx + LESSONS.length) % LESSONS.length;
  const l = LESSONS[state.lesson];
  $('#lessonTag').textContent = `${l.tag} • 0${state.lesson + 1}/0${LESSONS.length}`;
  $('#lessonTitle').textContent = l.title;
  $('#lessonDesc').textContent = l.desc;
}

window.selectPack = function (id, idx) {
  state.selectedPack[id] = idx;
  renderBestsellers();
};

window.addToCart = function (id, customIdx) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const idx = customIdx !== undefined ? customIdx : (state.selectedPack[id] ?? 0);
  const pk = p.packs[idx];
  const key = `${id}__${pk.label}`;
  const ex = state.cart.find((c) => c.key === key);
  if (ex) ex.qty += 1;
  else state.cart.push({ key, id, pack: pk.label, price: pk.price, qty: 1 });
  localStorage.setItem('poshvik_zoff_v2_cart', JSON.stringify(state.cart));
  renderCart();
  showToast(`Added ${p.name} (${pk.label})`);
};

window.updateQty = function (key, d) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== key);
  localStorage.setItem('poshvik_zoff_v2_cart', JSON.stringify(state.cart));
  renderCart();
};

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartSubtotal').textContent = `₹${sub}`;
  $('#cartItems').innerHTML = state.cart.length
    ? state.cart
        .map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          return `<div class="cart-item">
            <img class="ci-thumb" src="${p ? p.image : './assets/spice-chilli.jpg'}" alt="${i.id}" />
            <div style="flex:1;">
              <div style="font-weight:700;font-size:0.9rem;">${p ? p.name : i.id}</div>
              <div style="font-size:0.76rem;color:var(--muted);">${i.pack} &bull; ₹${i.price}</div>
              <div class="ci-qty">
                <button onclick="updateQty('${i.key}', -1)">−</button>
                <span class="mono" style="font-size:0.82rem;font-weight:700;">${i.qty}</span>
                <button onclick="updateQty('${i.key}', 1)">+</button>
              </div>
            </div>
            <div style="font-weight:800;">₹${i.price * i.qty}</div>
          </div>`;
        })
        .join('')
    : `<div style="text-align:center;padding:48px 16px;color:var(--muted);">Your cart is empty.</div>`;
}

window.openQuickView = function (id, el) {
  if (el) {
    el.classList.remove('click-effect');
    void el.offsetWidth;
    el.classList.add('click-effect');
  }
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const idx = state.selectedPack[p.id] ?? 0;
  const pk = p.packs[idx];
  $('#qvBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="mono" style="font-size:0.74rem;color:var(--orange);font-weight:700;">POSHVIK • ₹600/KG</span>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width:100%;height:260px;object-fit:contain;background:#ede6da;border-radius:14px;border:2px solid var(--ink);margin-bottom:12px;" />
    <h2 style="font-size:1.35rem;font-weight:800;margin-bottom:6px;">${p.name}</h2>
    <p style="font-size:0.88rem;color:var(--ink-soft);margin-bottom:12px;">${p.desc}</p>
    <div style="display:flex;gap:6px;margin-bottom:14px;">
      ${p.packs.map((x, i) => `<button style="flex:1;padding:7px;border-radius:8px;border:1.5px solid var(--ink);background:${i === idx ? 'var(--ink)' : 'var(--cream)'};color:${i === idx ? 'var(--yellow)' : 'var(--ink)'};font-family:var(--font-mono);font-size:0.74rem;font-weight:700;cursor:pointer;" onclick="selectPack('${p.id}', ${i}); openQuickView('${p.id}');">${x.label} (₹${x.price})</button>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:1.35rem;font-weight:800;">₹${pk.price} <small style="font-size:0.76rem;color:var(--muted);">(${pk.label})</small></span>
      <button class="btn-orange-3d" onclick="addToCart('${p.id}', ${idx}); closeModals();">Add to Cart +</button>
    </div>
  `;
  $('#backdrop').classList.add('open');
  $('#qvModal').classList.add('open');
};

window.closeModals = function () {
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').classList.remove('open');
  $('#qvModal').classList.remove('open');
};

function startDealTimer() {
  let secs = 2 * 3600 + 26 * 60 + 45;
  setInterval(() => {
    secs = secs > 0 ? secs - 1 : 2 * 3600 + 26 * 60;
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    $('#dtHrs').textContent = h;
    $('#dtMin').textContent = m;
    $('#dtSec').textContent = s;
  }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderHero(0);
  renderFlavours();
  renderBestsellers();
  renderAccordion();
  renderDishes();
  renderLesson(0);
  renderCart();
  startDealTimer();

  setInterval(() => renderHero(state.slide + 1), 6000);

  const ph = ['Search "Red Chilli"', 'Search "Turmeric Powder"', 'Search "Coriander"'];
  let pi = 0;
  setInterval(() => {
    pi = (pi + 1) % ph.length;
    $('#navSearch').placeholder = ph[pi];
  }, 2600);

  $('#navSearch').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderBestsellers();
  });

  $('#openCartBtn').addEventListener('click', () => {
    $('#backdrop').classList.add('open');
    $('#cartDrawer').classList.add('open');
  });

  $('#backdrop').addEventListener('click', closeModals);

  $('#checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) return showToast('Add a spice pack first!');
    state.cart = [];
    localStorage.setItem('poshvik_zoff_v2_cart', '[]');
    renderCart();
    closeModals();
    showToast('Pre-order received! We will confirm dispatch soon.');
  });

  $('#nlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const em = $('#nlEmail').value.trim();
    if (!em) return;
    $('#nlEmail').value = '';
    showToast(`Subscribed ${em} to Poshvik Spice Club!`);
  });
});
