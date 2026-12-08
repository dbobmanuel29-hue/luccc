/* ==========================================================================
   LUXE VOGUE — home.js  (Homepage controller)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon;
  const P = LV.products, q = encodeURIComponent;
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const cards = (list, o) => list.map((p) => LV.card(p, o)).join('');
  const flag = (f) => P.filter((p) => p.flags[f]);
  const dept = (d) => P.filter((p) => p.dept === d);
  const rank = (p) => (p.flags.bestSeller ? 4 : 0) + (p.flags.trending ? 3 : 0) + (p.flags.isNew ? 2 : 0) + (p.rating || 0);
  const top = (list, n) => list.slice().sort((a, b) => rank(b) - rank(a)).slice(0, n);

  /* Product sections */
  put('newTrack', cards(flag('isNew').slice(0, 8)));
  put('trendGrid', cards(flag('trending').slice(0, 8)));
  put('bestTrack', cards(flag('bestSeller').slice(0, 8)));
  put('womenGrid', cards(top(dept('women'), 4)));
  put('menGrid', cards(top(dept('men'), 4)));
  put('shoesTrack', cards(top(dept('shoes'), 8)));
  put('bagsTrack', cards(top(dept('bags'), 8)));
  put('jewelTrack', cards(top(dept('jewellery'), 8)));
  put('officialTrack', cards(top(P.filter((p) => p.official), 8)));
  put('flashGrid', cards(flag('flash').slice(0, 8)));

  /* Shop by category (counts come from the live catalogue) */
  const inCat = (names) => (p) => names.indexOf(p.category) > -1;
  const CATS = [
    { title: 'Dresses', href: 'women.html?cat=' + q(['Dresses', 'Gowns'].join(',')), img: 'images/banners/cat-dresses.jpg', n: (p) => p.dept === 'women' && ['Dresses', 'Gowns'].indexOf(p.category) > -1 },
    { title: 'Tops', href: 'women.html?cat=Tops,Blouses', img: 'images/banners/cat-tops.jpg', n: inCat(['Tops', 'Blouses', 'Shirts', 'Polos']) },
    { title: 'Outerwear', href: 'women.html?cat=Blazers', img: 'images/banners/cat-outerwear.jpg', n: inCat(['Blazers', 'Jackets', 'Hoodies']) },
    { title: 'Bottoms', href: 'women.html?cat=Trousers,Jeans,Skirts', img: 'images/banners/cat-bottoms.jpg', n: inCat(['Trousers', 'Jeans', 'Skirts']) },
    { title: 'Traditional', href: 'men.html?cat=Agbada', img: 'images/banners/cat-traditional.jpg', n: inCat(['Agbada', 'Aso Ebi', 'Ankara', 'Traditional Wear']) },
    { title: 'Suits', href: 'men.html?cat=Suits', img: 'images/banners/banner-men.jpg', n: inCat(['Suits']) },
    { title: 'Shoes', href: 'shoes.html', img: 'images/banners/banner-shoes.jpg', n: (p) => p.dept === 'shoes' },
    { title: 'Jewellery', href: 'jewellery.html', img: 'images/banners/banner-jewellery.jpg', n: (p) => p.dept === 'jewellery' }
  ];
  put('catTrack', CATS.map((c) => '<a class="cat-card" href="' + c.href + '"><img src="' + esc(c.img) + '" alt="" loading="lazy"><div class="cat-card__body"><h3>' + esc(c.title) + '</h3><p>' + P.filter(c.n).length + ' items</p><span class="cat-card__go">' + icon('arrow') + '</span></div></a>').join(''));

  /* Carousels */
  $$('.carousel').forEach((c) => {
    const t = $('.carousel__track', c), prev = $('.carousel__btn--prev', c), next = $('.carousel__btn--next', c);
    const step = () => Math.max(220, Math.round(t.clientWidth * 0.78));
    const slide = (dir) => { const d = dir * step(); if (t.scrollBy) t.scrollBy({ left: d, behavior: 'smooth' }); else t.scrollLeft += d; };
    if (prev) prev.addEventListener('click', () => slide(-1));
    if (next) next.addEventListener('click', () => slide(1));
  });

  /* Independent designers */
  const ind = LV.vendors.filter((v) => !v.official);
  const count = (id) => P.filter((p) => p.vendorId === id).length;
  put('designerGrid', ind.slice(0, 3).map((v) => {
    const hero = P.find((p) => p.vendorId === v.id);
    return '<a class="designer-card" href="vendors.html?store=' + v.id + '"><div class="designer-card__media"><img src="' + esc(hero ? hero.images[0] : v.banner) + '" alt="' + esc(v.name) + '" loading="lazy"><span class="badge badge--light designer-card__tag">' + esc(v.city) + '</span></div><h3 class="designer-card__name">' + esc(v.name) + '</h3><p class="designer-card__meta">' + count(v.id) + ' pieces · ★ ' + v.rating.toFixed(1) + '</p></a>';
  }).join(''));

  /* Featured vendors */
  put('vendorGrid', ind.slice(3, 6).map((v) => {
    const ini = v.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    return '<article class="vendor-card"><div class="vendor-card__head"><span class="avatar">' + esc(ini) + '</span><div><h3 class="vendor-card__name">' + esc(v.name) + '</h3><p class="vendor-card__loc">' + esc(v.city) + ', ' + esc(v.country) + '</p></div></div><p class="muted" style="font-size:13.5px;line-height:1.65">' + esc(v.bio) + '</p><div class="vendor-card__stats"><span><b>' + count(v.id) + '</b>Pieces</span><span><b>' + v.rating.toFixed(1) + ' ★</b>Rating</span><span><b>' + v.reviews + '</b>Reviews</span></div><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="verified">' + icon('check') + 'Verified vendor</span><a class="link-arrow" href="vendors.html?store=' + v.id + '">Visit store ' + icon('arrow') + '</a></div></article>';
  }).join(''));

  /* Complete your look */
  const looks = LV.looks; let cur = 0;
  put('lookMedia', looks.map((l, i) => '<img src="' + esc(l.img) + '" alt="' + esc(l.name) + '" class="' + (i === 0 ? 'is-active' : '') + '" data-i="' + i + '">' + (i === 0 ? '' : '')).join('') + '<span class="badge badge--gold look__tag" id="lookTag"></span>');
  put('lookTabs', looks.map((l, i) => '<button class="chip chip--dark' + (i === 0 ? ' is-active' : '') + '" data-look="' + i + '" role="tab" aria-selected="' + (i === 0) + '">' + esc(l.name) + '</button>').join(''));
  function renderLook(i) {
    cur = i; const l = looks[i], items = l.items.map(LV.findProduct).filter(Boolean);
    $$('#lookMedia img').forEach((im) => im.classList.toggle('is-active', +im.dataset.i === i));
    $$('#lookTabs [data-look]').forEach((b) => { b.classList.toggle('is-active', +b.dataset.look === i); b.setAttribute('aria-selected', String(+b.dataset.look === i)); });
    $('#lookTag').textContent = l.tag; $('#lookName').textContent = l.name;
    put('lookItems', items.map((p) => '<div class="look__item"><a href="product.html?id=' + q(p.id) + '"><img src="' + esc(p.images[0]) + '" alt="' + esc(p.name) + '"></a><div><h4><a href="product.html?id=' + q(p.id) + '">' + esc(p.name) + '</a></h4><p>' + esc(p.material) + ' · ' + LV.price(p.price) + '</p></div><button class="btn btn--dark btn--sm" data-action="add" data-id="' + esc(p.id) + '">Add</button></div>').join(''));
    $('#lookTotal').innerHTML = LV.price(items.reduce((s, p) => s + p.price, 0));
  }
  $('#lookTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-look]'); if (b) renderLook(+b.dataset.look); });
  $('#lookAddAll').addEventListener('click', () => { looks[cur].items.forEach((id) => LV.cart.add(id, 1)); });
  renderLook(0);

  /* Latest show — lookbook modal */
  function openShow() {
    let i = 0;
    const slide = () => {
      const l = looks[i], items = l.items.map(LV.findProduct).filter(Boolean);
      $('#showStage').innerHTML = '<img src="' + esc(l.img) + '" alt="' + esc(l.name) + '"><div class="show__cap"><span class="eyebrow">' + esc(l.tag) + ' of ' + looks.length + '</span><h3 class="display" style="font-size:clamp(26px,3.2vw,44px);margin:10px 0 12px">' + esc(l.name) + '</h3><p class="muted" style="margin-bottom:20px">' + items.map((p) => esc(p.name)).join(' · ') + '</p><div class="hero__cta" style="animation:none"><button class="btn btn--dark btn--sm" type="button" data-show-add="' + i + '">Add the look</button><button class="btn btn--outline btn--sm" type="button" data-show-go="' + ((i + 1) % looks.length) + '">Next look</button></div></div>';
    };
    LV.modal('<div class="modal__pad show"><span class="eyebrow">LUXE VOGUE · Latest Show</span><h2 class="display" style="font-size:clamp(28px,3.4vw,46px);margin:10px 0 20px">The Season <span class="script">Lookbook</span></h2><div class="show__stage" id="showStage"></div></div>', 'modal__dialog--lg');
    slide();
    $('#showStage').addEventListener('click', (e) => {
      const a = e.target.closest('[data-show-add]'), g = e.target.closest('[data-show-go]');
      if (a) { looks[+a.dataset.showAdd].items.forEach((id) => LV.cart.add(id, 1)); LV.closeModal(); }
      else if (g) { i = +g.dataset.showGo; slide(); }
    });
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-show]'); if (b) openShow(); });

  /* LUXE AI preview (real catalogue pieces) */
  const demo = [LV.findProduct('w20'), LV.findProduct('s15')].filter(Boolean);
  put('homeAiDemo', '<p>For her, within ₦100,000 — both in stock:</p>' + demo.map((p) => '<div class="ai-mini"><a href="product.html?id=' + q(p.id) + '"><img src="' + esc(p.images[0]) + '" alt="' + esc(p.name) + '"></a><div><h5><a href="product.html?id=' + q(p.id) + '">' + esc(p.name) + '</a></h5><p>' + esc(p.material) + ' · ' + LV.price(p.price) + '</p><div class="ai-mini__cta"><button class="btn btn--gold btn--xs" data-action="add" data-id="' + esc(p.id) + '">Add to Cart</button></div></div></div>').join('') + '<p>Look total: ' + LV.price(demo.reduce((s, p) => s + p.price, 0)) + '</p>');
  put('homeAiPrompts', LV.ai.prompts.map((p) => '<button class="chip" data-home-prompt="' + esc(p) + '">' + esc(p) + '</button>').join(''));
  $('#homeAiPrompts').addEventListener('click', (e) => { const c = e.target.closest('[data-home-prompt]'); if (!c) return; LV.ai.open(); LV.ai.send(c.dataset.homePrompt); });

  /* Flash countdown */
  const cd = $('#flashCountdown'); if (cd) { cd.dataset.end = LV.flashEnd(); LV.initCountdowns(); }

  /* Editorial */
  const E = LV.editorial;
  const edCard = (a, cls) => '<article class="' + cls + '" tabindex="0" role="button" data-ed="' + a.id + '"><img src="' + esc(a.img) + '" alt="' + esc(a.title) + '" loading="lazy"><div class="editorial__content"><span class="eyebrow eyebrow--plain" style="color:var(--accent-light)">' + esc(a.tag) + ' · ' + esc(a.read) + '</span><h3 class="editorial__title">' + esc(a.title) + '</h3>' + (cls === 'editorial__feature' ? '<p class="editorial__excerpt">' + esc(a.excerpt) + '</p>' : '') + '<span class="link-arrow">Read story ' + icon('arrow') + '</span></div></article>';
  put('editorialGrid', edCard(E[0], 'editorial__feature') + '<div class="editorial__side">' + edCard(E[1], 'editorial__card') + edCard(E[2], 'editorial__card') + '</div>');
  put('editorialMore', E[3] ? '<button class="btn btn--outline" data-ed="' + E[3].id + '">More: ' + esc(E[3].title) + '</button>' : '');
  function openArticle(id) {
    const a = E.find((x) => x.id === id); if (!a) return;
    LV.modal('<div class="modal__pad policy"><span class="eyebrow">' + esc(a.tag) + ' · ' + esc(a.read) + '</span><h2 class="display" style="font-size:clamp(26px,3.2vw,42px);margin:12px 0 18px">' + esc(a.title) + '</h2><img src="' + esc(a.img) + '" alt="" style="width:100%;max-height:420px;object-fit:cover;margin-bottom:20px"><p style="font-family:var(--font-display);font-size:19px;font-style:italic;line-height:1.5;margin-bottom:14px">' + esc(a.excerpt) + '</p>' + a.body.map((p) => '<p>' + esc(p) + '</p>').join('') + '<p class="form-note" style="margin-top:16px">Editorial copy written for this demonstration storefront.</p></div>');
  }
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-ed]'); if (t) openArticle(t.dataset.ed); });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-ed]')) { e.preventDefault(); openArticle(e.target.dataset.ed); } });

  /* Reviews (illustrative, taken from catalogue products) */
  const rv = ['w01', 'j01', 'm01'].map((id) => { const p = LV.findProduct(id); return p && p.reviews[0] ? { p, r: p.reviews[0] } : null; }).filter(Boolean);
  put('reviewsGrid', rv.map(({ p, r }) => '<article class="review-card"><div class="stars" aria-label="' + r.rating + ' out of 5">' + Array(r.rating + 1).join(icon('star')) + '</div><blockquote>“' + esc(r.text) + '”</blockquote><footer><b>' + esc(r.name) + '</b> · ' + esc(r.city) + '<br>on ' + esc(p.name) + '</footer></article>').join(''));

  LV.syncWishButtons(); LV.reveal();
})();
