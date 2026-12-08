/* ==========================================================================
   LUXE VOGUE — product.js  (Product detail page)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent, C = LV.config;
  const id = new URLSearchParams(location.search).get('id');
  const p = id ? LV.findProduct(id) : null;
  const root = $('#pdp');
  const stars = (n) => '<span class="stars" aria-label="' + n + ' out of 5">' + Array(Math.round(n) + 1).join(icon('star')) + '</span>';
  const hex = (name) => { const s = (p.swatches || []).find((x) => x.name === name); return s ? s.hex : '#d9d2c5'; };

  if (!p) {
    root.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><h3>We could not find that piece</h3><p>It may have been removed from this demonstration catalogue. Explore the edit to find something similar.</p><a class="btn btn--dark" href="women.html">Explore the Edit</a></div>';
    return;
  }
  document.title = p.name + ' | LUXE VOGUE';
  LV.recent.add(p.id);
  const isJ = p.dept === 'jewellery', isW = !!p.isWedding;
  const DEPT_PAGE = { women: ['women.html', "Women's Fashion"], men: ['men.html', "Men's Fashion"], shoes: ['shoes.html', 'Shoes & Sneakers'], bags: ['bags.html', 'Handbags & Bags'], accessories: ['accessories.html', 'Belts & Accessories'], jewellery: ['jewellery.html', 'Jewellery & Watches'] };
  const dp = isW ? (p.id.indexOf('wtrad') > -1 || p.id.indexOf('wwhite') > -1 ? ['wedding-women.html', 'Wedding Dresses'] : ['wedding-men.html', 'Groom Outfits']) : (DEPT_PAGE[p.dept] || ['index.html', 'Shop']);
  const cr = $('#crumbDept'), cn = $('#crumbName'); if (cr) { cr.href = dp[0]; cr.textContent = dp[1]; } if (cn) cn.textContent = p.name;
  const sel = { size: p.sizes[0], colour: p.colours[0], qty: 1, view: 0 };
  const custom = () => LV.store.get('reviews_' + p.id, []);
  const allReviews = () => custom().concat(p.reviews || []);

  /* ---------- Main render ---------- */
  const thumbs = ['Full view', 'Upper detail', 'Lower detail'];
  const viewStyle = (i) => i === 0 ? '' : ' style="transform:scale(1.5);transform-origin:50% ' + (i === 1 ? '14%' : '86%') + '"';
  function render() {
    const badge = (p.discount ? '<span class="badge badge--sale">-' + p.discount + '%</span>' : '') + (p.flags.isNew ? '<span class="badge badge--gold">New</span>' : '') + (p.flags.bestSeller ? '<span class="badge">Best seller</span>' : '') + (!p.inStock ? '<span class="badge badge--out">Sold out</span>' : '');
    const jew = isJ ? '<div class="pc-badges" style="position:static;flex-direction:row;flex-wrap:wrap;margin:4px 0 2px">' + p.materials.map((m) => '<span class="badge badge--light">' + esc(m) + '</span>').join('') + '<span class="badge badge--auth">' + icon('shield') + '100% Authentic</span></div>' : '';
    root.innerHTML =
      '<div class="gallery"><div class="gallery__thumbs" role="tablist" aria-label="Image views">' + thumbs.map((t, i) => '<button class="gallery__thumb' + (i === 0 ? ' is-active' : '') + '" data-view="' + i + '" aria-label="' + t + '"><img src="' + esc(LV.asset(p.images[0])) + '" alt=""' + viewStyle(i) + '></button>').join('') + '</div>' +
      '<div class="gallery__main" data-view="0"><img id="mainImg" src="' + esc(LV.asset(p.images[0])) + '" alt="' + esc(p.name) + '" fetchpriority="high"><div class="pc-badges">' + badge + '</div></div></div>' +
      '<div class="pdp__info">' +
        '<a class="pdp__vendor" href="vendors.html?store=' + esc(p.vendorId) + '">' + icon('store') + esc(p.official ? 'LUXE VOGUE Official Store' : p.vendor) + '</a>' + (isW ? '' : '<span class="verified" style="margin-left:10px">' + icon('check') + 'Verified</span>') +
        '<h1 class="pdp__title">' + esc(p.name) + '</h1>' +
        '<div class="pdp__rating">' + stars(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><a href="#reviews" data-tab-jump="reviews">' + allReviews().length + ' reviews</a></div>' +
        '<p class="pdp__price">' + LV.price(p.price) + (p.oldPrice ? '<s>' + LV.price(p.oldPrice) + '</s><span class="pdp__save">Save ' + LV.money(p.oldPrice - p.price) + '</span>' : '') + '</p>' + jew +
        '<p class="pdp__desc">' + esc(p.description) + '</p>' +
        (isW ? '<div class="notice notice--gold" style="margin-bottom:20px">' + icon('spark') + '<span><b>Illustrative design.</b> Concept piece by ' + esc(p.designer) + ' — not a verified designer product. Photography is illustrative.</span></div>' : '') +
        '<div class="pdp__label"><span>Colour: <b id="colourName" style="color:var(--black)">' + esc(sel.colour) + '</b></span></div><div class="opt-row" id="colourOpts">' + p.colours.map((c) => isW ? '<button class="opt' + (c === sel.colour ? ' is-active' : '') + '" data-colour="' + esc(c) + '">' + esc(c) + '</button>' : '<button class="swatch' + (c === sel.colour ? ' is-active' : '') + '" data-colour="' + esc(c) + '" aria-label="' + esc(c) + '" title="' + esc(c) + '"><i style="background:' + hex(c) + '"></i></button>').join('') + '</div>' +
        '<div class="pdp__label"><span>' + (isJ ? 'Size / length' : 'Size') + ': <b id="sizeName" style="color:var(--black)">' + esc(sel.size) + '</b></span>' + (isW ? '' : '<button data-action="size-guide">Size guide</button>') + '</div><div class="opt-row" id="sizeOpts">' + p.sizes.map((s) => '<button class="opt' + (s === sel.size ? ' is-active' : '') + '" data-size="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' +
        '<div class="pdp__buy"><div class="qty"><button data-action="qty" data-delta="-1" aria-label="Decrease quantity">' + icon('minus') + '</button><input id="qtyInput" type="text" value="1" readonly aria-label="Quantity"><button data-action="qty" data-delta="1" aria-label="Increase quantity">' + icon('plus') + '</button></div>' +
        '<button class="btn btn--dark" data-action="pdp-add"' + (p.inStock ? '' : ' disabled') + '>' + icon('bag') + (p.inStock ? 'Add to Cart' : 'Sold Out') + '</button>' +
        '<button class="icon-btn" data-action="wish" data-id="' + esc(p.id) + '" aria-label="Save to wishlist" style="border:1px solid var(--line-2);width:50px;height:50px">' + icon('heart') + '</button></div>' +
        '<div class="pdp__actions"><button class="btn btn--outline btn--sm" data-action="compare" data-id="' + esc(p.id) + '">' + icon('compare') + 'Compare</button><button class="btn btn--outline btn--sm" data-action="pdp-buy">Buy now</button><button class="btn btn--outline btn--sm" data-action="open-ai">' + icon('spark') + 'Style this with LUXE AI</button></div>' +
        '<p class="qv__stock" style="margin-bottom:14px"><b style="color:' + (p.inStock ? 'var(--success)' : 'var(--danger)') + '">' + (p.inStock ? (p.lowStock ? 'Only ' + p.stock + ' left in stock' : 'In stock') : 'Sold out') + '</b> · ' + esc(p.shipping || C.shipping) + '</p>' +
        '<div class="pdp__perks"><div>' + icon('shield') + '<span><b>100% Authentic</b>' + (isJ ? ' — purity, weight and certificate details are listed below.' : ' — curated by LUXE VOGUE or a verified independent vendor.') + '</span></div><div>' + icon('truck') + '<span><b>Free delivery in Port Harcourt</b> on orders over ' + LV.money(C.freeDeliveryThreshold) + '.</span></div><div>' + icon('whatsapp') + '<span><b>Need advice?</b> <a href="https://wa.me/' + C.whatsappDigits + '?text=' + q('Hello LUXE VOGUE, I am interested in ' + p.name) + '" target="_blank" rel="noopener" style="text-decoration:underline">Ask the concierge on WhatsApp</a>.</span></div></div>' +
      '</div>';
    LV.syncWishButtons();
  }

  /* ---------- Tabs ---------- */
  const spec = (rows) => '<table class="spec-table">' + rows.filter(Boolean).map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('') + '</table>';
  function care() {
    const m = (p.material || '').toLowerCase(); const tips = [];
    if (/leather/.test(m)) tips.push('Wipe with a soft dry cloth after wear; condition every 3–6 months and store in the dust bag provided.', 'Keep away from direct heat and prolonged moisture.');
    if (/silk|satin/.test(m)) tips.push('Dry clean recommended. Steam on the reverse to remove creases; never iron directly.', 'Store on a padded hanger away from direct sunlight.');
    if (/gold|diamond|pearl|platinum|silver|emerald|ruby|sapphire|zirconia|moissanite|titanium|steel/.test(m)) tips.push('Remove before swimming, showering or applying perfume. Wipe with a lint-free cloth after wear.', 'Store each piece separately to avoid scratches; have clasps and settings checked annually.');
    if (/wool|cashmere|linen|cotton|denim|crepe|velvet|lace|ankara|brocade|aso-oke|adire|tulle|mesh|sequin/.test(m)) tips.push('Follow the care label. Air between wears and steam rather than press.', 'Store knitwear folded; hang tailored pieces on wide hangers.');
    if (!tips.length) tips.push('Follow the care label supplied with the piece. Air between wears and store away from direct sunlight.');
    return '<ul class="policy" style="display:grid;gap:8px;max-width:720px">' + tips.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>';
  }
  function renderTabs() {
    const rows = [
      ['Category', esc(p.category)], ['Vendor', '<a href="vendors.html?store=' + esc(p.vendorId) + '" style="text-decoration:underline">' + esc(p.official ? 'LUXE VOGUE Official Store' : p.vendor) + '</a>'],
      isJ ? ['Type', esc(p.type)] : null, isJ ? ['For', esc(p.gender === 'her' ? 'Her' : p.gender === 'him' ? 'Him' : 'Unisex')] : null,
      ['Material', esc(p.material)], isJ ? ['Purity', esc(p.purity)] : null, isJ ? ['Weight', esc(p.weight)] : null, isJ ? ['Certificate', esc(p.certificate)] : null, isJ ? ['Authenticity', '100% Authentic — ' + esc(p.certificate)] : null,
      isW ? ['Country', esc(p.country)] : null, isW ? ['Designer', esc(p.designer)] : null,
      ['Available sizes', esc(isJ && p.sizeLabel ? p.sizeLabel : p.sizes.join(', '))], ['Colours', esc(p.colours.join(', '))],
      ['Availability', p.inStock ? (p.lowStock ? 'Low stock — ' + p.stock + ' left' : 'In stock (' + p.stock + ')') : 'Sold out'], ['Rating', p.rating.toFixed(1) + ' / 5 from ' + p.reviewsCount + ' ratings']
    ];
    $('#tab-details').innerHTML = spec(rows) + '<p class="form-note" style="margin-top:16px">Catalogue items, prices and specifications are illustrative mock data for this demonstration storefront.</p>';
    $('#tab-care').innerHTML = '<h3 style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;margin-bottom:14px">Care for ' + esc(p.material) + '</h3>' + care();
    $('#tab-shipping').innerHTML = '<div class="policy" style="max-width:760px"><h3>Delivery</h3><p>' + esc(p.shipping || C.shipping) + '. Free delivery in Port Harcourt on orders over ' + LV.money(C.freeDeliveryThreshold) + '; standard nationwide delivery is ' + LV.money(7500) + '.</p><h3>Returns</h3><p>Eligible pieces may be returned or exchanged within 14 days of delivery, unworn, with original tags and packaging. Made-to-measure bridal and groom pieces are final sale unless faulty.</p><p class="form-note">Demonstration storefront — no real orders or deliveries are processed.</p></div>';
    renderReviews();
  }
  function renderReviews() {
    const list = allReviews();
    $('#tab-reviews').innerHTML = '<div class="reviews-list">' + list.map((r) => '<article class="review"><div class="review__head"><span><b>' + esc(r.name) + '</b> · ' + esc(r.city || '') + '</span><span>' + stars(r.rating) + ' · ' + esc(r.date || 'Recently') + '</span></div><p>' + esc(r.text) + '</p></article>').join('') + '</div>' +
      '<form class="form-card" id="reviewForm" style="margin-top:26px;max-width:820px"><h3>Write a review</h3><div class="form-grid"><label class="field"><span>Your name</span><input class="input" name="name" required placeholder="e.g. Amaka O."></label><label class="field"><span>City</span><input class="input" name="city" placeholder="e.g. Port Harcourt"></label><label class="field"><span>Rating</span><select class="select" name="rating"><option value="5">5 — Excellent</option><option value="4">4 — Very good</option><option value="3">3 — Good</option><option value="2">2 — Fair</option><option value="1">1 — Poor</option></select></label><label class="field span-2"><span>Your review</span><textarea class="textarea" name="text" required placeholder="How does it fit, feel and wear?"></textarea></label></div><p class="form-note" style="margin:10px 0 14px">Demo reviews are saved in this browser only.</p><button class="btn btn--dark" type="submit">Publish review</button></form>';
    $('#reviewForm').addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, d = { name: f.elements.name.value.trim(), city: f.elements.city.value.trim() || 'Nigeria', rating: +f.elements.rating.value, text: f.elements.text.value.trim(), date: 'Just now' };
      if (!d.name || !d.text) { LV.toast('Please add your name and review', 'error'); return; }
      const list2 = custom(); list2.unshift(d); LV.store.set('reviews_' + p.id, list2); LV.toast('Thank you — your review has been added'); renderReviews();
    });
  }

  /* ---------- Recommendations ---------- */
  const P = LV.getAllProducts();
  const top = (list, n) => list.slice().sort((a, b) => (b.rating - a.rating) || (a.price - b.price)).slice(0, n);
  let comp = [];
  if (isW) comp = LV.wedding.generate(p.id.split('-')[1].toUpperCase(), p.id.split('-')[2] === 'wtrad' ? 'wTrad' : p.id.split('-')[2] === 'wwhite' ? 'wWhite' : p.id.split('-')[2] === 'mtrad' ? 'mTrad' : 'mGroom').filter((l) => l.id !== p.id).slice(0, 4).map((l) => LV.findProduct(l.id));
  else if (p.dept === 'women') comp = top(P.filter((x) => x.dept === 'shoes' && x.id !== 's12'), 2).concat(top(P.filter((x) => x.dept === 'bags'), 1), top(P.filter((x) => x.dept === 'jewellery' && x.gender !== 'him'), 1));
  else if (p.dept === 'men') comp = top(P.filter((x) => x.dept === 'shoes' && /Formal|Sneakers/.test(x.category)), 2).concat(top(P.filter((x) => x.dept === 'accessories' && /Belts|Ties/.test(x.category)), 1), top(P.filter((x) => x.dept === 'jewellery' && x.gender !== 'her'), 1));
  else if (p.dept === 'shoes') comp = top(P.filter((x) => x.dept === (p.category === 'Formal Shoes' ? 'men' : 'women')), 2).concat(top(P.filter((x) => x.dept === 'bags'), 1), top(P.filter((x) => x.dept === 'accessories'), 1));
  else if (p.dept === 'bags') comp = top(P.filter((x) => x.dept === 'women'), 2).concat(top(P.filter((x) => x.dept === 'shoes'), 1), top(P.filter((x) => x.dept === 'jewellery'), 1));
  else if (p.dept === 'jewellery') comp = top(P.filter((x) => x.dept === 'women'), 1).concat(top(P.filter((x) => x.dept === 'men'), 1), top(P.filter((x) => x.dept === 'shoes'), 1), top(P.filter((x) => x.dept === 'bags'), 1));
  else comp = top(P.filter((x) => x.dept === 'women'), 1).concat(top(P.filter((x) => x.dept === 'men'), 1), top(P.filter((x) => x.dept === 'shoes'), 1), top(P.filter((x) => x.dept === 'bags'), 1));
  $('#compGrid').innerHTML = comp.map((x) => LV.card(x, { compact: true })).join('');
  const similar = isW ? [] : top(P.filter((x) => x.id !== p.id && (isJ ? x.type === p.type : x.category === p.category)), 4);
  $('#simSection').hidden = !similar.length; $('#simGrid').innerHTML = similar.map((x) => LV.card(x)).join('');
  const recent = LV.recent.ids().filter((x) => x !== p.id).map(LV.findProduct).filter(Boolean).slice(0, 4);
  $('#recentSection').hidden = !recent.length; $('#recentGrid').innerHTML = recent.map((x) => LV.card(x, { compact: true })).join('');

  /* ---------- Size guide ---------- */
  function sizeGuide() {
    const d = p.dept; let t = '';
    if (d === 'women' || d === 'men') {
      const rows = d === 'women' ? [['XS', '80–84', '62–66', '88–92'], ['S', '84–88', '66–70', '92–96'], ['M', '88–94', '70–76', '96–102'], ['L', '94–100', '76–82', '102–108'], ['XL', '100–106', '82–88', '108–114'], ['XXL', '106–112', '88–94', '114–120']] : [['S', '92–96', '78–82', '98–102'], ['M', '96–100', '82–86', '102–106'], ['L', '100–104', '86–90', '106–110'], ['XL', '104–110', '90–96', '110–116'], ['XXL', '110–116', '96–102', '116–122']];
      t = '<table class="table"><thead><tr><th>Size</th><th>Chest (cm)</th><th>Waist (cm)</th><th>' + (d === 'women' ? 'Hips' : 'Seat') + ' (cm)</th></tr></thead><tbody>' + rows.map((r) => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</tbody></table>';
    } else if (d === 'shoes') {
      t = '<table class="table"><thead><tr><th>EU</th><th>Foot length (cm)</th></tr></thead><tbody>' + [['36', '22.8'], ['37', '23.5'], ['38', '24.1'], ['39', '24.8'], ['40', '25.4'], ['41', '26.0'], ['42', '26.7'], ['43', '27.3'], ['44', '28.0'], ['45', '28.6']].map((r) => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</tbody></table>';
    } else {
      t = '<p>Available sizes for this piece: <b>' + esc(isJ && p.sizeLabel ? p.sizeLabel : p.sizes.join(', ')) + '</b>.</p><p>Necklaces and chains are listed by length in centimetres; bracelets and bangles by wrist circumference; rings by EU size.</p>';
    }
    LV.modal('<div class="modal__pad policy"><span class="eyebrow">LUXE VOGUE</span><h2 class="display" style="font-size:clamp(26px,3vw,38px);margin:10px 0 18px">Size Guide</h2><div class="table-wrap">' + t + '</div><p class="form-note" style="margin-top:14px">Measurements are illustrative guidance for this demonstration catalogue. Between sizes? Our concierge can advise on fit.</p></div>', 'modal__dialog--sm');
  }

  /* ---------- Events ---------- */
  root.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]'); if (v) { sel.view = +v.dataset.view; $('.gallery__main').dataset.view = sel.view; $$('.gallery__thumb').forEach((b) => b.classList.toggle('is-active', b === v)); return; }
    const c = e.target.closest('[data-colour]'); if (c) { sel.colour = c.dataset.colour; $$('#colourOpts .swatch').forEach((b) => b.classList.toggle('is-active', b === c)); $('#colourName').textContent = sel.colour; return; }
    const s = e.target.closest('[data-size]'); if (s) { sel.size = s.dataset.size; $$('#sizeOpts .opt').forEach((b) => b.classList.toggle('is-active', b === s)); $('#sizeName').textContent = sel.size; return; }
    const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
    if (a === 'qty') { sel.qty = Math.min(10, Math.max(1, sel.qty + (+t.dataset.delta))); $('#qtyInput').value = sel.qty; }
    else if (a === 'pdp-add') LV.cart.add(p.id, sel.qty, sel.size, sel.colour);
    else if (a === 'pdp-buy') { if (LV.cart.add(p.id, sel.qty, sel.size, sel.colour)) location.href = 'checkout.html'; }
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (t && t.dataset.action === 'size-guide') sizeGuide();
    const j = e.target.closest('[data-tab-jump]'); if (j) { e.preventDefault(); activate(j.dataset.tabJump); document.getElementById('pdpTabs').scrollIntoView({ behavior: 'smooth' }); }
    const b = e.target.closest('[data-tab]'); if (b) activate(b.dataset.tab);
  });
  function activate(k) { $$('#pdpTabs .tab').forEach((x) => { x.classList.toggle('is-active', x.dataset.tab === k); x.setAttribute('aria-selected', String(x.dataset.tab === k)); }); $$('#pdpTabs .tab-panel').forEach((x) => x.classList.toggle('is-active', x.id === 'tab-' + k)); }

  render(); renderTabs(); LV.syncWishButtons(); LV.reveal();
})();
