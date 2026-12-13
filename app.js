const PRODUCTS = [
  {
    id: 'red-chilli',
    name: 'Poshvik Red Chilli Powder',
    subtitle: 'Kashmiri & Guntur Lal Mirch',
    emoji: '🌶️',
    theme: 'theme-chili',
    moods: ['tadka', 'daily', 'combo'],
    origin: 'Guntur & Byadgi',
    badge: 'No Artificial Dye',
    freshness: 'Cool-Ground < 35°C',
    rating: 4.9,
    desc: 'Vibrant natural crimson colour with balanced heat and smoky aroma—stemless whole chillies ground cold to lock volatile oils.',
    batch: 'BATCH #CHI-104 • Zero Sudan Dye',
    packs: [
      { label: '100g', price: 89 },
      { label: '200g', price: 165 },
      { label: '500g', price: 379 }
    ]
  },
  {
    id: 'turmeric',
    name: 'Poshvik Turmeric Powder',
    subtitle: 'Single-Origin Salem Haldi',
    emoji: '✨',
    theme: 'theme-turmeric',
    moods: ['daily', 'immunity', 'combo'],
    origin: 'Salem & Erode, TN',
    badge: '3.5%+ Curcumin',
    freshness: 'Cool-Ground < 35°C',
    rating: 4.9,
    desc: 'Deep golden, high-curcumin heirloom haldi fingers—earthy, aromatic, and 100% free from lead chromate or starch fillers.',
    batch: 'BATCH #TUR-208 • Lab Certified 3.6%',
    packs: [
      { label: '100g', price: 79 },
      { label: '200g', price: 149 },
      { label: '500g', price: 349 }
    ]
  },
  {
    id: 'coriander',
    name: 'Poshvik Coriander Powder',
    subtitle: 'Slow-Roasted Green Dhaniya',
    emoji: '🌿',
    theme: 'theme-coriander',
    moods: ['daily', 'tadka', 'combo'],
    origin: 'Kota & Ramganj Mandi',
    badge: 'Aroma-Locked',
    freshness: 'Cool-Ground < 35°C',
    rating: 4.8,
    desc: 'Emerald-green parrot dhaniya seeds lightly roasted and stone-milled for a sweet, citrusy base in every Indian gravy.',
    batch: 'BATCH #COR-311 • 100% Pure Seed',
    packs: [
      { label: '100g', price: 69 },
      { label: '200g', price: 129 },
      { label: '500g', price: 299 }
    ]
  },
  {
    id: 'starter-trio',
    name: 'The Essential Kitchen Trio',
    subtitle: 'Red Chilli + Turmeric + Coriander',
    emoji: '🫙',
    theme: 'theme-trio',
    moods: ['daily', 'tadka', 'immunity', 'combo'],
    origin: 'All 3 Launch Spices',
    badge: 'Save 15% Bundle',
    freshness: 'Zip-Lock Fresh',
    rating: 5.0,
    desc: 'Everything your everyday tadka needs—all three Poshvik launch spices packed in airtight, resealable aroma-lock pouches.',
    batch: 'BATCH #TRIO-01 • Starter Box',
    packs: [
      { label: '3 × 100g', price: 199 },
      { label: '3 × 200g', price: 379 },
      { label: '3 × 500g', price: 869 }
    ]
  }
];

const ROADMAP = [
  {
    emoji: '🥜',
    tag: 'Phase 2 • Coming Soon',
    title: 'Dry Fruits & Nuts',
    desc: 'Kashmiri Mamra almonds, W240 cashews, walnuts, and Afghani raisins—vacuum-sealed for crunch.'
  },
  {
    emoji: '🌾',
    tag: 'Phase 2 • Coming Soon',
    title: 'Chakki Fresh Atta',
    desc: 'MP Sharbati whole wheat and 7-grain stone-milled flours milled fresh to order.'
  },
  {
    emoji: '🍚',
    tag: 'Phase 3 • Coming Soon',
    title: 'Aged Basmati Rice',
    desc: '2-year aged extra-long grain Himalayan foothills basmati for biryani and everyday meals.'
  },
  {
    emoji: '☕',
    tag: 'Phase 3 • Coming Soon',
    title: 'Masala Chai & Blends',
    desc: 'Assam CTC blended with green cardamom, ginger, and signature Garam & Sabzi Masalas.'
  }
];

const MOODS = [
  { id: 'all', label: '✨ All Launch Spices' },
  { id: 'daily', label: '🥘 Everyday Dal & Sabzi' },
  { id: 'tadka', label: '🔥 Spicy Tadka & Curry' },
  { id: 'immunity', label: '🥛 Haldi Doodh & Immunity' },
  { id: 'combo', label: '🎁 Starter Trio Pack' }
];

const state = {
  mood: 'all',
  selectedPack: {
    'red-chilli': 1,
    turmeric: 1,
    coriander: 1,
    'starter-trio': 1
  },
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem('poshvik_spices_cart') || '[]')
};

const $ = (sel) => document.querySelector(sel);

function saveCart() {
  localStorage.setItem('poshvik_spices_cart', JSON.stringify(state.cart));
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2500);
}

function renderMoods() {
  $('#moodPills').innerHTML = MOODS.map(
    (m) => `<button class="mood-pill ${state.mood === m.id ? 'active' : ''}" data-mood="${m.id}">${m.label}</button>`
  ).join('');
}

function renderProducts() {
  const list = PRODUCTS.filter((p) => state.mood === 'all' || p.moods.includes(state.mood));
  $('#productGrid').innerHTML = list
    .map((p) => {
      const packIdx = state.selectedPack[p.id] ?? 1;
      const pack = p.packs[packIdx];
      return `
        <article class="p-card">
          <div class="p-visual ${p.theme}" onclick="openQuickView('${p.id}')">
            <span class="p-badge">${p.badge}</span>
            <span class="p-emoji">${p.emoji}</span>
            <span class="p-fresh">${p.freshness}</span>
          </div>
          <div class="p-origin">${p.origin} &bull; ★ ${p.rating}</div>
          <h3 class="p-title" onclick="openQuickView('${p.id}')">${p.name}</h3>
          <p class="p-desc">${p.desc}</p>
          <div class="pack-pills" role="group" aria-label="Select pack weight">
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
              <span class="p-weight">${pack.label} Zip-Lock Pouch</span>
            </div>
            <button class="add-btn" onclick="addToCart('${p.id}')">+ Add</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderRoadmap() {
  $('#roadmapGrid').innerHTML = ROADMAP.map(
    (r) => `
      <article class="rm-card">
        <div>
          <span class="rm-tag">${r.tag}</span>
          <div style="font-size:2.3rem;margin-bottom:10px;">${r.emoji}</div>
          <h3 style="font-size:1.15rem;margin-bottom:8px;">${r.title}</h3>
          <p style="font-size:0.88rem;color:var(--ink-soft);margin-bottom:18px;">${r.desc}</p>
        </div>
        <button class="btn-secondary" style="width:100%;justify-content:center;padding:10px 14px;font-size:0.84rem;" onclick="notifyUpcoming('${r.title}')">🔔 Notify on Launch</button>
      </article>
    `
  ).join('');
}

window.notifyUpcoming = function (title) {
  showToast(`We'll notify you as soon as ${title} launches!`);
  document.getElementById('vip').scrollIntoView({ behavior: 'smooth' });
};

window.selectPack = function (id, idx) {
  state.selectedPack[id] = idx;
  renderProducts();
};

window.addToCart = function (id, customPackIdx) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const packIdx = customPackIdx !== undefined ? customPackIdx : (state.selectedPack[id] ?? 1);
  const pack = prod.packs[packIdx];
  const key = `${id}__${pack.label}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ key, id, packLabel: pack.label, price: pack.price, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added ${prod.name} (${pack.label}) to your spice box`);
};

window.updateQty = function (key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  }
  saveCart();
  renderCart();
};

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  $('#cartCount').textContent = count;

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const freeThreshold = 499;
  const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
  $('#shipFill').style.width = `${pct}%`;
  $('#shipText').innerHTML =
    subtotal >= freeThreshold
      ? `🎉 <strong>Free Express Shipping</strong> unlocked!`
      : `Add <strong>₹${freeThreshold - subtotal}</strong> more for Free Express Shipping`;

  const body = $('#cartItems');
  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--muted);">
      <div style="font-size:2.6rem;margin-bottom:10px;">🌶️</div>
      Your spice box is empty.<br/>Pick Red Chilli, Turmeric, or Coriander!
    </div>`;
  } else {
    body.innerHTML = state.cart
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return '';
        return `<div class="cart-item">
          <div class="ci-emoji">${p.emoji}</div>
          <div class="ci-info">
            <div style="font-weight:700;font-size:0.95rem;">${p.name}</div>
            <div style="font-size:0.78rem;color:var(--muted);">${item.packLabel} &bull; ₹${item.price}</div>
            <div class="ci-qty">
              <button onclick="updateQty('${item.key}', -1)" aria-label="Decrease">−</button>
              <span class="mono" style="font-size:0.85rem;">${item.qty}</span>
              <button onclick="updateQty('${item.key}', 1)" aria-label="Increase">+</button>
            </div>
          </div>
          <div style="font-weight:700;">₹${item.price * item.qty}</div>
        </div>`;
      })
      .join('');
  }

  const discount = state.promoApplied ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);
  $('#cartSubtotal').textContent = `₹${total}`;
  $('#promoNote').textContent = state.promoApplied ? `POSHVIK15 applied (-₹${discount})` : 'Try code: POSHVIK15 for 15% off';
}

window.openQuickView = function (id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const packIdx = state.selectedPack[p.id] ?? 1;
  const pack = p.packs[packIdx];
  $('#qvContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:start;gap:12px;">
      <span class="p-badge" style="position:static;">${p.badge} &bull; ${p.freshness}</span>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <div style="text-align:center;padding:24px 0 10px;">
      <div style="font-size:4.2rem;line-height:1;margin-bottom:12px;">${p.emoji}</div>
      <div class="mono" style="font-size:0.74rem;color:var(--muted);">${p.batch}</div>
      <h2 style="font-size:1.6rem;margin:6px 0;">${p.name}</h2>
      <p style="color:var(--ink-soft);font-size:0.95rem;max-width:440px;margin:0 auto 14px;">${p.desc}</p>
      <div style="font-size:0.84rem;color:var(--muted);margin-bottom:18px;">Origin: <strong>${p.origin}</strong> &bull; Selected Pack: <strong>${pack.label}</strong></div>
      <div style="display:flex;justify-content:center;align-items:center;gap:16px;">
        <span style="font-size:1.5rem;font-weight:700;">₹${pack.price}</span>
        <button class="btn-primary" onclick="addToCart('${p.id}', ${packIdx}); closeModals();">Add to Spice Box</button>
      </div>
    </div>
  `;
  $('#backdrop').classList.add('open');
  $('#quickViewModal').classList.add('open');
};

function openSearch() {
  $('#backdrop').classList.add('open');
  $('#searchModal').classList.add('open');
  setTimeout(() => $('#searchInput').focus(), 60);
  renderSearchResults('');
}

function renderSearchResults(q) {
  const query = q.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.origin.toLowerCase().includes(query)
  );

  $('#searchResults').innerHTML = matches.length
    ? matches
        .map(
          (p) => `<div class="sr-item" onclick="closeModals(); openQuickView('${p.id}')">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:1.5rem;">${p.emoji}</span>
              <div>
                <div style="font-weight:600;font-size:0.92rem;">${p.name}</div>
                <div style="font-size:0.75rem;color:var(--muted);">${p.subtitle} &bull; ${p.origin}</div>
              </div>
            </div>
            <span class="mono" style="font-weight:600;">From ₹${p.packs[0].price}</span>
          </div>`
        )
        .join('')
    : `<div style="padding:16px;text-align:center;color:var(--muted);">No spices found for "${q}" — Dry Fruits, Atta, Rice &amp; Chai coming soon!</div>`;
}

window.closeModals = function () {
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').classList.remove('open');
  $('#searchModal').classList.remove('open');
  $('#quickViewModal').classList.remove('open');
};

function spinMasalaPicker() {
  const btn = $('#spinBtn');
  btn.disabled = true;
  btn.textContent = 'Grinding fresh pick...';
  let ticks = 0;
  const iv = setInterval(() => {
    const rand = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    $('#pickerEmoji').textContent = rand.emoji;
    $('#pickerTitle').textContent = rand.name;
    $('#pickerMeta').textContent = `${rand.origin} • From ₹${rand.packs[0].price}`;
    $('#pickerAdd').dataset.id = rand.id;
    ticks++;
    if (ticks > 8) {
      clearInterval(iv);
      btn.disabled = false;
      btn.textContent = '🎲 Spin Again';
    }
  }, 85);
}

document.addEventListener('DOMContentLoaded', () => {
  renderMoods();
  renderProducts();
  renderRoadmap();
  renderCart();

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

  $('#openSearchBtn').addEventListener('click', openSearch);
  $('#searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
  $('#backdrop').addEventListener('click', closeModals);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape') closeModals();
  });

  $('#applyPromoBtn').addEventListener('click', () => {
    const code = $('#promoInput').value.trim().toUpperCase();
    if (code === 'POSHVIK15') {
      state.promoApplied = true;
      renderCart();
      showToast('POSHVIK15 applied: 15% off!');
    } else {
      showToast('Invalid code. Try POSHVIK15');
    }
  });

  $('#checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Add a spice pack first!');
      return;
    }
    state.cart = [];
    state.promoApplied = false;
    saveCart();
    renderCart();
    closeModals();
    showToast('Pre-order request received! We will confirm dispatch soon.');
  });

  $('#spinBtn').addEventListener('click', spinMasalaPicker);
  $('#pickerAdd').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.id || PRODUCTS[0].id;
    addToCart(id);
  });

  $('#nlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#nlEmail').value.trim();
    if (!email) return;
    $('#nlMsg').textContent = `Welcome to Poshvik Spice Club, ${email}! Use POSHVIK15 for 15% off.`;
    $('#nlEmail').value = '';
  });
});
