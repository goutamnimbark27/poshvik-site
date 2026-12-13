const PRODUCTS = [
  {
    id: 'red-chilli',
    name: 'Poshvik Pure Red Chilli Powder (Lal Mirch)',
    category: 'chilli',
    image: './assets/spice-chilli.jpg',
    origin: 'Guntur & Byadgi',
    rating: 4.9,
    reviews: 1248,
    popularity: 98,
    desc: 'Stemless Guntur & Byadgi chillies cool-ground below 35°C. Rich natural crimson colour with zero Sudan dye or fillers.',
    highlights: ['100% Pure Whole Chillies', 'Zero Artificial Colour / Sudan Dye', 'Cool-Ground < 35°C', 'Airtight Zip-Lock Pouch'],
    packs: [
      { label: '100g', price: 60, mrp: 75 },
      { label: '200g', price: 120, mrp: 150 },
      { label: '500g', price: 300, mrp: 375 },
      { label: '1 kg', price: 600, mrp: 750 }
    ]
  },
  {
    id: 'turmeric',
    name: 'Poshvik Salem Turmeric Powder (Haldi)',
    category: 'turmeric',
    image: './assets/spice-turmeric.jpg',
    origin: 'Salem & Erode, TN',
    rating: 4.9,
    reviews: 1580,
    popularity: 99,
    desc: 'Single-origin heirloom Salem turmeric with 3.5%+ natural curcumin. Zero lead chromate, zero starch.',
    highlights: ['3.5%+ Natural Curcumin', 'Single-Origin Salem Fingers', 'Lab-Tested Purity', 'Ideal for Tadka & Haldi Doodh'],
    packs: [
      { label: '100g', price: 60, mrp: 75 },
      { label: '200g', price: 120, mrp: 150 },
      { label: '500g', price: 300, mrp: 375 },
      { label: '1 kg', price: 600, mrp: 750 }
    ]
  },
  {
    id: 'coriander',
    name: 'Poshvik Roasted Coriander Powder (Dhaniya)',
    category: 'coriander',
    image: './assets/spice-coriander.jpg',
    origin: 'Kota & Ramganj Mandi',
    rating: 4.8,
    reviews: 942,
    popularity: 94,
    desc: 'Emerald-green parrot dhaniya seeds lightly roasted and stone-milled for sweet, citrusy Indian gravies.',
    highlights: ['100% Parrot Green Coriander Seeds', 'Zero Husk or Bran Fillers', 'Slow-Roasted Aroma', 'Zip-Lock Fresh Pouch'],
    packs: [
      { label: '100g', price: 60, mrp: 75 },
      { label: '200g', price: 120, mrp: 150 },
      { label: '500g', price: 300, mrp: 375 },
      { label: '1 kg', price: 600, mrp: 750 }
    ]
  },
  {
    id: 'starter-trio',
    name: 'Poshvik Essential Kitchen Trio (Chilli + Haldi + Dhaniya)',
    category: 'combo',
    image: './assets/spice-turmeric.jpg',
    isTrio: true,
    origin: 'All 3 Launch Spices',
    rating: 5.0,
    reviews: 2140,
    popularity: 100,
    desc: 'Complete starter spice box containing Red Chilli, Salem Turmeric, and Roasted Coriander at flat ₹600/kg.',
    highlights: ['All 3 Core Indian Spices', 'Flat ₹600/kg Rate', 'Resealable Zip-Lock Pouches', 'Free Delivery on 500g & 1kg Trio'],
    packs: [
      { label: '3 × 100g', price: 180, mrp: 225 },
      { label: '3 × 200g', price: 360, mrp: 450 },
      { label: '3 × 500g', price: 900, mrp: 1125 },
      { label: '3 × 1 kg', price: 1800, mrp: 2250 }
    ]
  }
];

const ROADMAP = [
  { tag: 'Phase 2 • Coming Soon', title: 'Dry Fruits & Nuts', desc: 'Kashmiri Almonds, W240 Cashews, Walnuts & Raisins.' },
  { tag: 'Phase 2 • Coming Soon', title: 'Chakki Fresh Atta', desc: 'MP Sharbati Whole Wheat & 7-Grain Stone-Milled Atta.' },
  { tag: 'Phase 3 • Coming Soon', title: 'Aged Basmati Rice', desc: '2-Year Aged Extra-Long Grain Himalayan Basmati.' },
  { tag: 'Phase 3 • Coming Soon', title: 'Masala Chai & Blends', desc: 'Assam CTC Masala Chai & Signature Garam Masalas.' }
];

const state = {
  category: 'all',
  sort: 'popularity',
  search: '',
  pincode: localStorage.getItem('poshvik_pin') || '302001',
  selectedPack: { 'red-chilli': 3, turmeric: 3, coriander: 3, 'starter-trio': 2 },
  promoCode: '',
  cart: JSON.parse(localStorage.getItem('poshvik_ecom_cart') || '[]'),
  orders: JSON.parse(localStorage.getItem('poshvik_orders') || '[]'),
  coStep: 1,
  payMethod: 'upi',
  address: JSON.parse(localStorage.getItem('poshvik_addr') || '{"name":"","phone":"","pin":"302001","line":"","city":""}')
};

const $ = (sel) => document.querySelector(sel);

function saveState() {
  localStorage.setItem('poshvik_ecom_cart', JSON.stringify(state.cart));
  localStorage.setItem('poshvik_orders', JSON.stringify(state.orders));
  localStorage.setItem('poshvik_addr', JSON.stringify(state.address));
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2500);
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.packs[state.selectedPack[a.id] ?? 0].price - b.packs[state.selectedPack[b.id] ?? 0].price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.packs[state.selectedPack[b.id] ?? 0].price - a.packs[state.selectedPack[a.id] ?? 0].price);
  } else {
    list.sort((a, b) => b.popularity - a.popularity);
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  $('#resultCount').textContent = `Showing ${list.length} of ${PRODUCTS.length} products (Flat ₹600/kg rate)`;

  $('#productGrid').innerHTML = list.length
    ? list
        .map((p) => {
          const pkIdx = state.selectedPack[p.id] ?? 0;
          const pk = p.packs[pkIdx];
          const off = Math.round(((pk.mrp - pk.price) / pk.mrp) * 100);
          const mediaHtml = p.isTrio
            ? `<div class="p-trio-grid">
                <img src="./assets/spice-chilli.jpg" alt="Red Chilli" />
                <img src="./assets/spice-turmeric.jpg" alt="Turmeric" />
                <img src="./assets/spice-coriander.jpg" alt="Coriander" />
              </div>`
            : `<img src="${p.image}" alt="${p.name}" loading="lazy" />`;

          return `
            <article class="p-card">
              <div class="p-img-box" onclick="openProductDetail('${p.id}')">
                ${mediaHtml}
                <span class="p-assured">POSHVIK ASSURED</span>
              </div>
              <h3 class="p-title" onclick="openProductDetail('${p.id}')">${p.name}</h3>
              <div class="p-rating-row">
                <span class="rating-pill">${p.rating} ★</span>
                <span class="rating-count">(${p.reviews.toLocaleString('en-IN')})</span>
              </div>
              <div class="pack-row">
                ${p.packs
                  .map(
                    (pack, i) =>
                      `<button class="pack-chip ${i === pkIdx ? 'active' : ''}" onclick="selectPack('${p.id}', ${i})">${pack.label}</button>`
                  )
                  .join('')}
              </div>
              <div class="p-price-row">
                <span class="p-price">₹${pk.price}</span>
                <span class="p-mrp">₹${pk.mrp}</span>
                <span class="p-off">${off}% off</span>
              </div>
              <div class="p-deliv">Free delivery above ₹499 &bull; Pin: ${state.pincode}</div>
              <div class="p-actions">
                <button class="btn-cart-sm" onclick="addToCart('${p.id}')">Add to Cart</button>
                <button class="btn-buy-sm" onclick="buyNow('${p.id}')">⚡ Buy Now</button>
              </div>
            </article>
          `;
        })
        .join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--ink-muted);">No matching spices found.</div>`;
}

function renderRoadmap() {
  $('#roadmapGrid').innerHTML = ROADMAP.map(
    (r) => `<div class="rm-card">
      <span class="rm-badge">${r.tag}</span>
      <h4 style="font-size:1rem;font-weight:700;margin-bottom:4px;">${r.title}</h4>
      <p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px;">${r.desc}</p>
      <button class="nav-btn-ghost" style="width:100%;justify-content:center;font-size:0.78rem;" onclick="showToast('Added to launch waitlist for ${r.title}!')">Notify Me</button>
    </div>`
  ).join('');
}

window.selectPack = function (id, idx) {
  state.selectedPack[id] = idx;
  renderProducts();
};

window.addToCart = function (id, customIdx, openDrawer = false) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const idx = customIdx !== undefined ? customIdx : (state.selectedPack[id] ?? 0);
  const pk = p.packs[idx];
  const key = `${id}__${pk.label}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, id, packLabel: pk.label, price: pk.price, mrp: pk.mrp, qty: 1 });
  saveState();
  renderCart();
  showToast(`Added ${p.name} (${pk.label}) to Cart`);
  if (openDrawer) openCart();
};

window.buyNow = function (id, customIdx) {
  addToCart(id, customIdx, false);
  openCheckout();
};

window.updateQty = function (key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== key);
  saveState();
  renderCart();
};

function getCartTotals() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const mrpTotal = state.cart.reduce((s, i) => s + i.mrp * i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  let promoPct = 0;
  if (state.promoCode === 'POSHVIK25') promoPct = 25;
  else if (state.promoCode === 'PACK2SAVE5' && count >= 2) promoPct = 5;
  else if (state.promoCode === 'PACK3SAVE10' && count >= 3) promoPct = 10;
  const promoDiscount = Math.round((subtotal * promoPct) / 100);
  const delivery = subtotal > 0 && subtotal < 499 ? 40 : 0;
  const total = Math.max(0, subtotal - promoDiscount + delivery);
  return { count, mrpTotal, subtotal, promoPct, promoDiscount, delivery, total };
}

function renderCart() {
  const { count, subtotal, promoDiscount, delivery, total } = getCartTotals();
  $('#cartCount').textContent = count;
  $('#shipText').innerHTML =
    subtotal >= 499
      ? `<strong>Free Delivery</strong> unlocked on this order!`
      : `Add <strong>₹${499 - subtotal}</strong> more for Free Delivery (₹40 otherwise)`;

  const body = $('#cartItems');
  body.innerHTML = state.cart.length
    ? state.cart
        .map((item) => {
          const p = PRODUCTS.find((x) => x.id === item.id);
          return `<div class="cart-item">
            <img class="ci-thumb" src="${p ? p.image : './assets/spice-chilli.jpg'}" alt="${item.id}" />
            <div style="flex:1;">
              <div style="font-weight:700;font-size:0.88rem;">${p ? p.name : item.id}</div>
              <div style="font-size:0.76rem;color:var(--ink-subtle);">${item.packLabel} &bull; ₹${item.price}</div>
              <div class="ci-qty">
                <button onclick="updateQty('${item.key}', -1)">−</button>
                <span class="mono" style="font-size:0.82rem;font-weight:700;">${item.qty}</span>
                <button onclick="updateQty('${item.key}', 1)">+</button>
              </div>
            </div>
            <div style="font-weight:700;">₹${item.price * item.qty}</div>
          </div>`;
        })
        .join('')
    : `<div style="text-align:center;padding:48px 16px;color:var(--ink-subtle);">Your Poshvik cart is empty.</div>`;

  $('#cartSummary').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:4px;"><span>Subtotal</span><span>₹${subtotal}</span></div>
    ${promoDiscount ? `<div style="display:flex;justify-content:space-between;font-size:0.84rem;color:var(--green);margin-bottom:4px;"><span>Coupon (${state.promoCode})</span><span>-₹${promoDiscount}</span></div>` : ''}
    <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:8px;"><span>Delivery</span><span>${delivery ? '₹' + delivery : 'FREE'}</span></div>
    <div style="display:flex;justify-content:space-between;font-size:1.1rem;font-weight:800;border-top:1px solid var(--border);padding-top:8px;"><span>Total Payable</span><span>₹${total}</span></div>
  `;
}

window.openProductDetail = function (id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const pkIdx = state.selectedPack[p.id] ?? 0;
  const pk = p.packs[pkIdx];
  $('#detailContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <span class="mono" style="font-size:0.74rem;color:var(--emerald);font-weight:700;">POSHVIK ASSURED &bull; ${p.origin.toUpperCase()}</span>
      <button class="close-btn" onclick="closeAll()">✕</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:20px;align-items:start;">
      <img src="${p.image}" alt="${p.name}" style="width:100%;height:240px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />
      <div>
        <h2 style="font-size:1.25rem;font-weight:800;margin-bottom:6px;">${p.name}</h2>
        <div class="p-rating-row"><span class="rating-pill">${p.rating} ★</span><span class="rating-count">${p.reviews.toLocaleString('en-IN')} Verified Ratings</span></div>
        <div class="p-price-row" style="margin:10px 0;"><span class="p-price">₹${pk.price}</span><span class="p-mrp">₹${pk.mrp}</span><span class="p-off">20% off</span></div>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin-bottom:10px;">${p.desc}</p>
        <ul style="font-size:0.82rem;padding-left:18px;margin-bottom:16px;color:var(--ink);">
          ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div style="display:flex;gap:10px;">
          <button class="btn-amber" style="flex:1;" onclick="addToCart('${p.id}', ${pkIdx}, true)">Add to Cart</button>
          <button class="btn-orange" style="flex:1;justify-content:center;" onclick="buyNow('${p.id}', ${pkIdx})">⚡ Buy Now</button>
        </div>
      </div>
    </div>
  `;
  $('#backdrop').classList.add('open');
  $('#detailModal').classList.add('open');
};

window.openCart = function () {
  closeAll();
  $('#backdrop').classList.add('open');
  $('#cartDrawer').classList.add('open');
};

window.openCheckout = function () {
  if (!state.cart.length) return showToast('Add at least one item to checkout.');
  closeAll();
  state.coStep = 1;
  renderCheckout();
  $('#backdrop').classList.add('open');
  $('#checkoutModal').classList.add('open');
};

function renderCheckout() {
  const { subtotal, promoDiscount, delivery, total } = getCartTotals();
  const s = state.coStep;
  const a = state.address;

  let stepBody = '';
  if (s === 1) {
    stepBody = `
      <div class="form-grid">
        <div class="field"><label>Full Name *</label><input id="coName" value="${a.name}" placeholder="e.g. Goutam Sharma" /></div>
        <div class="field"><label>Mobile Number *</label><input id="coPhone" value="${a.phone}" placeholder="10-digit mobile" maxlength="10" /></div>
        <div class="field"><label>Pincode *</label><input id="coPin" value="${a.pin || state.pincode}" maxlength="6" /></div>
        <div class="field"><label>City / State *</label><input id="coCity" value="${a.city}" placeholder="e.g. Jaipur, Rajasthan" /></div>
      </div>
      <div class="field" style="margin-bottom:16px;"><label>House No., Street, Landmark *</label><input id="coLine" value="${a.line}" placeholder="Flat / House / Street" /></div>
      <button class="btn-orange" style="width:100%;justify-content:center;" onclick="saveAddressNext()">Deliver Here &rarr; Continue</button>
    `;
  } else if (s === 2) {
    stepBody = `
      <div style="background:#f8f9fa;padding:12px;border-radius:6px;margin-bottom:14px;font-size:0.84rem;">
        <strong>Delivering to:</strong> ${a.name} (${a.phone}) — ${a.line}, ${a.city} - ${a.pin}
      </div>
      <div style="max-height:170px;overflow-y:auto;margin-bottom:14px;">
        ${state.cart.map((i) => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;font-size:0.86rem;"><span>${i.id} (${i.packLabel}) &times; ${i.qty}</span><strong>₹${i.price * i.qty}</strong></div>`).join('')}
      </div>
      <div style="font-size:0.86rem;border-top:1px solid var(--border);padding-top:10px;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;"><span>Items Subtotal</span><span>₹${subtotal}</span></div>
        ${promoDiscount ? `<div style="display:flex;justify-content:space-between;color:var(--green);"><span>Discount</span><span>-₹${promoDiscount}</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;"><span>Delivery</span><span>${delivery ? '₹' + delivery : 'FREE'}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:1.1rem;font-weight:800;margin-top:6px;"><span>Total Payable</span><span>₹${total}</span></div>
      </div>
      <div style="display:flex;gap:10px;">
        <button class="nav-btn-ghost" onclick="setCoStep(1)">&larr; Edit Address</button>
        <button class="btn-orange" style="flex:1;justify-content:center;" onclick="setCoStep(3)">Proceed to Payment &rarr;</button>
      </div>
    `;
  } else if (s === 3) {
    const m = state.payMethod;
    let payPanel = '';
    if (m === 'upi') {
      payPanel = `
        <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
          <div style="width:96px;height:96px;background:#fff;border:2px solid var(--emerald);border-radius:8px;display:grid;place-items:center;font-family:var(--font-mono);font-size:0.7rem;text-align:center;padding:6px;">POSHVIK<br/>UPI QR<br/>₹${total}</div>
          <div style="flex:1;min-width:200px;">
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:6px;">Pay via GPay / PhonePe / Paytm</div>
            <input id="upiId" placeholder="Enter UPI ID (e.g. name@okicici)" style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:6px;" />
          </div>
        </div>`;
    } else if (m === 'card') {
      payPanel = `
        <div class="form-grid">
          <div class="field" style="grid-column:1/-1;"><label>Card Number</label><input placeholder="4532 •••• •••• 8821" maxlength="19" /></div>
          <div class="field"><label>Expiry (MM/YY)</label><input placeholder="08/29" maxlength="5" /></div>
          <div class="field"><label>CVV</label><input type="password" placeholder="•••" maxlength="3" /></div>
        </div>`;
    } else if (m === 'netbanking') {
      payPanel = `<div class="field"><label>Select Your Bank</label><select><option>State Bank of India (SBI)</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option></select></div>`;
    } else {
      payPanel = `<div style="font-size:0.88rem;"><strong>Cash / UPI on Delivery</strong> — Pay ₹${total} at your doorstep when your Poshvik spice pack arrives.</div>`;
    }

    stepBody = `
      <div class="pay-tabs">
        <button class="pay-tab ${m === 'upi' ? 'active' : ''}" onclick="setPayMethod('upi')">UPI / QR</button>
        <button class="pay-tab ${m === 'card' ? 'active' : ''}" onclick="setPayMethod('card')">Card</button>
        <button class="pay-tab ${m === 'netbanking' ? 'active' : ''}" onclick="setPayMethod('netbanking')">NetBanking</button>
        <button class="pay-tab ${m === 'cod' ? 'active' : ''}" onclick="setPayMethod('cod')">Cash on Delivery</button>
      </div>
      <div class="pay-box">${payPanel}</div>
      <div style="display:flex;gap:10px;">
        <button class="nav-btn-ghost" onclick="setCoStep(2)">&larr; Back</button>
        <button class="btn-orange" style="flex:1;justify-content:center;" onclick="placeOrder()">Pay ₹${total} &amp; Place Order</button>
      </div>
    `;
  }

  $('#checkoutBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-size:1.15rem;font-weight:800;">Poshvik Secure Checkout</h3>
      <button class="close-btn" onclick="closeAll()">✕</button>
    </div>
    <div class="co-steps">
      <div class="co-step ${s === 1 ? 'active' : ''}">1. Address</div>
      <div class="co-step ${s === 2 ? 'active' : ''}">2. Summary</div>
      <div class="co-step ${s === 3 ? 'active' : ''}">3. Payment</div>
    </div>
    ${stepBody}
  `;
}

window.setCoStep = function (step) {
  state.coStep = step;
  renderCheckout();
};

window.setPayMethod = function (m) {
  state.payMethod = m;
  renderCheckout();
};

window.saveAddressNext = function () {
  const name = $('#coName').value.trim();
  const phone = $('#coPhone').value.trim();
  const pin = $('#coPin').value.trim();
  const city = $('#coCity').value.trim();
  const line = $('#coLine').value.trim();
  if (!name || phone.length < 10 || pin.length < 6 || !line) {
    return showToast('Please fill all delivery address fields.');
  }
  state.address = { name, phone, pin, city, line };
  state.pincode = pin;
  $('#pinDisplay').textContent = pin;
  saveState();
  setCoStep(2);
};

window.placeOrder = function () {
  const { total } = getCartTotals();
  const orderId = 'POSH-' + Math.floor(100000 + Math.random() * 900000);
  const order = {
    id: orderId,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    total,
    method: state.payMethod.toUpperCase(),
    address: `${state.address.line}, ${state.address.city} (${state.address.pin})`,
    items: [...state.cart]
  };
  state.orders.unshift(order);
  state.cart = [];
  state.promoCode = '';
  saveState();
  renderCart();

  $('#checkoutBody').innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="width:56px;height:56px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font-size:1.6rem;margin:0 auto 14px;">✓</div>
      <h2 style="font-size:1.45rem;font-weight:800;margin-bottom:6px;">Order Confirmed!</h2>
      <div class="mono" style="font-size:0.85rem;color:var(--emerald);font-weight:700;margin-bottom:12px;">ORDER ID: ${orderId}</div>
      <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:18px;">
        Thank you, <strong>${state.address.name}</strong>! Your ₹${total} order (${order.method}) is confirmed for delivery to <strong>${state.address.pin}</strong>.
      </p>
      <button class="btn-orange" onclick="closeAll()">Continue Shopping</button>
    </div>
  `;
};

window.openOrders = function () {
  closeAll();
  $('#ordersBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-weight:800;">My Orders (${state.orders.length})</h3>
      <button class="close-btn" onclick="closeAll()">✕</button>
    </div>
    ${
      state.orders.length
        ? state.orders
            .map(
              (o) => `<div style="border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.id}</span><span style="color:var(--green);">Confirmed &bull; ₹${o.total}</span></div>
                <div style="font-size:0.78rem;color:var(--ink-subtle);margin:4px 0;">${o.date} &bull; ${o.method} &bull; ${o.address}</div>
                <div style="font-size:0.82rem;">${o.items.map((i) => `${i.id} (${i.packLabel}) ×${i.qty}`).join(', ')}</div>
              </div>`
            )
            .join('')
        : `<div style="text-align:center;padding:30px;color:var(--ink-subtle);">No orders placed yet.</div>`
    }
  `;
  $('#backdrop').classList.add('open');
  $('#ordersModal').classList.add('open');
};

window.openPincodeModal = function () {
  const pin = prompt('Enter 6-digit delivery Pincode:', state.pincode);
  if (pin && /^\d{6}$/.test(pin.trim())) {
    state.pincode = pin.trim();
    localStorage.setItem('poshvik_pin', state.pincode);
    $('#pinDisplay').textContent = state.pincode;
    renderProducts();
    showToast(`Delivery available for ${state.pincode} (2–3 days)`);
  }
};

window.closeAll = function () {
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').classList.remove('open');
  $('#detailModal').classList.remove('open');
  $('#checkoutModal').classList.remove('open');
  $('#ordersModal').classList.remove('open');
};

document.addEventListener('DOMContentLoaded', () => {
  $('#pinDisplay').textContent = state.pincode;
  renderProducts();
  renderRoadmap();
  renderCart();

  document.querySelectorAll('input[name="catFilter"]').forEach((el) => {
    el.addEventListener('change', (e) => {
      state.category = e.target.value;
      renderProducts();
    });
  });

  $('#searchCat').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderProducts();
  });

  $('#searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.querySelectorAll('.sort-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sort-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.sort = btn.dataset.sort;
      renderProducts();
    });
  });

  $('#applyPromoBtn').addEventListener('click', () => {
    state.promoCode = $('#promoInput').value.trim().toUpperCase();
    renderCart();
    showToast(`Applied ${state.promoCode}`);
  });

  $('#backdrop').addEventListener('click', closeAll);
});
