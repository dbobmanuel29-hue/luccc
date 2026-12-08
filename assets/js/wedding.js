/* ==========================================================================
   LUXE VOGUE — wedding.js
   International wedding collections: Continent → Country → Category.
   All designs are illustrative concept pieces (LV.wedding).
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, q = encodeURIComponent;
  const W = LV.wedding, gender = document.body.dataset.wedding; if (!W || !gender) return;
  const CATS = gender === 'women' ? ['wTrad', 'wWhite'] : ['mTrad', 'mGroom'];
  const params = new URLSearchParams(location.search);
  const S = { cat: CATS.indexOf(params.get('cat')) > -1 ? params.get('cat') : CATS[0], continent: params.get('continent') || 'Africa', country: params.get('country') || 'NG', type: params.get('type') || '', designer: params.get('designer') || '', colour: params.get('colour') || '', fabric: params.get('fabric') || '', min: '', max: '', sort: 'featured', page: 1, per: 12 };
  const byCode = (c) => W.countries.find((x) => x.code === c);
  if (S.country !== 'ALL' && byCode(S.country)) S.continent = byCode(S.country).continent;
  const uniq = (a) => Array.from(new Set(a)).sort();

  function scope() {
    const cs = S.country !== 'ALL' ? W.countries.filter((c) => c.code === S.country) : S.continent === 'ALL' ? W.countries : W.countries.filter((c) => c.continent === S.continent);
    let l = []; cs.forEach((c) => { l = l.concat(W.generate(c.code, S.cat)); }); return l;
  }
  function filtered(base) {
    let l = base;
    if (S.type) l = l.filter((x) => x.type === S.type);
    if (S.designer) l = l.filter((x) => x.designer === S.designer);
    if (S.colour) l = l.filter((x) => x.colour === S.colour);
    if (S.fabric) l = l.filter((x) => x.fabric === S.fabric);
    if (S.min !== '') l = l.filter((x) => x.price >= +S.min);
    if (S.max !== '') l = l.filter((x) => x.price <= +S.max);
    l = l.slice();
    if (S.sort === 'price-asc') l.sort((a, b) => a.price - b.price); else if (S.sort === 'price-desc') l.sort((a, b) => b.price - a.price); else if (S.sort === 'name') l.sort((a, b) => a.name.localeCompare(b.name)); else l.sort((a, b) => b.rating - a.rating || a.price - b.price);
    return l;
  }

  /* ---------- Card ---------- */
  function card(l) {
    const href = 'product.html?id=' + q(l.id);
    return '<article class="wcard" data-id="' + esc(l.id) + '"><div class="pc-media"><a class="pc-media__link" href="' + href + '" aria-label="' + esc(l.name) + '"><img src="' + esc(l.img) + '" alt="' + esc(l.name) + '" loading="lazy"></a>' +
      '<div class="pc-badges"><span class="badge badge--gold">' + esc(l.country) + '</span><span class="illustrative">' + icon('spark') + 'Illustrative design</span></div>' +
      '<div class="pc-actions"><button class="icon-btn" data-action="wish" data-id="' + esc(l.id) + '" aria-label="Save to wishlist">' + icon('heart') + '</button><button class="icon-btn" data-action="quick" data-id="' + esc(l.id) + '" aria-label="Quick view">' + icon('eye') + '</button><button class="icon-btn" data-action="compare" data-id="' + esc(l.id) + '" aria-label="Compare">' + icon('compare') + '</button></div>' +
      '<button class="pc-add" data-action="add" data-id="' + esc(l.id) + '">Add to Cart</button></div>' +
      '<div class="wcard__body"><p class="wcard__country">' + esc(l.continent) + ' · ' + esc(W.categories[l.cat].short) + '</p><h3 class="wcard__name"><a href="' + href + '">' + esc(l.name) + '</a></h3>' +
      '<dl class="wcard__specs"><dt>Type</dt><dd>' + esc(l.type) + '</dd><dt>Colour</dt><dd>' + esc(l.colour) + '</dd><dt>Fabric</dt><dd>' + esc(l.fabric) + '</dd><dt>Size</dt><dd>' + esc(l.size) + '</dd><dt>Designer</dt><dd>' + esc(l.designer) + '</dd></dl>' +
      '<p class="wcard__price">' + LV.price(l.price) + '</p><p class="wcard__note">' + icon('spark') + 'Concept piece — not a verified designer product</p>' +
      '<div class="wcard__cta"><button class="btn btn--dark btn--sm" data-action="add" data-id="' + esc(l.id) + '">Add to Cart</button><button class="icon-btn" data-action="wish" data-id="' + esc(l.id) + '" aria-label="Save to wishlist" style="border:1px solid var(--line-2)">' + icon('heart') + '</button></div></div></article>';
  }

  /* ---------- Controls ---------- */
  function drawTabs() {
    $('#wedTabs').innerHTML = CATS.map((k) => '<button class="gender-tab' + (S.cat === k ? ' is-active' : '') + '" data-cat="' + k + '"><strong>' + esc(W.categories[k].title) + '</strong><span>25 designs per country · 34 countries</span></button>').join('');
  }
  function drawNav() {
    const conts = ['ALL'].concat(W.continents);
    $('#continentChips').innerHTML = conts.map((c) => '<button class="chip chip--light' + (S.continent === c ? ' is-active' : '') + '" data-cont="' + esc(c) + '">' + (c === 'ALL' ? 'All continents' : esc(c)) + '</button>').join('');
    const cs = S.continent === 'ALL' ? W.countries : W.countries.filter((c) => c.continent === S.continent);
    $('#countryChips').innerHTML = '<button class="chip chip--light' + (S.country === 'ALL' ? ' is-active' : '') + '" data-country="ALL">All ' + (S.continent === 'ALL' ? 'countries' : esc(S.continent)) + ' (' + cs.length + ')</button>' + cs.map((c) => '<button class="chip chip--light' + (S.country === c.code ? ' is-active' : '') + '" data-country="' + c.code + '">' + esc(c.name) + '</button>').join('');
  }
  function drawFilters(base) {
    const sel = (id, label, opts, val) => '<label class="field"><span>' + label + '</span><select class="select" data-wf="' + id + '"><option value="">All ' + label.toLowerCase() + 's</option>' + opts.map((o) => '<option value="' + esc(o) + '"' + (val === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>';
    $('#wFilters').innerHTML = '<div class="filters__head"><strong>Filters</strong><span style="display:flex;gap:12px;align-items:center"><button class="link-arrow" data-action="w-reset" style="font-size:10px">Reset</button><button class="drawer__close" data-action="close-drawers" aria-label="Close filters" style="display:grid">' + icon('close') + '</button></span></div>' +
      '<div class="filter-group"><div class="filter-group__body" style="max-height:none">' + sel('type', 'Type', uniq(base.map((x) => x.type)), S.type) + sel('designer', 'Designer', uniq(base.map((x) => x.designer)), S.designer) + sel('colour', 'Colour', uniq(base.map((x) => x.colour)), S.colour) + sel('fabric', 'Fabric', uniq(base.map((x) => x.fabric)), S.fabric) +
      '<div class="field"><span>Price (₦)</span><div class="price-inputs"><input class="input" type="number" id="wMin" placeholder="Min" min="0" step="5000" value="' + esc(S.min) + '" aria-label="Minimum price"><input class="input" type="number" id="wMax" placeholder="Max" min="0" step="5000" value="' + esc(S.max) + '" aria-label="Maximum price"></div></div></div></div>';
  }
  function render() {
    const base = scope(), list = filtered(base), shown = list.slice(0, S.page * S.per);
    const where = S.country !== 'ALL' ? byCode(S.country).name : S.continent === 'ALL' ? 'all 34 countries' : S.continent;
    $('#wCount').innerHTML = 'Showing <b>' + shown.length + '</b> of <b>' + list.length + '</b> designs · <b>' + esc(where) + '</b> · ' + esc(W.categories[S.cat].title);
    $('#wGrid').innerHTML = shown.length ? shown.map(card).join('') : '<div class="empty-state" style="grid-column:1/-1"><h3>No designs match</h3><p>Try clearing a filter or choosing another country — each country has 25 designs in this category.</p><button class="btn btn--dark" data-action="w-reset">Reset filters</button></div>';
    $('#wMore').innerHTML = list.length > shown.length ? '<button class="btn btn--outline" data-action="w-more">Load more designs (' + (list.length - shown.length) + ' remaining)</button>' : '';
    $('#wSort').value = S.sort;
    LV.syncWishButtons();
    const p = new URLSearchParams();
    p.set('cat', S.cat); if (S.continent !== 'Africa' || S.country !== 'NG') { p.set('continent', S.continent); p.set('country', S.country); }
    ['type', 'designer', 'colour', 'fabric'].forEach((k) => { if (S[k]) p.set(k, S[k]); });
    try { history.replaceState(null, '', location.pathname + '?' + p.toString()); } catch (e) { /* file:// */ }
  }
  function refresh() { drawTabs(); drawNav(); drawFilters(scope()); render(); }

  /* ---------- Events ---------- */
  $('#wedTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; S.cat = b.dataset.cat; S.type = S.designer = S.colour = S.fabric = ''; S.page = 1; refresh(); });
  $('#continentChips').addEventListener('click', (e) => { const b = e.target.closest('[data-cont]'); if (!b) return; S.continent = b.dataset.cont; S.country = 'ALL'; S.type = S.designer = S.colour = S.fabric = ''; S.page = 1; refresh(); });
  $('#countryChips').addEventListener('click', (e) => { const b = e.target.closest('[data-country]'); if (!b) return; S.country = b.dataset.country; S.type = S.designer = S.colour = S.fabric = ''; S.page = 1; refresh(); });
  $('#wFilters').addEventListener('change', (e) => { const t = e.target; if (t.dataset.wf) S[t.dataset.wf] = t.value; else if (t.id === 'wMin') S.min = t.value.trim(); else if (t.id === 'wMax') S.max = t.value.trim(); S.page = 1; render(); });
  $('#wSort').addEventListener('change', (e) => { S.sort = e.target.value; S.page = 1; render(); });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (!t) return; const a = t.dataset.action;
    if (a === 'w-reset') { S.type = S.designer = S.colour = S.fabric = ''; S.min = S.max = ''; S.page = 1; drawFilters(scope()); render(); }
    else if (a === 'w-more') { S.page++; render(); }
    else if (a === 'open-filters') LV.openDrawer('#wFilters');
  });

  refresh();
})();
