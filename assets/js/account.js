/* ==========================================================================
   LUXE VOGUE — account.js  (Demo account: sign in, profile, addresses, orders)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent, C = LV.config;
  if (document.body.dataset.page !== 'account') return;
  let user = LV.store.get('user', null);
  let panel = ['profile', 'addresses', 'orders'].indexOf(location.hash.replace('#', '')) > -1 ? location.hash.replace('#', '') : 'profile';
  const saveUser = () => LV.store.set('user', user);
  const users = () => LV.store.get('users', []);

  /* ---------- Auth ---------- */
  function renderAuth() {
    $('#authView').hidden = false; $('#acctView').hidden = true;
    $('#authView').innerHTML = '<div class="notice notice--gold" style="margin-bottom:24px">' + icon('shield') + '<span><b>Demonstration account.</b> No real authentication: any email and password will sign you in, and everything is stored in this browser only.</span></div>' +
      '<div class="auth-wrap"><form class="form-card" id="loginForm"><h3>Sign In</h3><div class="stack"><label class="field"><span>Email</span><input class="input" name="email" type="email" required placeholder="adaeze@example.com"></label><label class="field"><span>Password</span><input class="input" name="password" type="password" required placeholder="••••••••"></label><button class="btn btn--dark" type="submit">Sign in</button><button class="btn btn--outline btn--sm" type="button" data-action="demo-login">Use demo account (Adaeze)</button></div></form>' +
      '<form class="form-card" id="regForm"><h3>Create Account</h3><div class="form-grid"><label class="field"><span>Full name</span><input class="input" name="name" required placeholder="Your name"></label><label class="field"><span>Email</span><input class="input" name="email" type="email" required placeholder="you@example.com"></label><label class="field"><span>Phone</span><input class="input" name="phone" type="tel" placeholder="+234 800 000 0000"></label><label class="field"><span>City</span><input class="input" name="city" placeholder="Port Harcourt"></label><label class="field span-2"><span>Password</span><input class="input" name="password" type="password" required placeholder="Create a password"></label></div><button class="btn btn--gold" type="submit" style="margin-top:16px">Create demo account</button></form></div>';
    $('#loginForm').addEventListener('submit', (e) => {
      e.preventDefault(); const email = e.target.email.value.trim().toLowerCase();
      const found = users().find((u) => u.email === email);
      user = found || (email === 'adaeze@example.com' ? { name: 'Adaeze Okonkwo', email, phone: '+234 803 000 0000', city: 'Lagos', country: 'Nigeria', addresses: [{ id: 'a1', label: 'Home', recipient: 'Adaeze Okonkwo', phone: '+234 803 000 0000', address: '14 Admiralty Way, Lekki Phase 1', city: 'Lagos', state: 'Lagos', country: 'Nigeria', main: true }] } : { name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), email, phone: '', city: '', country: 'Nigeria', addresses: [] });
      if (!found) { const l = users(); l.push(user); LV.store.set('users', l); }
      saveUser(); LV.toast('Welcome back, ' + user.name.split(' ')[0]); render();
    });
    $('#regForm').addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, email = f.elements.email.value.trim().toLowerCase();
      if (users().some((u) => u.email === email)) { LV.toast('An account with that email already exists — sign in instead', 'error'); return; }
      user = { name: f.elements.name.value.trim(), email, phone: f.elements.phone.value.trim(), city: f.elements.city.value.trim(), country: 'Nigeria', addresses: [] };
      const l = users(); l.push(user); LV.store.set('users', l); saveUser(); LV.toast('Demo account created — welcome, ' + user.name.split(' ')[0]); render();
    });
  }

  /* ---------- Signed-in views ---------- */
  const myOrders = () => LV.orders.all().filter((o) => o.email.toLowerCase() === user.email.toLowerCase());
  function nav() {
    const n = [['profile', 'user', 'Profile'], ['addresses', 'pin', 'Addresses'], ['orders', 'box', 'Orders']];
    $('#acctNav').innerHTML = '<div style="padding:18px;border-bottom:1px solid var(--line)"><span class="avatar" style="width:48px;height:48px;font-size:17px;margin-bottom:10px">' + esc(user.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()) + '</span><strong style="display:block;font-size:14px">' + esc(user.name) + '</strong><span class="muted" style="font-size:12px">' + esc(user.email) + '</span></div>' +
      n.map((x) => '<button data-panel="' + x[0] + '" class="' + (panel === x[0] ? 'is-active' : '') + '">' + icon(x[1]) + x[2] + (x[0] === 'orders' ? '<span class="count">' + myOrders().length + '</span>' : '') + '</button>').join('') +
      '<a href="wishlist.html">' + icon('heart') + 'Wishlist<span class="count">' + LV.wishlist.count() + '</span></a><a href="cart.html">' + icon('bag') + 'Shopping Bag<span class="count">' + LV.cart.count() + '</span></a><button data-action="sign-out">' + icon('close') + 'Sign out</button>';
  }
  function profile() {
    const spent = myOrders().reduce((s, o) => s + o.total, 0);
    $('#acctPanel').innerHTML = '<div class="kpi-grid"><div class="kpi"><span>Orders</span><strong>' + myOrders().length + '</strong><small>Demo history</small></div><div class="kpi"><span>Total spent</span><strong>' + LV.money(spent) + '</strong><small>Across orders</small></div><div class="kpi"><span>Wishlist</span><strong>' + LV.wishlist.count() + '</strong><small>Saved pieces</small></div><div class="kpi"><span>Bag</span><strong>' + LV.cart.count() + '</strong><small>Items</small></div></div>' +
      '<form class="form-card" id="profileForm"><h3>Profile</h3><div class="form-grid"><label class="field"><span>Full name</span><input class="input" name="name" value="' + esc(user.name) + '" required></label><label class="field"><span>Email</span><input class="input" name="email" type="email" value="' + esc(user.email) + '" required></label><label class="field"><span>Phone</span><input class="input" name="phone" value="' + esc(user.phone || '') + '"></label><label class="field"><span>City</span><input class="input" name="city" value="' + esc(user.city || '') + '"></label><label class="field"><span>Country</span><input class="input" name="country" value="' + esc(user.country || 'Nigeria') + '"></label></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn btn--dark" type="submit">Save changes</button><button class="btn btn--outline" type="button" data-action="reset-demo">Reset demo data</button></div><p class="form-note" style="margin-top:12px">Reset clears your bag, wishlist, demo orders, reviews and vendor tools from this browser.</p></form>';
    $('#profileForm').addEventListener('submit', (e) => { e.preventDefault(); const f = e.target; const old = user.email; user = Object.assign({}, user, { name: f.elements.name.value.trim(), email: f.elements.email.value.trim().toLowerCase(), phone: f.elements.phone.value.trim(), city: f.elements.city.value.trim(), country: f.elements.country.value.trim() }); const l = users().map((u) => (u.email === old ? user : u)); LV.store.set('users', l); saveUser(); LV.toast('Profile updated'); render(); });
  }
  function addresses() {
    const list = user.addresses || [];
    $('#acctPanel').innerHTML = '<h2 class="display" style="font-size:clamp(26px,3vw,38px);margin-bottom:18px">Addresses</h2><div class="grid-products grid-products--3" style="margin-bottom:26px">' + (list.length ? list.map((a) => '<div class="address-card"><b>' + esc(a.label) + '</b>' + (a.main ? '<span class="chip chip--dark is-active">Default</span>' : '') + esc(a.recipient) + '<br>' + esc(a.address) + '<br>' + esc(a.city) + ', ' + esc(a.state) + ', ' + esc(a.country) + '<br>' + esc(a.phone) + '<div style="display:flex;gap:12px;margin-top:10px">' + (a.main ? '' : '<button class="link-arrow" data-action="addr-main" data-id="' + a.id + '" style="font-size:10px">Set default</button>') + '<button class="link-arrow" data-action="addr-del" data-id="' + a.id + '" style="font-size:10px">Delete</button></div></div>').join('') : '<div class="empty-state" style="grid-column:1/-1"><h3>No addresses yet</h3><p>Add a delivery address below — it will be used to prefill checkout.</p></div>') + '</div>' +
      '<form class="form-card" id="addrForm"><h3>Add Address</h3><div class="form-grid"><label class="field"><span>Label</span><input class="input" name="label" value="Home" required></label><label class="field"><span>Recipient</span><input class="input" name="recipient" value="' + esc(user.name) + '" required></label><label class="field"><span>Phone</span><input class="input" name="phone" value="' + esc(user.phone || '') + '" required></label><label class="field"><span>City</span><input class="input" name="city" required></label><label class="field span-2"><span>Street address</span><input class="input" name="address" required></label><label class="field"><span>State / Province</span><input class="input" name="state" required></label><label class="field"><span>Country</span><input class="input" name="country" value="' + esc(user.country || 'Nigeria') + '" required></label></div><button class="btn btn--dark" type="submit" style="margin-top:16px">Save address</button></form>';
    $('#addrForm').addEventListener('submit', (e) => { e.preventDefault(); const f = e.target, a = { id: 'a' + Date.now(), label: f.elements.label.value.trim(), recipient: f.elements.recipient.value.trim(), phone: f.elements.phone.value.trim(), city: f.elements.city.value.trim(), address: f.elements.address.value.trim(), state: f.elements.state.value.trim(), country: f.elements.country.value.trim(), main: !(user.addresses || []).length }; user.addresses = (user.addresses || []).concat([a]); saveUser(); LV.toast('Address saved'); render(); });
  }
  function orders() {
    const list = myOrders();
    $('#acctPanel').innerHTML = '<div class="dash__head"><div><h1 style="font-size:clamp(26px,3vw,38px)">Orders</h1><p>Demo order history for ' + esc(user.email) + '.</p></div><form id="trackForm" style="display:flex;gap:8px"><label class="sr-only" for="trackInput">Order number</label><input class="input" id="trackInput" placeholder="Track: LV-1042" style="min-height:42px;width:180px"><button class="btn btn--dark btn--sm" type="submit">Track</button></form></div>' +
      (list.length ? '<div class="stack">' + list.map((o) => '<article class="order-card"><div class="order-card__head"><div><b>' + o.id + '</b> <span class="muted">· ' + o.date + ' · ' + esc(o.payment || 'Card (demo)') + '</span></div><span class="status ' + LV.statusClass(o.status) + '">' + esc(o.status) + '</span></div><div class="order-card__items">' + o.items.map((i) => '<div><img src="' + esc(LV.asset(i.img || 'images/products/' + i.id + '.jpg')) + '" alt=""><span>' + esc(i.name) + ' <span class="muted">× ' + i.qty + ' · ' + esc(i.size || '') + '</span></span>' + LV.price(i.price * i.qty) + '</div>').join('') + '</div><div class="order-card__head" style="border:0;border-top:1px solid var(--line);padding:12px 0 0;margin:12px 0 0"><b>Total ' + LV.money(o.total) + '</b><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn--outline btn--xs" data-action="track" data-id="' + o.id + '">Track</button><button class="btn btn--outline btn--xs" data-action="buy-again" data-id="' + o.id + '">Buy again</button>' + (o.status === 'Delivered' ? '<button class="btn btn--ghost btn--xs" data-action="return" data-id="' + o.id + '">Request return</button>' : '') + '</div></div></article>').join('') + '</div>' : '<div class="empty-state"><h3>No orders yet</h3><p>Orders you place in this demo appear here with tracking. Try the demo account to see a sample history.</p><a class="btn btn--dark" href="women.html">Start shopping</a></div>');
    $('#trackForm').addEventListener('submit', (e) => { e.preventDefault(); const id = $('#trackInput').value.trim().toUpperCase(); const o = LV.orders.get(id); if (!o) { LV.toast('No order found with that number', 'error'); return; } track(o); });
  }
  function track(o) {
    const steps = LV.orders.tracking(o);
    LV.modal('<div class="modal__pad"><span class="eyebrow">Order tracking</span><h2 class="display" style="font-size:clamp(26px,3vw,38px);margin:10px 0 6px">' + o.id + '</h2><p class="muted" style="margin-bottom:18px">' + esc(o.status) + ' · ' + esc(o.shippingMethod || 'Standard delivery') + (o.address ? ' · ' + esc(o.address) : '') + '</p><ul class="timeline">' + steps.map((s) => '<li class="' + (s.done ? 'is-done' : '') + '"><b>' + s.label + '</b><span>' + (s.done ? 'Completed' : 'Pending') + '</span></li>').join('') + '</ul><p class="form-note" style="margin-top:16px">Simulated tracking for this demonstration storefront.</p></div>', 'modal__dialog--sm');
  }
  function render() {
    if (!user) { renderAuth(); return; }
    $('#authView').hidden = true; $('#acctView').hidden = false;
    nav(); if (panel === 'addresses') addresses(); else if (panel === 'orders') orders(); else profile();
  }
  document.addEventListener('click', (e) => {
    const p = e.target.closest('[data-panel]'); if (p) { panel = p.dataset.panel; history.replaceState(null, '', '#' + panel); render(); return; }
    const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
    if (a === 'demo-login') { user = null; const em = 'adaeze@example.com'; const l = users(); if (!l.some((u) => u.email === em)) l.push({ name: 'Adaeze Okonkwo', email: em, phone: '+234 803 000 0000', city: 'Lagos', country: 'Nigeria', addresses: [{ id: 'a1', label: 'Home', recipient: 'Adaeze Okonkwo', phone: '+234 803 000 0000', address: '14 Admiralty Way, Lekki Phase 1', city: 'Lagos', state: 'Lagos', country: 'Nigeria', main: true }] }); LV.store.set('users', l); LV.store.set('user', l.find((u) => u.email === em)); user = LV.store.get('user'); LV.toast('Signed in as Adaeze (demo)'); render(); }
    else if (a === 'sign-out') { user = null; LV.store.del('user'); LV.toast('Signed out'); render(); }
    else if (a === 'reset-demo') { LV.modal('<div class="modal__pad"><h2 class="display" style="font-size:28px;margin-bottom:12px">Reset demo data?</h2><p class="muted" style="margin-bottom:20px">This clears your bag, wishlist, demo account, orders, reviews, subscribers and vendor tools from this browser.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn--danger btn--sm" data-action="reset-confirm">Reset everything</button><button class="btn btn--outline btn--sm" data-action="modal-close">Cancel</button></div></div>', 'modal__dialog--sm'); }
    else if (a === 'reset-confirm') { LV.store.reset(); LV.closeModal(); user = null; LV.toast('Demo data cleared'); location.reload(); }
    else if (a === 'addr-main') { user.addresses.forEach((x) => { x.main = x.id === t.dataset.id; }); saveUser(); render(); }
    else if (a === 'addr-del') { user.addresses = user.addresses.filter((x) => x.id !== t.dataset.id); saveUser(); LV.toast('Address removed'); render(); }
    else if (a === 'track') { const o = LV.orders.get(t.dataset.id); if (o) track(o); }
    else if (a === 'buy-again') { const o = LV.orders.get(t.dataset.id); if (o) o.items.forEach((i) => LV.cart.add(i.id, i.qty, i.size, i.colour)); }
    else if (a === 'return') { LV.orders.setStatus(t.dataset.id, 'Refund requested'); LV.toast('Return request opened for ' + t.dataset.id); render(); }
  });
  render();
})();
