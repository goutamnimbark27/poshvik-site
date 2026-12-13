const PRODUCTS = [
  {
    id: 'ratnagiri-alphonso',
    name: 'Ratnagiri Alphonso (Hapus)',
    emoji: '🥭',
    shelf: 'mangoes',
    moods: ['gifting', 'smoothie', 'kids'],
    origin: 'Ratnagiri, Maharashtra',
    badge: 'GI-Tagged',
    freshness: 'Harvested < 24h',
    weight: '1 Dozen (~2.4 kg)',
    price: 1299,
    rating: 4.9,
    desc: 'Hay-ripened, 100% carbide-free Alphonso mangoes with rich saffron pulp and floral aroma.',
    batch: 'BATCH #RAT-204 • Brix 19.4°'
  },
  {
    id: 'kinnaur-royal-apple',
    name: 'Kinnaur Royal Gala Apples',
    emoji: '🍎',
    shelf: 'himalayan',
    moods: ['kids', 'workout', 'detox'],
    origin: 'Kinnaur, Himachal Pradesh',
    badge: 'Zero Wax',
    freshness: 'Harvested < 36h',
    weight: '1.5 kg Box',
    price: 549,
    rating: 4.8,
    desc: 'High-altitude mountain crunch with natural honey-sweetness and zero artificial wax polish.',
    batch: 'BATCH #KIN-118 • Altitude 8,200 ft'
  },
  {
    id: 'mahabaleshwar-berry',
    name: 'Mahabaleshwar Strawberries',
    emoji: '🍓',
    shelf: 'berries',
    moods: ['smoothie', 'kids', 'detox'],
    origin: 'Mahabaleshwar, Maharashtra',
    badge: 'Morning Pick',
    freshness: 'Harvested < 18h',
    weight: '500g Punnet',
    price: 399,
    rating: 4.9,
    desc: 'Dew-fresh ruby strawberries picked at dawn and dispatched in breathable cushioned punnets.',
    batch: 'BATCH #MAH-089 • Grade A+'
  },
  {
    id: 'nashik-sonaka-grapes',
    name: 'Nashik Seedless Green Grapes',
    emoji: '🍇',
    shelf: 'berries',
    moods: ['kids', 'workout', 'detox'],
    origin: 'Nashik Valley, Maharashtra',
    badge: 'Residue Tested',
    freshness: 'Harvested < 24h',
    weight: '1 kg Pack',
    price: 249,
    rating: 4.7,
    desc: 'Crisp, juicy, export-grade seedless clusters tested across 120+ pesticide parameters.',
    batch: 'BATCH #NAS-302 • Lab Cleared'
  },
  {
    id: 'gir-kesar-mango',
    name: 'Gir Kesar Heritage Box',
    emoji: '🥭',
    shelf: 'mangoes',
    moods: ['smoothie', 'gifting'],
    origin: 'Talala Gir, Gujarat',
    badge: 'GI-Tagged',
    freshness: 'Harvested < 30h',
    weight: '2 kg Box',
    price: 899,
    rating: 4.9,
    desc: 'Velvety, saffron-hued Kesar mangoes from single-origin orchards bordering Gir forest.',
    batch: 'BATCH #GIR-412 • Brix 18.8°'
  },
  {
    id: 'hass-avocado-coorg',
    name: 'Coorg Creamy Hass Avocados',
    emoji: '🥑',
    shelf: 'berries',
    moods: ['workout', 'detox'],
    origin: 'Coorg, Karnataka',
    badge: 'Keto Favorite',
    freshness: 'Harvested < 36h',
    weight: '4 Pieces (~800g)',
    price: 599,
    rating: 4.8,
    desc: 'Nutty, buttery estate-grown avocados ideal for toast, salads, and post-workout bowls.',
    batch: 'BATCH #CRG-055 • Shade Grown'
  },
  {
    id: 'coorg-mandarin',
    name: 'Coorg Sweet Mandarins',
    emoji: '🍊',
    shelf: 'citrus',
    moods: ['detox', 'kids', 'workout'],
    origin: 'Kodagu, Karnataka',
    badge: 'Vitamin C+',
    freshness: 'Harvested < 24h',
    weight: '1.5 kg Bag',
    price: 329,
    rating: 4.7,
    desc: 'Easy-peel heritage citrus bursting with tangy-sweet juice and zero artificial dye.',
    batch: 'BATCH #KOD-211 • Cold-Chain'
  },
  {
    id: 'himachal-peach',
    name: 'Kullu Orchard Peaches',
    emoji: '🍑',
    shelf: 'himalayan',
    moods: ['smoothie', 'detox'],
    origin: 'Kullu, Himachal Pradesh',
    badge: 'Seasonal',
    freshness: 'Harvested < 36h',
    weight: '1 kg Tray',
    price: 449,
    rating: 4.8,
    desc: 'Fragrant, tree-ripened stone fruits packed in individual honeycomb sleeves.',
    batch: 'BATCH #KUL-074 • Tree Ripened'
  },
  {
    id: 'royal-gift-crate',
    name: 'Poshvik Signature Harvest Crate',
    emoji: '🎁',
    shelf: 'gifts',
    moods: ['gifting'],
    origin: 'Multi-Orchard Curated',
    badge: 'Bestseller',
    freshness: 'Packed Today',
    weight: '3.5 kg Luxury Box',
    price: 1899,
    rating: 5.0,
    desc: 'Handcrafted wooden-look hamper with Alphonso mangoes, Kinnaur apples, berries & kiwis.',
    batch: 'BATCH #POS-901 • Gift Edition'
  },
  {
    id: 'kashmir-cherry',
    name: 'Kashmir Mishri Cherries',
    emoji: '🍒',
    shelf: 'himalayan',
    moods: ['gifting', 'kids', 'detox'],
    origin: 'Shopian, Kashmir',
    badge: 'Air-Flown',
    freshness: 'Harvested < 24h',
    weight: '500g Box',
    price: 649,
    rating: 4.9,
    desc: 'Deep-crimson, glossy Mishri cherries flown fresh from Shopian valley orchards.',
    batch: 'BATCH #SHP-019 • Air Express'
  },
  {
    id: 'solapur-pomegranate',
    name: 'Solapur Bhagwa Pomegranates',
    emoji: '🫐',
    shelf: 'citrus',
    moods: ['detox', 'workout'],
    origin: 'Solapur, Maharashtra',
    badge: 'Antioxidant',
    freshness: 'Harvested < 30h',
    weight: '1.5 kg Pack',
    price: 379,
    rating: 4.8,
    desc: 'Soft-seeded, ruby-red arils packed with natural iron and cold-press sweetness.',
    batch: 'BATCH #SOL-166 • Grade A'
  },
  {
    id: 'wellness-box',
    name: 'Daily Immunity & Detox Box',
    emoji: '🥝',
    shelf: 'gifts',
    moods: ['detox', 'workout', 'smoothie'],
    origin: 'Curated Weekly Box',
    badge: 'Save 15%',
    freshness: 'Harvested < 24h',
    weight: '2.5 kg Assorted',
    price: 999,
    rating: 4.9,
    desc: '7-day supply of kiwis, pomegranates, mandarins, apples, and avocados for clean energy.',
    batch: 'BATCH #IMM-502 • Weekly Plan'
  }
];

const SHELVES = [
  { id: 'all', label: 'All Harvests' },
  { id: 'mangoes', label: 'GI Mangoes' },
  { id: 'himalayan', label: 'Himalayan' },
  { id: 'berries', label: 'Berries & Exotics' },
  { id: 'citrus', label: 'Citrus & Ruby' },
  { id: 'gifts', label: 'Gift Crates' }
];

const MOODS = [
  { id: 'all', label: '✨ Everything' },
  { id: 'smoothie', label: '🥤 Morning Smoothie' },
  { id: 'workout', label: '⚡ Post-Workout Fuel' },
  { id: 'kids', label: '🎒 Kids Tiffin' },
  { id: 'detox', label: '🌿 Detox & Immunity' },
  { id: 'gifting', label: '🎁 Festive Gifting' }
];

const state = {
  shelf: 'all',
  mood: 'all',
  sort: 'featured',
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem('poshvik_cart') || '[]')
};

const $ = (sel) => document.querySelector(sel);

function saveCart() {
  localStorage.setItem('poshvik_cart', JSON.stringify(state.cart));
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchShelf = state.shelf === 'all' || p.shelf === state.shelf;
    const matchMood = state.mood === 'all' || p.moods.includes(state.mood);
    return matchShelf && matchMood;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderFilters() {
  $('#moodPills').innerHTML = MOODS.map(
    (m) => `<button class="mood-pill ${state.mood === m.id ? 'active' : ''}" data-mood="${m.id}">${m.label}</button>`
  ).join('');

  $('#shelfTabs').innerHTML = SHELVES.map(
    (s) => `<button class="shelf-tab ${state.shelf === s.id ? 'active' : ''}" data-shelf="${s.id}">${s.label}</button>`
  ).join('');
}

function renderProducts() {
  const list = getFilteredProducts();
  const grid = $('#productGrid');

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--muted);">
      No fruits match this combination. <button class="btn-secondary" style="margin-left:10px;padding:8px 16px;" onclick="resetFilters()">Reset Filters</button>
    </div>`;
    return;
  }

  grid.innerHTML = list.map((p) => `
    <article class="p-card">
      <div class="p-visual" onclick="openQuickView('${p.id}')">
        <span class="p-badge">${p.badge}</span>
        <span class="p-emoji">${p.emoji}</span>
        <span class="p-fresh">${p.freshness}</span>
      </div>
      <div class="p-origin">${p.origin} &bull; ★ ${p.rating}</div>
      <h3 class="p-title" onclick="openQuickView('${p.id}')">${p.name}</h3>
      <p class="p-desc">${p.desc}</p>
      <div class="p-bottom">
        <div>
          <span class="p-price">₹${p.price}</span>
          <span class="p-weight">${p.weight}</span>
        </div>
        <button class="add-btn" onclick="addToCart('${p.id}')">+ Add</button>
      </div>
    </article>
  `).join('');
}

window.resetFilters = function () {
  state.shelf = 'all';
  state.mood = 'all';
  renderFilters();
  renderProducts();
};

window.addToCart = function (id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const existing = state.cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added ${prod.name} to your harvest box`);
};

window.updateQty = function (id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  }
  saveCart();
  renderCart();
};

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  $('#cartCount').textContent = count;

  const subtotal = state.cart.reduce((sum, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);

  const freeThreshold = 799;
  const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
  $('#shipFill').style.width = `${pct}%`;
  $('#shipText').innerHTML =
    subtotal >= freeThreshold
      ? `🎉 <strong>Free Cold-Chain Express Shipping</strong> unlocked!`
      : `Add <strong>₹${freeThreshold - subtotal}</strong> more for Free Express Shipping`;

  const body = $('#cartItems');
  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--muted);">
      <div style="font-size:2.6rem;margin-bottom:10px;">🧺</div>
      Your harvest basket is empty.<br/>Pick some orchard-fresh fruits!
    </div>`;
  } else {
    body.innerHTML = state.cart.map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return '';
      return `<div class="cart-item">
        <div class="ci-emoji">${p.emoji}</div>
        <div class="ci-info">
          <div style="font-weight:700;font-size:0.95rem;">${p.name}</div>
          <div style="font-size:0.78rem;color:var(--muted);">${p.weight} &bull; ₹${p.price}</div>
          <div class="ci-qty">
            <button onclick="updateQty('${p.id}', -1)" aria-label="Decrease">−</button>
            <span class="mono" style="font-size:0.85rem;">${item.qty}</span>
            <button onclick="updateQty('${p.id}', 1)" aria-label="Increase">+</button>
          </div>
        </div>
        <div style="font-weight:700;">₹${p.price * item.qty}</div>
      </div>`;
    }).join('');
  }

  const discount = state.promoApplied ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);
  $('#cartSubtotal').textContent = `₹${total}`;
  $('#promoNote').textContent = state.promoApplied ? `POSHVIK15 applied (-₹${discount})` : 'Try code: POSHVIK15 for 15% off';
}

window.openQuickView = function (id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  $('#qvContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:start;gap:12px;">
      <span class="p-badge" style="position:static;">${p.badge} &bull; ${p.freshness}</span>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <div style="text-align:center;padding:24px 0 16px;">
      <div style="font-size:4.5rem;line-height:1;margin-bottom:12px;">${p.emoji}</div>
      <div class="mono" style="font-size:0.74rem;color:var(--muted);">${p.batch}</div>
      <h2 style="font-size:1.6rem;margin:6px 0;">${p.name}</h2>
      <p style="color:var(--ink-soft);font-size:0.95rem;max-width:440px;margin:0 auto 14px;">${p.desc}</p>
      <div style="font-size:0.84rem;color:var(--muted);margin-bottom:20px;">Origin: <strong>${p.origin}</strong> &bull; Pack: <strong>${p.weight}</strong></div>
      <div style="display:flex;justify-content:center;align-items:center;gap:16px;">
        <span style="font-size:1.5rem;font-weight:700;">₹${p.price}</span>
        <button class="btn-primary" onclick="addToCart('${p.id}'); closeModals();">Add to Harvest Box</button>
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
      p.origin.toLowerCase().includes(query) ||
      p.shelf.toLowerCase().includes(query)
  ).slice(0, 6);

  $('#searchResults').innerHTML = matches.length
    ? matches
        .map(
          (p) => `<div class="sr-item" onclick="closeModals(); openQuickView('${p.id}')">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:1.5rem;">${p.emoji}</span>
              <div>
                <div style="font-weight:600;font-size:0.92rem;">${p.name}</div>
                <div style="font-size:0.75rem;color:var(--muted);">${p.origin}</div>
              </div>
            </div>
            <span class="mono" style="font-weight:600;">₹${p.price}</span>
          </div>`
        )
        .join('')
    : `<div style="padding:16px;text-align:center;color:var(--muted);">No fruits found for "${q}"</div>`;
}

window.closeModals = function () {
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').classList.remove('open');
  $('#searchModal').classList.remove('open');
  $('#quickViewModal').classList.remove('open');
};

function spinOrchardPicker() {
  const btn = $('#spinBtn');
  btn.disabled = true;
  btn.textContent = 'Picking from orchard...';
  let ticks = 0;
  const iv = setInterval(() => {
    const rand = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    $('#pickerEmoji').textContent = rand.emoji;
    $('#pickerTitle').textContent = rand.name;
    $('#pickerMeta').textContent = `${rand.origin} • ₹${rand.price}`;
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
  renderFilters();
  renderProducts();
  renderCart();

  $('#moodPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mood]');
    if (!btn) return;
    state.mood = btn.dataset.mood;
    renderFilters();
    renderProducts();
  });

  $('#shelfTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-shelf]');
    if (!btn) return;
    state.shelf = btn.dataset.shelf;
    renderFilters();
    renderProducts();
  });

  $('#sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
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
      showToast('Add at least one fruit box first!');
      return;
    }
    state.cart = [];
    state.promoApplied = false;
    saveCart();
    renderCart();
    closeModals();
    showToast('Pre-order request received! Launching soon on poshvik.com');
  });

  $('#spinBtn').addEventListener('click', spinOrchardPicker);
  $('#pickerAdd').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.id || PRODUCTS[0].id;
    addToCart(id);
  });

  $('#nlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#nlEmail').value.trim();
    if (!email) return;
    $('#nlMsg').textContent = `Welcome to Poshvik VIP Harvest, ${email}! Check code POSHVIK15 in your cart.`;
    $('#nlEmail').value = '';
  });
});
