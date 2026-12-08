/* ==========================================================================
   LUXE VOGUE — layout.js
   Shared chrome rendered on every page: announcement bar, header + mega menu,
   mobile drawer, search panel, bag drawer, footer, mobile bar, AI button.
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, C = LV.config, B = LV.base;
  const q = encodeURIComponent;
  const logo = '<a class="logo" href="' + B + 'index.html" aria-label="LUXE VOGUE — home"><span class="logo__mark" aria-hidden="true">LV</span><span class="logo__word">Luxe Vogue<i>.</i></span></a>';
  const wa = 'https://wa.me/' + C.whatsappDigits;

  /* ---------- Navigation data ---------- */
  const NAV = [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'women', label: 'Women', href: 'women.html', mega: 'women' },
    { key: 'men', label: 'Men', href: 'men.html', mega: 'men' },
    { key: 'shoes', label: 'Shoes', href: 'shoes.html', mega: 'shoes' },
    { key: 'bags', label: 'Bags', href: 'bags.html', mega: 'bags' },
    { key: 'jewellery', label: 'Jewellery', href: 'jewellery.html', mega: 'jewellery' },
    { key: 'wedding', label: 'Wedding', href: 'wedding-women.html', mega: 'wedding' },
    { key: 'designers', label: 'Designers', href: 'designers.html', mega: 'designers', secondary: true }
  ];
  const JTYPES = ['Necklace', 'Chain', 'Earring', 'Bracelet', 'Bangle', 'Ring', 'Wedding Ring', 'Anklet', 'Pendant', 'Watch', 'Cufflinks', 'Brooch', 'Bridal Set'];
  const JMATS = ['Original Gold', '18K Gold', '22K Gold', '24K Gold', 'Silver', 'Diamonds', 'Ruby', 'Emerald', 'Sapphire', 'Pearl', 'Platinum', 'Titanium', 'Stainless Steel', 'Zirconia', 'Moissanite'];
  const plural = (t) => (t === 'Cufflinks' ? t : t + 's');
  function deptMega(k) {
    const d = LV.departments[k];
    const explore = [['New Arrivals', d.page + '?sort=newest'], ['Best Sellers', d.page + '?flag=bestseller'], ['Trending Now', d.page + '?flag=trending']];
    if (k === 'women') explore.push(['Wedding Guest Edit', d.page + '?tag=Wedding'], ['Aso Ebi', d.page + '?cat=Aso Ebi'], ['Bridal', d.page + '?cat=Bridal'], ['Belts & Accessories', 'accessories.html']);
    if (k === 'men') explore.push(['Agbada', d.page + '?cat=Agbada'], ['Suits & Tailoring', d.page + '?cat=Suits'], ['Groom Outfits', 'wedding-men.html'], ['Belts & Accessories', 'accessories.html']);
    if (k === 'shoes') explore.push(['Heels', d.page + '?cat=Heels'], ['Sneakers', d.page + '?cat=Sneakers'], ['Formal Shoes', d.page + '?cat=Formal Shoes'], ['Bridal Shoes', d.page + '?tag=Bridal']);
    if (k === 'bags') explore.push(['Clutches', d.page + '?cat=Clutches'], ['Backpacks', d.page + '?cat=Backpacks'], ['Gift Edit', d.page + '?tag=Gift']);
    explore.push(['LUXE AI Stylist', 'luxe-ai.html']);
    return {
      cols: [
        { title: 'Categories', two: true, links: d.categories.map((c) => [c, d.page + '?cat=' + q(c)]) },
        { title: k === 'women' ? 'Dress Filters' : k === 'men' ? 'Occasion & Fabric' : 'Highlights', two: true, links: d.tags.map((t) => [t, d.page + '?tag=' + q(t)]) },
        { title: 'Explore', links: explore }
      ],
      promo: { img: d.banner, tag: d.eyebrow, title: d.title, href: d.page }
    };
  }
  const MEGA = {
    women: () => deptMega('women'),
    men: () => deptMega('men'),
    shoes: () => deptMega('shoes'),
    bags: () => deptMega('bags'),
    jewellery: () => ({
      cols: [
        { title: 'Shop By', links: [['All Pieces', 'jewellery.html'], ['For Her', 'jewellery.html?tab=her'], ['For Him', 'jewellery.html?tab=him'], ['Unisex', 'jewellery.html?tab=unisex'], ['Bridal Sets', 'jewellery.html?type=Bridal Set'], ['Wedding Rings', 'jewellery.html?type=Wedding Ring']] },
        { title: 'Type', two: true, links: JTYPES.map((t) => [plural(t), 'jewellery.html?type=' + q(t)]) },
        { title: 'Material', two: true, links: JMATS.map((m) => [m, 'jewellery.html?material=' + q(m)]) }
      ],
      promo: { img: 'images/banners/exclusive-jewellery.jpg', tag: '100% Authentic', title: 'Fine Jewellery', href: 'jewellery.html' }
    }),
    wedding: () => ({
      cols: [
        { title: 'Women’s Wedding', links: [['Local Traditional Wedding Dresses', 'wedding-women.html?cat=wTrad'], ['Modern White Wedding Dresses', 'wedding-women.html?cat=wWhite'], ['All Women’s Wedding', 'wedding-women.html']] },
        { title: 'Men’s Wedding', links: [['Local Traditional Male Outfits', 'wedding-men.html?cat=mTrad'], ['Modern Groom Outfits', 'wedding-men.html?cat=mGroom'], ['All Men’s Wedding', 'wedding-men.html']] },
        { title: 'Popular Countries', two: true, links: [['Nigeria', 'wedding-women.html?country=NG'], ['Ghana', 'wedding-women.html?country=GH'], ['Kenya', 'wedding-women.html?country=KE'], ['South Africa', 'wedding-women.html?country=ZA'], ['India', 'wedding-women.html?country=IN'], ['Pakistan', 'wedding-women.html?country=PK'], ['United Kingdom', 'wedding-women.html?country=GB'], ['United States', 'wedding-women.html?country=US'], ['UAE', 'wedding-women.html?country=AE'], ['Brazil', 'wedding-women.html?country=BR']] }
      ],
      promo: { img: 'images/banners/banner-wedding-women.jpg', tag: '34 Countries · 3,400 Designs', title: 'Wedding Collections', href: 'wedding-women.html' }
    }),
    designers: () => ({
      cols: [
        { title: 'Independent Designers', two: true, links: LV.vendors.filter((v) => !v.official).map((v) => [v.name, 'vendors.html?store=' + v.id]) },
        { title: 'Marketplace', links: [['All Independent Designers', 'designers.html'], ['Vendor Stores', 'vendors.html'], ['Become a Vendor', 'vendors.html#apply'], ['Vendor Dashboard', 'vendor-dashboard.html'], ['LUXE VOGUE Official Store', 'vendors.html?store=official']] },
        { title: 'LUXE AI', links: [['Ask LUXE AI', 'luxe-ai.html'], ['Style Me for a Wedding', 'luxe-ai.html?prompt=' + q('Style me for a wedding.')], ['Outfit Under ₦100,000', 'luxe-ai.html?prompt=' + q('Outfit under ₦100,000.')], ['Complete My Look', 'luxe-ai.html?prompt=' + q('Complete my look.')]] }
      ],
      promo: { img: 'images/banners/banner-designers.jpg', tag: 'Curated Studios', title: 'Independent Designers', href: 'designers.html' }
    })
  };
  const renderCols = (m) => m.cols.map((c) => '<div><p class="mega__title">' + esc(c.title) + '</p><div class="mega__list' + (c.two ? ' mega__list--two' : '') + '">' + c.links.map((l) => '<a href="' + B + esc(l[1]) + '">' + esc(l[0]) + '</a>').join('') + '</div></div>').join('');
  const renderPromo = (p) => '<a class="mega__promo" href="' + B + esc(p.href) + '"><img src="' + B + esc(p.img) + '" alt="" loading="lazy"><div><span>' + esc(p.tag) + '</span><strong>' + esc(p.title) + '</strong></div></a>';

  /* ---------- Header ---------- */
  function headerHTML() {
    const overlay = document.body.dataset.overlay === 'true';
    const page = document.body.dataset.page || '';
    const cur = Object.keys(C.currency).map((k) => '<option value="' + k + '"' + (k === LV.currency ? ' selected' : '') + '>' + esc(C.currency[k].label) + '</option>').join('');
    const nav = NAV.map((n) => '<div class="main-nav__item' + (n.secondary ? ' main-nav__item--secondary' : '') + '"' + (n.mega ? ' data-mega="' + n.mega + '"' : '') + '><a class="main-nav__link' + (page === n.key ? ' is-active' : '') + '" href="' + B + n.href + '">' + n.label + (n.mega ? icon('chev') : '') + '</a></div>').join('');
    return '<div class="header-wrap' + (overlay ? ' header-wrap--overlay' : '') + '" id="siteHeader">' +
      '<div class="announce" role="region" aria-label="Announcement"><div class="announce__track">' +
        '<span class="announce__item announce__item--main">Free Delivery in Port Harcourt over ₦150,000</span>' +
        '<span class="announce__item">Wedding Season 2026 — 34 Countries</span>' +
        '<span class="announce__item">LUXE AI Stylist — Ask for your look</span>' +
        '<span class="announce__item">WhatsApp Concierge ' + esc(C.whatsapp) + '</span>' +
      '</div></div>' +
      '<header class="site-header"><div class="container site-header__inner">' +
        '<button class="burger" data-action="open-mobile" aria-label="Open menu" aria-controls="mobileDrawer">' + icon('menu') + '</button>' +
        logo +
        '<nav class="main-nav" aria-label="Main navigation">' + nav + '</nav>' +
        '<div class="header-actions">' +
          '<select class="currency-select" id="currencySelect" aria-label="Currency">' + cur + '</select>' +
          '<button class="icon-btn" data-action="open-search" aria-label="Search">' + icon('search') + '</button>' +
          '<a class="icon-btn header-secondary" href="' + B + 'account.html" aria-label="Account">' + icon('user') + '</a>' +
          '<a class="icon-btn header-secondary" href="' + B + 'wishlist.html" aria-label="Wishlist">' + icon('heart') + '<span class="count" data-count="wishlist"></span></a>' +
          '<button class="icon-btn" data-action="open-cart" aria-label="Shopping bag">' + icon('bag') + '<span class="count" data-count="cart"></span></button>' +
          '<a class="btn btn--gold btn--sm header-cta" href="' + B + 'women.html">Shop Now</a>' +
        '</div>' +
      '</div><div class="mega" id="megaMenu" aria-hidden="true"><div class="container"><div class="mega__grid" id="megaGrid"></div></div></div></header></div>';
  }

  /* ---------- Mobile drawer ---------- */
  function mobileHTML() {
    const groups = NAV.map((n) => {
      if (!n.mega) return '<a class="m-nav__link" href="' + B + n.href + '">' + esc(n.label) + '</a>';
      const m = MEGA[n.mega]();
      const body = m.cols.map((c) => '<p class="m-sub">' + esc(c.title) + '</p>' + c.links.map((l) => '<a href="' + B + esc(l[1]) + '">' + esc(l[0]) + '</a>').join('')).join('');
      return '<div class="m-nav__item"><button class="m-nav__head" data-action="acc" aria-expanded="false">' + esc(n.label) + icon('chev') + '</button><div class="m-nav__body">' + '<a href="' + B + n.href + '"><b>Shop all ' + esc(n.label) + '</b></a>' + body + '</div></div>';
    }).join('');
    return '<aside class="drawer drawer--left" id="mobileDrawer" aria-label="Menu"><div class="drawer__head">' + logo + '<button class="drawer__close" data-action="close-drawers" aria-label="Close menu">' + icon('close') + '</button></div>' +
      '<div class="drawer__body"><nav class="m-nav">' + groups +
        '<a class="m-nav__link" href="' + B + 'accessories.html">Belts & Accessories</a>' +
        '<a class="m-nav__link" href="' + B + 'vendors.html">Vendor Stores</a>' +
        '<a class="m-nav__link" href="' + B + 'luxe-ai.html">LUXE AI Stylist</a>' +
        '<a class="m-nav__link" href="' + B + 'account.html">My Account</a>' +
        '<a class="m-nav__link" href="' + B + 'cart.html">Bag & Wishlist</a>' +
      '</nav><div class="m-nav__foot"><a class="btn btn--gold btn--block" href="' + B + 'women.html">Shop Now</a><a class="btn btn--outline btn--block" href="' + wa + '" target="_blank" rel="noopener">' + icon('whatsapp') + 'WhatsApp Concierge</a></div></div></aside>';
  }

  /* ---------- Search panel ---------- */
  function searchHTML() {
    const chips = ['Dresses', 'Agbada', 'Suits', 'Heels', 'Handbags', 'Necklaces', 'Rings', 'Watches', 'Aso Ebi', 'Wedding', 'Gold', 'Pearl'].map((c) => '<button class="chip" data-search="' + esc(c) + '">' + esc(c) + '</button>').join('');
    return '<div class="search-panel" id="searchPanel" role="dialog" aria-label="Search LUXE VOGUE"><button class="search-panel__close" data-action="close-search" aria-label="Close search">' + icon('close') + '</button><div class="container">' +
      '<form class="search-form" id="searchForm">' + icon('search') + '<input type="search" id="searchInput" placeholder="Search dresses, agbada, jewellery, designers…" autocomplete="off" aria-label="Search">' + '<button type="submit">Search</button></form>' +
      '<div class="search-meta" id="searchChips">' + chips + '</div><p class="catalog__count" id="searchCount" style="color:var(--muted);margin-bottom:16px"></p><div class="search-results" id="searchResults"></div></div></div>';
  }

  /* ---------- Bag drawer ---------- */
  function cartHTML() {
    return '<aside class="drawer drawer--wide" id="cartDrawer" aria-label="Shopping bag"><div class="drawer__head"><h2 class="drawer__title">Your Bag <span class="drawer__count" id="cartDrawerCount"></span></h2><button class="drawer__close" data-action="close-drawers" aria-label="Close bag">' + icon('close') + '</button></div><div class="drawer__body" id="cartDrawerBody"></div><div class="drawer__foot" id="cartDrawerFoot"></div></aside>';
  }
  function renderCartDrawer() {
    const t = LV.cart.totals(), body = $('#cartDrawerBody'), foot = $('#cartDrawerFoot'); if (!body) return;
    $('#cartDrawerCount').textContent = t.count ? '(' + t.count + ')' : '';
    if (!t.items.length) {
      body.innerHTML = '<div class="empty-state" style="border:0;background:none"><h3>Your bag is empty</h3><p>Explore the edit and add pieces you love — they will be waiting here.</p><a class="btn btn--dark" href="' + B + 'women.html">Explore the Edit</a></div>';
      foot.innerHTML = ''; return;
    }
    body.innerHTML = t.items.map((i) => '<div class="cart-item"><a href="' + LV.url('product.html?id=' + q(i.id)) + '"><img src="' + esc(LV.asset(i.p.images[0])) + '" alt="' + esc(i.p.name) + '"></a><div><p class="cart-item__name"><a href="' + LV.url('product.html?id=' + q(i.id)) + '">' + esc(i.p.name) + '</a></p><p class="cart-item__meta">' + esc(i.size) + ' · ' + esc(i.colour) + '</p><div class="cart-item__ctl"><div class="qty"><button data-action="qty" data-key="' + esc(i.key) + '" data-delta="-1" aria-label="Decrease quantity">' + icon('minus') + '</button><input type="text" value="' + i.qty + '" readonly aria-label="Quantity"><button data-action="qty" data-key="' + esc(i.key) + '" data-delta="1" aria-label="Increase quantity">' + icon('plus') + '</button></div></div></div><div class="cart-item__price">' + LV.price(i.p.price * i.qty) + '<button data-action="cart-remove" data-key="' + esc(i.key) + '">' + icon('trash') + 'Remove</button></div></div>').join('');
    const pct = Math.min(100, Math.round(t.subtotal / t.freeThreshold * 100));
    foot.innerHTML = '<p class="progress-text">' + (t.remaining > 0 ? 'Add <b>' + LV.money(t.remaining) + '</b> more for <b>free delivery in Port Harcourt</b>' : '<b>You qualify for free delivery in Port Harcourt</b>') + '</p><div class="progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="summary__row"><span>Subtotal</span>' + LV.price(t.subtotal) + '</div>' + (t.discount ? '<div class="summary__row"><span>Discount (' + esc(t.coupon.code) + ')</span>' + LV.price(-t.discount) + '</div>' : '') +
      '<p class="form-note" style="margin:4px 0 14px">Delivery and discount codes are calculated in your bag.</p><div class="stack"><a class="btn btn--dark btn--block" href="' + B + 'checkout.html">Proceed to Checkout</a><a class="btn btn--outline btn--block" href="' + B + 'cart.html">View Bag</a></div>';
  }

  /* ---------- Footer ---------- */
  function footerHTML() {
    const col = (title, links) => '<div><p class="footer__title">' + title + '</p><div class="footer__links">' + links.map((l) => '<a href="' + B + esc(l[1]) + '">' + esc(l[0]) + '</a>').join('') + '</div></div>';
    return '<footer class="site-footer"><div class="container"><div class="footer__top">' +
      '<div class="footer__brand">' + logo + '<p class="footer__tag">' + esc(C.tagline) + '</p><p class="footer__owner">Curated by ' + esc(C.owner) + ' for Nigerian and international men and women. Official house label and independent designers, in one destination.</p>' +
        '<div class="footer__contact"><a href="' + wa + '" target="_blank" rel="noopener">WhatsApp ' + esc(C.whatsapp) + '</a><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a><span>Port Harcourt, Rivers State, Nigeria</span></div></div>' +
      col('Shop', [['Women', 'women.html'], ['Men', 'men.html'], ['Shoes & Sneakers', 'shoes.html'], ['Handbags & Bags', 'bags.html'], ['Jewellery & Watches', 'jewellery.html'], ['Belts & Accessories', 'accessories.html']]) +
      col('Wedding', [['Women’s Wedding Dresses', 'wedding-women.html'], ['Men’s & Groom Outfits', 'wedding-men.html'], ['Nigeria', 'wedding-women.html?country=NG'], ['Ghana', 'wedding-women.html?country=GH'], ['India', 'wedding-women.html?country=IN'], ['United Kingdom', 'wedding-women.html?country=GB']]) +
      col('Marketplace', [['Independent Designers', 'designers.html'], ['Vendor Stores', 'vendors.html'], ['Become a Vendor', 'vendors.html#apply'], ['Vendor Dashboard', 'vendor-dashboard.html'], ['LUXE AI Stylist', 'luxe-ai.html']]) +
      col('Client Care', [['My Account', 'account.html'], ['Track an Order', 'account.html#orders'], ['Wishlist', 'wishlist.html'], ['Shopping Bag', 'cart.html'], ['Delivery & Returns', '#delivery'], ['Contact Us', '#contact']]) +
      '</div><div class="footer__bottom"><span>© 2026 LUXE VOGUE. All rights reserved.</span>' +
        '<div class="footer__pay"><span>Card</span><span>Bank Transfer</span><span>Pay on Delivery</span><span>DHL Express</span></div>' +
        '<div class="footer__social"><a href="' + wa + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('whatsapp') + '</a><a href="mailto:' + esc(C.email) + '" aria-label="Email">' + icon('mail') + '</a><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">' + icon('ig') + '</a><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X">' + icon('xsocial') + '</a></div>' +
        '<div class="footer__legal"><a href="#privacy" data-action="policy" data-policy="privacy">Privacy</a><a href="#terms" data-action="policy" data-policy="terms">Terms</a><a href="#delivery" data-action="policy" data-policy="delivery">Delivery</a><a href="#returns" data-action="policy" data-policy="returns">Returns</a></div>' +
      '</div><p class="footer__disclaimer">Demonstration storefront built with HTML, CSS and JavaScript only. No real orders, payments or deliveries are processed; accounts, orders and vendor tools are simulated in your browser. Catalogue items, prices and independent designers are illustrative mock data — wedding designs are concept pieces and not verified designer products. Product photography is illustrative.</p></div></footer>';
  }

  /* ---------- Mobile bar & AI button ---------- */
  const barHTML = '<nav class="mobile-bar" aria-label="Quick links"><a href="' + B + 'index.html">' + icon('home') + 'Home</a><button data-action="open-search">' + icon('search') + 'Search</button><a href="' + B + 'wishlist.html">' + icon('heart') + 'Wishlist<span class="count" data-count="wishlist"></span></a><button data-action="open-cart">' + icon('bag') + 'Bag<span class="count" data-count="cart"></span></button><a href="' + B + 'account.html">' + icon('user') + 'Account</a></nav>' +
    '<button class="ai-fab" data-action="open-ai" aria-label="Ask LUXE AI">' + icon('spark') + '<span class="ai-fab__label">Ask LUXE AI</span></button>';

  /* ---------- Mount ---------- */
  const mount = document.getElementById('siteHeader'), foot = document.getElementById('siteFooter');
  if (mount) mount.innerHTML = headerHTML();
  if (mount) document.body.classList.add('has-header');
  if (foot) foot.innerHTML = footerHTML();
  const shell = document.createElement('div');
  shell.innerHTML = '<div class="backdrop" id="backdrop"></div>' + mobileHTML() + cartHTML() + searchHTML() + barHTML;
  while (shell.firstChild) document.body.appendChild(shell.firstChild);

  /* ---------- Drawer helpers ---------- */
  const backdrop = $('#backdrop');
  function closeAll() {
    $$('.drawer.is-open, .filters.is-open, .dash__side.is-open').forEach((d) => d.classList.remove('is-open'));
    $('#searchPanel').classList.remove('is-open');
    backdrop.classList.remove('is-open'); document.body.classList.remove('is-locked');
    $$('.m-nav__item.is-open').forEach((i) => { i.classList.remove('is-open'); $('button', i).setAttribute('aria-expanded', 'false'); });
  }
  function openDrawer(sel) {
    closeAll(); const d = $(sel); if (!d) return;
    d.classList.add('is-open'); backdrop.classList.add('is-open'); document.body.classList.add('is-locked');
    const f = d.querySelector('button, [href], input'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 60);
  }
  LV.closeAll = closeAll; LV.openDrawer = openDrawer;
  backdrop.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); LV.closeModal(); $('#megaMenu').classList.remove('is-open'); } });

  /* ---------- Mega menu ---------- */
  const mega = $('#megaMenu'), grid = $('#megaGrid'); let megaKey = '';
  function showMega(key) {
    if (!MEGA[key]) return;
    if (megaKey !== key) { const m = MEGA[key](); grid.innerHTML = renderCols(m) + renderPromo(m.promo); megaKey = key; }
    mega.classList.add('is-open'); mega.setAttribute('aria-hidden', 'false');
  }
  function hideMega() { mega.classList.remove('is-open'); mega.setAttribute('aria-hidden', 'true'); }
  $$('.main-nav__item[data-mega]').forEach((it) => {
    it.addEventListener('mouseenter', () => showMega(it.dataset.mega));
    it.addEventListener('focusin', () => showMega(it.dataset.mega));
  });
  $('.site-header').addEventListener('mouseleave', hideMega);
  mega.addEventListener('mouseenter', () => { if (megaKey) mega.classList.add('is-open'); });
  document.addEventListener('focusin', (e) => { if (!e.target.closest('.site-header')) hideMega(); });

  /* ---------- Search ---------- */
  const sInput = $('#searchInput'), sResults = $('#searchResults'), sChips = $('#searchChips'), sCount = $('#searchCount');
  function runSearch(term, limit) {
    const res = term ? LV.search(term, limit || 8) : LV.products.filter((p) => p.flags.trending).slice(0, 8);
    sCount.textContent = term ? res.length + (res.length === (limit || 8) ? '+ results for “' + term + '”' : ' results for “' + term + '”') : 'Trending now';
    sResults.innerHTML = res.length ? res.map((p) => LV.card(p, { tall: true })).join('') : '<p class="search-empty">No pieces matched “' + esc(term) + '”. Try a category such as Dresses, Agbada, Heels, Handbags or Necklaces.</p>';
    LV.syncWishButtons();
  }
  let sTimer;
  sInput.addEventListener('input', () => {
    clearTimeout(sTimer); const v = sInput.value.trim();
    sTimer = setTimeout(() => {
      const sug = LV.suggest(v);
      if (v && sug.length) sChips.innerHTML = sug.map((c) => '<button class="chip" data-search="' + esc(c) + '">' + esc(c) + '</button>').join('');
      runSearch(v, 8);
    }, 140);
  });
  $('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); runSearch(sInput.value.trim(), 24); });
  sChips.addEventListener('click', (e) => { const c = e.target.closest('[data-search]'); if (!c) return; sInput.value = c.dataset.search; runSearch(sInput.value, 24); });
  sResults.addEventListener('click', (e) => { if (e.target.closest('a')) closeAll(); });

  /* ---------- Counts ---------- */
  function syncCounts() {
    const c = { cart: LV.cart.count(), wishlist: LV.wishlist.count(), compare: LV.compare.count() };
    $$('[data-count]').forEach((el) => { el.textContent = c[el.dataset.count] || ''; });
  }
  LV.syncCounts = syncCounts;
  ['lv:cart', 'lv:wishlist', 'lv:compare'].forEach((ev) => document.addEventListener(ev, syncCounts));
  document.addEventListener('lv:cart', renderCartDrawer);
  syncCounts(); renderCartDrawer();

  /* ---------- Currency ---------- */
  $('#currencySelect').addEventListener('change', (e) => { LV.setCurrency(e.target.value); LV.toast('Prices now shown in ' + e.target.value); });

  /* ---------- Global click actions ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (!t) return;
    const a = t.dataset.action;
    if (a === 'open-mobile') openDrawer('#mobileDrawer');
    else if (a === 'open-cart') openDrawer('#cartDrawer');
    else if (a === 'open-search') { closeAll(); $('#searchPanel').classList.add('is-open'); document.body.classList.add('is-locked'); runSearch(sInput.value.trim(), 8); setTimeout(() => sInput.focus(), 80); }
    else if (a === 'close-search') closeAll();
    else if (a === 'close-drawers') closeAll();
    else if (a === 'open-ai') { if (LV.ai && LV.ai.open) LV.ai.open(); else location.href = B + 'luxe-ai.html'; }
    else if (a === 'acc') { const it = t.closest('.m-nav__item'); const open = !it.classList.contains('is-open'); it.classList.toggle('is-open', open); t.setAttribute('aria-expanded', String(open)); }
    else if (a === 'qty') LV.cart.setQty(t.dataset.key, (LV.store.get('cart', []).find((i) => i.key === t.dataset.key) || { qty: 1 }).qty + (+t.dataset.delta));
    else if (a === 'cart-remove') { LV.cart.remove(t.dataset.key); LV.toast('Removed from bag'); }
    else if (a === 'policy') { e.preventDefault(); LV.policy(t.dataset.policy); }
  });

  /* ---------- Header scroll state ---------- */
  const hw = $('#siteHeader');
  const onScroll = () => hw.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Runtime performance ---------- */
  // Let the browser decode images off the main rendering path and defer
  // below-the-fold downloads. Keep the brand mark and hero image eager.
  const optimiseImage = (img) => {
    const isCritical = img.closest('.site-header, .hero') || img.fetchPriority === 'high';
    img.decoding = 'async';
    if (!isCritical && !img.hasAttribute('loading')) img.loading = 'lazy';
    if (!isCritical && img.loading === 'lazy' && 'fetchPriority' in img) img.fetchPriority = 'low';
  };
  document.querySelectorAll('img').forEach(optimiseImage);
  // Product grids and carousels are populated after this file runs.
  if ('MutationObserver' in window) {
    const imageObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches('img')) optimiseImage(node);
        if (node.querySelectorAll) node.querySelectorAll('img').forEach(optimiseImage);
      }));
    });
    imageObserver.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- Scroll reveal ---------- */
  let io = null;
  LV.reveal = function (root) {
    const els = $$('[data-reveal]', root || document);
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
    if (!io) io = new IntersectionObserver((ents) => { ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  };
  LV.reveal();

  /* ---------- Countdowns ---------- */
  LV.initCountdowns = function () {
    $$('.countdown[data-end]').forEach((el) => {
      if (el.dataset.ready) return; el.dataset.ready = '1';
      const end = +el.dataset.end; const nums = $$('.countdown__num', el);
      const tick = () => {
        const d = Math.max(0, end - Date.now()); const s = Math.floor(d / 1000);
        const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
        nums.forEach((n, i) => { if (n.textContent !== String(v[i])) n.textContent = v[i]; });
      };
      tick(); setInterval(tick, 1000);
    });
  };
  LV.flashEnd = function () { const d = new Date(); d.setHours(23, 59, 59, 0); return d.getTime() + 86400000 * 2; };

  /* ---------- Newsletter ---------- */
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('.newsletter__form')) return; e.preventDefault();
    const input = e.target.querySelector('input[type="email"]'), email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { LV.toast('Please enter a valid email address', 'error'); return; }
    const list = LV.store.get('subscribers', []);
    if (list.some((s) => s.email === email)) { LV.toast('You are already on the list'); return; }
    list.push({ email, date: new Date().toISOString().slice(0, 10) }); LV.store.set('subscribers', list);
    input.value = ''; LV.toast('Welcome to LUXE VOGUE — you are on the list.');
  });

  /* ---------- Policy / info modals ---------- */
  const POLICIES = {
    delivery: { title: 'Delivery', html: '<p>' + esc(C.shipping) + '.</p><ul><li>Free delivery in Port Harcourt on orders over ' + LV.money(C.freeDeliveryThreshold) + '.</li><li>Standard nationwide delivery: ' + LV.money(7500) + '.</li><li>Orders are prepared by the Official Store or the independent vendor shown on each product page.</li></ul><p>This is a demonstration storefront — no real orders or deliveries are processed.</p>' },
    returns: { title: 'Returns & Exchanges', html: '<p>Eligible pieces may be returned or exchanged within 14 days of delivery, unworn, with original tags and packaging. Made-to-measure bridal and groom pieces are final sale unless faulty.</p><p>To request a return in this demo, open <b>My Account → Orders</b> or message the concierge on WhatsApp.</p>' },
    privacy: { title: 'Privacy', html: '<p>This frontend demonstration stores your bag, wishlist, demo account and preferences in your own browser (localStorage). Nothing is transmitted to a server, and no real authentication or payment processing takes place.</p><p>You can clear all saved demo data at any time from <b>My Account → Profile → Reset demo data</b>.</p>' },
    terms: { title: 'Terms of Use', html: '<p>LUXE VOGUE is presented here as a portfolio-grade frontend demonstration. Product names, prices, vendors, reviews and wedding designs are illustrative mock data and do not represent commercial offers.</p><p>Independent designer names are fictional concept studios. Photography is illustrative stock and generated imagery.</p>' },
    contact: { title: 'Contact the Concierge', html: '<p>WhatsApp: <a href="' + wa + '" target="_blank" rel="noopener"><b>' + esc(C.whatsapp) + '</b></a><br>Email: <a href="mailto:' + esc(C.email) + '"><b>' + esc(C.email) + '</b></a></p><p>Client care hours: Monday–Saturday, 9:00–20:00 WAT (illustrative).</p>' }
  };
  LV.policy = function (k) { const p = POLICIES[k]; if (!p) return; LV.modal('<div class="modal__pad policy"><span class="eyebrow">LUXE VOGUE</span><h2 class="display" style="font-size:clamp(26px,3vw,38px);margin:10px 0 18px">' + p.title + '</h2>' + p.html + '</div>', 'modal__dialog--sm'); };
})();
