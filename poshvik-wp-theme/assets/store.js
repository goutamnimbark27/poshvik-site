const WP = window.POSHVIK_WP || { restUrl: '', nonce: '', themeUri: '.', googleClientId: '', user: null };
const ASSET = `${WP.themeUri}/assets`;

const HERO_SLIDES = [
  { theme: 'slide-mint', eyebrow: 'POSHVIK LAUNCH • FLAT ₹600 / KG', headline: 'Cook it.<br/>Plate it.<br/>Celebrate it.', sub: 'Pure Red Chilli, Salem Turmeric & Roasted Coriander. Cool-ground below 35°C, zip-lock sealed.', cta: 'Explore Spices →' },
  { theme: 'slide-pink', eyebrow: '• स्वाद भी, पोषण भी •', headline: 'Pure spices.<br/>Zero fillers.<br/>Every kitchen.', sub: 'Single-origin Indian spices ground cold to lock natural colour, essential oils & bold tadka aroma.', cta: 'Shop Bestsellers →' },
  { theme: 'slide-orange', eyebrow: 'PHASE 1 TRIO • ₹600 / KG', headline: 'Chilli, Haldi<br/>& Dhaniya.<br/>Nothing else.', sub: 'Launching with the 3 pillars of every Indian kitchen — Dry Fruits, Chakki Atta, Rice & Chai coming soon.', cta: 'Grab Trio Deal →' }
];

const FLAVOURS = [
  { title: 'Red Chilli', color: '#f9d8d5', img: `${ASSET}/spice-chilli.jpg`, target: 'red-chilli' },
  { title: 'Turmeric Powder', color: '#fef0b3', img: `${ASSET}/spice-turmeric.jpg`, target: 'turmeric' },
  { title: 'Coriander Powder', color: '#d4f5df', img: `${ASSET}/spice-coriander.jpg`, target: 'coriander' },
  { title: 'Kitchen Trio', color: '#fde3c8', img: `${ASSET}/spice-turmeric.jpg`, target: 'starter-trio' },
  { title: 'Dry Fruits (Soon)', color: '#e9defa', img: `${ASSET}/poshvik-mandala.jpg`, target: null },
  { title: 'Atta & Chai (Soon)', color: '#d9ecff', img: `${ASSET}/poshvik-mandala.jpg`, target: null }
];

const PRODUCTS = [
  { id: 'red-chilli', name: 'Red Chilli Powder', bg: '#ff7a2f', meta: 'GUNTUR & BYADGI • ★ 4.9 (1,248)', image: `${ASSET}/spice-chilli.jpg`, packs: [{ label: '100g', price: 60 }, { label: '200g', price: 120 }, { label: '500g', price: 300 }, { label: '1 kg', price: 600 }], desc: 'Stemless whole red chillies cool-ground below 35°C. Vibrant natural crimson colour with zero Sudan dye.' },
  { id: 'turmeric', name: 'Salem Turmeric Powder', bg: '#8c52ff', meta: '3.5%+ CURCUMIN • ★ 4.9 (1,580)', image: `${ASSET}/spice-turmeric.jpg`, packs: [{ label: '100g', price: 60 }, { label: '200g', price: 120 }, { label: '500g', price: 300 }, { label: '1 kg', price: 600 }], desc: 'Single-origin Salem heirloom haldi fingers—deep golden colour and zero starch fillers.' },
  { id: 'starter-trio', name: 'Essential Kitchen Trio', bg: '#48b8f0', meta: 'CHILLI + HALDI + DHANIYA • ★ 5.0 (2,140)', image: `${ASSET}/spice-turmeric.jpg`, packs: [{ label: '3×100g', price: 180 }, { label: '3×200g', price: 360 }, { label: '3×500g', price: 900 }, { label: '3×1kg', price: 1800 }], desc: 'All three Poshvik launch spices together in resealable zip-lock pouches at flat ₹600/kg.' },
  { id: 'coriander', name: 'Roasted Coriander', bg: '#f26b8a', meta: 'KOTA DHANIYA • ★ 4.8 (942)', image: `${ASSET}/spice-coriander.jpg`, packs: [{ label: '100g', price: 60 }, { label: '200g', price: 120 }, { label: '500g', price: 300 }, { label: '1 kg', price: 600 }], desc: 'Parrot-green coriander seeds lightly roasted and stone-milled for sweet, citrusy Indian gravies.' }
];

const ACCORDION_STEPS = [
  { title: 'Sourcing & selection', body: 'We procure single-origin whole spices directly from Guntur, Salem, and Kota—never mixed mandi lots.' },
  { title: 'Cleaning & sorting', body: 'Every batch is cleaned, destemmed, and gravity-sorted so only pure whole pods and seeds reach the mill.' },
  { title: 'Cool grinding', body: 'High-heat mills burn volatile oils. Our cool-grinding (< 35°C) locks natural colour, heat, and aroma.' },
  { title: 'Quality checks', body: 'Tested for zero artificial dyes (Sudan red / lead chromate), zero starch fillers, and moisture balance.' },
  { title: 'Packing', body: 'Sealed in moisture-barrier zip-lock pouches so every spoon stays as fresh as the day it was ground.' }
];

const DISHES = [
  { name: 'Dal Tadka', tag: 'BOLD & AROMATIC', img: `${ASSET}/spice-chilli.jpg`, id: 'red-chilli' },
  { name: 'Haldi Doodh', tag: 'WARM & HEALING', img: `${ASSET}/spice-turmeric.jpg`, id: 'turmeric' },
  { name: 'Aloo Gobhi', tag: 'HEARTY & HOMELY', img: `${ASSET}/spice-coriander.jpg`, id: 'coriander' },
  { name: 'Paneer Curry', tag: 'RICH & VIBRANT', img: `${ASSET}/spice-chilli.jpg`, id: 'starter-trio' },
  { name: 'Rajma Chawal', tag: 'COMFORTING CLASSIC', img: `${ASSET}/spice-turmeric.jpg`, id: 'starter-trio' }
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
  user: WP.user,
  otpStep: 'phone',
  otpPhone: '',
  demoOtp: '',
  selectedPack: { 'red-chilli': 3, 'starter-trio': 2, turmeric: 3, coriander: 3 },
  cart: JSON.parse(localStorage.getItem('poshvik_wp_cart') || '[]')
};

const $ = (s) => document.querySelector(s);

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

async function wpApi(path, body) {
  const res = await fetch(`${WP.restUrl}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': WP.nonce },
    credentials: 'same-origin',
    body: JSON.stringify(body || {})
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function renderAuthBtn() {
  const btn = $('#authNavBtn');
  if (!btn) return;
  if (state.user) {
    btn.classList.add('logged-in');
    btn.title = `Signed in as ${state.user.name}`;
  } else {
    btn.classList.remove('logged-in');
    btn.title = 'Login / Sign Up';
  }
}

window.openAuthModal = function () {
  closeModals();
  state.otpStep = 'phone';
  renderAuthBody();
  $('#backdrop').classList.add('open');
  $('#authModal').classList.add('open');
};

function renderAuthBody() {
  const modal = $('#authModal');
  if (state.user) {
    modal.classList.remove('otp-modal');
    $('#authBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <strong>My Account</strong>
        <button class="close-btn" onclick="closeModals()">✕</button>
      </div>
      <p style="margin-bottom:6px;">Signed in as <strong>${state.user.name}</strong></p>
      <p class="mono" style="font-size:0.8rem;color:var(--muted);margin-bottom:18px;">${state.user.phone ? '+91 ' + state.user.phone : state.user.email}</p>
      <button class="btn-orange-3d" style="width:100%;" onclick="logoutUser()">Logout</button>
    `;
    return;
  }

  modal.classList.add('otp-modal');
  const rightHtml =
    state.otpStep === 'phone'
      ? `
        <form id="otpSendForm">
          <div class="phone-input-group">
            <div class="phone-prefix">+91</div>
            <input id="otpPhoneInput" type="tel" maxlength="10" class="phone-field" placeholder="Enter Mobile Number" value="${state.otpPhone}" required />
          </div>
          <button type="submit" id="otpSubmitBtn" class="otp-submit-btn ${state.otpPhone.length === 10 ? 'ready' : ''}">Submit</button>
          <label class="otp-consent">
            <input type="checkbox" checked required style="margin-top:3px;accent-color:#121212;" />
            <span>I agree to Poshvik Foods using my data for login &amp; offers.</span>
          </label>
        </form>
        <div id="googleBtnWrap" style="margin-top:16px;text-align:center;"></div>
      `
      : `
        <div style="font-size:0.88rem;color:#444;margin-bottom:10px;">Enter 6-digit OTP sent to <strong>+91 ${state.otpPhone}</strong></div>
        ${state.demoOtp ? `<div style="background:#fff3cd;border:1px solid #ffe69c;color:#664d03;padding:8px 10px;border-radius:8px;font-size:0.8rem;margin-bottom:10px;"><strong>Test Mode (No SMS API Key yet):</strong> OTP is <strong class="mono">${state.demoOtp}</strong></div>` : ''}
        <form id="otpVerifyForm">
          <input id="otpCodeInput" type="text" maxlength="6" class="phone-field" style="width:100%;margin-bottom:12px;text-align:center;letter-spacing:6px;font-weight:700;" placeholder="••••••" required />
          <button type="submit" class="otp-submit-btn ready">Verify &amp; Login</button>
        </form>
        <button type="button" onclick="state.otpStep='phone';renderAuthBody();" style="background:none;border:none;color:#0f3828;font-size:0.8rem;font-weight:700;margin-top:12px;cursor:pointer;text-decoration:underline;">Change Mobile Number</button>
      `;

  $('#authBody').innerHTML = `
    <div class="otp-split">
      <div class="otp-left">
        <img src="${ASSET}/poshvik-logo.jpg" alt="POSHविक" style="height:64px;width:auto;border-radius:10px;margin-bottom:14px;" />
        <div style="font-size:0.86rem;font-weight:600;opacity:0.95;">• स्वाद भी, पोषण भी •</div>
      </div>
      <div class="otp-right">
        <button class="close-btn" onclick="closeModals()" style="position:absolute;top:12px;right:12px;">✕</button>
        ${rightHtml}
        <div style="text-align:center;margin-top:20px;font-size:0.72rem;color:#888;">Secured by <strong style="color:#121212;">POSHविक OTP</strong></div>
      </div>
    </div>
  `;

  if (state.otpStep === 'phone') {
    const inp = $('#otpPhoneInput');
    inp.addEventListener('input', () => {
      inp.value = inp.value.replace(/\D/g, '').slice(0, 10);
      state.otpPhone = inp.value;
      $('#otpSubmitBtn').classList.toggle('ready', inp.value.length === 10);
    });
    $('#otpSendForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.otpPhone.length !== 10) return showToast('Enter a valid 10-digit mobile number.');
      try {
        const res = await wpApi('/auth/otp-send', { phone: state.otpPhone });
        state.demoOtp = res.demo_otp || '';
        state.otpStep = 'verify';
        renderAuthBody();
        if (res.demo_otp) showToast(`Test OTP: ${res.demo_otp}`);
        else showToast(`OTP sent to +91 ${state.otpPhone}`);
      } catch (err) {
        showToast(err.message);
      }
    });

    if (WP.googleClientId && window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: WP.googleClientId,
        callback: async (resp) => {
          try {
            const data = await wpApi('/auth/google', { credential: resp.credential });
            state.user = data.user;
            renderAuthBtn();
            closeModals();
            showToast(`Signed in with Google as ${state.user.name}`);
          } catch (err) {
            showToast(err.message);
          }
        }
      });
      window.google.accounts.id.renderButton($('#googleBtnWrap'), { theme: 'outline', size: 'large', width: 290 });
    }
  } else {
    $('#otpVerifyForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const res = await wpApi('/auth/otp-verify', { phone: state.otpPhone, otp: $('#otpCodeInput').value.trim() });
        state.user = res.user;
        renderAuthBtn();
        closeModals();
        showToast(`Welcome! Logged in with +91 ${state.otpPhone}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  }
}

window.logoutUser = async function () {
  await wpApi('/auth/logout', {});
  state.user = null;
  renderAuthBtn();
  closeModals();
  showToast('Logged out.');
};

window.renderHero = function (idx) {
  state.slide = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[state.slide];
  $('#heroCarousel').className = `hero-carousel ${s.theme}`;
  $('#heroEyebrow').textContent = s.eyebrow;
  $('#heroHeadline').innerHTML = s.headline;
  $('#heroSub').textContent = s.sub;
  $('#heroCta').textContent = s.cta;
  $('#heroCounter').textContent = `0${state.slide + 1} / 0${HERO_SLIDES.length}`;
};

function renderFlavours() {
  $('#flavourGrid').innerHTML = FLAVOURS.map(
    (f) => `<div class="flavour-card" onclick="${f.target ? `openQuickView('${f.target}', this)` : `showToast('${f.title} launching soon!')`}">
      <div class="flavour-top" style="background:${f.color};"><img src="${f.img}" alt="${f.title}" loading="lazy" /></div>
      <div class="flavour-foot"><span>${f.title}</span><span>&rarr;</span></div>
    </div>`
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
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)).map((p) => ({ offset: 0, product: p }))
    : [-1, 0, 1, 2].map((offset) => ({ offset, product: PRODUCTS[(state.bsCenter + offset + n) % n] }));
  $('#bestsellerGrid').innerHTML = order.map(({ offset, product }) => renderBsCard(product, offset)).join('');
  if ($('#bsCounter')) $('#bsCounter').textContent = `0${state.bsCenter + 1} / 0${n}`;
}

function renderBsCard(p, offset) {
  const idx = state.selectedPack[p.id] ?? 0;
  const pk = p.packs[idx];
  const posClass = offset === 0 ? 'pos-center' : Math.abs(offset) === 1 ? 'pos-near' : 'pos-outer';
  return `<article class="bs-card ${posClass}" onclick="openQuickView('${p.id}', this)">
    <div class="bs-media" style="background:${p.bg};"><div class="bs-sun"></div><img src="${p.image}" alt="${p.name}" loading="lazy" /></div>
    <div class="bs-title">${p.name}</div>
    <div class="bs-meta">${pk.label} &bull; ${p.meta}</div>
    <div class="bs-price">₹${pk.price}</div>
    <button class="btn-orange-3d" style="width:100%;padding:10px;" onclick="event.stopPropagation(); addToCart('${p.id}')">Add +</button>
  </article>`;
}

function renderAccordion() {
  $('#accList').innerHTML = ACCORDION_STEPS.map(
    (a, i) => `<div class="acc-item ${state.openAcc === i ? 'open' : ''}">
      <button class="acc-head" onclick="toggleAcc(${i})"><span>${a.title}</span><span>${state.openAcc === i ? '✕' : '+'}</span></button>
      <div class="acc-body">${a.body}</div>
    </div>`
  ).join('');
}

window.toggleAcc = function (i) { state.openAcc = state.openAcc === i ? -1 : i; renderAccordion(); };

function renderDishes() {
  $('#dishGrid').innerHTML = DISHES.map(
    (d) => `<div class="dish-card" onclick="openQuickView('${d.id}')">
      <div class="dish-img-box"><img src="${d.img}" alt="${d.name}" loading="lazy" /></div>
      <div style="font-size:1.15rem;font-weight:800;">${d.name}</div>
      <div class="mono" style="font-size:0.7rem;opacity:0.9;">${d.tag}</div>
    </div>`
  ).join('');
}

window.renderLesson = function (idx) {
  state.lesson = (idx + LESSONS.length) % LESSONS.length;
  const l = LESSONS[state.lesson];
  $('#lessonTag').textContent = `${l.tag} • 0${state.lesson + 1}/0${LESSONS.length}`;
  $('#lessonTitle').textContent = l.title;
  $('#lessonDesc').textContent = l.desc;
};

window.selectPack = function (id, idx) { state.selectedPack[id] = idx; renderBestsellers(); };

window.addToCart = function (id, customIdx) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const idx = customIdx !== undefined ? customIdx : (state.selectedPack[id] ?? 0);
  const pk = p.packs[idx];
  const key = `${id}__${pk.label}`;
  const ex = state.cart.find((c) => c.key === key);
  if (ex) ex.qty += 1;
  else state.cart.push({ key, id, name: p.name, pack: pk.label, price: pk.price, qty: 1 });
  localStorage.setItem('poshvik_wp_cart', JSON.stringify(state.cart));
  renderCart();
  showToast(`Added ${p.name} (${pk.label})`);
};

window.updateQty = function (key, d) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== key);
  localStorage.setItem('poshvik_wp_cart', JSON.stringify(state.cart));
  renderCart();
};

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartSubtotal').textContent = `₹${sub}`;
  $('#cartItems').innerHTML = state.cart.length
    ? state.cart.map((i) => {
        const p = PRODUCTS.find((x) => x.id === i.id);
        return `<div class="cart-item">
          <img class="ci-thumb" src="${p ? p.image : `${ASSET}/spice-chilli.jpg`}" alt="${i.name}" />
          <div style="flex:1;">
            <div style="font-weight:700;font-size:0.9rem;">${i.name}</div>
            <div style="font-size:0.76rem;color:var(--muted);">${i.pack} &bull; ₹${i.price}</div>
            <div class="ci-qty"><button onclick="updateQty('${i.key}', -1)">−</button><span class="mono" style="font-size:0.82rem;font-weight:700;">${i.qty}</span><button onclick="updateQty('${i.key}', 1)">+</button></div>
          </div>
          <div style="font-weight:800;">₹${i.price * i.qty}</div>
        </div>`;
      }).join('')
    : `<div style="text-align:center;padding:48px 16px;color:var(--muted);">Your cart is empty.</div>`;
}

window.openQuickView = function (id, el) {
  if (el) { el.classList.remove('click-effect'); void el.offsetWidth; el.classList.add('click-effect'); }
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const idx = state.selectedPack[p.id] ?? 0;
  const pk = p.packs[idx];
  $('#qvBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="mono" style="font-size:0.74rem;color:var(--orange);font-weight:700;">POSHVIK • ₹600/KG</span>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width:100%;height:250px;object-fit:contain;background:#ede6da;border-radius:14px;border:2px solid var(--ink);margin-bottom:12px;" />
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
  $('#authModal').classList.remove('open');
  $('#checkoutModal').classList.remove('open');
};

window.openWpCheckout = function () {
  if (!state.cart.length) return showToast('Add a spice pack first!');
  closeModals();
  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const u = state.user || { name: '', email: '' };
  $('#checkoutBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <strong>Complete Your Order (₹${total})</strong>
      <button class="close-btn" onclick="closeModals()">✕</button>
    </div>
    <form id="wpOrderForm">
      <input id="ordName" class="offer-input" placeholder="Full Name" value="${u.name}" required style="margin:0 0 8px;" />
      <input id="ordEmail" type="email" class="offer-input" placeholder="Email" value="${u.email}" required style="margin:0 0 8px;" />
      <input id="ordPhone" class="offer-input" placeholder="10-digit Mobile" required style="margin:0 0 8px;" />
      <input id="ordPin" class="offer-input" placeholder="6-digit Pincode" required style="margin:0 0 8px;" />
      <input id="ordAddr" class="offer-input" placeholder="Full Delivery Address" required style="margin:0 0 10px;" />
      <select id="ordPay" class="offer-input" style="margin:0 0 12px;">
        <option value="COD">Cash on Delivery (COD)</option>
        <option value="UPI">UPI / GPay / PhonePe</option>
      </select>
      <button type="submit" class="btn-orange-3d" style="width:100%;">Place Order (₹${total})</button>
    </form>
  `;
  $('#wpOrderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await wpApi('/orders', {
        name: $('#ordName').value.trim(),
        email: $('#ordEmail').value.trim(),
        phone: $('#ordPhone').value.trim(),
        pincode: $('#ordPin').value.trim(),
        address: $('#ordAddr').value.trim(),
        payment_method: $('#ordPay').value,
        items: state.cart,
        total
      });
      state.cart = [];
      localStorage.setItem('poshvik_wp_cart', '[]');
      renderCart();
      closeModals();
      showToast(`Order ${res.order_code} confirmed!`);
    } catch (err) {
      showToast(err.message);
    }
  });
  $('#backdrop').classList.add('open');
  $('#checkoutModal').classList.add('open');
};

document.addEventListener('DOMContentLoaded', () => {
  renderAuthBtn();
  renderHero(0);
  renderFlavours();
  renderBestsellers();
  renderAccordion();
  renderDishes();
  renderLesson(0);
  renderCart();

  setInterval(() => renderHero(state.slide + 1), 6000);
  $('#navSearch').addEventListener('input', (e) => { state.search = e.target.value; renderBestsellers(); });
  $('#openCartBtn').addEventListener('click', () => { $('#backdrop').classList.add('open'); $('#cartDrawer').classList.add('open'); });
  $('#backdrop').addEventListener('click', closeModals);
});
