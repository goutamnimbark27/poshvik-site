<?php
if (!defined('ABSPATH')) exit;
$theme_uri = esc_url(get_template_directory_uri());
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?php bloginfo('name'); ?> — स्वाद भी, पोषण भी</title>
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
  <div class="marquee-black">
    <div class="marquee-track">
      <span class="marquee-item">+ FREE DELIVERY ABOVE ₹499</span>
      <span class="marquee-item">+ COOL-GROUND BELOW 35°C</span>
      <span class="marquee-item">+ FLAT ₹600 / KG LAUNCH RATE</span>
      <span class="marquee-item">+ ZIP-LOCK PACKS, SO NOTHING GOES STALE</span>
      <span class="marquee-item">+ FREE DELIVERY ABOVE ₹499</span>
      <span class="marquee-item">+ COOL-GROUND BELOW 35°C</span>
      <span class="marquee-item">+ FLAT ₹600 / KG LAUNCH RATE</span>
      <span class="marquee-item">+ ZIP-LOCK PACKS, SO NOTHING GOES STALE</span>
    </div>
  </div>

  <header class="navbar">
    <div class="container nav-inner">
      <a href="<?php echo esc_url(home_url('/')); ?>" aria-label="Poshvik Home">
        <img src="<?php echo $theme_uri; ?>/assets/poshvik-logo.jpg" alt="POSHविक" style="height:46px;width:auto;max-width:140px;object-fit:contain;display:block;mix-blend-mode:multiply;" />
      </a>
      <nav class="nav-links">
        <a href="#bestsellers">Shop &darr;</a>
        <a href="#inside">Our story</a>
        <a href="#veda">Veda</a>
        <a href="#academy">Roadmap</a>
      </nav>
      <div class="nav-right">
        <div class="nav-search-wrap">
          <svg class="nav-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="navSearch" class="nav-search" placeholder='Search "Red Chilli"' />
        </div>
        <button class="account-circle-btn" id="authNavBtn" onclick="openAuthModal()" type="button" aria-label="Account Login">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </button>
        <button class="cart-btn" id="openCartBtn" type="button">
          <span>Cart</span>
          <span class="cart-badge" id="cartCount">0</span>
        </button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero-carousel slide-mint" id="heroCarousel">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="hero-eyebrow" id="heroEyebrow">POSHVIK LAUNCH &bull; FLAT ₹600 / KG</div>
            <h1 class="hero-headline" id="heroHeadline">Cook it.<br/>Plate it.<br/>Celebrate it.</h1>
            <p class="hero-sub" id="heroSub">Pure Red Chilli, Salem Turmeric &amp; Roasted Coriander. Cool-ground below 35°C, zip-lock sealed.</p>
            <a href="#bestsellers" class="btn-yellow-3d" id="heroCta">Explore Spices &rarr;</a>
          </div>
          <div class="hero-stage">
            <div class="sunburst-circle"></div>
            <div class="stage-trio">
              <div class="stage-card" onclick="openQuickView('coriander', this)"><img src="<?php echo $theme_uri; ?>/assets/spice-coriander.jpg" alt="Coriander" /><div class="stage-card-cap">Coriander</div></div>
              <div class="stage-card" onclick="openQuickView('turmeric', this)"><img src="<?php echo $theme_uri; ?>/assets/spice-turmeric.jpg" alt="Turmeric" /><div class="stage-card-cap">Turmeric</div></div>
              <div class="stage-card" onclick="openQuickView('red-chilli', this)"><img src="<?php echo $theme_uri; ?>/assets/spice-chilli.jpg" alt="Red Chilli" /><div class="stage-card-cap">Red Chilli</div></div>
            </div>
          </div>
        </div>
        <div class="hero-controls">
          <div class="hero-counter-pill" id="heroCounter">01 / 03</div>
          <div class="circle-arrows">
            <button class="circle-arrow" onclick="renderHero(state.slide - 1)">&larr;</button>
            <button class="circle-arrow" onclick="renderHero(state.slide + 1)">&rarr;</button>
          </div>
        </div>
      </div>
    </section>

    <div class="marquee-orange">
      <div class="marquee-track">
        <span class="marquee-item">&#10022; Resealable packs</span>
        <span class="marquee-item">&#10022; Carefully sourced</span>
        <span class="marquee-item">&#10022; Cleaned &amp; sorted</span>
        <span class="marquee-item">&#10022; Cool-ground powders</span>
        <span class="marquee-item">&#10022; Flat ₹600 / kg</span>
        <span class="marquee-item">&#10022; Resealable packs</span>
        <span class="marquee-item">&#10022; Carefully sourced</span>
        <span class="marquee-item">&#10022; Cleaned &amp; sorted</span>
        <span class="marquee-item">&#10022; Cool-ground powders</span>
        <span class="marquee-item">&#10022; Flat ₹600 / kg</span>
      </div>
    </div>

    <section class="section container">
      <h2 class="zoff-h zoff-h-orange sec-heading">Find your flavour.</h2>
      <p class="sec-sub">Start with our 3 pure launch spices — Dry Fruits, Atta, Rice &amp; Masala Chai launching soon.</p>
      <div class="flavour-grid" id="flavourGrid"></div>
    </section>

    <section class="section container" id="bestsellers">
      <h2 class="zoff-h zoff-h-orange sec-heading">Bestsellers.</h2>
      <p class="sec-sub">Tried once, reordered forever. Flat ₹600/kg across all launch spices.</p>
      <div class="bs-carousel-wrap">
        <div class="bestseller-grid" id="bestsellerGrid"></div>
        <div class="bs-nav-row">
          <div class="bs-pager">
            <button class="circle-arrow" onclick="moveBestsellers(-1)">&larr;</button>
            <span class="mono" id="bsCounter" style="font-size:0.84rem;font-weight:700;">03 / 04</span>
            <button class="circle-arrow" onclick="moveBestsellers(1)">&rarr;</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section container" id="inside">
      <div class="inside-grid">
        <div>
          <h2 class="zoff-h zoff-h-orange sec-heading">Craft of Poshvik.</h2>
          <p class="sec-sub">&bull; स्वाद भी, पोषण भी &bull; Pure whole spices, cool-ground to order.</p>
          <div class="behind-card">
            <div class="zoff-h" style="font-size:2.2rem;color:#fff;margin-bottom:12px;">Behind<br/>the pack.</div>
            <img src="<?php echo $theme_uri; ?>/assets/spice-turmeric.jpg" alt="Behind the pack" style="width:100%;height:220px;object-fit:cover;border-radius:14px;border:2px solid var(--yellow);" />
          </div>
        </div>
        <div>
          <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:14px;">How a spice earns its spot in your pack</h3>
          <div id="accList"></div>
        </div>
      </div>
    </section>

    <section class="dish-section">
      <div class="container">
        <h2 class="zoff-h" style="font-size:clamp(2.2rem,4vw,3.2rem);color:#fff;">What are you cooking today?</h2>
        <div class="dish-grid" id="dishGrid"></div>
      </div>
    </section>

    <section class="section container" id="academy">
      <div class="academy-banner">
        <div>
          <h2 class="zoff-h" style="font-size:clamp(2rem,3.6vw,2.8rem);color:#fff;margin-bottom:10px;">A little know-how.<br/>A lot of flavour.</h2>
          <div class="circle-arrows">
            <button class="circle-arrow" onclick="renderLesson(state.lesson - 1)">&larr;</button>
            <button class="circle-arrow" onclick="renderLesson(state.lesson + 1)">&rarr;</button>
          </div>
        </div>
        <div class="academy-card">
          <div class="mono" id="lessonTag" style="font-size:0.72rem;color:var(--yellow);margin-bottom:8px;">LESSON 01</div>
          <h3 id="lessonTitle" style="font-size:1.35rem;font-weight:800;margin-bottom:8px;"></h3>
          <p id="lessonDesc" style="font-size:0.9rem;color:#dce8e1;"></p>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-headline">Real spices.<br/>Nothing else.</div>
      <div style="font-size:0.82rem;color:#888;">&copy; <?php echo date('Y'); ?> POSHविक &bull; Powered by WordPress</div>
    </div>
  </footer>

  <div class="backdrop" id="backdrop"></div>
  <aside class="drawer" id="cartDrawer">
    <div class="drawer-head"><strong>Your Cart</strong><button class="close-btn" onclick="closeModals()">✕</button></div>
    <div class="drawer-body" id="cartItems"></div>
    <div class="drawer-foot">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:800;font-size:1.15rem;">
        <span>Subtotal</span><span id="cartSubtotal">₹0</span>
      </div>
      <button class="btn-orange-3d" onclick="openWpCheckout()" style="width:100%;">Checkout &amp; Place Order &rarr;</button>
    </div>
  </aside>

  <div class="modal" id="qvModal"><div id="qvBody"></div></div>
  <div class="modal" id="authModal"><div id="authBody"></div></div>
  <div class="modal" id="checkoutModal"><div id="checkoutBody"></div></div>
  <div class="toast" id="toast"></div>

  <?php wp_footer(); ?>
</body>
</html>
