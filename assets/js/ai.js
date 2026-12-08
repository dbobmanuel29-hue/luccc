/* ==========================================================================
   LUXE VOGUE — ai.js
   LUXE AI Stylist. Every recommendation is selected from the real mock
   catalogue (LV.getAllProducts / LV.wedding). Prices and availability are
   read from the product records — never invented.
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, $$ = LV.$$, esc = LV.esc, icon = LV.icon, C = LV.config;
  const q = encodeURIComponent, WA = 'https://wa.me/' + C.whatsappDigits, B = LV.base;
  const PROMPTS = ['Style me for a wedding.', 'Outfit under ₦100,000.', 'Complete my look.'];
  const STOP = /\b(her|him|his|hers|men|man|women|woman|show|me|find|looking|for|want|need|please|can|you|i|would|like|some|any|what|is|are|the|a|an|and|with|of|in|on|to|wear|wearing|get|give|suggest|recommend|do|have|got|options|pieces|piece|outfit|outfits|look|looks|style|styling|budget|under|below|less|than|up|my|please|thanks|thank|hello|hi|hey)\b/g;

  /* ---------- Parsing ---------- */
  const OCC = [['wedding', /\b(wedding|owambe|reception|bride|bridal|groom|traditional wedding)\b/], ['dinner', /\b(dinner|restaurant|evening|gala|night)\b/], ['party', /\b(party|club|celebration|event)\b/], ['birthday', /\b(birthday)\b/], ['prom', /\b(prom|graduation)\b/], ['office', /\b(office|work|business|meeting|interview|corporate)\b/], ['casual', /\b(casual|everyday|weekend|errands|brunch|daytime)\b/], ['church', /\b(church|service|sunday)\b/], ['date', /\b(date|romantic|anniversary)\b/], ['beach', /\b(beach|vacation|holiday|resort|travel)\b/], ['traditional', /\b(traditional|ankara|agbada|aso.?ebi|cultural)\b/]];
  const CAT = [['women', /\b(dress|dresses|gown|gowns|kaftan|ankara|aso.?ebi|blazer|blazers|jumpsuit|jumpsuits|skirt|skirts|jeans|trousers|top|tops|blouse|blouses)\b/], ['men', /\b(suit|suits|agbada|senator|shirt|shirts|hoodie|hoodies|polo|polos|jacket|jackets|overcoat|streetwear|tuxedo)\b/], ['shoes', /\b(heel|heels|sneaker|sneakers|sandal|sandals|boot|boots|flat|flats|shoe|shoes|loafer|loafers|pump|pumps|footwear)\b/], ['bags', /\b(handbag|handbags|bag|bags|tote|totes|clutch|clutches|crossbody|backpack|backpacks|wallet|wallets)\b/], ['jewellery', /\b(necklace|necklaces|chain|chains|earring|earrings|bracelet|bracelets|bangle|bangles|ring|rings|anklet|anklets|pendant|pendants|watch|watches|cufflinks?|brooch|brooches|jewell?ery|bridal set)\b/], ['accessories', /\b(belt|belts|sunglasses|scarf|scarves|hat|hats|tie|ties|card holder|accessor(y|ies))\b/]];
  const COLOURS = { red: ['red', 'ruby', 'crimson', 'burgundy', 'wine'], black: ['black', 'noir', 'onyx'], white: ['white', 'ivory'], gold: ['gold', 'champagne'], blue: ['blue', 'navy', 'azure', 'indigo'], green: ['green', 'emerald', 'sage'], pink: ['pink', 'blush', 'rose'], brown: ['brown', 'cognac', 'tan', 'caramel', 'tobacco', 'sand', 'sienna'], grey: ['grey', 'gray', 'ash', 'charcoal'], gray: ['gray', 'grey', 'ash', 'charcoal'], purple: ['purple', 'lilac', 'violet'] };
  function parse(text) {
    let t = ' ' + String(text || '').toLowerCase() + ' ';
    const n = { raw: text, budget: null, min: null, gender: null, occasion: null, cat: null, material: null, gift: false, complete: false, terms: '' };
    const karat = /\b(18|22|24)\s?k\b/;
    if (karat.test(t) && /gold|karat|carat/.test(t)) t = t.replace(/\b(18|22|24)\s?k\b/g, ' ');
    const nums = []; t.replace(/(\d[\d,]*)(?:\s*([km]))?/g, (m, d, s) => { let v = +d.replace(/,/g, ''); if (s === 'k') v *= 1000; if (s === 'm') v *= 1000000; if (v >= 1000) nums.push(v); return m; });
    if (nums.length) {
      if (/(over|above|more than|at least|from)/.test(t)) n.min = Math.max.apply(null, nums);
      else if (/(under|below|budget|less than|up to|max|within|not more|for)/.test(t)) { n.budget = Math.max.apply(null, nums); n.min = Math.min.apply(null, nums) < n.budget && /between/.test(t) ? Math.min.apply(null, nums) : null; }
    }
    const men = /\b(men|men's|mens|man|husband|boyfriend|him|his|groom|father|dad|brother|son|uncle)\b/.test(t);
    const women = /\b(women|women's|womens|woman|wife|girlfriend|her|hers|bride|bridesmaid|mother|mum|mom|sister|daughter|aunt)\b/.test(t);
    n.gender = men && !women ? 'men' : women && !men ? 'women' : null;
    OCC.forEach((o) => { if (!n.occasion && o[1].test(t)) n.occasion = o[0]; });
    CAT.forEach((c) => { if (!n.cat && c[1].test(t)) n.cat = c[0]; });
    const mat = t.match(/\b(gold|silver|diamonds?|pearls?|platinum|emerald|ruby|sapphire|moissanite|zirconia|titanium|steel)\b/);
    if (mat && (!n.cat || n.cat === 'jewellery')) n.material = mat[1].replace(/s$/, '');
    const cw = t.match(/\b(red|black|white|gold|blue|green|pink|brown|grey|gray|purple)\b/);
    if (cw) { n.colour = COLOURS[cw[1]]; n.colourWord = cw[1]; }
    n.gift = /\b(gift|gifts|present|surprise|valentine)\b/.test(t);
    n.complete = /\b(complete|finish|goes with|go with|match|matching|pair with|wear with|what to wear)\b/.test(t) && /\b(look|outfit|it|this|that|my|bag|cart)\b/.test(t) || /complete (my|the) look/.test(t);
    n.terms = t.replace(/\d[\d,]*\s*[km]?/g, ' ').replace(/\b(red|black|white|gold|blue|green|pink|brown|grey|gray|purple)\b/g, ' ').replace(STOP, ' ').replace(/[^\w\s'-]/g, ' ').replace(/\s+/g, ' ').trim();
    return n;
  }

  /* ---------- Catalogue helpers ---------- */
  const pool = () => LV.getAllProducts().filter((p) => p.inStock);
  const score = (p, occ) => {
    let s = (p.rating || 4.5) * 2 + (p.flags.bestSeller ? 2 : 0) + (p.flags.trending ? 1.5 : 0) + (p.flags.isNew ? 1 : 0);
    if (occ && (p.tags || []).some((x) => x.toLowerCase() === occ)) s += 6;
    if (p.official) s += 0.5;
    return s;
  };
  const byScore = (list, occ) => list.slice().sort((a, b) => score(b, occ) - score(a, occ) || a.price - b.price);
  const hasMat = (p, m) => ((p.materials || []).join(' ') + ' ' + (p.material || '')).toLowerCase().indexOf(m) > -1;
  const mini = (p) => '<div class="ai-mini"><a href="' + LV.url('product.html?id=' + q(p.id)) + '"><img src="' + esc(LV.asset(p.images[0])) + '" alt="' + esc(p.name) + '"></a><div><h5><a href="' + LV.url('product.html?id=' + q(p.id)) + '">' + esc(p.name) + '</a></h5><p>' + esc(p.material) + ' · ' + LV.price(p.price) + '</p><div class="ai-mini__cta"><button class="btn btn--gold btn--xs" data-action="add" data-id="' + esc(p.id) + '">Add to Cart</button><button class="btn btn--ghost btn--xs" data-action="wish" data-id="' + esc(p.id) + '" aria-label="Save to wishlist">' + icon('heart') + '</button></div></div></div>';
  const waLink = (items) => '<a class="ai-wa" href="' + WA + '?text=' + q('Hello LUXE VOGUE, I would like help with: ' + items.map((p) => p.name).join(', ')) + '" target="_blank" rel="noopener">' + icon('whatsapp') + 'Continue on WhatsApp</a>';
  const listMsg = (intro, items, outro) => '<p>' + intro + '</p>' + items.map(mini).join('') + (outro ? '<p>' + outro + '</p>' : '') + waLink(items);

  /* ---------- Outfit builder ---------- */
  const SLOTS = {
    women: { main: (p) => p.dept === 'women' && /Dresses|Gowns|Aso Ebi|Ankara|Bridal|Occasion Wear|Jumpsuits/.test(p.category), shoes: (p) => p.dept === 'shoes' && p.id !== 's12' && /Heels|Sandals|Flats/.test(p.category), third: (p) => (p.dept === 'bags' && /Clutches|Handbags|Crossbody|Shoulder/.test(p.category)) || (p.dept === 'jewellery' && /Necklace|Earring|Pendant|Bracelet/.test(p.type)) },
    men: { main: (p) => p.dept === 'men' && /Suits|Agbada|Traditional Wear/.test(p.category), shoes: (p) => p.dept === 'shoes' && /Formal Shoes|Sneakers/.test(p.category), third: (p) => (p.dept === 'accessories' && /Belts|Ties/.test(p.category)) || (p.dept === 'jewellery' && /Watch|Cufflinks|Chain/.test(p.type)) }
  };
  const slotOf = (p) => { const s = SLOTS[p.dept === 'men' ? 'men' : 'women']; return s.main(p) ? 'main' : s.shoes(p) ? 'shoes' : s.third(p) ? 'third' : null; };
  const sum = (items) => items.reduce((a, p) => a + p.price, 0);
  /* has = slots already covered by an anchor piece (main / shoes / third) */
  function buildLook(gender, occ, budget, has) {
    has = has || {};
    const s = SLOTS[gender], all = pool();
    const mains = has.main ? [null] : byScore(all.filter(s.main), occ), shoes = has.shoes ? [null] : byScore(all.filter(s.shoes), occ), third = has.third ? [null] : byScore(all.filter(s.third), occ);
    if (!mains.length || !shoes.length) return null;
    const price = (p) => (p ? p.price : 0);
    if (budget) {
      for (const m of mains) {
        if (price(m) > budget) continue;
        const sh = shoes.find((x) => price(x) <= budget - price(m)); if (!sh) continue;
        const th = third.find((x) => price(x) <= budget - price(m) - price(sh)) || null;
        const items = [m, sh, th].filter(Boolean);
        return { items, total: sum(items), complete: !has.third && !!th, within: true };
      }
      const cm = mains.slice().sort((x, y) => price(x) - price(y))[0], cs = shoes.slice().sort((x, y) => price(x) - price(y))[0];
      const items = [cm, cs].filter(Boolean);
      return { items, total: sum(items), complete: false, within: sum(items) <= budget };
    }
    const items = [mains[0], shoes[0], third[0]].filter(Boolean);
    return { items, total: sum(items), complete: !has.third && !!third[0], within: true };
  }
  function lookBlock(title, look, budget) {
    let note = '';
    if (budget && look.within && !look.complete) note = 'I kept the total under ' + LV.money(budget) + ' by leaving out accessories.';
    if (budget && !look.within) note = 'I could not build a two-piece look under ' + LV.money(budget) + ' from in-stock pieces — this is the most affordable pairing in the catalogue.';
    return '<p><b>' + esc(title) + '</b>' + (note ? ' ' + esc(note) : '') + '</p>' + look.items.map(mini).join('') + '<p>Look total: ' + LV.price(look.total) + '</p>';
  }
  function outfit(n) {
    const genders = n.gender === 'men' ? ['men'] : n.gender === 'women' ? ['women'] : ['women', 'men'];
    const occText = n.occasion ? ' for ' + (n.occasion === 'wedding' ? 'a wedding' : n.occasion === 'prom' ? 'prom' : n.occasion === 'office' ? 'the office' : 'a ' + n.occasion + (n.occasion === 'church' ? ' service' : '')) : '';
    let html = '<p>' + (n.budget ? 'Here ' + (genders.length > 1 ? 'are looks' : 'is a look') + occText + ' within ' + LV.money(n.budget) + ', using in-stock pieces from the catalogue:' : 'Here ' + (genders.length > 1 ? 'are two looks' : 'is a look') + occText + ' from in-stock pieces:') + '</p>';
    const all = [];
    genders.forEach((g) => {
      const look = buildLook(g, n.occasion, n.budget);
      if (!look) { html += '<p>I could not assemble a ' + g + '’s look right now.</p>'; return; }
      html += lookBlock(g === 'women' ? 'For her' : 'For him', look, n.budget); all.push.apply(all, look.items);
    });
    if (n.occasion === 'wedding') html += '<p>Shopping for the couple instead? Explore the <a class="ai-wa" href="' + B + 'wedding-women.html">wedding collections</a> — 34 countries, 3,400 illustrative designs.</p>';
    return html + waLink(all);
  }

  /* ---------- Complete my look ---------- */
  function complete(n) {
    const cart = LV.cart.items(); let anchor = null, from = '';
    if (cart.length) { anchor = LV.findProduct(cart[0].id); from = 'your bag'; }
    else if (LV.recent.ids().length) { anchor = LV.findProduct(LV.recent.ids()[0]); from = 'your recently viewed pieces'; }
    if (!anchor && n.terms) { anchor = LV.search(n.terms, 1)[0] || null; from = 'the catalogue (your bag is empty, so I used the closest match)'; }
    if (!anchor) return '<p>Your bag is empty, so I started from a fresh hero piece — add anything to your bag and ask again to build around it.</p>' + outfit(n);
    const gender = anchor.dept === 'men' ? 'men' : anchor.dept === 'women' ? 'women' : (n.gender || 'women');
    const budget = n.budget ? Math.max(0, n.budget - anchor.price) : 0;
    const slot = slotOf(anchor), has = {}; if (slot) has[slot] = true;
    const look = buildLook(gender, n.occasion, budget, has);
    if (!look) return '<p>I could not find complementary in-stock pieces for ' + esc(anchor.name) + ' right now.</p>';
    const items = look.items; const total = look.total + anchor.price;
    let html = '<p>Building around <b>' + esc(anchor.name) + '</b> from ' + from + ':</p>' + mini(anchor) + (items.length ? '<p>Add these to finish the look:</p>' + items.map(mini).join('') : '');
    html += '<p>Combined total: ' + LV.price(total) + (n.budget ? (total <= n.budget ? ' — within your ' + LV.money(n.budget) + ' budget.' : ' — above your ' + LV.money(n.budget) + ' budget.') : '') + '</p>';
    return html + waLink([anchor].concat(items));
  }

  /* ---------- Discovery ---------- */
  function discover(n) {
    let list = pool();
    if (n.cat) list = list.filter((p) => p.dept === n.cat);
    if (n.gender && n.cat === 'jewellery') list = list.filter((p) => n.gender === 'men' ? p.gender !== 'her' : p.gender !== 'him');
    if (n.gender && (n.cat === 'shoes' || n.cat === 'bags')) list = list.filter((p) => n.gender === 'men' ? !/Heels|Clutches|Handbags|Crossbody|Shoulder/.test(p.category) : !/Formal Shoes/.test(p.category));
    if (n.material) list = list.filter((p) => hasMat(p, n.material));
    let exact = true;
    if (n.terms) {
      const ws = n.terms.split(' ').filter(Boolean).map((w) => new RegExp('\\b' + w.replace(/s$/, '') + 's?\\b'));
      const hay = (p) => [p.name, p.category, p.dept, p.material, (p.materials || []).join(' '), (p.tags || []).join(' '), p.vendor, p.description].join(' ').toLowerCase();
      const and = list.filter((p) => ws.every((w) => w.test(hay(p))));
      if (and.length) list = and;
      else { const hits = LV.search(n.terms, 400).map((p) => p.id); const or = list.filter((p) => hits.indexOf(p.id) > -1); if (or.length) { list = or; exact = false; } }
    }
    if (n.colour) {
      const ch = (p) => [(p.colours || []).join(' '), p.name, p.material, (p.tags || []).join(' ')].join(' ').toLowerCase();
      const f = list.filter((p) => n.colour.some((c) => ch(p).indexOf(c) > -1));
      if (f.length) list = f; else exact = false;
    }
    const base = list.slice();
    if (n.budget) list = list.filter((p) => p.price <= n.budget);
    if (n.min) list = list.filter((p) => p.price >= n.min);
    list = byScore(list, n.occasion);
    if (!list.length && base.length && (n.budget || n.min)) {
      const cheap = base.slice().sort((a, b) => a.price - b.price).slice(0, 3);
      return '<p>Nothing matched' + (n.terms ? ' ' + esc('“' + n.terms + '”') : '') + (n.budget ? ' within ' + LV.money(n.budget) : '') + ' in the in-stock catalogue. The most affordable matches start at ' + LV.money(cheap[0].price) + ':</p>' + cheap.map(mini).join('') + waLink(cheap);
    }
    if (!list.length) {
      const relax = pool().filter((p) => (!n.cat || p.dept === n.cat) && (!n.budget || p.price <= n.budget)).sort((a, b) => a.price - b.price).slice(0, 3);
      return '<p>I could not find that exact combination in the in-stock catalogue' + (n.budget ? ' within ' + LV.money(n.budget) : '') + '.</p>' + (relax.length ? '<p>The most affordable pieces in that category:</p>' + relax.map(mini).join('') + waLink(relax) : '<p>Try another category — for example Dresses, Agbada, Heels, Handbags or Necklaces.</p>');
    }
    const top = list.slice(0, 4);
    const desc = [n.colourWord, n.terms].filter(Boolean).join(' ') ? '“' + [n.colourWord, n.terms].filter(Boolean).join(' ') + '”' : n.cat ? n.cat : '';
    let html = listMsg((exact ? 'I found ' + list.length + (list.length === 1 ? ' in-stock piece' : ' in-stock pieces') + (desc ? ' for ' + esc(desc) : '') : 'No exact match for ' + esc(desc) + ' — here are the closest in-stock pieces') + (n.budget ? ' within ' + LV.money(n.budget) : '') + '. ' + (exact && top.length > 1 ? 'Here are the top picks:' : exact ? 'Here is the closest match:' : ''), top, n.budget && list.length > top.length ? 'Prices are shown in your selected currency; every price comes straight from the catalogue.' : '');
    if (n.cat === 'jewellery') html += '<p>Every piece carries the 100% Authentic label, with material, purity, weight and certificate details on its product page.</p>';
    return html;
  }

  /* ---------- Gifts ---------- */
  function gifts(n) {
    let list = pool();
    if (n.gender === 'women') list = list.filter((p) => (p.dept === 'jewellery' && p.gender !== 'him') || (p.dept === 'accessories' && !/Ties|Card Holders/.test(p.category)) || (p.dept === 'bags' && !/Backpacks/.test(p.category)) || (p.dept === 'shoes' && !/Formal Shoes/.test(p.category)));
    else if (n.gender === 'men') list = list.filter((p) => (p.dept === 'jewellery' && p.gender !== 'her') || (p.dept === 'accessories' && /Belts|Ties|Card Holders/.test(p.category)) || (p.dept === 'bags' && /Wallets|Backpacks/.test(p.category)));
    else list = list.filter((p) => p.dept === 'jewellery' || p.dept === 'accessories' || p.dept === 'bags');
    if (n.cat) list = list.filter((p) => p.dept === n.cat);
    if (n.material) list = list.filter((p) => hasMat(p, n.material));
    if (n.budget) list = list.filter((p) => p.price <= n.budget);
    list.sort((a, b) => (score(b, null) + ((b.tags || []).indexOf('gift') > -1 ? 3 : 0)) - (score(a, null) + ((a.tags || []).indexOf('gift') > -1 ? 3 : 0)) || a.price - b.price);
    if (!list.length) return '<p>I could not find a gift matching that in the in-stock catalogue' + (n.budget ? ' within ' + LV.money(n.budget) : '') + '. Try a higher budget or another category.</p>';
    const who = n.gender === 'women' ? 'for her' : n.gender === 'men' ? 'for him' : '';
    return listMsg('Gift ideas ' + who + (n.budget ? ' within ' + LV.money(n.budget) : '') + ' — ' + list.length + ' in-stock options. These are the highest rated:', list.slice(0, 4), 'Jewellery and leather goods arrive gift-ready. Need personal advice? Message the concierge below.');
  }

  /* ---------- Wedding collections ---------- */
  function wedding(n, t) {
    const W = LV.wedding; if (!W) return discover(n);
    const code = (t.match(/\b(nigeria|ghana|kenya|south africa|egypt|morocco|ethiopia|india|pakistan|china|japan|korea|philippines|indonesia|vietnam|uk|france|italy|spain|germany|russia|usa|canada|mexico|brazil|colombia|argentina|uae|saudi|turkey|lebanon|australia|new zealand|fiji)\b/) || [])[1];
    const ALIAS = { uk: 'GB', usa: 'US', 'united kingdom': 'GB', 'united states': 'US', uae: 'AE', 'south africa': 'ZA', 'saudi arabia': 'SA', 'new zealand': 'NZ', korea: 'KR' };
    const cc = code ? (ALIAS[code] || code.toUpperCase()) : 'NG';
    const country = W.countries.find((c) => c.code === cc || c.name.toLowerCase() === code) || W.countries[0];
    const cat = /\b(groom|groom's|men|men's|male|agbada|senator)\b/.test(t) ? (/\b(modern|white|tuxedo|suit)\b/.test(t) ? 'mGroom' : 'mTrad') : (/\b(white|modern|ball gown|mermaid)\b/.test(t) ? 'wWhite' : 'wTrad');
    let list = W.generate(country.code, cat).slice();
    if (n.budget) list = list.filter((l) => l.price <= n.budget);
    list.sort((a, b) => b.rating - a.rating || a.price - b.price);
    if (!list.length) return '<p>The ' + esc(W.categories[cat].title) + ' for ' + esc(country.name) + ' start above ' + LV.money(n.budget) + '. Try another budget or country.</p>';
    const top = list.slice(0, 3).map((l) => ({ id: l.id, name: l.name, price: l.price, material: l.fabric + ' · ' + l.colour, images: [l.img] }));
    return listMsg(esc(W.categories[cat].title) + ' — ' + esc(country.name) + ' (' + list.length + ' designs' + (n.budget ? ' within ' + LV.money(n.budget) : '') + '). These are illustrative concept designs, not verified designer products:', top, '<a class="ai-wa" href="' + B + (cat[0] === 'w' ? 'wedding-women.html' : 'wedding-men.html') + '?country=' + country.code + '&amp;cat=' + cat + '">Browse all ' + esc(country.name) + ' designs</a>');
  }

  /* ---------- Main responder ---------- */
  function respond(text) {
    const n = parse(text), t = ' ' + String(text || '').toLowerCase() + ' ';
    if (/^\s*(hi|hello|hey|good (morning|afternoon|evening)|how far)\b/.test(t)) return '<p>Hello — I am the LUXE AI Stylist. I recommend pieces from the LUXE VOGUE catalogue and never invent prices or availability.</p><p>Try one of these:</p><ul>' + PROMPTS.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul><p>You can also ask for a category (“gold necklaces under ₦200,000”), a gift (“gift for him”), or what to wear with something in your bag.</p>';
    if (/\b(thank|thanks|ok|okay|great|perfect|cool)\b/.test(t) && t.trim().split(/\s+/).length <= 4) return '<p>You are welcome. Ask any time — or continue with the concierge on WhatsApp if you would like a human opinion.</p>' + waLink([]);
    if (/\b(my (cart|bag)|what('s| is) in my (cart|bag)|my order|track|order status)\b/.test(t)) {
      const items = LV.cart.items().map((i) => LV.findProduct(i.id)).filter(Boolean);
      if (/\b(track(ing)?|order status|my orders?)\b/.test(t)) return '<p>Order tracking is in <a class="ai-wa" href="' + B + 'account.html#orders">My Account → Orders</a>. This is a demo storefront, so orders are stored in your browser only.</p>';
      return items.length ? listMsg('Your bag holds ' + items.length + (items.length > 1 ? ' pieces' : ' piece') + ':', items.slice(0, 4), 'Ask me to “complete my look” and I will build around them.') : '<p>Your bag is empty. Tell me an occasion or a budget and I will put a look together.</p>';
    }
    if (/\b(deliver(y|ies)?|shipping|ship|how long|dispatch|free delivery)\b/.test(t)) return '<p>' + esc(C.shipping) + '. Free delivery in Port Harcourt on orders over ' + LV.money(C.freeDeliveryThreshold) + '; standard nationwide delivery is ' + LV.money(7500) + '.</p><p>This is a demonstration storefront — no real deliveries are made.</p>';
    if (/\b(whatsapp|contact|human|agent|concierge|call|phone|email)\b/.test(t)) return '<p>Our concierge is on WhatsApp at <b>' + esc(C.whatsapp) + '</b> or by email at <b>' + esc(C.email) + '</b>.</p>' + waLink([]);
    if (/\b(returns?|refunds?|exchanges?)\b/.test(t)) return '<p>Eligible pieces can be returned or exchanged within 14 days, unworn and with tags. Made-to-measure bridal pieces are final sale. In this demo, open <a class="ai-wa" href="' + B + 'account.html#orders">My Account → Orders</a> to try the flow.</p>';
    if (/\b(sizes?|sizing|fit|measurements?)\b/.test(t) && !n.cat && !n.occasion) return '<p>Each product page lists its available sizes (XS–XXL for clothing, EU 36–45 for shoes, centimetres for jewellery). A size guide is on every product page.</p>';
    if (/\b(wedding dress|bridal|bride|groom|traditional wedding|aso.?oke|white wedding)\b/.test(t) && !n.gift) return wedding(n, t);
    if (n.complete) return complete(n);
    if (n.gift) return gifts(n);
    if (n.cat) return discover(n);
    if (n.occasion || n.budget || n.gender) return outfit(n);
    if (n.terms) return discover(n);
    return '<p>I can help with outfit recommendations, product discovery, budget styling, occasion styling, gifts and matching accessories — all from the live catalogue.</p><ul>' + PROMPTS.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  }

  /* ---------- Chat UI ---------- */
  const history = [];
  function renderLogs() {
    $$('.ai-chat__log').forEach((log) => {
      log.innerHTML = history.map((m) => '<div class="ai-msg ai-msg--' + m.role + '">' + m.html + '</div>').join('');
      log.scrollTop = log.scrollHeight;
    });
  }
  function send(text) {
    text = String(text || '').trim(); if (!text) return;
    history.push({ role: 'user', html: esc(text) });
    history.push({ role: 'bot', html: '<span class="ai-typing" aria-label="LUXE AI is thinking"><i></i><i></i><i></i></span>' });
    renderLogs();
    setTimeout(() => { history[history.length - 1] = { role: 'bot', html: respond(text) }; renderLogs(); LV.syncWishButtons(); }, 620);
  }
  function bind(root) {
    const form = $('.ai-input', root), input = form && $('input', form);
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; send(v); });
    const pr = $('.ai-prompts', root);
    if (pr) pr.addEventListener('click', (e) => { const c = e.target.closest('[data-prompt]'); if (c) send(c.dataset.prompt); });
  }
  const chips = (cls) => PROMPTS.map((p) => '<button class="chip ' + (cls || '') + '" data-prompt="' + esc(p) + '">' + esc(p) + '</button>').join('');

  function mountDrawer() {
    const d = document.createElement('aside'); d.className = 'drawer drawer--wide drawer--ai'; d.id = 'aiDrawer'; d.setAttribute('aria-label', 'LUXE AI Stylist');
    d.innerHTML = '<div class="drawer__head"><div class="ai-chat__head" style="border:0;padding:0"><span class="avatar">AI</span><div><strong style="display:block;font-size:13px;letter-spacing:.16em;text-transform:uppercase">LUXE AI Stylist</strong><span style="font-size:11px;color:var(--muted)">Live catalogue · no invented prices</span></div></div><button class="drawer__close" data-action="close-drawers" aria-label="Close LUXE AI">' + icon('close') + '</button></div>' +
      '<div class="drawer__body"><div class="ai-chat__log"></div></div><div class="drawer__foot"><div class="ai-prompts">' + chips() + '</div><form class="ai-input"><input type="text" placeholder="Ask for a look, a gift or a budget…" aria-label="Message LUXE AI"><button class="btn btn--gold" type="submit">Send</button></form></div>';
    document.body.appendChild(d); bind(d);
  }
  if (!history.length) history.push({ role: 'bot', html: '<p>Welcome to LUXE VOGUE. I style looks from the live catalogue — tell me the occasion, your budget, or ask me to complete your look.</p>' });
  mountDrawer();
  $$('[data-ai-chat]').forEach((root) => { const pr = $('.ai-prompts', root); if (pr && !pr.children.length) pr.innerHTML = chips(); bind(root); });
  renderLogs();

  LV.ai = {
    prompts: PROMPTS, respond, send, parse, open() { if (LV.openDrawer) LV.openDrawer('#aiDrawer'); },
    ask(text) { send(text); if (LV.openDrawer && !$('#aiDrawer').classList.contains('is-open') && !$('[data-ai-chat]')) LV.openDrawer('#aiDrawer'); }
  };
})();
