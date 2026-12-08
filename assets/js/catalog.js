/* ==========================================================================
   LUXE VOGUE — catalog.js
   Department pages (women, men, shoes, bags, accessories) and jewellery.
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent;
  const dept = document.body.dataset.dept; if (!dept) return;
  const isJ = dept === 'jewellery';
  const all = LV.getAllProducts().filter((p) => p.dept === dept);
  const D = LV.departments[dept];
  const params = new URLSearchParams(location.search);
  const S = { cats: new Set(), tags: new Set(), types: new Set(), mats: new Set(), vendors: new Set(), tab: params.get('tab') || 'all', min: params.get('min') || '', max: params.get('max') || '', instock: false, sale: false, official: false, rating: false, sort: params.get('sort') || 'featured', flag: params.get('flag') || '', page: 1, per: 12 };
  (params.get('cat') || '').split(',').filter(Boolean).forEach((v) => S.cats.add(v));
  (params.get('tag') || '').split(',').filter(Boolean).forEach((v) => S.tags.add(v));
  (params.get('type') || '').split(',').filter(Boolean).forEach((v) => S.types.add(v));
  (params.get('material') || '').split(',').filter(Boolean).forEach((v) => S.mats.add(v));
  (params.get('vendor') || '').split(',').filter(Boolean).forEach((v) => S.vendors.add(v));
  ['sale', 'official', 'instock', 'rating'].forEach((k) => { if (params.get(k) === '1') S[k] = true; });

  const count = (list, fn) => list.filter(fn).length;
  const rank = (p) => (p.flags.bestSeller ? 4 : 0) + (p.flags.trending ? 3 : 0) + (p.flags.isNew ? 2 : 0) + (p.rating || 0) + (p.official ? 0.5 : 0);
  const SORTS = [['featured', 'Featured'], ['newest', 'Newest arrivals'], ['price-asc', isJ ? 'Price: cheap to luxury' : 'Price: low to high'], ['price-desc', isJ ? 'Price: luxury to cheap' : 'Price: high to low'], ['rating', 'Top rated'], ['bestseller', 'Best selling']];
  const TABS = [['all', 'All Pieces', 'Everything in the vault'], ['her', 'For Her', 'Necklaces, earrings, rings'], ['him', 'For Him', 'Watches, chains, cufflinks'], ['unisex', 'Unisex', 'Chains, bands, bracelets']];

  /* ---------- Filtering ---------- */
  function filtered() {
    let l = all.slice();
    if (isJ && S.tab !== 'all') l = l.filter((p) => p.gender === S.tab);
    if (S.cats.size) l = l.filter((p) => S.cats.has(p.category));
    if (S.tags.size) l = l.filter((p) => p.tags.some((t) => S.tags.has(t)));
    if (S.types.size) l = l.filter((p) => S.types.has(p.type));
    if (S.mats.size) l = l.filter((p) => (p.materials || []).some((m) => S.mats.has(m)));
    if (S.vendors.size) l = l.filter((p) => S.vendors.has(p.vendorId));
    if (S.official) l = l.filter((p) => p.official);
    if (S.instock) l = l.filter((p) => p.inStock);
    if (S.sale) l = l.filter((p) => p.discount > 0);
    if (S.rating) l = l.filter((p) => p.rating >= 4.8);
    if (S.flag === 'bestseller') l = l.filter((p) => p.flags.bestSeller);
    if (S.flag === 'trending') l = l.filter((p) => p.flags.trending);
    if (S.flag === 'newest') l = l.filter((p) => p.flags.isNew);
    if (S.min !== '') l = l.filter((p) => p.price >= +S.min);
    if (S.max !== '') l = l.filter((p) => p.price <= +S.max);
    const s = S.sort;
    l.sort((a, b) => s === 'price-asc' ? a.price - b.price : s === 'price-desc' ? b.price - a.price : s === 'newest' ? b.createdAt - a.createdAt : s === 'rating' ? b.rating - a.rating || b.reviewsCount - a.reviewsCount : s === 'bestseller' ? (b.flags.bestSeller - a.flags.bestSeller) || b.reviewsCount - a.reviewsCount : rank(b) - rank(a));
    return l;
  }

  /* ---------- Filter sidebar ---------- */
  const group = (title, body, closed) => '<div class="filter-group' + (closed ? ' is-closed' : '') + '"><button class="filter-group__title" data-action="fg-toggle" aria-expanded="' + (!closed) + '">' + esc(title) + icon('chev') + '</button><div class="filter-group__body">' + body + '</div></div>';
  const chk = (f, val, label, n, on) => '<label class="checkbox"><input type="checkbox" data-f="' + f + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span>' + esc(label) + (n != null ? ' <span class="muted">(' + n + ')</span>' : '') + '</span></label>';
  const uniq = (arr) => Array.from(new Set(arr));
  function renderFilters() {
    const base = isJ && S.tab !== 'all' ? all.filter((p) => p.gender === S.tab) : all;
    let h = '<div class="filters__head"><strong>Filters</strong><span style="display:flex;gap:12px;align-items:center"><button class="link-arrow" data-action="reset-filters" style="font-size:10px">Reset</button><button class="drawer__close" data-action="close-drawers" aria-label="Close filters" style="display:grid">' + icon('close') + '</button></span></div>';
    if (isJ) {
      h += group('Type', uniq(base.map((p) => p.type)).sort().map((t) => chk('types', t, t + 's', count(base, (p) => p.type === t), S.types.has(t))).join(''));
      h += group('Material', uniq([].concat.apply([], base.map((p) => p.materials || []))).sort().map((m) => chk('mats', m, m, count(base, (p) => (p.materials || []).indexOf(m) > -1), S.mats.has(m))).join(''));
    } else {
      h += group('Category', D.categories.map((c) => chk('cats', c, c, count(all, (p) => p.category === c), S.cats.has(c))).join(''));
      h += group(dept === 'women' ? 'Dress Filters' : 'Highlights', D.tags.map((t) => chk('tags', t, t, count(all, (p) => p.tags.indexOf(t.toLowerCase()) > -1), S.tags.has(t))).join(''));
    }
    h += group('Price', '<div class="price-inputs"><input class="input" type="number" id="fMin" placeholder="Min ₦" min="0" step="1000" value="' + esc(S.min) + '" aria-label="Minimum price"><input class="input" type="number" id="fMax" placeholder="Max ₦" min="0" step="1000" value="' + esc(S.max) + '" aria-label="Maximum price"></div>' +
      '<div class="chip-row" style="flex-wrap:wrap;margin-top:10px">' + [['', '75000', 'Under ₦75k'], ['75000', '150000', '₦75k – ₦150k'], ['150000', '300000', '₦150k – ₦300k'], ['300000', '', '₦300k+']].map((r) => '<button class="chip chip--dark" data-action="price-preset" data-min="' + r[0] + '" data-max="' + r[1] + '">' + r[2] + '</button>').join('') + '</div>');
    h += group('Vendor', chk('official', '1', 'Official Store only', count(all, (p) => p.official), S.official) + uniq(all.map((p) => p.vendorId)).map((id) => { const v = LV.vendorById(id); return v ? chk('vendors', id, v.name, count(all, (p) => p.vendorId === id), S.vendors.has(id)) : ''; }).join(''));
    h += group('Availability', chk('instock', '1', 'In stock only', count(all, (p) => p.inStock), S.instock) + chk('sale', '1', 'On sale', count(all, (p) => p.discount > 0), S.sale) + chk('rating', '1', 'Rated 4.8 and above', count(all, (p) => p.rating >= 4.8), S.rating), true);
    $('#filters').innerHTML = h;
  }

  /* ---------- Active filter chips ---------- */
  function renderActive() {
    const out = [];
    S.cats.forEach((v) => out.push(['cats', v, v])); S.tags.forEach((v) => out.push(['tags', v, v])); S.types.forEach((v) => out.push(['types', v, v + 's'])); S.mats.forEach((v) => out.push(['mats', v, v])); S.vendors.forEach((v) => { const ven = LV.vendorById(v); out.push(['vendors', v, ven ? ven.name : v]); });
    if (S.official) out.push(['official', '1', 'Official Store']); if (S.instock) out.push(['instock', '1', 'In stock']); if (S.sale) out.push(['sale', '1', 'On sale']); if (S.rating) out.push(['rating', '1', '4.8+']);
    if (S.min !== '' || S.max !== '') out.push(['price', '', (S.min !== '' ? LV.money(S.min) : '₦0') + ' – ' + (S.max !== '' ? LV.money(S.max) : 'any')]);
    if (S.flag) out.push(['flag', S.flag, { bestseller: 'Best sellers', trending: 'Trending', newest: 'New arrivals' }[S.flag]]);
    $('#activeFilters').innerHTML = out.map((o) => '<span class="chip chip--dark">' + esc(o[2]) + '<button data-action="remove-filter" data-k="' + o[0] + '" data-v="' + esc(o[1]) + '" aria-label="Remove filter">' + icon('close') + '</button></span>').join('') + (out.length > 1 ? '<button class="chip chip--dark" data-action="reset-filters">Clear all</button>' : '');
  }

  /* ---------- Grid ---------- */
  function render() {
    const list = filtered(), shown = list.slice(0, S.page * S.per);
    $('#resultCount').innerHTML = list.length ? 'Showing <b>' + shown.length + '</b> of <b>' + list.length + '</b> pieces' : 'No pieces match these filters';
    $('#grid').innerHTML = shown.length ? shown.map((p) => LV.card(p)).join('') : '<div class="empty-state" style="grid-column:1/-1"><h3>Nothing matches</h3><p>Try removing a filter or widening the price range — every piece shown is from the live catalogue.</p><button class="btn btn--dark" data-action="reset-filters">Reset filters</button></div>';
    $('#loadMore').innerHTML = list.length > shown.length ? '<button class="btn btn--outline" data-action="load-more">Load more pieces (' + (list.length - shown.length) + ' remaining)</button>' : '';
    renderActive(); LV.syncWishButtons();
    const p = new URLSearchParams();
    if (S.cats.size) p.set('cat', Array.from(S.cats).join(',')); if (S.tags.size) p.set('tag', Array.from(S.tags).join(',')); if (S.types.size) p.set('type', Array.from(S.types).join(',')); if (S.mats.size) p.set('material', Array.from(S.mats).join(',')); if (S.vendors.size) p.set('vendor', Array.from(S.vendors).join(','));
    if (isJ && S.tab !== 'all') p.set('tab', S.tab); if (S.sort !== 'featured') p.set('sort', S.sort); if (S.flag) p.set('flag', S.flag); if (S.min !== '') p.set('min', S.min); if (S.max !== '') p.set('max', S.max); if (S.sale) p.set('sale', '1'); if (S.official) p.set('official', '1'); if (S.instock) p.set('instock', '1'); if (S.rating) p.set('rating', '1');
    try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p.toString() : '')); } catch (e) { /* file:// */ }
  }

  /* ---------- Category chips / gender tabs / sort ---------- */
  if (!isJ) {
    const chips = ['All'].concat(D.categories);
    $('#catChips').innerHTML = chips.map((c) => '<button class="chip chip--light' + ((c === 'All' && !S.cats.size) || S.cats.has(c) ? ' is-active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
    $('#catChips').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; S.cats.clear(); if (b.dataset.cat !== 'All') S.cats.add(b.dataset.cat); S.page = 1; $$('#catChips .chip').forEach((c) => c.classList.toggle('is-active', c === b)); render(); });
  } else {
    const drawTabs = () => { $('#genderTabs').innerHTML = TABS.map((t) => '<button class="gender-tab' + (S.tab === t[0] ? ' is-active' : '') + '" data-tab="' + t[0] + '"><strong>' + t[1] + '</strong><span>' + t[2] + ' · ' + (t[0] === 'all' ? all.length : count(all, (p) => p.gender === t[0])) + ' pieces</span></button>').join(''); };
    drawTabs();
    $('#genderTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (!b) return; S.tab = b.dataset.tab; S.types.clear(); S.mats.clear(); S.page = 1; drawTabs(); renderFilters(); render(); });
  }
  $('#sortSelect').innerHTML = SORTS.map((s) => '<option value="' + s[0] + '"' + (S.sort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('');
  $('#sortSelect').addEventListener('change', (e) => { S.sort = e.target.value; S.page = 1; render(); });

  /* ---------- Filter events ---------- */
  $('#filters').addEventListener('change', (e) => {
    const t = e.target, f = t.dataset.f;
    if (f === 'cats' || f === 'tags' || f === 'types' || f === 'mats' || f === 'vendors') { t.checked ? S[f].add(t.value) : S[f].delete(t.value); if (f === 'cats' && !isJ) $$('#catChips .chip').forEach((c) => c.classList.toggle('is-active', c.dataset.cat === 'All' ? !S.cats.size : S.cats.has(c.dataset.cat))); }
    else if (f === 'official' || f === 'instock' || f === 'sale' || f === 'rating') S[f] = t.checked;
    else if (t.id === 'fMin') S.min = t.value.trim(); else if (t.id === 'fMax') S.max = t.value.trim();
    S.page = 1; render();
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
    if (a === 'fg-toggle') { const g = t.closest('.filter-group'); g.classList.toggle('is-closed'); t.setAttribute('aria-expanded', String(!g.classList.contains('is-closed'))); }
    else if (a === 'reset-filters') { S.cats.clear(); S.tags.clear(); S.types.clear(); S.mats.clear(); S.vendors.clear(); S.min = S.max = ''; S.instock = S.sale = S.official = S.rating = false; S.flag = ''; S.page = 1; renderFilters(); if (!isJ) $$('#catChips .chip').forEach((c) => c.classList.toggle('is-active', c.dataset.cat === 'All')); render(); }
    else if (a === 'price-preset') { S.min = t.dataset.min; S.max = t.dataset.max; S.page = 1; renderFilters(); render(); }
    else if (a === 'remove-filter') { const k = t.dataset.k, v = t.dataset.v; if (k === 'price') S.min = S.max = ''; else if (k === 'flag') S.flag = ''; else if (k === 'official' || k === 'instock' || k === 'sale' || k === 'rating') S[k] = false; else S[k].delete(v); S.page = 1; renderFilters(); if (!isJ) $$('#catChips .chip').forEach((c) => c.classList.toggle('is-active', c.dataset.cat === 'All' ? !S.cats.size : S.cats.has(c.dataset.cat))); render(); }
    else if (a === 'load-more') { S.page++; render(); }
    else if (a === 'open-filters') LV.openDrawer('#filters');
  });

  /* ---------- Recently viewed ---------- */
  const recent = LV.recent.ids().map(LV.findProduct).filter(Boolean).slice(0, 4);
  if (recent.length) { $('#recentSection').hidden = false; $('#recentGrid').innerHTML = recent.map((p) => LV.card(p, { compact: true })).join(''); }

  renderFilters(); render();
})();
