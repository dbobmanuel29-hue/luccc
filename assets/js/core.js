/* ==========================================================================
   LUXE VOGUE — core.js
   Utilities · storage · currency · cart · wishlist · compare · product cards
   All state lives in localStorage (frontend demonstration only).
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  LV.$ = $; LV.$$ = $$; LV.esc = esc;
  LV.base = window.LV_BASE || '';
  LV.asset = (p) => (p && p.indexOf('data:') === 0 ? p : LV.base + p);
  LV.url = (u) => (u && /^(https?:|mailto:|tel:|#)/.test(u) ? u : LV.base + u);
  LV.uid = (p) => p + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  /* ---------- Icons (inline SVG) ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5.5 8h13l1 12.5h-15L5.5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0112 8a4.3 4.3 0 017.5 2.5c0 5.4-7.5 10-7.5 10z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12.2l2.3 2.3 4.2-4.4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M17 4v16M4 8l3-4 3 4M14 16l3 4 3-4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2.5 6.5h11v9.5h-11zM13.5 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3.5 9.5L5 4h14l1.5 5.5a3 3 0 01-5.7 1.2 3 3 0 01-5.6 0 3 3 0 01-5.7-1.2zM5 11v9h14v-9M10 20v-5h4v5"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3.5 8h3l1.5-2.5h8L17.5 8h3v11h-17z"/><circle cx="12" cy="13.5" r="3.2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/></svg>',
    translate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h9M8.5 4v2M6 6c.4 3 2.2 5.6 5 7M11 6c-.5 3-2.4 5.8-5.5 7.5M13.5 19l3.5-8 3.5 8M14.6 16.5h5.8"/></svg>',
    glasses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2.5 9h19l-1.5 6.5a3.5 3.5 0 01-6.6-.8L12 12l-1.4 2.7a3.5 3.5 0 01-6.6.8z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.3A10 10 0 1012 2zm5.6 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l1 2.3c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.7-.1l1-1.2c.2-.2.4-.2.7-.1l2.2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 1113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3.5 12.5V4.5h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.4"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>',
    xsocial: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3l-6.6 7.5L21.5 21h-6l-4.7-6.1L5.4 21h-3l7-8L2.5 3h6.1l4.3 5.6zM16.4 19.3h1.7L7.7 4.6H5.9z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 8.2a2.5 2.5 0 00-1.8-1.8C18 6 12 6 12 6s-6 0-7.7.4a2.5 2.5 0 00-1.8 1.8C2 10 2 12 2 12s0 2 .5 3.8a2.5 2.5 0 001.8 1.8C6 18 12 18 12 18s6 0 7.7-.4a2.5 2.5 0 001.8-1.8c.5-1.8.5-3.8.5-3.8s0-2-.5-3.8zM10 15V9l5.2 3z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3.5a2 2 0 110 4 2 2 0 010-4zM3.5 9h3v11.5h-3zM9.5 9h2.9v1.6h.1c.4-.8 1.5-1.9 3.2-1.9 3.4 0 4 2.2 4 5.2v6.6h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1v5.9h-3z"/></svg>'
  };
  LV.icon = (n, cls) => (I[n] || '').replace('<svg', '<svg class="' + (cls || '') + '" aria-hidden="true"');
  LV.icons = I;

  /* ---------- Storage ---------- */
  const KEY = 'lv_';
  LV.store = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem(KEY + k); } catch (e) { /* noop */ } },
    reset() { Object.keys(localStorage).forEach((k) => { if (k.indexOf(KEY) === 0) localStorage.removeItem(k); }); }
  };

  /* ---------- Currency ---------- */
  LV.currency = LV.store.get('currency', 'NGN');
  LV.money = function (ngn) {
    const cur = LV.config.currency[LV.currency] || LV.config.currency.NGN;
    const v = (Number(ngn) || 0) * cur.rate;
    return cur.symbol + v.toLocaleString('en-US', { minimumFractionDigits: cur.decimals, maximumFractionDigits: cur.decimals });
  };
  LV.price = function (ngn, cls) { return '<span class="price' + (cls ? ' ' + cls : '') + '" data-ngn="' + Math.round(Number(ngn) || 0) + '">' + LV.money(ngn) + '</span>'; };
  LV.refreshPrices = function () { $$('.price[data-ngn]').forEach((el) => { el.textContent = LV.money(+el.dataset.ngn); }); };
  LV.setCurrency = function (c) {
    if (!LV.config.currency[c]) return;
    LV.currency = c; LV.store.set('currency', c); LV.refreshPrices();
    document.dispatchEvent(new CustomEvent('lv:currency', { detail: c }));
  };

  /* ---------- Product lookup (catalogue + wedding listings + approved vendor products) ---------- */
  function normaliseVendorProduct(v) {
    const so = LV.store.get('stock', {}), out = Object.assign({ discount: 0, oldPrice: 0, tags: [], sizes: ['One Size'], colours: ['Black'], stock: 5, inStock: true, lowStock: false, rating: 5, reviewsCount: 1, official: false, shipping: LV.config.shipping, flags: {}, swatches: [], reviews: [], images: ['images/products/w01.jpg'] }, v);
    if (so[out.id] != null) out.stock = so[out.id];
    out.inStock = out.stock > 0; out.lowStock = out.inStock && out.stock <= 5;
    return out;
  }
  LV.saveVendorProduct = function (p) { const l = LV.store.get('vendor_products', []), i = l.findIndex((x) => x.id === p.id), o = Object.assign({}, p, { status: 'approved' }); if (i > -1) l[i] = Object.assign({}, l[i], o); else l.push(o); LV.store.set('vendor_products', l); return o; };
  LV.getAllProducts = function () {
    const extra = LV.store.get('vendor_products', []).filter((p) => p.status === 'approved').map(normaliseVendorProduct);
    return LV.products.concat(extra);
  };
  LV.findProduct = function (id) {
    if (!id) return null;
    if (id.indexOf('wd-') === 0) {
      const m = id.match(/^wd-([a-z]{2})-([a-z]+)-(\d+)$/); if (!m || !LV.wedding) return null;
      const ck = Object.keys(LV.wedding.categories).find((k) => k.toLowerCase() === m[2]); const l = ck ? LV.wedding.generate(m[1].toUpperCase(), ck).find((x) => x.id === id) : null; if (!l) return null;
      return { id: l.id, name: l.name, dept: 'wedding', category: l.catTitle, price: l.price, discount: 0, oldPrice: 0, vendorId: 'official', vendor: 'LUXE VOGUE Official Store', official: true, material: l.fabric, tags: [l.type], sizes: [l.size], colours: [l.colour], stock: l.stock, inStock: true, rating: l.rating, reviewsCount: 12, images: [l.img], flags: {}, isWedding: true, country: l.country, designer: l.designer, description: 'Illustrative concept design for ' + l.country + ': ' + l.type + ' in ' + l.colour.toLowerCase() + ' ' + l.fabric.toLowerCase() + ', size range ' + l.size + '. Concept studio: ' + l.designer + '. Demonstration listing — not a verified designer product.' };
    }
    return LV.getAllProducts().find((p) => p.id === id) || null;
  };

  /* ---------- Cart ---------- */
  LV.cart = {
    items() { return LV.store.get('cart', []).filter((i) => LV.findProduct(i.id)); },
    save(items) { LV.store.set('cart', items); document.dispatchEvent(new CustomEvent('lv:cart')); },
    add(id, qty, size, colour) {
      const p = LV.findProduct(id); if (!p) return false;
      if (!p.inStock) { LV.toast('Sorry — this piece is currently sold out.', 'error'); return false; }
      size = size || p.sizes[0]; colour = colour || p.colours[0]; qty = Math.max(1, +qty || 1);
      const key = id + '|' + size + '|' + colour;
      const items = LV.store.get('cart', []); const it = items.find((i) => i.key === key);
      if (it) it.qty = Math.min(10, it.qty + qty); else items.push({ key, id, qty, size, colour });
      this.save(items); LV.toast('Added to bag — ' + p.name);
      return true;
    },
    remove(key) { this.save(LV.store.get('cart', []).filter((i) => i.key !== key)); },
    setQty(key, qty) { const items = LV.store.get('cart', []); const it = items.find((i) => i.key === key); if (!it) return; qty = +qty; if (qty <= 0) return this.remove(key); it.qty = Math.min(10, qty); this.save(items); },
    clear() { this.save([]); },
    count() { return this.items().reduce((s, i) => s + i.qty, 0); },
    totals(couponCode, ship) {
      const items = this.items().map((i) => Object.assign({}, i, { p: LV.findProduct(i.id) }));
      const count = items.reduce((s, i) => s + i.qty, 0);
      const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
      const code = String(couponCode == null ? LV.store.get('coupon', '') : couponCode).toUpperCase().trim();
      let discount = 0, coupon = null;
      if (code) { const c = LV.coupons.find((x) => x.code === code); if (c && subtotal >= c.min) { coupon = c; if (c.type === 'percent') discount = Math.round(subtotal * c.value / 100); else if (c.type === 'fixed') discount = c.value; } }
      const after = Math.max(0, subtotal - discount);
      const free = LV.config.freeDeliveryThreshold;
      let shipping = count ? (ship ? ship.fee : (after >= free ? 0 : 7500)) : 0;
      if (coupon && coupon.type === 'shipping') shipping = 0;
      return { items, count, subtotal, discount, coupon, shipping, total: after + shipping, freeThreshold: free, remaining: Math.max(0, free - after) };
    },
    applyCoupon(code) {
      code = String(code || '').toUpperCase().trim();
      const c = LV.coupons.find((x) => x.code === code);
      const t = this.totals(code);
      if (!c) { LV.toast('Invalid discount code', 'error'); return false; }
      if (t.subtotal < c.min) { LV.toast('This code requires a minimum of ' + LV.money(c.min), 'error'); return false; }
      LV.store.set('coupon', code); document.dispatchEvent(new CustomEvent('lv:cart')); LV.toast('Code ' + code + ' applied — ' + c.desc);
      return true;
    }
  };

  /* ---------- Wishlist / compare / recently viewed ---------- */
  function listStore(key, max) {
    return {
      ids() { return LV.store.get(key, []); },
      has(id) { return this.ids().indexOf(id) > -1; },
      toggle(id, onMsg, offMsg) {
        const a = this.ids(); const i = a.indexOf(id); let on = false;
        if (i > -1) { a.splice(i, 1); if (offMsg) LV.toast(offMsg); } else { if (max && a.length >= max) { LV.toast('You can compare up to ' + max + ' pieces', 'error'); return false; } a.push(id); on = true; if (onMsg) LV.toast(onMsg); }
        LV.store.set(key, a); document.dispatchEvent(new CustomEvent('lv:' + key));
        return on;
      },
      clear() { LV.store.set(key, []); document.dispatchEvent(new CustomEvent('lv:' + key)); },
      count() { return this.ids().length; }
    };
  }
  LV.wishlist = listStore('wishlist', 0);
  LV.compare = listStore('compare', 4);
  LV.recent = {
    ids() { return LV.store.get('recent', []); },
    add(id) { const a = this.ids().filter((x) => x !== id); a.unshift(id); LV.store.set('recent', a.slice(0, 12)); },
    clear() { LV.store.set('recent', []); }
  };
  LV.syncWishButtons = function () {
    const ids = LV.wishlist.ids();
    $$('[data-action="wish"]').forEach((b) => b.classList.toggle('is-active', ids.indexOf(b.dataset.id) > -1));
    $$('[data-action="compare"]').forEach((b) => b.classList.toggle('is-active', LV.compare.ids().indexOf(b.dataset.id) > -1));
  };

  /* ---------- Toasts ---------- */
  LV.toast = function (msg, type) {
    let box = $('#lvToasts'); if (!box) { box = document.createElement('div'); box.id = 'lvToasts'; box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const t = document.createElement('div'); t.className = 'toast' + (type === 'error' ? ' toast--error' : '');
    t.innerHTML = LV.icon(type === 'error' ? 'close' : 'check') + '<span>' + esc(msg) + '</span>';
    box.appendChild(t);
    setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 420); }, 3200);
  };

  /* ---------- Modal ---------- */
  LV.modal = function (html, cls) {
    let m = $('#lvModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'lvModal'; m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="modal__dialog"></div>'; document.body.appendChild(m);
      m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-action="modal-close"]')) LV.closeModal(); });
    }
    const d = m.firstElementChild; d.className = 'modal__dialog ' + (cls || ''); d.innerHTML = '<button class="modal__close" data-action="modal-close" aria-label="Close">' + LV.icon('close') + '</button>' + html;
    m.classList.add('is-open'); document.body.classList.add('is-locked');
  };
  LV.closeModal = function () { const m = $('#lvModal'); if (m) m.classList.remove('is-open'); if (!$('.drawer.is-open')) document.body.classList.remove('is-locked'); };

  /* ---------- Product card ---------- */
  LV.card = function (p, o) {
    o = Object.assign({ tall: true, showNew: true, auth: true }, o);
    const wished = LV.wishlist.has(p.id), cmp = LV.compare.has(p.id);
    let badges = '';
    if (o.showNew && p.flags && p.flags.isNew) badges += '<span class="badge badge--gold">New</span>';
    if (p.discount) badges += '<span class="badge badge--sale">-' + p.discount + '%</span>';
    if (!p.inStock) badges += '<span class="badge badge--out">Sold out</span>';
    if (p.dept === 'jewellery' && p.materials) badges += '<span class="badge badge--light">' + esc(p.materials[0]) + '</span>';
    const href = LV.url('product.html?id=' + encodeURIComponent(p.id));
    return '<article class="product-card' + (o.minimal ? ' product-card--minimal' : '') + (o.dark ? ' product-card--dark' : '') + (o.compact ? ' product-card--compact' : '') + '" data-id="' + esc(p.id) + '">' +
      '<div class="pc-media' + (o.tall ? ' pc-media--tall' : ' pc-media--square') + '">' +
        '<a class="pc-media__link" href="' + href + '" aria-label="' + esc(p.name) + '"><img src="' + esc(LV.asset(p.images[0])) + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
        '<div class="pc-badges">' + badges + '</div>' +
        '<div class="pc-actions">' +
          '<button class="icon-btn' + (wished ? ' is-active' : '') + '" data-action="wish" data-id="' + esc(p.id) + '" aria-label="Save to wishlist">' + LV.icon('heart') + '</button>' +
          '<button class="icon-btn" data-action="quick" data-id="' + esc(p.id) + '" aria-label="Quick view">' + LV.icon('eye') + '</button>' +
          '<button class="icon-btn' + (cmp ? ' is-active' : '') + '" data-action="compare" data-id="' + esc(p.id) + '" aria-label="Compare">' + LV.icon('compare') + '</button>' +
        '</div>' +
        '<button class="pc-add" data-action="add" data-id="' + esc(p.id) + '"' + (p.inStock ? '' : ' disabled') + '>' + (p.inStock ? 'Add to Cart' : 'Sold Out') + '</button>' +
      '</div>' +
      '<div class="pc-body">' +
        '<div class="pc-top"><span class="pc-vendor">' + esc(p.official ? 'Official Store' : p.vendor) + '</span><span class="pc-rating">' + LV.icon('star') + (p.rating || 4.8).toFixed(1) + '</span></div>' +
        '<h3 class="pc-title"><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
        '<p class="pc-meta">' + esc(p.material || p.category) + (o.colour === false || !p.colours ? '' : ' · ' + esc(p.colours[0])) + '</p>' +
        '<p class="pc-price">' + LV.price(p.price) + (p.oldPrice ? '<s>' + LV.price(p.oldPrice) + '</s>' : '') + '</p>' +
        (o.auth ? '<p class="pc-auth">' + LV.icon('check') + '100% Authentic</p>' : '') +
      '</div></article>';
  };
  LV.renderGrid = function (el, list, o) { if (el) el.innerHTML = list.map((p) => LV.card(p, o)).join(''); };

  /* ---------- Quick view ---------- */
  LV.quickView = function (id) {
    const p = LV.findProduct(id); if (!p) return;
    const sizes = p.sizes.map((s) => '<option>' + esc(s) + '</option>').join('');
    const cols = p.colours.map((c) => '<option>' + esc(c) + '</option>').join('');
    LV.modal('<div class="qv"><div class="qv__media"><img src="' + esc(LV.asset(p.images[0])) + '" alt="' + esc(p.name) + '"></div><div class="qv__info">' +
      '<span class="eyebrow eyebrow--plain">' + esc(p.official ? 'LUXE VOGUE Official Store' : p.vendor) + '</span>' +
      '<h2 class="qv__title">' + esc(p.name) + '</h2>' +
      '<p class="qv__price">' + LV.price(p.price) + (p.oldPrice ? '<s>' + LV.price(p.oldPrice) + '</s>' : '') + '</p>' +
      '<p class="qv__desc">' + esc(p.description || '') + '</p>' +
      '<div class="qv__opts"><div class="field"><label for="qvSize">Size</label><select class="select" id="qvSize">' + sizes + '</select></div><div class="field"><label for="qvColour">Colour</label><select class="select" id="qvColour">' + cols + '</select></div></div>' +
      '<p class="qv__stock">' + (p.inStock ? (p.lowStock ? 'Only ' + p.stock + ' left in stock' : 'In stock') : 'Sold out') + ' · ' + esc(p.shipping || '') + '</p>' +
      '<div class="qv__cta"><button class="btn btn--dark" data-action="qv-add" data-id="' + esc(p.id) + '"' + (p.inStock ? '' : ' disabled') + '>Add to Cart</button>' +
      '<button class="btn btn--outline" data-action="wish" data-id="' + esc(p.id) + '">' + LV.icon('heart') + 'Wishlist</button>' +
      '<a class="btn btn--outline" href=' + LV.url('product.html?id=' + encodeURIComponent(p.id)) + '>Full details</a></div></div></div>');
  };

  /* ---------- Compare bar & table ---------- */
  function renderCompare() {
    let bar = $('#lvCompare'); const ids = LV.compare.ids();
    if (!bar) { bar = document.createElement('div'); bar.id = 'lvCompare'; bar.className = 'compare-bar'; document.body.appendChild(bar); }
    bar.classList.toggle('is-open', ids.length > 0);
    bar.innerHTML = '<div class="compare-bar__thumbs">' + ids.map((id) => { const p = LV.findProduct(id); return p ? '<img src="' + esc(LV.asset(p.images[0])) + '" alt="">' : ''; }).join('') + '</div>' +
      '<span class="compare-bar__text">' + ids.length + ' of 4 selected</span><button class="btn btn--gold btn--sm" data-action="compare-open">Compare</button><button class="icon-btn" data-action="compare-clear" aria-label="Clear comparison">' + LV.icon('close') + '</button>';
  }
  LV.openCompare = function () {
    const items = LV.compare.ids().map(LV.findProduct).filter(Boolean);
    if (!items.length) return;
    const rows = [['Price', (p) => LV.price(p.price)], ['Vendor', (p) => esc(p.official ? 'Official Store' : p.vendor)], ['Category', (p) => esc(p.category)], ['Material', (p) => esc(p.material || '—')], ['Sizes', (p) => esc(p.sizes.join(', '))], ['Colours', (p) => esc(p.colours.join(', '))], ['Rating', (p) => p.rating.toFixed(1) + ' ★ (' + p.reviewsCount + ')'], ['Availability', (p) => (p.inStock ? 'In stock' : 'Sold out')]];
    LV.modal('<div class="modal__pad"><span class="eyebrow">Side by side</span><h2 class="display" style="font-size:clamp(26px,3vw,40px);margin:10px 0 22px">Compare Pieces</h2><div class="table-wrap"><table class="table table--compare"><thead><tr><th></th>' + items.map((p) => '<th><img src="' + esc(LV.asset(p.images[0])) + '" alt=""><a href=' + LV.url('product.html?id=' + encodeURIComponent(p.id)) + '>' + esc(p.name) + '</a></th>').join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr><th>' + r[0] + '</th>' + items.map((p) => '<td>' + r[1](p) + '</td>').join('') + '</tr>').join('') + '<tr><th></th>' + items.map((p) => '<td><button class="btn btn--dark btn--sm" data-action="add" data-id="' + esc(p.id) + '">Add to Cart</button></td></tr>').join('') + '</tbody></table></div></div>', 'modal__dialog--lg');
  };
  document.addEventListener('lv:compare', renderCompare);

  /* ---------- Demo persistence: stock & vendor overrides, extra vendors, coupons, orders ---------- */
  (function hydrate() {
    const so = LV.store.get('stock', {});
    LV.products.forEach((p) => { if (so[p.id] != null) { p.stock = so[p.id]; p.inStock = p.stock > 0; p.lowStock = p.inStock && p.stock <= 5; } });
    const vo = LV.store.get('vendor_overrides', {});
    LV.vendors.forEach((v) => { if (vo[v.id]) Object.assign(v, vo[v.id]); });
    LV.store.get('vendors_extra', []).forEach((v) => { if (!LV.vendors.some((x) => x.id === v.id)) LV.vendors.push(v); });
    LV.store.get('coupons_extra', []).forEach((c) => { if (!LV.coupons.some((x) => x.code === c.code)) LV.coupons.push(c); });
    const co = LV.store.get('config_overrides', null); if (co) ['name', 'owner', 'tagline', 'whatsapp', 'whatsappDigits', 'email', 'freeDeliveryThreshold'].forEach((k) => { if (co[k] != null) LV.config[k] = co[k]; });
  })();
  LV.saveConfig = function (patch) { const o = LV.store.get('config_overrides', {}); Object.assign(o, patch); LV.store.set('config_overrides', o); Object.assign(LV.config, patch); };
  LV.list = function (key, seed) { const s = LV.store.get(key, null); if (s) return s; LV.store.set(key, seed.slice()); return seed.slice(); };
  LV.setStock = function (id, n) { const so = LV.store.get('stock', {}); so[id] = Math.max(0, +n || 0); LV.store.set('stock', so); const fix = (p) => { p.stock = so[id]; p.inStock = p.stock > 0; p.lowStock = p.inStock && p.stock <= 5; }; const p = LV.products.find((x) => x.id === id); if (p) fix(p); LV.store.get('vendor_products', []).filter((x) => x.id === id).forEach(fix); };
  LV.saveVendor = function (id, patch) { const vo = LV.store.get('vendor_overrides', {}); vo[id] = Object.assign({}, vo[id], patch); LV.store.set('vendor_overrides', vo); const v = LV.vendorById(id); if (v) Object.assign(v, patch); };
  LV.applications = function () { const a = LV.store.get('applications', null); if (a) return a; LV.store.set('applications', LV.mock.applications.slice()); return LV.mock.applications.slice(); };
  LV.saveApplications = function (list) { LV.store.set('applications', list); };

  const TRACK = ['Order placed', 'Confirmed by vendor', 'Packed', 'In transit', 'Delivered'];
  const STEP = { 'Processing': 1, 'Packed': 2, 'In transit': 3, 'Delivered': 4, 'Cancelled': 0, 'Refund requested': 4 };
  LV.orders = {
    all() { const s = LV.store.get('orders', null); if (s) return s; const seed = this.seed(); LV.store.set('orders', seed); return seed; },
    save(list) { LV.store.set('orders', list); document.dispatchEvent(new CustomEvent('lv:orders')); },
    get(id) { return this.all().find((o) => o.id === id) || null; },
    add(o) { const l = this.all().slice(); l.unshift(o); this.save(l); return o; },
    setStatus(id, status) { this.save(this.all().map((o) => (o.id === id ? Object.assign({}, o, { status }) : o))); },
    tracking(o) { const k = STEP[o.status] == null ? 1 : STEP[o.status]; return TRACK.map((label, i) => ({ label, done: i <= k })); },
    seed() {
      const mk = (n, name, email, city, date, status, items) => ({ id: 'LV-' + n, date, customer: name, email, city, status, payment: 'Card (demo)', items: items.map((x) => { const p = LV.findProduct(x[0]); return { id: p.id, name: p.name, vendorId: p.vendorId, vendor: p.vendor, qty: x[1], size: p.sizes[0], colour: p.colours[0], price: p.price, img: p.images[0] }; }) });
      const l = [
        mk(1046, 'Adaeze Okonkwo', 'adaeze@example.com', 'Lagos', '2026-12-03', 'In transit', [['w01', 1], ['s01', 1], ['j05', 1]]),
        mk(1045, 'Chinedu Kalu', 'chinedu@example.com', 'Port Harcourt', '2026-12-02', 'Packed', [['m01', 1], ['s13', 1]]),
        mk(1044, 'Amina Yusuf', 'amina@example.com', 'Abuja', '2026-12-01', 'Processing', [['w07', 2], ['b02', 1]]),
        mk(1043, 'Tobi Lawal', 'tobi@example.com', 'Ibadan', '2026-11-29', 'Delivered', [['j25', 1], ['a03', 1]]),
        mk(1042, 'Grace Udo', 'grace@example.com', 'Port Harcourt', '2026-11-28', 'Delivered', [['w20', 1], ['s15', 1]]),
        mk(1041, 'Kofi Mensah', 'kofi@example.com', 'Accra', '2026-11-26', 'Delivered', [['m04', 1], ['a02', 1]]),
        mk(1040, 'Adaeze Okonkwo', 'adaeze@example.com', 'Lagos', '2026-11-20', 'Delivered', [['b01', 1], ['j01', 1]]),
        mk(1039, 'Tobi Lawal', 'tobi@example.com', 'Ibadan', '2026-11-18', 'Refund requested', [['w12', 1]])
      ];
      l.forEach((o) => { o.subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0); o.discount = 0; o.shipping = o.subtotal >= LV.config.freeDeliveryThreshold ? 0 : 7500; o.total = o.subtotal + o.shipping; });
      return l;
    }
  };
  LV.statusClass = function (s) { return /Delivered|Paid|Approved|Resolved|Active|Live|approved/.test(s) ? 'status--ok' : /Pending|Processing|Packed|In progress|Open|pending/.test(s) ? 'status--warn' : /transit/.test(s) ? 'status--info' : /Cancel|Reject|Declin|Suspend|Refund|Closed|rejected/.test(s) ? 'status--bad' : ''; };

  /* ---------- Tiny SVG charts (no library) ---------- */
  LV.barChart = function (values, labels, o) {
    o = Object.assign({ h: 220, color: '#151515', accent: '#E2530F', fmt: (v) => v, highlight: -1 }, o);
    const W = 760, H = o.h, pad = { l: 6, r: 6, t: 16, b: 24 }, max = Math.max.apply(null, values.concat([1])), n = values.length, bw = (W - pad.l - pad.r) / n;
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bar chart">';
    values.forEach((v, i) => {
      const bh = (H - pad.t - pad.b) * (v / max), x = pad.l + i * bw + bw * 0.18, y = H - pad.b - bh;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="' + (o.highlight === i ? o.accent : o.color) + '"><title>' + labels[i] + ': ' + o.fmt(v) + '</title></rect>';
      if (labels[i]) s += '<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (H - 8) + '" font-size="10" text-anchor="middle" fill="#6b625c">' + labels[i] + '</text>';
    });
    return s + '</svg>';
  };
  LV.lineChart = function (values, labels, o) {
    o = Object.assign({ h: 220, color: '#E2530F', fmt: (v) => v }, o);
    const W = 760, H = o.h, pad = { l: 10, r: 10, t: 18, b: 24 }, max = Math.max.apply(null, values.concat([1])), min = Math.min.apply(null, values.concat([0])), span = Math.max(1, max - min), n = values.length;
    const pt = (v, i) => [pad.l + (W - pad.l - pad.r) * (n > 1 ? i / (n - 1) : 0.5), H - pad.b - (H - pad.t - pad.b) * ((v - min) / span)];
    const pts = values.map(pt);
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart"><path d="M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'L' + pts[n - 1][0].toFixed(1) + ' ' + (H - pad.b) + 'L' + pts[0][0].toFixed(1) + ' ' + (H - pad.b) + 'Z" fill="rgba(214,183,122,.18)"/><path d="M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + '" fill="none" stroke="' + o.color + '" stroke-width="2.4" stroke-linejoin="round"/>';
    pts.forEach((p, i) => { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.6" fill="#151515" stroke="' + o.color + '" stroke-width="2"><title>' + labels[i] + ': ' + o.fmt(values[i]) + '</title></circle>'; if (labels[i]) s += '<text x="' + p[0].toFixed(1) + '" y="' + (H - 8) + '" font-size="10" text-anchor="middle" fill="#6b625c">' + labels[i] + '</text>'; });
    return s + '</svg>';
  };

  /* ---------- Search ---------- */
  const COL = { red: ['red', 'ruby', 'crimson', 'burgundy', 'wine'], black: ['black', 'noir', 'onyx'], white: ['white', 'ivory'], gold: ['gold', 'champagne'], blue: ['blue', 'navy', 'azure', 'indigo'], green: ['green', 'emerald', 'sage'], pink: ['pink', 'blush', 'rose'], brown: ['brown', 'cognac', 'tan', 'caramel', 'tobacco', 'sand'], grey: ['grey', 'gray', 'ash', 'charcoal'], gray: ['gray', 'grey', 'ash', 'charcoal'], purple: ['purple', 'lilac', 'violet'] };
  LV.search = function (q, limit) {
    const s = String(q || '').trim().toLowerCase(); if (!s) return [];
    const words = s.split(/\s+/).filter(Boolean); const out = [];
    LV.getAllProducts().forEach((p) => {
      const name = p.name.toLowerCase();
      const hay = [p.name, p.category, p.dept, p.material, (p.colours || []).join(' '), p.tags.join(' '), p.vendor, (p.materials || []).join(' '), p.description].join(' ').toLowerCase();
      let score = 0, hits = 0;
      words.forEach((w) => { const al = COL[w] || [w]; if (al.some((x) => name.indexOf(x) > -1)) { score += 6; hits++; } else if (al.some((x) => hay.indexOf(x) > -1)) { score += 2; hits++; } });
      if (score) out.push({ p, score, hits });
    });
    const all = out.filter((x) => x.hits === words.length);
    (all.length ? all : out).sort((x, y) => y.hits - x.hits || y.score - x.score);
    return (all.length ? all : out).slice(0, limit || 999).map((x) => x.p);
  };
  LV.suggest = function (q) {
    const s = String(q || '').trim().toLowerCase(); if (!s) return [];
    const pool = ['Dresses', 'Gowns', 'Agbada', 'Suits', 'Heels', 'Sneakers', 'Handbags', 'Belts', 'Necklaces', 'Earrings', 'Rings', 'Watches', 'Ankara', 'Aso Ebi', 'Wedding', 'Gold', 'Diamonds', 'Pearl'];
    return pool.filter((x) => x.toLowerCase().indexOf(s) > -1).slice(0, 6);
  };

  /* ---------- Global product actions (event delegation) ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (!t) return;
    const a = t.dataset.action, id = t.dataset.id;
    if (a === 'add') { LV.cart.add(id, +t.dataset.qty || 1, t.dataset.size, t.dataset.colour); }
    else if (a === 'wish') { LV.wishlist.toggle(id, 'Saved to wishlist', 'Removed from wishlist'); }
    else if (a === 'compare') { LV.compare.toggle(id, 'Added to comparison', 'Removed from comparison'); }
    else if (a === 'quick') { LV.quickView(id); }
    else if (a === 'qv-add') { const s = $('#qvSize'), c = $('#qvColour'); if (LV.cart.add(id, 1, s && s.value, c && c.value)) LV.closeModal(); }
    else if (a === 'compare-open') { LV.openCompare(); }
    else if (a === 'compare-clear') { LV.compare.clear(); }
  });
  document.addEventListener('lv:wishlist', LV.syncWishButtons);
  document.addEventListener('lv:compare', LV.syncWishButtons);
})();
