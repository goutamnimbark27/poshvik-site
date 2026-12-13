const HERO_SLIDES = [
  {
    theme: 'slide-mint',
    kicker: 'POSHVIK LAUNCH • ₹600 / KG FLAT RATE',
    headline: 'Cook it.<br/>Spice it.<br/>Love every bite.',
    sub: 'Pure, cool-ground Red Chilli, Salem Turmeric & Roasted Coriander. Zero fillers, zero colour — just real Indian flavour.'
  },
  {
    theme: 'slide-pink',
    kicker: '• स्वाद भी, पोषण भी •',
    headline: 'Vibrant colour.<br/>Bold aroma.<br/>Zero shortcuts.',
    sub: 'Ground below 35°C in small batches and sealed in zip-lock pouches so nothing ever goes stale.'
  },
  {
    theme: 'slide-tangerine',
    kicker: 'PHASE 1 TRIO • LAUNCHING NOW',
    headline: 'Three spices.<br/>Every tadka.<br/>₹600 per kg.',
    sub: 'Start with our pure Lal Mirch, Haldi & Dhaniya today — Dry Fruits, Chakki Atta, Rice & Masala Chai coming soon.'
  }
];

const PRODUCTS = [
  {
    id: 'red-chilli',
    name: 'Red Chilli Powder',
    subtitle: 'Kashmiri & Guntur Lal Mirch',
    image: './assets/spice-chilli.jpg',
    moods: ['tadka', 'daily', 'combo'],
    origin: 'Guntur & Byadgi',
    badge: '₹600 / kg',
    desc: 'Vibrant crimson hue with balanced heat and smoky aroma—stemless whole chillies cool-ground with zero artificial dye.',
    batch: 'BATCH #CHI-104 • Rate: ₹600/kg',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ]
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    subtitle: 'Single-Origin Salem Haldi',
    image: './assets/spice-turmeric.jpg',
    moods: ['daily', 'immunity', 'combo'],
    origin: 'Salem & Erode, TN',
    badge: '₹600 / kg',
    desc: 'Golden heirloom haldi fingers rich in natural curcumin—earthy, aromatic, and 100% free from starch fillers.',
    batch: 'BATCH #TUR-208 • Rate: ₹600/kg',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ]
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    subtitle: 'Slow-Roasted Green Dhaniya',
    image: './assets/spice-coriander.jpg',
    moods: ['daily', 'tadka', 'combo'],
    origin: 'Kota & Ramganj Mandi',
    badge: '₹600 / kg',
    desc: 'Emerald-green parrot dhaniya seeds lightly roasted and stone-milled for a sweet, citrusy base in every gravy.',
    batch: 'BATCH #COR-311 • Rate: ₹600/kg',
    packs: [
      { label: '100g', price: 60 },
      { label: '200g', price: 120 },
      { label: '500g', price: 300 },
      { label: '1 kg', price: 600 }
    ]
  },
  {
    id: 'starter-trio',
    name: 'Essential Kitchen Trio',
    subtitle: 'Chilli + Turmeric + Coriander',
    image: './assets/spice-turmeric.jpg',
    isTrio: true,
    moods: ['daily', 'tadka', 'immunity', 'combo'],
    origin: 'All 3 Launch Spices',
    badge: 'Combo Pack',
    desc: 'All three Poshvik launch spices together—ideal for stocking up your everyday Indian kitchen at ₹600/kg.',
    batch: 'BATCH #TRIO-01 • Rate: ₹600/kg',
    packs: [
      { label: '3 × 200g', price: 360 },
      { label: '3 × 500g', price: 900 },
      { label: '3 × 1 kg', price: 1800 }
    ]
  }
];

const ROADMAP = [
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c4 0 7 3.5 7 8.5S15.5 21 12 21s-7-4.5-7-9.5S8 3 12 3z"/></svg>`,
    tag: 'Coming Soon',
    title: 'Dry Fruits & Nuts',
    desc: 'Kashmiri almonds, W240 cashews, walnuts, and raisins—vacuum-sealed for crunch.'
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M7 7l5-5 5 5M7 13l5-5 5 5"/></svg>`,
    tag: 'Coming Soon',
    title: 'Chakki Fresh Atta',
    desc: 'MP Sharbati whole wheat and multigrain flours stone-milled fresh to order.'
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a8 8 0 0 1-16 0z"/></svg>`,
    tag: 'Coming Soon',
    title: 'Aged Basmati Rice',
    desc: '2-year aged extra-long grain Himalayan foothills basmati for biryani & daily meals.'
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M17 8h1a4 4 0 0 1 0 8h-1"/></svg>`,
    tag: 'Coming Soon',
    title: 'Masala Chai & Blends',
    desc: 'Assam CTC blended with green cardamom, ginger, and signature Garam Masalas.'
  }
];

const MOODS = [
  { id: 'all', label: 'All Spices' },
  { id: 'daily', label: 'Everyday Dal & Sabzi' },
  { id: 'tadka', label: 'Spicy Tadka' },
  { id: 'immunity', label: 'Haldi Wellness' },
  { id: 'combo', label: 'Stock-Up Trio' }
];

const state = {
  slide: 0,
  mood: 'all',
  searchQuery: '',
  selectedPack: { 'red-chilli': 3, turmeric: 3, coriander: 3, 'starter-trio': 1 },
  promoCode: '',
  cart: JSON.parse(localStorage.getItem('poshvik_zoff_cart') || '[]')
};

const $ = (sel) => document.querySelector(sel);

function saveCart() {
  localStorage.setItem('poshvik_zoff_cart', JSON.stringify(state.cart));
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2500);
}

function renderHeroSlide(idx) {
  state.slide = idx;
  const s = HERO_SLIDES[idx];
  const hero = $('#heroCarousel');
  hero.className = `hero-carousel ${s.theme}`;
  $('#heroKicker').textContent = s.kicker;
  const hl = $('#heroHeadline');
  hl.classList.remove('animate-in');
  void hl.offsetWidth;
  hl.innerHTML = s.headline;
  hl.classList.add('animate-in');
  $('#heroSub').textContent = s.sub;
  $('#slideDots').innerHTML = HERO_SLIDES.map(
    (_, i) => `<button class="slide-dot ${i === idx ? 'active' : ''}" onclick="setHeroSlide(${i})" aria-label="Slide ${i + 1}"></button>`
  ).join('');
}

window.setHeroSlide = function (idx) {
  renderHeroSlide(idx);
};

function renderMoods() {
  $('#moodPills').innerHTML = MOODS.map(
    (m) => `<button class="mood-pill ${state.mood === m.id ? 'active' : ''}" data-mood="${m.id}">${m.label}</button>`
  ).join('');
}

function attachTiltListeners() {
  document.querySelectorAll('.p-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
      card.style.transform = `perspective(700px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function renderProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchMood = state.mood === 'all' || p.moods.includes(state.mood);
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q);
    return matchMood && matchSearch;
  });

  $('#productGrid').innerHTML = list.length
    ? list
        .map((p) => {
          const packIdx = state.selectedPack[p.id] ?? 0;
          const pack = p.packs[packIdx];
          const mediaHtml = p.isTrio
            ? `<div class="p-trio-grid">
                <img src="./assets/spice-chilli.jpg" alt="Red Chilli" />
                <img src="./assets/spice-turmeric.jpg" alt="Turmeric" />
                <img src="./assets/spice-coriander.jpg" alt="Coriander" />
              </div>`
            : `<img src="${p.image}" alt="${p.name}" loading="lazy" />`;

          return `
            <article class="p-card">
              <div class="p-media" onclick="openQuickView('${p.id}')">
                ${mediaHtml}
                <span class="p-badge">${p.badge}</span>
              </div>
              <div class="p-body">
                <div class="p-origin">${p.origin}</div>
                <h3 class="p-title" onclick="openQuickView('${p.id}')">${p.name}</h3>
                <p class="p-desc">${p.desc}</p>
                <div class="pack-pills">
                  ${p.packs
                    .map(
                      (pk, idx) =>
                        `<button class="pack-pill ${idx === packIdx ? 'active' : ''}" onclick="selectPack('${p.id}', ${idx})">${pk.label}</button>`
                    )
                    .join('')}
                </div>
                <div class="p-bottom">
                  <div>
                    <span class="p-price">₹${pack.price}</span>
                    <span class="p-weight">${pack.label} &bull; ₹600/kg</span>
                  </div>
                  <button class="add-btn" onclick="addToCart('${p.id}')">+ Add</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:40px;font-weight:600;">No spices matched "${state.searchQuery}".</div>`;

  attachTiltListeners();
}

function renderRoadmap() {
  $('#roadmapGrid').innerHTML = ROADMAP.map(
    (r) => `
      <article class="rm-card">
        <div>
          <div class="rm-top">
            <div class="rm-icon">${r.icon}</div>
            <span class="rm-tag">${r.tag}</span>
          </div>
          <h3 style="font-size:1.15rem;font-weight:800;margin-bottom:6px;">${r.title}</h3>
          <p style="font-size:0.86rem;color:var(--ink-soft);margin-bottom:16px;">${r.desc}</p>
        </div>
        <button class="mood-pill" style="width:100%;justify-content:center;" onclick="showToast('We will notify you when ${r.title} launches!')">Notify Me</button>
      </article>
    `
  ).join('');
}

window.selectPack = function (id, idx) {
  state.selectedPack[id] = idx;
  renderProducts();
};

window.addToCart = function (id, customPackIdx) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const packIdx = customPackIdx !== undefined ? customPackIdx : (state.selectedPack[id] ?? 0);
  const pack = prod.packs[packIdx];
  const key = `${id}__${pack.label}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, id, packLabel: pack.label, price: pack.price, qty: 1 });
  saveCart();
  renderCart();
  showToast(`Added ${prod.name} (${pack.label})`);
};

window.updateQty = function (key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== key);
  saveStateAndRender();
};

function saveStateAndRender() {
  saveCart();
  renderCart();
}

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  $('#cartCount').textContent = count;

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const freeThreshold = 499;
  const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
  $('#shipFill').style.width = `${pct}%`;
  $('#shipText').innerHTML =
    subtotal >= freeThreshold
      ? `<strong>Free Delivery</strong> unlocked!`
      : `Add <strong>₹${freeThreshold - subtotal}</strong> more for Free Delivery`;

  const body = $('#cartItems');
  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--muted);font-weight:600;">Your cart is empty. Add Red Chilli, Turmeric, or Coriander!</div>`;
  } else {
    body.innerHTML = state.cart
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return '';
        return `<div class="cart-item">
          <img class="ci-thumb" src="${p.image}" alt="${p.name}" />
          <div class="ci-info">
            <div style="font-weight:800;font-size:0.94rem;">${p.name}</div>
            <div style="font-size:0.76rem;color:var(--muted);">${item.packLabel} &bull; ₹${item.price}</div>
            <div class="ci-qty">
              <button onclick="updateQty('${item.key}', -1)">−</button>
              <span class="mono" style="font-size:0.84rem;font-weight:700;">${item.qty}</span>
              <button onclick="updateQty('${item.key}', 1)">+</button>
            </div>
          </div>
          <div style="font-weight:800;">₹${item.price * item.qty}</div>
        </div>`;
      })
      .join('');
  }

  let discountPct = 0;
  if (state.promoCode === 'PACK2SAVE5' && count >= 2) discountPct = 5;
  else if (state.promoCode === 'PACK3SAVE10' && count >= 3) discountPct = 10;
  else if (state.promoCode === 'PACK6SAVE15' && count >= 6) discountPct = 15;
  else if (state.promoCode === 'POSHVIK25') discountPct = 25;

  const discount = Math.round((subtotal * discountPct) / 100);
  $('#cartSubtotal').textContent = `₹${Math.max(0, subtotal - discount)}`;
  $('#promoNote').textContent = discountPct
    ? `${state.promoCode} applied (${discountPct}% off: -₹${discount})`
    : 'Try POSHVIK25, PACK2SAVE5, PACK3SAVE10, PACK6SAVE15';
}

window.openQuickView = function (id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const packIdx = state.selectedPack[p.id] ?? 0;
  const pack = p.packs[packIdx];
  $('#qvContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <span class="mono" style="font-size:0.74rem;font-weight:700;color:var(--orange);">${p.batch}</span>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width:100%;height:200px;object-fit:cover;border-radius:14px;border:2px solid var(--ink);margin-bottom:14px;" />
    <h2 style="font-size:1.5rem;font-weight:800;margin-bottom:6px;">${p.name}</h2>
    <p style="font-size:0.9rem;color:var(--ink-soft);margin-bottom:14px;">${p.desc}</p>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:1.35rem;font-weight:800;">₹${pack.price} <small style="font-size:0.78rem;color:var(--muted);">(${pack.label})</small></span>
      <button class="add-btn" onclick="addToCart('${p.id}', ${packIdx}); closeModals();">Add to Cart</button>
    </div>
  `;
  $('#backdrop').classList.add('open');
  $('#quickViewModal').classList.add('open');
};

window.openOfferModal = function () {
  $('#backdrop').classList.add('open');
  $('#offerModal').classList.add('open');
};

window.closeModals = function () {
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').classList.remove('open');
  $('#quickViewModal').classList.remove('open');
  $('#offerModal').classList.remove('open');
};

function initScrollAndCounters() {
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    $('#scrollProgress').style.width = `${Math.min(100, pct)}%`;
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.stat-num[data-target]').forEach((el) => {
          if (el.dataset.done) return;
          el.dataset.done = '1';
          const target = Number(el.dataset.target);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 30));
          const timer = setInterval(() => {
            cur = Math.min(target, cur + step);
            el.textContent = `${prefix}${cur}${suffix}`;
            if (cur >= target) clearInterval(timer);
          }, 24);
        });
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeroSlide(0);
  renderMoods();
  renderProducts();
  renderRoadmap();
  renderCart();
  initScrollAndCounters();

  setInterval(() => {
    renderHeroSlide((state.slide + 1) % HERO_SLIDES.length);
  }, 5500);

  const placeholders = ['Search "Red Chilli"', 'Search "Turmeric"', 'Search "Coriander"', 'Search "1 kg"'];
  let phIdx = 0;
  setInterval(() => {
    phIdx = (phIdx + 1) % placeholders.length;
    $('#navSearch').placeholder = placeholders[phIdx];
  }, 2800);

  $('#navSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  $('#moodPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mood]');
    if (!btn) return;
    state.mood = btn.dataset.mood;
    renderMoods();
    renderProducts();
  });

  $('#openCartBtn').addEventListener('click', () => {
    $('#backdrop').classList.add('open');
    $('#cartDrawer').classList.add('open');
  });

  $('#backdrop').addEventListener('click', closeModals);

  $('#cmpRange').addEventListener('input', (e) => {
    const val = e.target.value;
    $('#cmpPoshvik').style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    $('#cmpHandle').style.left = `${val}%`;
  });

  $('#applyPromoBtn').addEventListener('click', () => {
    state.promoCode = $('#promoInput').value.trim().toUpperCase();
    renderCart();
    showToast(`Promo code ${state.promoCode} checked!`);
  });

  $('#checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) return showToast('Add a spice pack first!');
    state.cart = [];
    state.promoCode = '';
    saveCart();
    renderCart();
    closeModals();
    showToast('Pre-order received! We will confirm dispatch soon.');
  });

  $('#spinBtn').addEventListener('click', () => {
    const btn = $('#spinBtn');
    btn.disabled = true;
    let ticks = 0;
    const iv = setInterval(() => {
      const rand = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      $('#pickerThumb').src = rand.image;
      $('#pickerTitle').textContent = rand.name;
      $('#pickerMeta').textContent = `${rand.origin} • ₹600/kg`;
      $('#pickerAdd').dataset.id = rand.id;
      ticks++;
      if (ticks > 8) {
        clearInterval(iv);
        btn.disabled = false;
      }
    }, 80);
  });

  $('#pickerAdd').addEventListener('click', (e) => {
    addToCart(e.currentTarget.dataset.id || PRODUCTS[0].id);
  });

  $('#offerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#offerEmail').value.trim();
    if (!email) return;
    state.promoCode = 'POSHVIK25';
    renderCart();
    closeModals();
    showToast(`Code POSHVIK25 (25% OFF) unlocked for ${email}!`);
  });

  setTimeout(() => {
    if (!sessionStorage.getItem('poshvik_offer_seen')) {
      sessionStorage.setItem('poshvik_offer_seen', '1');
      openOfferModal();
    }
  }, 2200);
});
