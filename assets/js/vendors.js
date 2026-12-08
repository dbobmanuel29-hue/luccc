/* ==========================================================================
   LUXE VOGUE — vendors.js  (Designers directory, Vendor stores + signup,
   Vendor dashboard)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent, C = LV.config, money = LV.money;
  const page = document.body.dataset.page;
  if (page !== 'designers' && page !== 'vendors' && page !== 'vendor-dashboard') return;
  const apps = () => LV.applications();
  const all = () => LV.getAllProducts();
  const prods = (id) => all().filter((p) => p.vendorId === id);
  const ini = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const loc = (v) => [v.city, v.country].filter(Boolean).join(', ');
  const rate = (v) => (v.reviews ? v.rating.toFixed(1) : 'New');
  const cats = (id) => Array.from(new Set(prods(id).map((p) => p.category)));
  const heroImg = (v) => { const p = prods(v.id)[0]; return LV.asset(p ? p.images[0] : v.banner); };
  const monthLabels = (n) => { const out = [], d = new Date(); for (let i = n - 1; i >= 0; i--) out.push(new Date(d.getFullYear(), d.getMonth() - i, 1).toLocaleString('en-US', { month: 'short' })); return out; };
  const params = new URLSearchParams(location.search);

  /* ======================================================================
     DESIGNERS — directory
     ====================================================================== */
  function initDesigners() {
    const V = LV.vendors.slice();
    let sel = 'all', sort = 'featured', qv = '';
    const allCats = Array.from(new Set(V.reduce((a, v) => a.concat(cats(v.id)), [])));
    function render() {
      const list = V.filter((v) => (sel === 'all' || cats(v.id).includes(sel)) && (!qv || (v.name + ' ' + loc(v) + ' ' + cats(v.id).join(' ') + ' ' + v.bio).toLowerCase().includes(qv)))
        .sort((a, b) => (sort === 'rating' ? b.rating - a.rating : sort === 'name' ? a.name.localeCompare(b.name) : sort === 'products' ? prods(b.id).length - prods(a.id).length : 0));
      $('#designerCount').textContent = list.length + ' designer' + (list.length === 1 ? '' : 's');
      $('#designerChips').innerHTML = '<button class="chip' + (sel === 'all' ? ' is-active' : '') + '" data-cat="all">All</button>' + allCats.map((c) => '<button class="chip' + (sel === c ? ' is-active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
      $('#designerGrid').innerHTML = list.length ? list.map((v) => '<article class="designer-card" data-id="' + esc(v.id) + '" tabindex="0" role="button" aria-label="Open ' + esc(v.name) + '"><div class="designer-card__media"><img src="' + esc(heroImg(v)) + '" alt="' + esc(v.name) + '" loading="lazy"><span class="badge badge--light designer-card__tag">' + esc(v.city || 'Nigeria') + '</span></div><h3 class="designer-card__name">' + esc(v.name) + '</h3><p class="designer-card__meta">' + esc(cats(v.id).slice(0, 2).join(' · ') || 'Fashion') + ' · ' + prods(v.id).length + ' pieces</p></article>').join('') : '<div class="empty-state" style="grid-column:1/-1"><h3>No designers match</h3><p>Try another category or clear the search.</p></div>';
    }
    function open(id) {
      const v = LV.vendorById(id), list = prods(id);
      LV.modal('<div class="modal__pad"><div class="vendor-card__head"><span class="avatar">' + esc(ini(v.name)) + '</span><div><span class="eyebrow eyebrow--plain">' + (v.official ? 'Official Store' : v.verified ? 'Verified designer' : 'Designer') + '</span><h2 class="display" style="font-size:clamp(26px,3vw,40px);margin-top:4px">' + esc(v.name) + '</h2><p class="vendor-card__loc">' + esc(loc(v)) + ' · ' + rate(v) + ' rating · ' + v.reviews + ' reviews</p></div></div><p style="margin:16px 0 22px;line-height:1.75">' + esc(v.bio) + '</p><div class="grid-products grid-products--3">' + list.slice(0, 6).map((p) => LV.card(p)).join('') + '</div>' + (list.length > 6 ? '<p class="form-note" style="margin-top:14px">Showing 6 of ' + list.length + ' pieces from this designer.</p>' : '') + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><a class="btn btn--dark" href="vendors.html?store=' + q(v.id) + '">Visit store</a><button class="btn btn--outline" data-action="modal-close">Close</button></div></div>', 'modal__dialog--lg');
      LV.syncWishButtons();
    }
    document.addEventListener('click', (e) => {
      const c = e.target.closest('#designerChips [data-cat]'); if (c) { sel = c.dataset.cat; render(); return; }
      const card = e.target.closest('.designer-card'); if (card) open(card.dataset.id);
    });
    document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('designer-card')) { e.preventDefault(); open(e.target.dataset.id); } });
    $('#designerSearch').addEventListener('input', (e) => { qv = e.target.value.trim().toLowerCase(); render(); });
    $('#designerSort').addEventListener('change', (e) => { sort = e.target.value; render(); });
    render();
    if (params.get('store') && LV.vendors.some((v) => v.id === params.get('store'))) open(params.get('store'));
  }

  /* ======================================================================
     VENDORS — store directory, single store view, application
     ====================================================================== */
  function initVendors() {
    const storeId = params.get('store');
    if (storeId && LV.vendors.some((v) => v.id === storeId)) { renderStore(storeId); return; }

    const V = LV.vendors.slice();
    $('#vendorGrid').innerHTML = V.map((v) => '<article class="vendor-card"><div class="vendor-card__head"><span class="avatar">' + esc(ini(v.name)) + '</span><div><h3 class="vendor-card__name">' + esc(v.name) + '</h3><p class="vendor-card__loc">' + esc(loc(v)) + '</p></div></div><p class="muted" style="font-size:13.5px;line-height:1.7">' + esc(v.bio) + '</p><div class="vendor-card__stats"><div><b>' + prods(v.id).length + '</b>Pieces</div><div><b>' + rate(v) + '</b>Rating</div><div><b>' + v.reviews + '</b>Reviews</div><div><b>' + v.commission + '%</b>Commission</div></div><a class="btn btn--outline btn--sm" href="vendors.html?store=' + q(v.id) + '">Visit store</a></article>').join('');

    /* ---- application form ---- */
    const form = $('#vendorForm'), ref = $('#refInput');
    const draft = LV.store.get('vendor_draft', {});
    if (draft.store && form) Object.keys(draft).forEach((k) => { if (form.elements[k]) form.elements[k].value = draft[k]; });
    if (!ref.value) ref.value = location.origin + location.pathname + '?ref=LVV-' + Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(100 + Math.random() * 900);
    form.addEventListener('input', () => { const o = {}; new FormData(form).forEach((v, k) => { o[k] = v; }); LV.store.set('vendor_draft', o); });
    form.addEventListener('submit', (e) => {
      e.preventDefault(); const f = new FormData(form), g = (k) => (f.get(k) || '').toString().trim();
      if (!g('store') || !g('owner') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g('email')) || !g('phone') || !g('city') || !g('category') || !g('bio')) { LV.toast('Please complete all required fields', 'error'); return; }
      const refCode = 'LVV-' + Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(100 + Math.random() * 900);
      const app = { id: 'A-' + (200 + apps().length + 1), store: g('store'), owner: g('owner'), email: g('email').toLowerCase(), phone: g('phone'), city: g('city'), category: g('category'), submitted: new Date().toISOString().slice(0, 10), status: 'Pending', since: g('since'), instagram: g('instagram'), website: g('website'), bio: g('bio'), commission: g('commission') || '12', ref: refCode };
      LV.saveApplications(apps().concat([app])); LV.store.del('vendor_draft'); form.reset(); LV.toast('Application submitted — reference ' + refCode);
      const box = $('#vendorSuccess'); box.hidden = false;
      box.innerHTML = '<div class="form-card" style="text-align:center"><span class="eyebrow eyebrow--plain" style="justify-content:center">Application received</span><h2 class="display" style="font-size:clamp(28px,3.4vw,44px);margin:14px 0 8px">Thank You, ' + esc(app.owner.split(' ')[0]) + '</h2><p class="muted">Your application for <b>' + esc(app.store) + '</b> is pending review.</p><div class="notice notice--gold" style="margin:18px 0;text-align:left">' + icon('shield') + '<span>Reference <b>' + app.ref + '</b> · Submitted ' + app.submitted + ' · Status <b>Pending</b>. In a live store this would be reviewed within 2 business days; here it is stored in your browser.</span></div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn--dark" href="admin-dashboard.html#applications">View in owner dashboard</a><button class="btn btn--outline" data-action="apply-again">Submit another</button></div></div>';
      renderApps(); box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    function renderApps() { const l = apps(); $('#myApps').innerHTML = l.length ? '<h3 style="font-family:var(--font-display);font-size:22px;text-transform:uppercase;margin:26px 0 12px">Applications on this device</h3><div class="stack">' + l.map((a) => '<div class="order-card"><div class="order-card__head"><b>' + esc(a.store) + '</b><span class="status ' + LV.statusClass(a.status) + '">' + esc(a.status) + '</span></div><p class="muted">' + esc(a.id) + ' · ' + esc(a.category) + ' · ' + esc(a.city) + ' · ' + esc(a.submitted) + '</p></div>').join('') + '</div>' : ''; }
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="copy-ref"]')) { const v = ref.value; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(() => LV.toast('Referral link copied'), () => LV.toast(v)); else LV.toast(v); }
      else if (e.target.closest('[data-action="apply-again"]')) { $('#vendorSuccess').hidden = true; $('#vendorForm').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    renderApps();
  }

  function renderStore(id) {
    const v = LV.vendorById(id), list = prods(id).slice();
    document.title = v.name + ' | LUXE VOGUE';
    $('#vendorDirectory').hidden = true; $('#apply').hidden = true;
    const root = $('#storeView'); root.hidden = false;
    const grid = () => { $('#storeGrid').innerHTML = list.map((p) => LV.card(p)).join(''); LV.syncWishButtons(); };
    root.innerHTML = '<section class="vendor-hero"><img src="' + esc(LV.asset(v.banner)) + '" alt=""><div class="container vendor-hero__inner"><span class="avatar">' + esc(ini(v.name)) + '</span><div><span class="eyebrow">' + (v.official ? 'Official Store' : v.verified ? 'Verified vendor' : 'Vendor') + '</span><h1>' + esc(v.name) + '</h1><p>' + esc(v.bio) + '</p><div class="vendor-stats"><div><b>' + list.length + '</b>Pieces</div><div><b>' + rate(v) + '</b>Rating</div><div><b>' + v.reviews + '</b>Reviews</div><div><b>' + esc(v.joined) + '</b>On LUXE VOGUE</div><div><b>' + v.commission + '%</b>Commission</div></div></div></div></section>' +
      '<section class="section section--ivory section--tight"><div class="container"><nav aria-label="Breadcrumb"><ol class="breadcrumb" style="margin-bottom:22px"><li><a href="index.html">Home</a></li><li><a href="vendors.html">Vendor Stores</a></li><li aria-current="page">' + esc(v.name) + '</li></ol></nav>' +
      '<div class="catalog__bar"><p class="catalog__count">' + list.length + ' piece' + (list.length === 1 ? '' : 's') + ' from ' + esc(v.name) + '</p><div class="catalog__tools"><label class="sr-only" for="storeSort">Sort by</label><select class="select" id="storeSort"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A–Z</option></select></div></div>' +
      '<div class="grid-products" id="storeGrid"></div><div class="load-more"><a class="btn btn--outline" href="vendors.html">' + icon('arrow') + 'All vendor stores</a></div></div></section>';
    grid();
    $('#storeSort').addEventListener('change', (e) => { const k = e.target.value; list.sort((a, b) => (k === 'price-asc' ? a.price - b.price : k === 'price-desc' ? b.price - a.price : k === 'name' ? a.name.localeCompare(b.name) : 0)); grid(); });
  }

  /* ======================================================================
     VENDOR DASHBOARD
     ====================================================================== */
  function initVendorDash() {
    let vid = LV.store.get('vendor_session', 'v1'); let tab = 'overview';
    const vendors = () => LV.vendors.filter((x) => !x.official);
    if (!vendors().some((v) => v.id === vid)) vid = vendors()[0].id;
    const V = () => LV.vendorById(vid);
    const own = () => prods(vid);
    const ordersOf = () => LV.orders.all().filter((o) => o.items.some((i) => i.vendorId === vid));
    const moneyOf = (o) => o.items.filter((i) => i.vendorId === vid).reduce((s, i) => s + i.price * i.qty, 0);
    const TABS = [['overview', 'chart', 'Overview'], ['products', 'tag', 'Products'], ['orders', 'box', 'Orders'], ['inventory', 'grid', 'Inventory'], ['payouts', 'store', 'Payouts'], ['profile', 'user', 'Store Profile']];
    function nav() {
      $('#vdNav').innerHTML = '<div class="dash__brand"><strong>Vendor</strong><span>Demo workspace</span></div>' + TABS.map((t) => '<button data-vtab="' + t[0] + '" class="' + (tab === t[0] ? 'is-active' : '') + '">' + icon(t[1]) + t[2] + (t[0] === 'orders' ? '<span class="count">' + ordersOf().length + '</span>' : '') + '</button>').join('');
    }
    function head() {
      const v = V(), o = ordersOf(), rev = o.reduce((s, x) => s + moneyOf(x), 0), low = own().filter((p) => p.lowStock).length;
      $('#vdHead').innerHTML = '<div class="dash__head"><div><span class="eyebrow eyebrow--plain">Vendor dashboard · demo</span><h1>' + esc(v.name) + '</h1><p>' + esc(loc(v)) + ' · ' + esc(cats(vid).slice(0, 3).join(', ')) + '</p></div><div class="dash__actions"><button class="btn btn--outline btn--sm mobile-dash-toggle" data-action="dash-toggle">Menu</button><label class="sr-only" for="vendorSel">Switch vendor</label><select class="select" id="vendorSel" style="min-width:240px">' + vendors().map((x) => '<option value="' + esc(x.id) + '"' + (x.id === vid ? ' selected' : '') + '>' + esc(x.name) + '</option>').join('') + '</select></div></div>' +
        '<div class="kpi-grid"><div class="kpi"><span>Revenue</span><strong>' + money(rev) + '</strong><small>' + o.length + ' orders</small></div><div class="kpi"><span>Products</span><strong>' + own().length + '</strong><small>' + low + ' low stock</small></div><div class="kpi"><span>Rating</span><strong>' + rate(v) + '</strong><small>' + v.reviews + ' reviews</small></div><div class="kpi"><span>Commission</span><strong>' + v.commission + '%</strong><small>Marketplace rate</small></div></div>';
      $('#vendorSel').addEventListener('change', (e) => { vid = e.target.value; LV.store.set('vendor_session', vid); render(); });
    }
    function render() {
      const v = V(), P = $('#vdPanel'), list = own(), ords = ordersOf();
      nav(); head();
      if (tab === 'overview') {
        const series = LV.mock.salesSeries;
        P.innerHTML = '<div class="dash-grid-2"><div class="panel"><div class="panel__head"><h2>Sales</h2><span class="muted">Last ' + series.length + ' months (demo)</span></div><div class="panel__body">' + LV.lineChart(series, monthLabels(series.length), { fmt: (x) => x + ' orders' }) + '</div></div>' +
          '<div class="panel"><div class="panel__head"><h2>Recent orders</h2><button class="link-arrow" data-vtab="orders" style="font-size:10px">View all</button></div><div class="panel__body"><div class="stack">' + (ords.length ? ords.slice(0, 4).map((o) => '<div class="order-card"><div class="order-card__head"><b>' + o.id + '</b><span class="status ' + LV.statusClass(o.status) + '">' + esc(o.status) + '</span></div><p class="muted">' + esc(o.customer) + ' · ' + o.date + ' · ' + money(moneyOf(o)) + '</p></div>').join('') : '<p class="muted">No orders yet for this vendor.</p>') + '</div></div></div></div>' +
          '<div class="panel"><div class="panel__head"><h2>Low stock</h2><button class="link-arrow" data-vtab="inventory" style="font-size:10px">Manage inventory</button></div><div class="panel__body">' + (list.some((p) => p.lowStock) ? '<div class="stack">' + list.filter((p) => p.lowStock).map((p) => '<div class="mini-row"><img src="' + esc(LV.asset(p.images[0])) + '" alt=""><div><b>' + esc(p.name) + '</b><span class="muted">' + p.stock + ' left</span></div><button class="btn btn--outline btn--xs" data-vrestock="' + esc(p.id) + '">+10</button></div>').join('') + '</div>' : '<p class="muted">All products are well stocked.</p>') + '</div></div>';
      } else if (tab === 'products') {
        P.innerHTML = '<div class="panel"><div class="panel__head"><h2>Products (' + list.length + ')</h2><button class="btn btn--gold btn--sm" data-vaction="new">Add product</button></div><div class="table-wrap"><table class="table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>' + list.map((p) => '<tr><td><div class="mini-row"><img src="' + esc(LV.asset(p.images[0])) + '" alt=""><div><a href="product.html?id=' + q(p.id) + '"><b>' + esc(p.name) + '</b></a><span class="muted">' + esc(p.id.toUpperCase()) + '</span></div></div></td><td>' + esc(p.category) + '</td><td>' + money(p.price) + '</td><td>' + p.stock + '</td><td><span class="status ' + (p.inStock ? 'status--ok' : 'status--bad') + '">' + (p.inStock ? 'Live' : 'Hidden') + '</span></td><td><div class="actions"><button class="btn btn--outline btn--xs" data-vedit="' + esc(p.id) + '">Edit</button><button class="btn btn--ghost btn--xs" data-vtoggle="' + esc(p.id) + '">' + (p.inStock ? 'Hide' : 'Show') + '</button></div></td></tr>').join('') + '</tbody></table></div></div>';
      } else if (tab === 'orders') {
        P.innerHTML = '<div class="panel"><div class="panel__head"><h2>Orders (' + ords.length + ')</h2><span class="muted">Fulfilment</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Your total</th><th>Status</th><th>Update</th></tr></thead><tbody>' + (ords.length ? ords.map((o) => '<tr><td><b>' + o.id + '</b></td><td>' + esc(o.customer) + '<br><span class="muted">' + esc(o.city || '') + '</span></td><td>' + o.date + '</td><td class="cell-wrap">' + o.items.filter((i) => i.vendorId === vid).map((i) => esc(i.name) + ' × ' + i.qty).join('<br>') + '</td><td>' + money(moneyOf(o)) + '</td><td><span class="status ' + LV.statusClass(o.status) + '">' + esc(o.status) + '</span></td><td><label class="sr-only" for="st-' + o.id + '">Status for ' + o.id + '</label><select class="select select--sm" id="st-' + o.id + '" data-vstatus="' + o.id + '">' + ['Processing', 'Packed', 'In transit', 'Delivered'].map((s) => '<option' + (s === o.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></td></tr>').join('') : '<tr><td colspan="7" class="muted">No orders yet.</td></tr>') + '</tbody></table></div></div>';
      } else if (tab === 'inventory') {
        P.innerHTML = '<div class="panel"><div class="panel__head"><h2>Inventory</h2><span class="muted">Updates save to this browser</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th></th></tr></thead><tbody>' + list.map((p) => '<tr><td><div class="mini-row"><img src="' + esc(LV.asset(p.images[0])) + '" alt=""><b>' + esc(p.name) + '</b></div></td><td>' + esc(p.id.toUpperCase()) + '</td><td><label class="sr-only" for="sk-' + esc(p.id) + '">Stock for ' + esc(p.name) + '</label><input class="input input--sm" id="sk-' + esc(p.id) + '" type="number" min="0" value="' + p.stock + '" data-vstock="' + esc(p.id) + '" style="width:96px"></td><td><button class="btn btn--outline btn--xs" data-vrestock="' + esc(p.id) + '">+10</button></td></tr>').join('') + '</tbody></table></div></div>';
      } else if (tab === 'payouts') {
        const rate = v.commission / 100, gross = ords.reduce((s, o) => s + moneyOf(o), 0), fee = gross * rate, rows = LV.mock.settlements.filter((s) => s.vendor === v.name);
        P.innerHTML = '<div class="kpi-grid"><div class="kpi"><span>Gross sales</span><strong>' + money(gross) + '</strong><small>All orders</small></div><div class="kpi"><span>Commission (' + v.commission + '%)</span><strong>' + money(fee) + '</strong><small>Marketplace fee</small></div><div class="kpi"><span>Net payout</span><strong>' + money(gross - fee) + '</strong><small>After commission</small></div><div class="kpi"><span>Next payout</span><strong>Friday</strong><small>Weekly cycle</small></div></div>' +
          '<div class="panel"><div class="panel__head"><h2>Settlements</h2><span class="muted">Demo records</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Reference</th><th>Period</th><th>Gross</th><th>Commission</th><th>Net</th><th>Status</th></tr></thead><tbody>' + (rows.length ? rows.map((s) => '<tr><td><b>' + esc(s.id) + '</b></td><td>' + esc(s.period) + '</td><td>' + money(s.gross) + '</td><td>' + money(s.commission) + '</td><td><b>' + money(s.net) + '</b></td><td><span class="status ' + LV.statusClass(s.status) + '">' + esc(s.status) + '</span></td></tr>').join('') : '<tr><td colspan="6" class="muted">No settlements recorded for this vendor yet.</td></tr>') + '</tbody></table></div></div>';
      } else {
        P.innerHTML = '<form class="form-card" id="vProfile"><h3>Store Profile</h3><div class="form-grid"><label class="field"><span>Brand name</span><input class="input" name="name" value="' + esc(v.name) + '" required></label><label class="field"><span>Owner</span><input class="input" name="owner" value="' + esc(v.owner || '') + '"></label><label class="field"><span>City</span><input class="input" name="city" value="' + esc(v.city || '') + '"></label><label class="field"><span>Country</span><input class="input" name="country" value="' + esc(v.country || '') + '"></label><label class="field span-2"><span>Bio</span><textarea class="textarea" name="bio" rows="3">' + esc(v.bio || '') + '</textarea></label></div><button class="btn btn--dark" type="submit" style="margin-top:16px">Save profile</button><p class="form-note">Saved to this browser only. Commission rate and verification are managed by the marketplace owner.</p></form>';
        $('#vProfile').addEventListener('submit', (e) => { e.preventDefault(); const f = e.target; LV.saveVendor(vid, { name: f.elements.name.value.trim(), owner: f.elements.owner.value.trim(), city: f.elements.city.value.trim(), country: f.elements.country.value.trim(), bio: f.elements.bio.value.trim() }); LV.toast('Store profile saved'); render(); });
      }
    }
    function productForm(p) {
      const blank = { id: '', name: '', category: cats(vid)[0] || 'Ready-to-wear', price: '', stock: 10, sizes: ['S', 'M', 'L'], colours: ['Black'], material: '', description: '' };
      const n = p || blank;
      LV.modal('<form class="modal__pad" id="vProdForm"><span class="eyebrow">' + (p ? 'Edit product' : 'New product') + '</span><h2 class="display" style="font-size:clamp(26px,3vw,38px);margin:8px 0 18px">' + (p ? esc(p.name) : 'Add a product') + '</h2><div class="form-grid"><label class="field span-2"><span>Product name</span><input class="input" name="name" value="' + esc(n.name) + '" required></label><label class="field"><span>Category</span><input class="input" name="category" value="' + esc(n.category) + '" required></label><label class="field"><span>Price (₦)</span><input class="input" name="price" type="number" min="1000" step="500" value="' + esc(n.price) + '" required></label><label class="field"><span>Stock</span><input class="input" name="stock" type="number" min="0" value="' + n.stock + '" required></label><label class="field"><span>Material</span><input class="input" name="material" value="' + esc(n.material || '') + '"></label><label class="field span-2"><span>Sizes (comma separated)</span><input class="input" name="sizes" value="' + esc((n.sizes || []).join(', ')) + '"></label><label class="field span-2"><span>Colours (comma separated)</span><input class="input" name="colours" value="' + esc((n.colours || []).join(', ')) + '"></label><label class="field span-2"><span>Description</span><textarea class="textarea" name="description" rows="3">' + esc(n.description || '') + '</textarea></label></div><p class="form-note" style="margin-top:10px">Product photos come from the demo catalogue; a new product uses the department image until a photo is uploaded.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn btn--gold" type="submit">' + (p ? 'Save changes' : 'Create product') + '</button><button class="btn btn--outline" type="button" data-action="modal-close">Cancel</button></div></form>', 'modal__dialog--lg');
      $('#vProdForm').addEventListener('submit', (e) => {
        e.preventDefault(); const f = e.target, price = Math.max(1000, +f.elements.price.value || 0), v = V();
        const base = p ? Object.assign({}, p) : { id: 'vp' + Date.now().toString(36), dept: own()[0] ? own()[0].dept : 'women', vendorId: vid, vendor: v.name, official: false, tags: [], discount: 0, rating: 5, reviewsCount: 0, flags: { isNew: true }, createdAt: new Date().toISOString().slice(0, 10), oldPrice: 0, images: own()[0] ? own()[0].images.slice(0, 1) : ['images/products/w01.jpg'] };
        const next = Object.assign(base, { name: f.elements.name.value.trim(), category: f.elements.category.value.trim(), price, oldPrice: p && price < p.price ? p.price : (p ? p.oldPrice : 0), discount: p && price < p.price ? Math.round((1 - price / p.price) * 100) : (p ? p.discount : 0), stock: Math.max(0, +f.elements.stock.value || 0), material: f.elements.material.value.trim(), sizes: f.elements.sizes.value.split(',').map((s) => s.trim()).filter(Boolean).concat([]), colours: f.elements.colours.value.split(',').map((s) => s.trim()).filter(Boolean), description: f.elements.description.value.trim() });
        if (!next.sizes.length) next.sizes = ['One Size']; if (!next.colours.length) next.colours = ['Black'];
        LV.saveVendorProduct(next); LV.setStock(next.id, next.stock);
        LV.closeModal(); LV.toast(p ? 'Product updated' : 'Product created'); render();
      });
    }
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="dash-toggle"]')) { LV.openDrawer('.dash__side'); return; }
      const tb = e.target.closest('[data-vtab]'); if (tb) { tab = tb.dataset.vtab; LV.closeAll(); render(); return; }
      const ed = e.target.closest('[data-vedit]'); if (ed) { productForm(own().find((p) => p.id === ed.dataset.vedit)); return; }
      const tg = e.target.closest('[data-vtoggle]'); if (tg) { const p = own().find((x) => x.id === tg.dataset.vtoggle); LV.setStock(p.id, p.inStock ? 0 : Math.max(1, p.stock || 1)); LV.toast(p.inStock ? 'Product hidden' : 'Product live'); render(); return; }
      const rs = e.target.closest('[data-vrestock]'); if (rs) { const p = own().find((x) => x.id === rs.dataset.vrestock); LV.setStock(p.id, p.stock + 10); LV.toast('Stock updated'); render(); return; }
      const ac = e.target.closest('[data-vaction]'); if (ac && ac.dataset.vaction === 'new') productForm(null);
    });
    document.addEventListener('change', (e) => {
      if (e.target.dataset.vstatus) { LV.orders.setStatus(e.target.dataset.vstatus, e.target.value); LV.toast('Order status updated'); render(); }
      else if (e.target.dataset.vstock) { LV.setStock(e.target.dataset.vstock, e.target.value); LV.toast('Stock saved'); }
    });
    render();
  }

  if (page === 'designers') initDesigners(); else if (page === 'vendors') initVendors(); else if (page === 'vendor-dashboard') initVendorDash();
})();
