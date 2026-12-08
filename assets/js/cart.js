/* ==========================================================================
   LUXE VOGUE — cart.js  (Bag & Wishlist page, Checkout)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent, C = LV.config;
  const page = document.body.dataset.page;
  const SHIP = [{ id: 'ph', name: 'Port Harcourt same-day', eta: 'Same day', fee: 2500 }, { id: 'lagos', name: 'Lagos delivery', eta: '1–2 days', fee: 4500 }, { id: 'nation', name: 'Nationwide delivery', eta: '2–5 days', fee: 7500 }, { id: 'dhl', name: 'DHL Express worldwide', eta: '4–7 days', fee: 28000 }];
  const PAY = [{ id: 'card', name: 'Card (demo)', text: 'Simulated card payment — no real transaction.' }, { id: 'transfer', name: 'Bank transfer (demo)', text: 'Transfer to a demo account; no real funds move.' }, { id: 'pod', name: 'Pay on delivery', text: 'Available for Port Harcourt, Lagos and nationwide delivery.' }, { id: 'whatsapp', name: 'Complete with the concierge', text: 'Finish the order on WhatsApp with a stylist.' }];
  const shipFee = (m, after) => (m.id === 'ph' && after >= C.freeDeliveryThreshold ? 0 : m.fee);

  /* ======================================================================
     BAG & WISHLIST
     ====================================================================== */
  function initCart() {
    const tabs = $$('#cartTabs .tab'), panels = $$('.tab-panel');
    function activate(k) { tabs.forEach((t) => { t.classList.toggle('is-active', t.dataset.tab === k); t.setAttribute('aria-selected', String(t.dataset.tab === k)); }); panels.forEach((p) => p.classList.toggle('is-active', p.id === 'panel-' + k)); }
    tabs.forEach((t) => t.addEventListener('click', () => activate(t.dataset.tab)));
    if (location.hash === '#wishlist') activate('wishlist'); else if (location.hash === '#compare') activate('compare');

    function renderBag() {
      const code = LV.store.get('coupon', '');
      const est = LV.store.get('ship_est', 'ph'); const method = SHIP.find((m) => m.id === est) || SHIP[0];
      const t0 = LV.cart.totals(code), t = LV.cart.totals(code, { fee: shipFee(method, t0.subtotal - t0.discount) });
      $('#bagCount').textContent = t.count ? '(' + t.count + ')' : '';
      if (!t.items.length) {
        $('#bagItems').innerHTML = '<div class="empty-state"><h3>Your bag is empty</h3><p>Explore the edit and add pieces you love — they will be waiting here.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn btn--dark" href="women.html">Shop Women</a><a class="btn btn--outline" href="men.html">Shop Men</a><a class="btn btn--outline" href="jewellery.html">Jewellery</a></div></div>';
        $('#bagSummary').innerHTML = '';
        return;
      }
      $('#bagItems').innerHTML = t.items.map((i) => '<div class="cart-item"><a href="product.html?id=' + q(i.id) + '"><img src="' + esc(LV.asset(i.p.images[0])) + '" alt="' + esc(i.p.name) + '"></a><div><p class="cart-item__name"><a href="product.html?id=' + q(i.id) + '">' + esc(i.p.name) + '</a></p><p class="cart-item__meta">' + esc(i.p.official ? 'Official Store' : i.p.vendor) + ' · Size ' + esc(i.size) + ' · ' + esc(i.colour) + '</p><div class="cart-item__ctl"><div class="qty"><button data-action="qty" data-key="' + esc(i.key) + '" data-delta="-1" aria-label="Decrease quantity">' + icon('minus') + '</button><input type="text" value="' + i.qty + '" readonly aria-label="Quantity"><button data-action="qty" data-key="' + esc(i.key) + '" data-delta="1" aria-label="Increase quantity">' + icon('plus') + '</button></div><button class="link-arrow" data-action="move-wish" data-id="' + esc(i.id) + '" data-key="' + esc(i.key) + '" style="font-size:10px">Save for later</button></div></div><div class="cart-item__price">' + LV.price(i.p.price * i.qty) + '<button data-action="cart-remove" data-key="' + esc(i.key) + '">' + icon('trash') + 'Remove</button></div></div>').join('') + '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:18px"><a class="link-arrow" href="women.html">' + icon('arrow') + 'Continue shopping</a><button class="link-arrow" data-action="cart-clear" style="font-size:10px">Clear bag</button></div>';
      const pct = Math.min(100, Math.round((t.subtotal - t.discount) / t.freeThreshold * 100));
      $('#bagSummary').innerHTML = '<h3>Order Summary</h3><p class="progress-text">' + (t.remaining > 0 ? 'Add <b>' + LV.money(t.remaining) + '</b> more for <b>free delivery in Port Harcourt</b>' : '<b>You qualify for free delivery in Port Harcourt</b>') + '</p><div class="progress"><i style="width:' + pct + '%"></i></div>' +
        '<div class="field" style="margin-top:16px"><label for="shipEst">Delivery estimate</label><select class="select" id="shipEst">' + SHIP.map((m) => '<option value="' + m.id + '"' + (m.id === method.id ? ' selected' : '') + '>' + m.name + ' · ' + m.eta + ' · ' + (shipFee(m, t.subtotal - t.discount) ? LV.money(shipFee(m, t.subtotal - t.discount)) : 'Free') + '</option>').join('') + '</select></div>' +
        '<form class="coupon" id="couponForm"><label class="sr-only" for="couponInput">Discount code</label><input class="input" id="couponInput" placeholder="Discount code" value="' + esc(code) + '"><button class="btn btn--dark btn--sm" type="submit">' + (code ? 'Update' : 'Apply') + '</button></form>' + (t.coupon ? '<p class="form-note"><b>' + esc(t.coupon.code) + '</b> applied — ' + esc(t.coupon.desc) + ' <button class="link-arrow" data-action="coupon-clear" style="font-size:10px">Remove</button></p>' : '<p class="form-note">Try LUXE10, WELCOME5, GOLD25, VOGUE15 or FREESHIP.</p>') +
        '<div class="summary__row" style="margin-top:12px"><span>Subtotal</span>' + LV.price(t.subtotal) + '</div>' + (t.discount ? '<div class="summary__row"><span>Discount</span>' + LV.price(-t.discount) + '</div>' : '') + '<div class="summary__row"><span>Delivery</span>' + (t.shipping ? LV.price(t.shipping) : '<b>Free</b>') + '</div><div class="summary__row summary__row--total"><span>Total</span>' + LV.price(t.total) + '</div>' +
        '<a class="btn btn--gold btn--block" href="checkout.html" style="margin-top:14px">Proceed to Checkout</a><p class="form-note" style="margin-top:12px">Demonstration checkout — no real payment is processed.</p>';
      const se = $('#shipEst'); if (se) se.addEventListener('change', () => { LV.store.set('ship_est', se.value); renderBag(); });
      const cf = $('#couponForm'); if (cf) cf.addEventListener('submit', (e) => { e.preventDefault(); const v = $('#couponInput').value.trim(); if (!v) { LV.store.set('coupon', ''); renderBag(); return; } if (LV.cart.applyCoupon(v)) renderBag(); });
    }
    function renderWish() { $('#wishCount').textContent = wishItems().length ? '(' + wishItems().length + ')' : ''; $('#wishGrid').innerHTML = wishHTML(); LV.syncWishButtons(); }
    function renderCmp() { $('#cmpCount').textContent = cmpItems().length ? '(' + cmpItems().length + ')' : ''; $('#cmpPanel').innerHTML = cmpHTML(); LV.syncWishButtons(); }
    const renderAll = () => { renderBag(); renderWish(); renderCmp(); };
    document.addEventListener('lv:cart', renderBag); document.addEventListener('lv:wishlist', renderWish); document.addEventListener('lv:compare', renderCmp);
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
      if (a === 'move-wish') { if (!LV.wishlist.has(t.dataset.id)) LV.wishlist.toggle(t.dataset.id, 'Saved to wishlist'); LV.cart.remove(t.dataset.key); }
      else if (a === 'cart-clear') { LV.cart.clear(); LV.toast('Bag cleared'); }
      else if (a === 'coupon-clear') { LV.store.set('coupon', ''); renderBag(); }
      else if (a === 'wish-all') { LV.wishlist.ids().forEach((id) => LV.cart.add(id, 1)); }
      else if (a === 'wish-clear') { LV.wishlist.clear(); }
    });
    recentStrip();
    renderAll();
  }

  /* ======================================================================
     CHECKOUT
     ====================================================================== */
  function initCheckout() {
    const F = LV.store.get('checkout_form', { name: '', email: '', phone: '', address: '', city: '', state: '', country: 'Nigeria', notes: '' });
    const user = LV.store.get('user', null); if (user) { F.name = F.name || user.name; F.email = F.email || user.email; F.phone = F.phone || user.phone || ''; F.city = F.city || user.city || ''; }
    let step = 1, ship = LV.store.get('ship_est', 'ph'), pay = 'card', done = null;
    const val = (id) => { const el = $('#' + id); return el ? el.value.trim() : ''; };
    const save = () => { ['name', 'email', 'phone', 'address', 'city', 'state', 'country', 'notes'].forEach((k) => { F[k] = val('co_' + k); }); LV.store.set('checkout_form', F); };
    const field = (k, label, type, ph, span) => '<label class="field' + (span ? ' span-2' : '') + '"><span>' + label + '</span><input class="input" id="co_' + k + '" type="' + (type || 'text') + '" value="' + esc(F[k] || '') + '" placeholder="' + (ph || '') + '"' + (k === 'notes' ? '' : ' required') + '></label>';
    function totals() {
      const code = LV.store.get('coupon', ''), m = SHIP.find((x) => x.id === ship) || SHIP[0], t0 = LV.cart.totals(code);
      return LV.cart.totals(code, { fee: shipFee(m, t0.subtotal - t0.discount) });
    }
    function summary() {
      const t = totals();
      if (!t.items.length) { $('#coSummary').innerHTML = '<h3>Order Summary</h3><p class="muted">Your bag is empty.</p><a class="btn btn--dark btn--block" href="women.html">Explore the Edit</a>'; return; }
      $('#coSummary').innerHTML = '<h3>Order Summary</h3><div class="order-card__items" style="margin-bottom:14px">' + t.items.map((i) => '<div><img src="' + esc(LV.asset(i.p.images[0])) + '" alt=""><span>' + esc(i.p.name) + ' <span class="muted">× ' + i.qty + ' · ' + esc(i.size) + '</span></span>' + LV.price(i.p.price * i.qty) + '</div>').join('') + '</div>' +
        '<form class="coupon" id="coCoupon"><label class="sr-only" for="coCouponInput">Discount code</label><input class="input" id="coCouponInput" placeholder="Discount code" value="' + esc(LV.store.get('coupon', '')) + '"><button class="btn btn--dark btn--sm" type="submit">Apply</button></form>' + (t.coupon ? '<p class="form-note"><b>' + esc(t.coupon.code) + '</b> — ' + esc(t.coupon.desc) + '</p>' : '') +
        '<div class="summary__row"><span>Subtotal</span>' + LV.price(t.subtotal) + '</div>' + (t.discount ? '<div class="summary__row"><span>Discount</span>' + LV.price(-t.discount) + '</div>' : '') + '<div class="summary__row"><span>Delivery</span>' + (t.shipping ? LV.price(t.shipping) : '<b>Free</b>') + '</div><div class="summary__row summary__row--total"><span>Total</span>' + LV.price(t.total) + '</div><p class="form-note">Demonstration checkout — no real payment or delivery is processed.</p>';
      $('#coCoupon').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#coCouponInput').value.trim(); if (!v) { LV.store.set('coupon', ''); summary(); return; } if (LV.cart.applyCoupon(v)) summary(); });
    }
    function steps() { $$('.step').forEach((s) => { const n = +s.dataset.step; s.classList.toggle('is-active', n === step); s.classList.toggle('is-done', n < step); }); }
    function render() {
      steps();
      if (done) { $('#coMain').hidden = true; $('#coSummary').hidden = true; $('#coDone').hidden = false; renderDone(); return; }
      if (!LV.cart.items().length) { $('#coMain').innerHTML = '<div class="empty-state"><h3>Your bag is empty</h3><p>Add pieces before checking out.</p><a class="btn btn--dark" href="women.html">Explore the Edit</a></div>'; $('#coSummary').innerHTML = ''; return; }
      if (step === 1) {
        $('#coMain').innerHTML = '<div class="form-card"><h3>1 · Delivery Details</h3><div class="form-grid">' + field('name', 'Full name', 'text', 'Adaeze Okonkwo') + field('email', 'Email', 'email', 'you@example.com') + field('phone', 'Phone (WhatsApp)', 'tel', '+234 800 000 0000') + field('city', 'City', 'text', 'Port Harcourt') + field('address', 'Street address', 'text', '14 Aba Road', true) + field('state', 'State / Province', 'text', 'Rivers') + field('country', 'Country', 'text', 'Nigeria') + field('notes', 'Delivery notes (optional)', 'text', 'Gate code, landmark…', true) + '</div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px"><a class="btn btn--outline" href="cart.html">Back to bag</a><button class="btn btn--dark" data-action="co-next">Continue to shipping</button></div></div>';
      } else if (step === 2) {
        const t0 = LV.cart.totals(LV.store.get('coupon', ''));
        $('#coMain').innerHTML = '<div class="form-card"><h3>2 · Shipping &amp; Payment</h3><p class="pdp__label">Shipping method</p><div class="stack" id="shipOpts">' + SHIP.map((m) => '<label class="radio-card' + (m.id === ship ? ' is-active' : '') + '"><input type="radio" name="ship" value="' + m.id + '"' + (m.id === ship ? ' checked' : '') + '><span><b>' + m.name + '</b><span>' + m.eta + '</span></span><em>' + (shipFee(m, t0.subtotal - t0.discount) ? LV.money(shipFee(m, t0.subtotal - t0.discount)) : 'Free') + '</em></label>').join('') + '</div><p class="pdp__label" style="margin-top:24px">Payment method</p><div class="stack" id="payOpts">' + PAY.map((m) => '<label class="radio-card' + (m.id === pay ? ' is-active' : '') + '"><input type="radio" name="pay" value="' + m.id + '"' + (m.id === pay ? ' checked' : '') + '><span><b>' + m.name + '</b><span>' + m.text + '</span></span></label>').join('') + '</div>' +
          (pay === 'card' ? '<div class="notice notice--gold" style="margin-top:16px">' + icon('shield') + '<span><b>Demo payment.</b> Do not enter real card details — nothing is transmitted or charged.</span></div><div class="form-grid" style="margin-top:14px"><label class="field span-2"><span>Card number (demo)</span><input class="input" value="0000 0000 0000 0000" readonly></label><label class="field"><span>Expiry</span><input class="input" value="12/29" readonly></label><label class="field"><span>CVC</span><input class="input" value="000" readonly></label></div>' : pay === 'transfer' ? '<div class="notice" style="margin-top:16px">' + icon('box') + '<span><b>Demo bank account:</b> LUXE VOGUE Demo · 0000000000 · Demo Bank. No real transfer is required.</span></div>' : pay === 'whatsapp' ? '<div class="notice" style="margin-top:16px">' + icon('whatsapp') + '<span>Your order summary will be prepared for the concierge. <a href="https://wa.me/' + C.whatsappDigits + '" target="_blank" rel="noopener" style="text-decoration:underline">Open WhatsApp</a>.</span></div>' : '') +
          '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn btn--outline" data-action="co-back">Back</button><button class="btn btn--dark" data-action="co-next">Review order</button></div></div>';
      } else {
        const t = totals(), m = SHIP.find((x) => x.id === ship), pm = PAY.find((x) => x.id === pay);
        $('#coMain').innerHTML = '<div class="form-card"><h3>3 · Review &amp; Place Order</h3><div class="order-card" style="margin-bottom:14px"><div class="order-card__head"><b>Delivering to</b><button class="link-arrow" data-action="co-edit" data-step="1" style="font-size:10px">Edit</button></div><p style="font-size:14px;line-height:1.7">' + esc(F.name) + '<br>' + esc(F.address) + ', ' + esc(F.city) + ', ' + esc(F.state) + ', ' + esc(F.country) + '<br>' + esc(F.email) + ' · ' + esc(F.phone) + (F.notes ? '<br><span class="muted">Note: ' + esc(F.notes) + '</span>' : '') + '</p></div>' +
          '<div class="order-card" style="margin-bottom:14px"><div class="order-card__head"><b>Shipping</b><button class="link-arrow" data-action="co-edit" data-step="2" style="font-size:10px">Edit</button></div><p style="font-size:14px">' + m.name + ' · ' + m.eta + ' · ' + (t.shipping ? LV.money(t.shipping) : 'Free') + '</p></div>' +
          '<div class="order-card"><div class="order-card__head"><b>Payment</b><button class="link-arrow" data-action="co-edit" data-step="2" style="font-size:10px">Edit</button></div><p style="font-size:14px">' + pm.name + '</p></div>' +
          '<div class="notice" style="margin-top:16px">' + icon('shield') + '<span>This is a demonstration storefront. Placing the order saves it in your browser only — no payment, shipment or notification is created.</span></div>' +
          '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn btn--outline" data-action="co-back">Back</button><button class="btn btn--gold" data-action="co-place">Place demo order · ' + LV.money(t.total) + '</button></div></div>';
      }
      summary();
    }
    function validate() {
      const need = ['name', 'email', 'phone', 'address', 'city', 'state', 'country'];
      for (const k of need) { const el = $('#co_' + k); if (!el.value.trim()) { el.focus(); LV.toast('Please complete: ' + k, 'error'); return false; } if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) { el.focus(); LV.toast('Please enter a valid email address', 'error'); return false; } }
      save(); return true;
    }
    document.addEventListener('change', (e) => { if (e.target.name === 'ship') { ship = e.target.value; LV.store.set('ship_est', ship); render(); } else if (e.target.name === 'pay') { pay = e.target.value; render(); } });
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
      if (a === 'co-next') { if (step === 1 && !validate()) return; step++; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else if (a === 'co-back') { if (step === 2) save(); step--; render(); }
      else if (a === 'co-edit') { step = +t.dataset.step; render(); }
      else if (a === 'co-place') {
        const t2 = totals(), m = SHIP.find((x) => x.id === ship), pm = PAY.find((x) => x.id === pay);
        const next = Math.max.apply(null, LV.orders.all().map((o) => +o.id.replace('LV-', '') || 1000)) + 1;
        const o = { id: 'LV-' + next, date: new Date().toISOString().slice(0, 10), customer: F.name, email: F.email, city: F.city, status: 'Processing', payment: pm.name, shippingMethod: m.name, address: F.address + ', ' + F.state + ', ' + F.country, items: t2.items.map((i) => ({ id: i.id, name: i.p.name, vendorId: i.p.vendorId, vendor: i.p.vendor, qty: i.qty, size: i.size, colour: i.colour, price: i.p.price, img: i.p.images[0] })), subtotal: t2.subtotal, discount: t2.discount, shipping: t2.shipping, total: t2.total };
        LV.orders.add(o); LV.cart.clear(); LV.store.set('coupon', ''); done = o; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    const renderDone = () => { const o = done, m = SHIP.find((x) => x.id === ship); $('#coDone').innerHTML = '<div class="form-card" style="text-align:center"><span class="eyebrow eyebrow--plain" style="justify-content:center">Order confirmed (demo)</span><h2 class="display" style="font-size:clamp(30px,4vw,54px);margin:14px 0 10px">Thank You, ' + esc(o.customer.split(' ')[0]) + '</h2><p class="muted">Order <b>' + o.id + '</b> · ' + o.date + ' · ' + esc(m.name) + ' (' + m.eta + ')</p><div class="order-card" style="text-align:left;margin:22px 0"><div class="order-card__items">' + o.items.map((i) => '<div><img src="' + esc(LV.asset(i.img)) + '" alt=""><span>' + esc(i.name) + ' <span class="muted">× ' + i.qty + '</span></span>' + LV.price(i.price * i.qty) + '</div>').join('') + '</div><div class="summary__row summary__row--total"><span>Total</span>' + LV.price(o.total) + '</div></div><p class="form-note">This is a simulated order stored in your browser. No payment was taken and nothing will be shipped.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn btn--dark" href="account.html#orders">Track in My Account</a><a class="btn btn--outline" href="women.html">Continue shopping</a></div></div>'; };
    render();
  }

  /* ---------- Shared wishlist / compare markup ---------- */
  const wishItems = () => LV.wishlist.ids().map(LV.findProduct).filter(Boolean);
  const cmpItems = () => LV.compare.ids().map(LV.findProduct).filter(Boolean);
  const wishHTML = () => wishItems().length ? wishItems().map((p) => LV.card(p)).join('') + '<div style="grid-column:1/-1;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn btn--dark" data-action="wish-all">Add all to bag</button><button class="btn btn--outline" data-action="wish-clear">Clear wishlist</button></div>' : '<div class="empty-state" style="grid-column:1/-1"><h3>Your wishlist is empty</h3><p>Tap the heart on any piece to save it here for later.</p><a class="btn btn--dark" href="women.html">Explore the Edit</a></div>';
  const cmpHTML = () => cmpItems().length ? '<div class="grid-products">' + cmpItems().map((p) => LV.card(p)).join('') + '</div><div class="load-more"><button class="btn btn--dark" data-action="compare-open">Compare side by side</button></div>' : '<div class="empty-state"><h3>Nothing to compare yet</h3><p>Use the compare icon on up to four pieces to view them side by side.</p><a class="btn btn--dark" href="women.html">Explore the Edit</a></div>';
  function recentStrip() { const recent = LV.recent.ids().map(LV.findProduct).filter(Boolean).slice(0, 4); if (recent.length) { $('#recentSection').hidden = false; $('#recentGrid').innerHTML = recent.map((p) => LV.card(p, { compact: true })).join(''); } }
  function wishActions(e) { const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action; if (a === 'wish-all') LV.wishlist.ids().forEach((id) => LV.cart.add(id, 1)); else if (a === 'wish-clear') LV.wishlist.clear(); }

  function initWishlist() {
    const render = () => { const n = wishItems().length; $('#wishCount').textContent = n + ' saved piece' + (n === 1 ? '' : 's'); $('#wishGrid').innerHTML = wishHTML() + (n ? '<div style="grid-column:1/-1;display:flex;justify-content:center;margin-top:10px"><a class="btn btn--outline" href="cart.html">Open shopping bag</a></div>' : ''); LV.syncWishButtons(); };
    document.addEventListener('lv:wishlist', render); document.addEventListener('click', wishActions);
    recentStrip(); render();
  }

  if (page === 'cart') initCart(); else if (page === 'wishlist') initWishlist(); else if (page === 'checkout') initCheckout();
})();
