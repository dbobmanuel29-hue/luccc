/* ==========================================================================
   LUXE VOGUE — data.js
   Mock catalogue, vendors, coupons, editorial & look data (frontend only).
   Every product is a DEMONSTRATION listing. Prices are in NGN.
   ========================================================================== */
(function () {
  'use strict';
  const LV = (window.LV = window.LV || {});

  LV.config = {
    name: 'LUXE VOGUE',
    owner: 'Riya',
    tagline: 'LUXURY HAS NO LIMITS.',
    whatsapp: '+2349160847104',
    whatsappDigits: '2349160847104',
    email: 'glowwithriya2@gmail.com',
    freeDeliveryThreshold: 150000,
    currency: {
      NGN: { symbol: '₦', rate: 1, decimals: 0, label: 'NGN ₦' },
      USD: { symbol: '$', rate: 1 / 1550, decimals: 0, label: 'USD $' },
      GBP: { symbol: '£', rate: 1 / 1950, decimals: 0, label: 'GBP £' },
      EUR: { symbol: '€', rate: 1 / 1680, decimals: 0, label: 'EUR €' }
    },
    shipping: 'Port Harcourt same-day · Lagos 1–2 days · Nationwide 2–5 days · DHL Express worldwide 4–7 days'
  };

  /* ---------------- Vendors ---------------- */
  LV.vendors = [
    { id: 'official', name: 'LUXE VOGUE Official Store', owner: 'Riya', city: 'Port Harcourt', country: 'Nigeria', official: true, verified: true, rating: 4.9, reviews: 1284, commission: 0, joined: '2024-01', banner: 'images/banners/banner-official.jpg', bio: 'The house label of LUXE VOGUE: ready-to-wear, tailoring, leather goods and fine jewellery curated by Riya.' },
    { id: 'v1', name: 'Maison Adire', owner: 'Adaeze Okonkwo', city: 'Lagos', country: 'Nigeria', verified: true, rating: 4.8, reviews: 312, commission: 12, joined: '2024-03', banner: 'images/banners/banner-women.jpg', bio: 'Ankara, Aso-Ebi and resort kaftans cut and finished by hand in our Yaba studio.' },
    { id: 'v2', name: 'Kola & Thread', owner: 'Kola Adeyemi', city: 'Abuja', country: 'Nigeria', verified: true, rating: 4.9, reviews: 208, commission: 12, joined: '2024-05', banner: 'images/banners/banner-men.jpg', bio: 'Agbada, senator wear and contemporary tailoring for the modern Nigerian gentleman.' },
    { id: 'v3', name: 'Zuri Fine Jewels', owner: 'Zuri Nwosu', city: 'Lagos', country: 'Nigeria', verified: true, rating: 4.8, reviews: 427, commission: 10, joined: '2024-02', banner: 'images/banners/banner-jewellery.jpg', bio: 'Gold, gemstones and bridal pieces with transparent purity and weight information.' },
    { id: 'v4', name: 'Atelier Ife', owner: 'Ifeoma Eze', city: 'Port Harcourt', country: 'Nigeria', verified: true, rating: 4.9, reviews: 163, commission: 12, joined: '2024-06', banner: 'images/banners/banner-wedding-women.jpg', bio: 'Occasion wear, bridal styling and couture gowns made to measure in Port Harcourt.' },
    { id: 'v5', name: 'Sahara Leather Co.', owner: 'Amina Bello', city: 'Kano', country: 'Nigeria', verified: true, rating: 4.7, reviews: 289, commission: 12, joined: '2024-04', banner: 'images/banners/banner-bags.jpg', bio: 'Vegetable-tanned leather bags, belts and footwear crafted in Kano.' },
    { id: 'v6', name: 'Velvet & Vine', owner: 'Efua Mensah', city: 'Accra', country: 'Ghana', verified: true, rating: 4.8, reviews: 141, commission: 12, joined: '2024-08', banner: 'images/banners/banner-women.jpg', bio: 'West African womenswear with a contemporary, romantic silhouette.' },
    { id: 'v7', name: 'Chrono Vault', owner: 'Oliver Grant', city: 'London', country: 'United Kingdom', verified: true, rating: 4.9, reviews: 97, commission: 10, joined: '2024-09', banner: 'images/banners/banner-jewellery.jpg', bio: 'Watches and horology sourced and inspected in London.' },
    { id: 'v8', name: 'Solstice Streetwear', owner: 'Tunde Bakare', city: 'Lagos', country: 'Nigeria', verified: true, rating: 4.7, reviews: 176, commission: 12, joined: '2024-07', banner: 'images/banners/banner-men.jpg', bio: 'Heavyweight essentials, outerwear and sneakers for the Lagos street.' }
  ];
  LV.vendorById = (id) => LV.vendors.find((v) => v.id === id) || LV.vendors[0];

  /* ---------------- Departments ---------------- */
  LV.departments = {
    women: { title: "Women's Fashion", eyebrow: 'THE WOMEN’S EDIT', page: 'women.html', banner: 'images/banners/banner-women.jpg', lead: 'Dresses, gowns, tailoring, Ankara and Aso-Ebi — curated for Nigerian occasions and international evenings.', categories: ['Dresses', 'Gowns', 'Tops', 'Blouses', 'Jeans', 'Trousers', 'Skirts', 'Jumpsuits', 'Blazers', 'Ankara', 'Aso Ebi', 'Bridal', 'Occasion Wear'], tags: ['Prom', 'Wedding', 'Casual', 'Dinner', 'Birthday', 'Party', 'Office', 'Maxi', 'Mini', 'Bodycon', 'A-Line', 'Ball Gown', 'Mermaid'] },
    men: { title: "Men's Fashion", eyebrow: 'THE MEN’S EDIT', page: 'men.html', banner: 'images/banners/banner-men.jpg', lead: 'Suits, Agbada, traditional wear and modern streetwear — tailored for presence.', categories: ['Shirts', 'Trousers', 'Suits', 'Agbada', 'Traditional Wear', 'Jeans', 'Jackets', 'Hoodies', 'Polos', 'Streetwear'], tags: ['Formal', 'Traditional', 'Casual', 'Office', 'Wedding', 'Streetwear', 'Linen', 'Wool'] },
    shoes: { title: 'Shoes & Sneakers', eyebrow: 'FOOTWEAR', page: 'shoes.html', banner: 'images/banners/banner-shoes.jpg', lead: 'Heels, sneakers, sandals, boots, flats and formal shoes — the finishing touch to every look.', categories: ['Heels', 'Sneakers', 'Sandals', 'Boots', 'Flats', 'Formal Shoes'], tags: ['Leather', 'Suede', 'Satin', 'Evening', 'Everyday', 'Bridal'] },
    bags: { title: 'Handbags & Bags', eyebrow: 'LEATHER GOODS', page: 'bags.html', banner: 'images/banners/banner-bags.jpg', lead: 'Handbags, shoulder bags, totes, crossbody bags, clutches, backpacks and wallets.', categories: ['Handbags', 'Shoulder Bags', 'Totes', 'Crossbody Bags', 'Clutches', 'Backpacks', 'Wallets'], tags: ['Leather', 'Evening', 'Everyday', 'Travel', 'Gift'] },
    accessories: { title: 'Belts & Accessories', eyebrow: 'ACCESSORIES', page: 'accessories.html', banner: 'images/banners/banner-accessories.jpg', lead: 'Belts, sunglasses, scarves, hats, ties and hair accessories.', categories: ['Belts', 'Sunglasses', 'Scarves', 'Hats', 'Hair Accessories', 'Ties', 'Card Holders'], tags: ['Leather', 'Silk', 'Gift', 'Bridal', 'Everyday'] }
  };

  /* ---------------- Raw product rows ----------------
     [id, name, dept, category, price, discount%, vendor, material, tags, sizes, colours, stock, rating, reviews, description, extra]
     Jewellery extra = [type, gender, materials[], purity, weight, certificate, sizeLabel] */
  const R = [
    // WOMEN
    ['w01', 'Noir Satin Cowl Gown', 'women', 'Dresses', 185000, 10, 'official', 'Silk satin', 'dinner,party,maxi', 'XS,S,M,L,XL', 'Black', 14, 4.9, 38, 'A fluid floor-length gown in heavyweight silk satin with a softly draped cowl neckline and adjustable straps.'],
    ['w02', 'Aurum Sequin Bodycon Dress', 'women', 'Dresses', 210000, 15, 'v6', 'Sequined mesh', 'party,birthday,mini,bodycon', 'XS,S,M,L', 'Champagne Gold', 9, 4.8, 27, 'Fully lined champagne-gold sequin dress cut close to the body with a clean square neckline.'],
    ['w03', 'Ivory Satin A-Line Gown', 'women', 'Bridal', 165000, 0, 'official', 'Duchess satin', 'wedding,maxi,a-line,dinner', 'XS,S,M,L,XL', 'Ivory', 11, 4.9, 31, 'A timeless ivory A-line silhouette with a fitted bodice and softly flared skirt for civil ceremonies and receptions.'],
    ['w04', 'Ruby Mermaid Evening Gown', 'women', 'Gowns', 245000, 20, 'v4', 'Stretch crepe', 'prom,dinner,party,mermaid,maxi', 'XS,S,M,L,XL', 'Ruby', 6, 4.9, 44, 'Sculpted through the hip with a dramatic flared hem — a red-carpet gown made for grand entrances.'],
    ['w05', 'Emerald Tiara Ball Gown', 'women', 'Gowns', 320000, 10, 'v4', 'Tulle & beadwork', 'ball-gown,prom,wedding,maxi', 'S,M,L,XL', 'Emerald', 4, 5.0, 19, 'A voluminous tulle ball gown with a hand-beaded bodice; includes a detachable crystal tiara.'],
    ['w06', 'Zuma Ankara Midi Dress & Headwrap', 'women', 'Ankara', 78000, 0, 'v1', 'Ankara cotton', 'casual,party,birthday', 'S,M,L,XL,XXL', 'Pink Multi', 22, 4.8, 52, 'Vibrant wax-print midi dress with a cinched waist, sold with a matching headwrap.'],
    ['w07', 'Adire Lace Aso-Ebi Gown', 'women', 'Aso Ebi', 135000, 10, 'v1', 'French lace', 'wedding,party,maxi', 'S,M,L,XL,XXL', 'Multi', 12, 4.8, 36, 'Aso-Ebi gown in corded French lace with a modest neckline and a graceful floor-length skirt.'],
    ['w08', 'Noir Double-Breasted Blazer', 'women', 'Blazers', 125000, 0, 'official', 'Wool blend', 'office,casual', 'XS,S,M,L,XL', 'Black', 17, 4.8, 41, 'Sharp shoulders, gold-tone buttons and a longline cut that works over trousers or a slip dress.'],
    ['w09', 'Ivory Silk Draped Blouse', 'women', 'Blouses', 68000, 0, 'official', 'Silk', 'office,casual,dinner', 'XS,S,M,L', 'Ivory', 25, 4.7, 29, 'A softly draped silk blouse with a concealed placket and French cuffs.'],
    ['w10', 'Tailored Wide-Leg Trousers', 'women', 'Trousers', 72000, 10, 'official', 'Crepe', 'office,casual', 'XS,S,M,L,XL', 'Charcoal', 19, 4.8, 33, 'High-waisted wide-leg trousers with pressed creases and a clean waistband.'],
    ['w11', 'High-Rise Straight Jeans', 'women', 'Jeans', 55000, 0, 'v8', 'Denim', 'casual', 'XS,S,M,L,XL', 'Indigo', 30, 4.6, 47, 'Mid-weight denim in a straight leg with a flattering high rise and minimal stretch.'],
    ['w12', 'Noir Pleated Midi Skirt', 'women', 'Skirts', 62000, 0, 'official', 'Georgette', 'office,casual', 'XS,S,M,L', 'Black', 21, 4.7, 22, 'Knife-pleated midi skirt that moves beautifully and pairs with everything from shirts to knits.'],
    ['w13', 'Midnight Wide-Leg Jumpsuit', 'women', 'Jumpsuits', 98000, 15, 'official', 'Crepe', 'dinner,party,office', 'XS,S,M,L,XL', 'Navy', 13, 4.8, 26, 'A sleeveless V-neck jumpsuit with a belted waist and flowing wide legs.'],
    ['w14', 'Blush Ruffle Cocktail Dress', 'women', 'Dresses', 89000, 0, 'v6', 'Satin', 'birthday,party,mini', 'XS,S,M,L', 'Blush', 15, 4.7, 18, 'Playful ruffled mini dress in blush satin with a fitted waist.'],
    ['w15', 'Executive Sheath Dress', 'women', 'Dresses', 95000, 0, 'official', 'Stretch crepe', 'office', 'XS,S,M,L,XL', 'Black', 16, 4.8, 24, 'A structured knee-length sheath with a collarless neckline for boardrooms and dinners.'],
    ['w16', 'Ivory Poplin Shirt', 'women', 'Tops', 45000, 0, 'official', 'Cotton poplin', 'office,casual', 'XS,S,M,L,XL', 'Ivory', 34, 4.7, 39, 'Crisp cotton poplin shirt with mother-of-pearl buttons and a relaxed fit.'],
    ['w17', 'Burgundy Velvet Wrap Dress', 'women', 'Dresses', 118000, 10, 'v6', 'Velvet', 'dinner,party', 'XS,S,M,L,XL', 'Burgundy', 8, 4.9, 21, 'Plush velvet wrap dress with a tie waist and softly gathered sleeves.'],
    ['w18', 'Champagne Satin Two-Piece', 'women', 'Dresses', 142000, 0, 'official', 'Satin', 'dinner,party', 'XS,S,M,L', 'Champagne', 7, 4.8, 15, 'A cropped satin top and high-waisted maxi skirt designed to be worn together or apart.'],
    ['w19', 'Aso-Ebi Two-Piece & Gele', 'women', 'Aso Ebi', 150000, 0, 'v1', 'Ankara', 'wedding,party', 'S,M,L,XL,XXL', 'Blue,Orange', 10, 4.9, 43, 'Statement Ankara two-piece with a peplum blouse, wrapper skirt and matching gele.'],
    ['w20', 'Noir Mini Bodycon Dress', 'women', 'Dresses', 52000, 20, 'v8', 'Jersey', 'party,mini,bodycon', 'XS,S,M,L', 'Black', 20, 4.6, 31, 'A sleek black mini dress in double-layer jersey with a square neckline.'],
    ['w21', 'Soleil Gold Column Gown', 'women', 'Gowns', 275000, 10, 'v4', 'Metallic lamé', 'prom,dinner,maxi', 'XS,S,M,L,XL', 'Gold', 5, 4.9, 17, 'Liquid-gold column gown that catches every light — an unmistakable evening piece.'],
    ['w22', 'Emerald Satin Mermaid Gown', 'women', 'Gowns', 230000, 0, 'official', 'Satin', 'prom,dinner,mermaid,maxi', 'XS,S,M,L,XL', 'Emerald', 6, 4.8, 23, 'Emerald satin mermaid gown with a square neckline and a clean, modern finish.'],
    ['w23', 'Amira Embellished Bridal Kaftan', 'women', 'Occasion Wear', 160000, 0, 'v1', 'Silk blend & beadwork', 'wedding,dinner,party', 'S,M,L,XL,XXL', 'Burgundy & Gold', 9, 4.8, 28, 'A floor-length kaftan gown in burgundy silk blend with gold beadwork, a belted waist and cape sleeves. Styled in the photo with a red veil and crown, which are not included.'],
    ['w24', 'Noir Leather Biker Jacket', 'women', 'Blazers', 190000, 10, 'v8', 'Leather', 'casual', 'XS,S,M,L', 'Black', 7, 4.8, 19, 'Supple black leather biker jacket with silver-tone hardware and a cropped hem.'],
    ['w25', 'Crimson Satin Slip Dress', 'women', 'Dresses', 105000, 0, 'v6', 'Satin', 'dinner,party,mini', 'XS,S,M,L', 'Crimson', 12, 4.7, 20, 'Bias-cut crimson satin slip dress with a cowl neckline and delicate straps.'],
    // MEN
    ['m01', 'Noir Peak-Lapel Tuxedo', 'men', 'Suits', 420000, 10, 'official', 'Wool & satin', 'formal,wedding', 'S,M,L,XL,XXL', 'Black', 6, 5.0, 34, 'A classic black tuxedo with satin peak lapels, jetted pockets and a single button closure.'],
    ['m02', 'Sovereign Black Suit', 'men', 'Suits', 285000, 0, 'official', 'Wool', 'formal,office,wedding', 'S,M,L,XL,XXL', 'Black', 9, 4.8, 28, 'A sharp two-piece black suit with a notch lapel and a modern slim cut.'],
    ['m03', 'Onyx Single-Breasted Suit', 'men', 'Suits', 260000, 15, 'v2', 'Wool blend', 'formal,office', 'S,M,L,XL', 'Black', 11, 4.7, 21, 'An all-occasion black suit tailored for a clean shoulder and a comfortable chest.'],
    ['m04', 'Ivory Embroidered Agbada & Fila', 'men', 'Agbada', 185000, 0, 'v2', 'Cotton brocade', 'traditional,wedding', 'M,L,XL,XXL', 'Ivory', 8, 4.9, 46, 'A full-length ivory Agbada with tonal embroidery, paired with a matching fila cap.'],
    ['m05', 'Sage Senator Two-Piece', 'men', 'Traditional Wear', 54000, 0, 'v2', 'Cashmere blend', 'traditional,casual', 'S,M,L,XL,XXL', 'Sage', 18, 4.8, 37, 'A long senator tunic with a chest pocket and matching trousers in a breathable cashmere blend.'],
    ['m06', 'Azure Gold-Thread Agbada', 'men', 'Agbada', 210000, 10, 'v2', 'Guinea brocade', 'traditional,wedding', 'M,L,XL,XXL', 'Sky Blue', 5, 4.9, 29, 'Sky-blue Agbada finished with gold-thread embroidery around the neckline.'],
    ['m07', 'Ivory Linen Shirt', 'men', 'Shirts', 48000, 0, 'official', 'Linen', 'casual,office,linen', 'S,M,L,XL,XXL', 'Ivory', 28, 4.7, 33, 'A breathable linen shirt with a relaxed collar — made for heat and destination weddings.'],
    ['m08', 'Crisp Oxford Shirt', 'men', 'Shirts', 42000, 0, 'official', 'Cotton', 'office,formal', 'S,M,L,XL,XXL', 'White', 36, 4.7, 41, 'A tailored white Oxford shirt with a button-down collar and a slight stretch.'],
    ['m09', 'Tailored Black Trousers', 'men', 'Trousers', 65000, 0, 'official', 'Wool blend', 'office,formal', 'S,M,L,XL,XXL', 'Black', 24, 4.8, 26, 'Flat-front black trousers with a clean taper and a concealed hook closure.'],
    ['m10', 'Indigo Denim Jacket', 'men', 'Jackets', 78000, 10, 'v8', 'Denim', 'casual,streetwear', 'S,M,L,XL', 'Indigo', 14, 4.7, 22, 'A trucker-style denim jacket in rinsed indigo with contrast stitching.'],
    ['m11', 'Ash Heavyweight Hoodie', 'men', 'Hoodies', 52000, 0, 'v8', 'Cotton fleece', 'casual,streetwear', 'S,M,L,XL,XXL', 'Grey', 27, 4.8, 35, 'A 480gsm brushed-cotton hoodie with a double-lined hood and dropped shoulders.'],
    ['m12', 'Ivory Piqué Polo', 'men', 'Polos', 38000, 0, 'official', 'Cotton piqué', 'casual,office', 'S,M,L,XL,XXL', 'Ivory', 32, 4.6, 30, 'A classic piqué polo with a ribbed collar and cuffs and a two-button placket.'],
    ['m13', 'Nocturne Bomber Jacket', 'men', 'Jackets', 115000, 0, 'v8', 'Nylon', 'casual,streetwear', 'S,M,L,XL', 'Black', 9, 4.7, 18, 'A matte nylon bomber with ribbed trims and a lightweight insulated lining.'],
    ['m14', 'Urban Oversized Streetwear Set', 'men', 'Streetwear', 88000, 15, 'v8', 'Cotton', 'casual,streetwear', 'S,M,L,XL', 'White,Black', 13, 4.7, 24, 'An oversized tee and relaxed trousers designed as a complete off-duty uniform.'],
    ['m15', 'Noir Leather Jacket', 'men', 'Jackets', 210000, 10, 'v8', 'Leather', 'casual', 'S,M,L,XL', 'Black', 6, 4.8, 20, 'A minimal black leather jacket with a stand collar and concealed zip.'],
    ['m16', 'Sienna Textured Short-Sleeve Shirt', 'men', 'Shirts', 45000, 0, 'v1', 'Textured cotton', 'casual,party', 'S,M,L,XL,XXL', 'Orange', 20, 4.8, 27, 'An open-weave textured cotton shirt with a camp collar and chest pockets, designed to be worn open over a T-shirt.'],
    ['m17', 'Tobacco Brown Three-Piece Suit', 'men', 'Suits', 310000, 0, 'official', 'Wool', 'formal,wedding', 'S,M,L,XL', 'Brown', 5, 4.9, 16, 'A warm tobacco-brown three-piece with a waistcoat and a soft shoulder.'],
    ['m18', 'Sand Linen Suit', 'men', 'Suits', 175000, 0, 'official', 'Linen', 'casual,linen,wedding', 'S,M,L,XL,XXL', 'Sand', 10, 4.8, 25, 'An unstructured linen suit in sand — effortless for beach and garden weddings.'],
    ['m19', 'Noir Wool Overcoat', 'men', 'Jackets', 245000, 10, 'official', 'Wool', 'formal,wool', 'S,M,L,XL', 'Black', 4, 4.9, 14, 'A tailored wool overcoat with a satin-trimmed lapel for winter evenings.'],
    ['m20', 'Royal Indigo Agbada & Cap', 'men', 'Agbada', 195000, 0, 'v2', 'Aso-Oke', 'traditional,wedding', 'M,L,XL,XXL', 'Indigo', 7, 4.9, 32, 'Indigo Aso-Oke Agbada with a striped weave and a matching cap.'],
    ['m21', 'Ivory Agbada with Coral Beads', 'men', 'Agbada', 225000, 0, 'v2', 'Cotton brocade', 'traditional,wedding', 'M,L,XL,XXL', 'Ivory', 6, 5.0, 38, 'Ceremonial ivory Agbada styled with a coral bead necklace and cap.'],
    ['m22', 'Midnight Navy Suit', 'men', 'Suits', 295000, 10, 'official', 'Wool', 'formal,office,wedding', 'S,M,L,XL,XXL', 'Navy', 12, 4.8, 30, 'A deep navy suit with a subtle texture — the most versatile suit a man can own.'],
    ['m23', 'Slim Tapered Denim', 'men', 'Jeans', 58000, 0, 'v8', 'Denim', 'casual,streetwear', 'S,M,L,XL', 'Blue', 17, 4.6, 19, 'Light-wash slim-tapered jeans with a mid rise and light distressing.'],
    // SHOES
    ['s01', 'Noir Pointed Stiletto Pumps', 'shoes', 'Heels', 85000, 0, 'official', 'Leather', 'leather,evening', '36,37,38,39,40,41', 'Black', 18, 4.8, 42, 'Pointed-toe leather pumps set on a 95mm stiletto heel with a cushioned insole.'],
    ['s02', 'Noir Strappy Heeled Sandals', 'shoes', 'Heels', 92000, 10, 'v5', 'Leather', 'leather,evening', '36,37,38,39,40,41', 'Black', 12, 4.8, 31, 'Delicate ankle straps and an open toe on a comfortable block heel.'],
    ['s03', 'Ivory Leather Sneakers', 'shoes', 'Sneakers', 98000, 0, 'v8', 'Leather', 'leather,everyday', '40,41,42,43,44,45', 'White', 20, 4.8, 37, 'Clean white leather sneakers with a tonal rubber cup sole.'],
    ['s04', 'Court Low-Top Sneakers', 'shoes', 'Sneakers', 42000, 15, 'v8', 'Leather', 'leather,everyday', '40,41,42,43,44,45', 'White', 16, 4.7, 28, 'A court-inspired low-top with perforated detailing and a padded collar.'],
    ['s05', 'Noir Leather Sandals', 'shoes', 'Sandals', 58000, 0, 'v5', 'Leather', 'leather,everyday', '36,37,38,39,40,41', 'Black', 22, 4.7, 24, 'Wide-strap leather sandals with a contoured footbed.'],
    ['s06', 'Noir Block-Heel Ankle Boots', 'shoes', 'Boots', 125000, 0, 'v5', 'Leather', 'leather,everyday', '36,37,38,39,40,41', 'Black', 9, 4.9, 26, 'Ankle boots on a 70mm block heel with a side zip and a soft leather lining.'],
    ['s07', 'Ivory Flat Sandals', 'shoes', 'Flats', 49000, 0, 'official', 'Leather', 'leather,everyday,bridal', '36,37,38,39,40,41', 'Ivory', 26, 4.7, 33, 'Minimal ivory flat sandals with a slim ankle strap.'],
    ['s08', 'Cognac Leather Derby Shoes', 'shoes', 'Formal Shoes', 115000, 0, 'v5', 'Leather', 'leather', '40,41,42,43,44,45', 'Cognac', 11, 4.8, 29, 'Goodyear-welted derby shoes in burnished cognac leather.'],
    ['s09', 'Noir Horsebit Loafers', 'shoes', 'Formal Shoes', 108000, 10, 'v5', 'Leather', 'leather', '40,41,42,43,44,45', 'Black', 13, 4.8, 21, 'Black leather loafers finished with a gold-tone horsebit detail.'],
    ['s10', 'Rouge Suede Stilettos', 'shoes', 'Heels', 95000, 0, 'official', 'Suede', 'suede,evening', '36,37,38,39,40', 'Red', 8, 4.9, 18, 'Statement red suede stilettos with a pointed toe.'],
    ['s11', 'Cognac Leather Ankle Boots', 'shoes', 'Boots', 132000, 0, 'v5', 'Leather', 'leather', '40,41,42,43,44,45', 'Cognac', 7, 4.8, 15, 'Men’s cognac ankle boots with a stacked heel and elastic side panels.'],
    ['s12', 'Blush Satin Ballet Pointe Shoes', 'shoes', 'Flats', 62000, 0, 'v4', 'Satin', 'satin,bridal', '36,37,38,39,40', 'Blush', 14, 4.9, 22, 'Satin ballet pointe shoes with ribbon ties — for dancers and ballet-inspired bridal styling.'],
    ['s13', 'Noir Oxford Dress Shoes', 'shoes', 'Formal Shoes', 120000, 0, 'v5', 'Leather', 'leather', '40,41,42,43,44,45', 'Black', 10, 4.8, 27, 'Polished black Oxfords with a closed lacing and a leather sole.'],
    ['s14', 'Noir Penny Loafers', 'shoes', 'Formal Shoes', 99000, 0, 'official', 'Leather', 'leather', '40,41,42,43,44,45', 'Black', 15, 4.7, 19, 'Classic penny loafers in smooth black leather.'],
    ['s15', 'Tan Leather Slides', 'shoes', 'Sandals', 45000, 0, 'official', 'Leather', 'leather,everyday', '40,41,42,43,44,45', 'Tan', 21, 4.6, 23, 'Easy tan leather slides for resort days and relaxed weekends.'],
    // BAGS
    ['b01', 'Noir Quilted Chain Handbag', 'bags', 'Handbags', 185000, 10, 'official', 'Quilted leather', 'leather,evening', 'One Size', 'Black', 12, 4.9, 48, 'A quilted leather shoulder bag with a gold chain strap that converts to a clutch.'],
    ['b02', 'Noir Quilted Clutch', 'bags', 'Clutches', 95000, 0, 'official', 'Leather', 'leather,evening', 'One Size', 'Black', 16, 4.8, 26, 'A compact quilted clutch with a magnetic closure and a removable chain.'],
    ['b03', 'Olive Everyday Tote', 'bags', 'Totes', 120000, 0, 'v5', 'Leather', 'leather,everyday', 'One Size', 'Olive', 14, 4.8, 31, 'A structured leather tote with a padded laptop sleeve and internal zip pocket.'],
    ['b04', 'Sienna Mini Crossbody', 'bags', 'Crossbody Bags', 88000, 15, 'v5', 'Leather', 'leather,everyday', 'One Size', 'Sienna', 18, 4.7, 22, 'A mini crossbody in warm sienna leather with an adjustable strap.'],
    ['b05', 'Monochrome Top-Handle Bag', 'bags', 'Handbags', 165000, 0, 'official', 'Leather', 'leather,evening', 'One Size', 'Black,White', 7, 4.8, 17, 'A two-tone top-handle bag with a detachable shoulder strap.'],
    ['b06', 'Saddle Leather Backpack', 'bags', 'Backpacks', 135000, 0, 'v5', 'Leather', 'leather,travel', 'One Size', 'Brown', 9, 4.8, 20, 'A full-grain leather backpack with brass hardware and a padded back panel.'],
    ['b07', 'Caramel Shoulder Bag', 'bags', 'Shoulder Bags', 98000, 10, 'v5', 'Leather', 'leather,everyday', 'One Size', 'Caramel', 13, 4.8, 28, 'A softly curved shoulder bag in caramel leather with a zip closure.'],
    ['b08', 'Mustard Leather Crossbody', 'bags', 'Crossbody Bags', 92000, 0, 'v5', 'Leather', 'leather,everyday', 'One Size', 'Mustard', 10, 4.7, 14, 'A compact crossbody in mustard leather with a front flap.'],
    ['b09', 'Atelier Print Shoulder Bag', 'bags', 'Shoulder Bags', 78000, 0, 'v6', 'Printed canvas', 'everyday', 'One Size', 'Multi', 15, 4.7, 19, 'A printed canvas shoulder bag with leather trims.'],
    ['b10', 'Cognac Bifold Wallet', 'bags', 'Wallets', 42000, 0, 'v5', 'Leather', 'leather,gift', 'One Size', 'Cognac', 30, 4.8, 35, 'A slim bifold wallet with six card slots and a note compartment.'],
    ['b11', 'Executive Leather Briefcase', 'bags', 'Totes', 175000, 0, 'v5', 'Leather', 'leather,travel', 'One Size', 'Brown', 6, 4.9, 12, 'A structured briefcase with a lockable clasp and a detachable shoulder strap.'],
    ['b12', 'Weekender Leather Holdall', 'bags', 'Totes', 210000, 10, 'v5', 'Leather', 'leather,travel', 'One Size', 'Brown', 5, 4.9, 16, 'A generous leather holdall sized for cabin travel and short breaks.'],
    ['b13', 'Ivory Structured Tote', 'bags', 'Totes', 89000, 0, 'official', 'Leather', 'leather,everyday', 'One Size', 'Ivory', 17, 4.7, 21, 'An ivory tote with a clean silhouette and gold-tone feet.'],
    ['b14', 'Noir Leather Wallet', 'bags', 'Wallets', 38000, 0, 'v5', 'Leather', 'leather,gift', 'One Size', 'Black', 28, 4.7, 27, 'A black leather wallet with RFID lining and a coin pocket.'],
    ['b15', 'Monogram-Free Print Crossbody', 'bags', 'Crossbody Bags', 74000, 0, 'v6', 'Canvas', 'everyday', 'One Size', 'Multi', 12, 4.6, 13, 'A lightweight printed crossbody for travel and everyday errands.'],
    // ACCESSORIES
    ['a01', 'Noir Leather Belt', 'accessories', 'Belts', 35000, 0, 'v5', 'Leather', 'leather,everyday', '85,90,95,100,105', 'Black', 30, 4.8, 34, 'A 32mm black leather belt with a polished buckle.'],
    ['a02', 'Cognac Belt with Gold Buckle', 'accessories', 'Belts', 39000, 0, 'v5', 'Leather', 'leather,everyday', '85,90,95,100,105', 'Cognac', 24, 4.8, 29, 'A cognac leather belt finished with a gold-tone buckle.'],
    ['a03', 'Silk Print Scarf', 'accessories', 'Scarves', 28000, 0, 'official', 'Silk', 'silk,gift', 'One Size', 'Blue,Gold', 40, 4.8, 41, 'A 90cm silk twill scarf with a hand-rolled edge.'],
    ['a04', 'Amber Oversized Sunglasses', 'accessories', 'Sunglasses', 45000, 10, 'official', 'Acetate', 'everyday', 'One Size', 'Amber', 18, 4.7, 23, 'Oversized acetate sunglasses with gradient amber lenses and UV400 protection.'],
    ['a05', 'Ivory Wool Fedora', 'accessories', 'Hats', 32000, 0, 'official', 'Wool felt', 'everyday', 'S,M,L', 'Ivory', 14, 4.7, 17, 'An ivory wool-felt fedora with a grosgrain band.'],
    ['a06', 'Pearl Necklace Gift Box', 'accessories', 'Gift Sets', 48000, 0, 'v4', 'Pearl & gold-plated brass', 'bridal,gift', 'One Size', 'Pearl', 36, 4.9, 32, 'A pearl necklace presented in a gold gift box.'],
    ['a07', 'Blush Silk Tie', 'accessories', 'Ties', 22000, 0, 'official', 'Silk', 'silk,formal', 'One Size', 'Blush', 26, 4.7, 18, 'A 7.5cm blush silk tie with a subtle twill texture.'],
    ['a08', 'Tan Leather Card Holder', 'accessories', 'Card Holders', 24000, 0, 'v5', 'Leather', 'leather,gift', 'One Size', 'Tan', 33, 4.8, 26, 'A slim card holder with four slots and a centre compartment.'],
    ['a09', 'Silk Headscarf', 'accessories', 'Scarves', 22000, 0, 'official', 'Silk', 'silk', 'One Size', 'Rose', 29, 4.8, 21, 'A silk headscarf with a soft lustre — an effortless finishing touch.'],
    ['a10', 'Crystal Bridal Hair Comb', 'accessories', 'Hair Accessories', 26000, 0, 'v4', 'Zirconia', 'bridal', 'One Size', 'Silver', 15, 4.9, 19, 'A zirconia-set hair comb for brides and wedding guests.'],
    // JEWELLERY — [type, gender, materials, purity, weight, certificate, sizeLabel]
    ['j01', 'Aurum Solitaire Diamond Pendant', 'jewellery', 'Necklaces', 285000, 10, 'official', '18K Gold & Diamonds', 'necklace', '40 cm,45 cm,50 cm', 'Yellow Gold', 9, 4.9, 41, 'An 18K gold chain with a round brilliant pendant.', ['Necklace', 'her', ['18K Gold', 'Diamonds'], '18K (750)', '4.2 g', 'Hallmarked 18K · appraisal card (demo)', '40 / 45 / 50 cm']],
    ['j02', 'Oba 22K Gold Necklace & Earring Set', 'jewellery', 'Necklaces', 1250000, 0, 'v3', '22K Gold', 'necklace,bridal', 'One Size', 'Yellow Gold', 3, 5.0, 27, 'A richly worked 22K gold necklace with matching earrings.', ['Necklace', 'her', ['22K Gold', 'Original Gold'], '22K (916)', '48.6 g', 'Assay certificate · authenticity card (demo)', 'One size']],
    ['j03', 'Lumière Diamond Stud Earrings', 'jewellery', 'Earrings', 420000, 10, 'v3', 'Diamonds & Platinum', 'earrings', 'One Size', 'White', 7, 4.9, 33, 'Matched diamond studs in platinum four-claw settings.', ['Earrings', 'her', ['Diamonds', 'Platinum'], 'PT950', '2.1 g', 'Grading report (demo)', 'One size']],
    ['j04', 'Nacre Pearl Drop Earrings', 'jewellery', 'Earrings', 95000, 0, 'official', 'Pearl & 18K Gold', 'earrings', 'One Size', 'White', 20, 4.8, 29, 'Lustrous pearl drops suspended from 18K gold hooks.', ['Earrings', 'her', ['Pearl', '18K Gold'], '18K (750)', '3.4 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j05', 'Soleil 18K Gold Hoops', 'jewellery', 'Earrings', 145000, 15, 'v3', '18K Gold', 'earrings', 'One Size', 'Yellow Gold', 14, 4.8, 36, 'Lightweight polished hoops in solid 18K gold.', ['Earrings', 'her', ['18K Gold'], '18K (750)', '4.8 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j06', 'Éclat Diamond Tennis Bracelet', 'jewellery', 'Bracelets', 980000, 0, 'v3', 'Diamonds & 18K Gold', 'bracelet', '16 cm,17 cm,18 cm', 'White', 3, 5.0, 18, 'A continuous line of diamonds in an 18K gold setting.', ['Bracelet', 'her', ['Diamonds', '18K Gold'], '18K (750)', '9.6 g', 'Grading report (demo)', '16 / 17 / 18 cm']],
    ['j07', 'Trio 22K Gold Bangle Set', 'jewellery', 'Bangles', 640000, 0, 'v3', '22K Gold', 'bangle', '2.6,2.8', 'Yellow Gold', 5, 4.9, 24, 'Three sculpted 22K gold bangles designed to be worn together.', ['Bangle', 'her', ['22K Gold'], '22K (916)', '36.2 g', 'Assay certificate (demo)', '2.6 / 2.8']],
    ['j08', 'Celeste Solitaire Engagement Ring', 'jewellery', 'Rings', 1150000, 10, 'v3', 'Platinum & Diamonds', 'ring,engagement', '5,6,7,8,9', 'White', 2, 5.0, 15, 'A platinum solitaire with a brilliant-cut centre stone.', ['Ring', 'her', ['Platinum', 'Diamonds'], 'PT950', '3.9 g', 'Grading report (demo)', 'Sizes 5–9']],
    ['j09', 'Aria 18K Gold Wedding Band', 'jewellery', 'Wedding Rings', 210000, 0, 'official', '18K Gold', 'wedding-ring', '5,6,7,8,9', 'Yellow Gold', 12, 4.9, 31, 'A comfort-fit 18K gold band with a mirror polish.', ['Wedding Ring', 'her', ['18K Gold'], '18K (750)', '2.8 g', 'Hallmarked 18K (demo)', 'Sizes 5–9']],
    ['j10', 'Champagne Oval Diamond Ring', 'jewellery', 'Rings', 560000, 0, 'v3', 'Diamond & 18K Gold', 'ring', '5,6,7,8,9', 'Champagne', 4, 4.9, 12, 'An oval champagne diamond in a warm 18K gold setting.', ['Ring', 'her', ['Diamond', '18K Gold'], '18K (750)', '3.6 g', 'Gemstone report (demo)', 'Sizes 5–9']],
    ['j11', 'Jardin Emerald Pendant Necklace', 'jewellery', 'Necklaces', 480000, 10, 'v3', 'Emerald & 18K Gold', 'necklace', '45 cm', 'Green', 4, 4.9, 19, 'A pear-cut emerald pendant on an 18K gold chain.', ['Necklace', 'her', ['Emerald', '18K Gold'], '18K (750)', '5.1 g', 'Gemstone report (demo)', '45 cm']],
    ['j12', 'Halo Princess-Cut Diamond Pendant', 'jewellery', 'Pendants', 890000, 0, 'v3', 'Diamond & Platinum', 'pendant', '45 cm', 'White', 2, 5.0, 9, 'A princess-cut diamond framed by a halo of pavé stones in platinum.', ['Pendant', 'her', ['Diamond', 'Platinum'], 'PT950', '4.4 g', 'Gemstone report (demo)', '45 cm']],
    ['j13', 'Dune 18K Gold Anklet', 'jewellery', 'Anklets', 78000, 0, 'official', '18K Gold', 'anklet', '24 cm,26 cm', 'Yellow Gold', 22, 4.7, 26, 'A fine 18K gold anklet with a secure lobster clasp.', ['Anklet', 'her', ['18K Gold'], '18K (750)', '2.2 g', 'Hallmarked 18K (demo)', '24 / 26 cm']],
    ['j14', 'Nacre Pearl Strand Necklace', 'jewellery', 'Necklaces', 320000, 0, 'official', 'Pearl', 'necklace', '45 cm', 'White', 6, 4.9, 22, 'A graduated strand of lustrous pearls with a gold clasp.', ['Necklace', 'her', ['Pearl'], 'Pearl 7–8 mm', '52 g', 'Pearl authenticity card (demo)', '45 cm']],
    ['j15', 'Mariée Pearl Hair & Jewellery Set', 'jewellery', 'Bridal Sets', 265000, 15, 'v4', 'Pearl & Silver', 'bridal', 'One Size', 'White', 8, 4.8, 17, 'A bridal set of pearl pins, comb and matching studs.', ['Bridal Set', 'her', ['Pearl', 'Silver'], '925 Silver', '46 g', 'Authenticity card (demo)', 'One size']],
    ['j16', 'Halo Moissanite Ring', 'jewellery', 'Rings', 175000, 0, 'official', 'Moissanite & Silver', 'ring,engagement', '5,6,7,8,9', 'White', 11, 4.8, 28, 'A moissanite centre stone with a pavé halo in sterling silver.', ['Ring', 'her', ['Moissanite', 'Silver'], '925 Silver', '2.9 g', 'Moissanite card (demo)', 'Sizes 5–9']],
    ['j17', 'Rivière Zirconia & Pearl Necklace', 'jewellery', 'Necklaces', 120000, 0, 'official', 'Zirconia & Silver', 'necklace', '45 cm', 'White', 16, 4.7, 30, 'A sparkling zirconia necklace accented with pearl stations.', ['Necklace', 'her', ['Zirconia', 'Silver'], '925 Silver', '21 g', 'Authenticity card (demo)', '45 cm']],
    ['j18', 'Sahara 18K Gold Cuff', 'jewellery', 'Bracelets', 390000, 0, 'v3', '18K Gold', 'bracelet', 'S,M,L', 'Yellow Gold', 4, 4.9, 13, 'A hand-hammered 18K gold cuff with an open back.', ['Bracelet', 'her', ['18K Gold'], '18K (750)', '14.2 g', 'Hallmarked 18K (demo)', 'S / M / L']],
    ['j19', 'Sterling Locket Necklace', 'jewellery', 'Pendants', 68000, 0, 'official', 'Silver', 'pendant', '45 cm', 'Silver', 19, 4.7, 24, 'A sterling silver locket that opens for two photographs.', ['Pendant', 'her', ['Silver'], '925 Silver', '6.3 g', 'Hallmarked 925 (demo)', '45 cm']],
    ['j20', 'Camée Pearl & Gold Brooch', 'jewellery', 'Brooches', 135000, 0, 'v3', 'Pearl & 18K Gold', 'brooch', 'One Size', 'Gold', 7, 4.8, 11, 'A pearl-set brooch for lapels, scarves and coats.', ['Brooch', 'her', ['Pearl', '18K Gold'], '18K (750)', '9.8 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j21', 'Aso Statement Gold Earrings', 'jewellery', 'Earrings', 230000, 0, 'v3', 'Original Gold', 'earrings', 'One Size', 'Yellow Gold', 9, 4.9, 21, 'Sculptural drop earrings inspired by West African goldwork.', ['Earrings', 'her', ['Original Gold'], 'Original Gold (cast)', '11.4 g', 'Purity test card (demo)', 'One size']],
    ['j22', 'Links 18K Gold Chain Bracelet', 'jewellery', 'Bracelets', 165000, 10, 'official', '18K Gold', 'bracelet', '16 cm,17 cm,18 cm', 'Yellow Gold', 13, 4.8, 25, 'A classic link bracelet in solid 18K gold.', ['Bracelet', 'her', ['18K Gold'], '18K (750)', '5.6 g', 'Hallmarked 18K (demo)', '16 / 17 / 18 cm']],
    ['j23', 'Éternité Platinum Diamond Band', 'jewellery', 'Wedding Rings', 790000, 0, 'v3', 'Platinum & Diamonds', 'wedding-ring', '5,6,7,8,9', 'White', 3, 5.0, 14, 'A platinum band set with diamonds around the full circumference.', ['Wedding Ring', 'her', ['Platinum', 'Diamonds'], 'PT950', '3.1 g', 'Grading report (demo)', 'Sizes 5–9']],
    ['j24', 'Signet 18K Gold Ring', 'jewellery', 'Rings', 185000, 0, 'official', '18K Gold', 'ring', '5,6,7,8,9', 'Yellow Gold', 10, 4.8, 16, 'A polished 18K gold signet ring with an oval face.', ['Ring', 'her', ['18K Gold'], '18K (750)', '6.2 g', 'Hallmarked 18K (demo)', 'Sizes 5–9']],
    ['j25', 'Monarch 24K Gold Chain', 'jewellery', 'Chains', 1450000, 0, 'v3', '24K Gold', 'chain', '50 cm,55 cm,60 cm', 'Yellow Gold', 2, 5.0, 10, 'A substantial 24K gold chain with a box clasp.', ['Chain', 'him', ['24K Gold'], '24K (999)', '58 g', 'Assay certificate (demo)', '50 / 55 / 60 cm']],
    ['j26', 'Sterling Box Chain', 'jewellery', 'Chains', 85000, 0, 'official', 'Silver', 'chain', '50 cm,55 cm', 'Silver', 18, 4.7, 27, 'A sterling silver box chain that layers effortlessly.', ['Chain', 'him', ['Silver'], '925 Silver', '12.4 g', 'Hallmarked 925 (demo)', '50 / 55 cm']],
    ['j27', 'Chrono Steel Automatic Watch', 'jewellery', 'Watches', 420000, 10, 'v7', 'Stainless Steel', 'watch', 'One Size', 'Steel', 5, 4.9, 23, 'An automatic chronograph in brushed stainless steel with a mesh strap.', ['Watch', 'him', ['Stainless Steel'], '316L Steel', '148 g', 'Movement warranty card (demo)', 'One size']],
    ['j28', 'Aurum Gold Dress Watch', 'jewellery', 'Watches', 2150000, 0, 'v7', '18K Gold', 'watch', 'One Size', 'Gold', 2, 5.0, 8, 'An 18K gold dress watch with a black leather strap.', ['Watch', 'him', ['18K Gold'], '18K (750)', '96 g', 'Hallmarked 18K · warranty card (demo)', 'One size']],
    ['j29', 'Titan Field Watch', 'jewellery', 'Watches', 365000, 0, 'v7', 'Titanium', 'watch', 'One Size', 'Grey', 6, 4.8, 19, 'A lightweight titanium field watch with a sapphire crystal.', ['Watch', 'him', ['Titanium'], 'Titanium Grade 5', '74 g', 'Warranty card (demo)', 'One size']],
    ['j30', '18K Gold Court Band', 'jewellery', 'Wedding Rings', 620000, 0, 'v3', '18K Gold', 'wedding-ring', '7,8,9,10,11,12', 'Yellow Gold', 4, 4.9, 12, 'A heavy 18K gold court band with a brushed finish.', ['Wedding Ring', 'him', ['18K Gold'], '18K (750)', '6.8 g', 'Hallmarked 18K (demo)', 'Sizes 7–12']],
    ['j31', 'Classic 18K Gold Band', 'jewellery', 'Wedding Rings', 240000, 0, 'official', '18K Gold', 'wedding-ring', '7,8,9,10,11,12', 'Yellow Gold', 11, 4.8, 29, 'A traditional 18K gold wedding band.', ['Wedding Ring', 'him', ['18K Gold'], '18K (750)', '5.4 g', 'Hallmarked 18K (demo)', 'Sizes 7–12']],
    ['j32', 'Onyx & Silver Cufflinks', 'jewellery', 'Cufflinks', 95000, 0, 'official', 'Silver', 'cufflinks', 'One Size', 'Silver', 14, 4.8, 18, 'Silver cufflinks with onyx inlays and swivel backs.', ['Cufflinks', 'him', ['Silver'], '925 Silver', '9.1 g', 'Hallmarked 925 (demo)', 'One size']],
    ['j33', 'Aurum Bar Cufflinks', 'jewellery', 'Cufflinks', 210000, 0, 'v3', '18K Gold', 'cufflinks', 'One Size', 'Yellow Gold', 6, 4.9, 9, 'Minimal 18K gold bar cufflinks with a satin finish.', ['Cufflinks', 'him', ['18K Gold'], '18K (750)', '10.3 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j34', 'Solitaire Diamond Studs', 'jewellery', 'Earrings', 330000, 0, 'v3', 'Diamonds & 18K Gold', 'earrings', 'One Size', 'White', 5, 4.9, 14, 'Understated diamond studs in 18K gold.', ['Earrings', 'him', ['Diamonds', '18K Gold'], '18K (750)', '1.8 g', 'Grading report (demo)', 'One size']],
    ['j35', 'Crest 18K Signet Ring', 'jewellery', 'Rings', 275000, 0, 'v3', '18K Gold', 'ring', '7,8,9,10,11,12', 'Yellow Gold', 4, 4.9, 11, 'A men’s signet ring in solid 18K gold.', ['Ring', 'him', ['18K Gold'], '18K (750)', '8.7 g', 'Hallmarked 18K (demo)', 'Sizes 7–12']],
    ['j36', 'Heritage Leather-Strap Watch', 'jewellery', 'Watches', 195000, 15, 'v7', 'Stainless Steel', 'watch', 'One Size', 'Brown', 9, 4.8, 26, 'A steel dress watch on a hand-stitched leather strap.', ['Watch', 'him', ['Stainless Steel'], '316L Steel', '82 g', 'Warranty card (demo)', 'One size']],
    ['j37', 'Sterling Curb Bracelet', 'jewellery', 'Bracelets', 72000, 0, 'official', 'Silver', 'bracelet', '19 cm,21 cm', 'Silver', 17, 4.7, 20, 'A solid sterling silver curb bracelet.', ['Bracelet', 'him', ['Silver'], '925 Silver', '18.5 g', 'Hallmarked 925 (demo)', '19 / 21 cm']],
    ['j38', 'Monarch Gold Link Bracelet', 'jewellery', 'Bracelets', 410000, 0, 'v3', '18K Gold', 'bracelet', '19 cm,21 cm', 'Yellow Gold', 4, 4.9, 10, 'A bold 18K gold link bracelet for the modern gentleman.', ['Bracelet', 'him', ['18K Gold'], '18K (750)', '22.4 g', 'Hallmarked 18K (demo)', '19 / 21 cm']],
    ['j39', 'Aurum Lapel Pin', 'jewellery', 'Brooches', 88000, 0, 'official', '18K Gold', 'brooch', 'One Size', 'Yellow Gold', 12, 4.8, 13, 'An 18K gold lapel pin for suits and tuxedos.', ['Brooch', 'him', ['18K Gold'], '18K (750)', '3.2 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j40', 'Steel Figaro Chain', 'jewellery', 'Chains', 45000, 0, 'official', 'Stainless Steel', 'chain', '50 cm,55 cm', 'Steel', 25, 4.6, 31, 'A durable stainless steel Figaro chain.', ['Chain', 'him', ['Stainless Steel'], '316L Steel', '28 g', 'Authenticity card (demo)', '50 / 55 cm']],
    ['j41', 'Aurum 18K Gold Choker', 'jewellery', 'Necklaces', 295000, 0, 'v3', '18K Gold', 'necklace', 'One Size', 'Yellow Gold', 6, 4.9, 15, 'A polished 18K gold choker that sits at the collarbone.', ['Necklace', 'unisex', ['18K Gold'], '18K (750)', '16.9 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j42', 'Pair 22K Gold Bangles', 'jewellery', 'Bangles', 780000, 0, 'v3', '22K Gold', 'bangle', '2.6,2.8', 'Yellow Gold', 3, 4.9, 17, 'A pair of faceted 22K gold bangles.', ['Bangle', 'unisex', ['22K Gold'], '22K (916)', '41 g', 'Assay certificate (demo)', '2.6 / 2.8']],
    ['j43', 'Sterling Sculpted Cuff', 'jewellery', 'Bracelets', 110000, 0, 'official', 'Silver', 'bracelet', 'S,M', 'Silver', 12, 4.8, 19, 'A sculptural sterling silver cuff with a satin finish.', ['Bracelet', 'unisex', ['Silver'], '925 Silver', '31 g', 'Hallmarked 925 (demo)', 'S / M']],
    ['j44', 'Nacre Pearl Choker', 'jewellery', 'Necklaces', 125000, 0, 'official', 'Pearl', 'necklace', '40 cm,45 cm', 'White', 9, 4.8, 21, 'A short pearl choker with a sterling clasp.', ['Necklace', 'unisex', ['Pearl'], 'Pearl 6–7 mm', '34 g', 'Pearl authenticity card (demo)', '40 / 45 cm']],
    ['j45', 'Aurum Bar Pendant', 'jewellery', 'Pendants', 150000, 10, 'official', '18K Gold', 'pendant', '45 cm,50 cm', 'Yellow Gold', 13, 4.8, 23, 'A minimal 18K gold bar pendant on a fine chain.', ['Pendant', 'unisex', ['18K Gold'], '18K (750)', '4.9 g', 'Hallmarked 18K (demo)', '45 / 50 cm']],
    ['j46', 'Bleu Sapphire Signet Ring', 'jewellery', 'Rings', 470000, 0, 'v3', 'Sapphire & 18K Gold', 'ring', '5,6,7,8,9,10', 'Blue', 3, 4.9, 10, 'A sapphire-set signet ring in 18K gold.', ['Ring', 'unisex', ['Sapphire', '18K Gold'], '18K (750)', '7.3 g', 'Gemstone report (demo)', 'Sizes 5–10']],
    ['j47', 'Jardin Emerald Cocktail Ring', 'jewellery', 'Rings', 520000, 0, 'v3', 'Emerald & 18K Gold', 'ring', '5,6,7,8,9', 'Green', 3, 4.9, 13, 'A statement emerald ring in an 18K gold setting.', ['Ring', 'unisex', ['Emerald', '18K Gold'], '18K (750)', '5.8 g', 'Gemstone report (demo)', 'Sizes 5–9']],
    ['j48', 'Soleil Sun Pendant', 'jewellery', 'Pendants', 135000, 0, 'official', '18K Gold', 'pendant', '45 cm,50 cm', 'Yellow Gold', 15, 4.8, 20, 'A radiant sun pendant in 18K gold.', ['Pendant', 'unisex', ['18K Gold'], '18K (750)', '3.7 g', 'Hallmarked 18K (demo)', '45 / 50 cm']],
    ['j49', 'Platinum Diamond Band', 'jewellery', 'Rings', 690000, 0, 'v3', 'Platinum & Diamonds', 'ring', '5,6,7,8,9,10', 'White', 3, 4.9, 9, 'A platinum band with channel-set diamonds.', ['Ring', 'unisex', ['Platinum', 'Diamonds'], 'PT950', '4.1 g', 'Grading report (demo)', 'Sizes 5–10']],
    ['j50', 'Argent Silver Drop Earrings', 'jewellery', 'Earrings', 62000, 0, 'official', 'Silver', 'earrings', 'One Size', 'Silver', 21, 4.7, 18, 'Lightweight sterling silver drop earrings.', ['Earrings', 'unisex', ['Silver'], '925 Silver', '3.3 g', 'Hallmarked 925 (demo)', 'One size']],
    ['j51', 'Steel Link Bracelet', 'jewellery', 'Bracelets', 55000, 0, 'official', 'Stainless Steel', 'bracelet', '19 cm,21 cm', 'Black', 19, 4.6, 22, 'A black stainless steel link bracelet.', ['Bracelet', 'unisex', ['Stainless Steel'], '316L Steel', '26 g', 'Authenticity card (demo)', '19 / 21 cm']],
    ['j52', 'Moissanite Stud Earrings', 'jewellery', 'Earrings', 140000, 0, 'official', 'Moissanite & Silver', 'earrings', 'One Size', 'White', 11, 4.8, 24, 'Brilliant moissanite studs in sterling silver.', ['Earrings', 'unisex', ['Moissanite', 'Silver'], '925 Silver', '2.4 g', 'Moissanite card (demo)', 'One size']],
    ['j53', 'Zirconia Solitaire Ring', 'jewellery', 'Rings', 65000, 0, 'official', 'Zirconia & Silver', 'ring', '5,6,7,8,9,10', 'White', 20, 4.7, 27, 'An everyday zirconia solitaire in sterling silver.', ['Ring', 'unisex', ['Zirconia', 'Silver'], '925 Silver', '2.7 g', 'Authenticity card (demo)', 'Sizes 5–10']],
    ['j54', 'Beaded 18K Gold Anklet', 'jewellery', 'Anklets', 82000, 0, 'official', '18K Gold', 'anklet', '24 cm,26 cm', 'Yellow Gold', 14, 4.8, 15, 'A beaded 18K gold anklet for layering.', ['Anklet', 'unisex', ['18K Gold'], '18K (750)', '2.6 g', 'Hallmarked 18K (demo)', '24 / 26 cm']],
    ['j55', 'Fine 18K Gold Chain', 'jewellery', 'Chains', 98000, 0, 'official', '18K Gold', 'chain', '45 cm,50 cm', 'Yellow Gold', 17, 4.8, 28, 'A fine cable chain in 18K gold.', ['Chain', 'unisex', ['18K Gold'], '18K (750)', '3.1 g', 'Hallmarked 18K (demo)', '45 / 50 cm']],
    ['j56', '24K Gold Coin Pendant', 'jewellery', 'Pendants', 580000, 0, 'v3', '24K Gold', 'pendant', '50 cm,55 cm', 'Yellow Gold', 3, 4.9, 12, 'A 24K gold coin pendant on a heavy chain.', ['Pendant', 'unisex', ['24K Gold', 'Original Gold'], '24K (999)', '9.9 g', 'Assay certificate (demo)', '50 / 55 cm']],
    ['j57', 'Rivière Diamond Tennis Necklace', 'jewellery', 'Necklaces', 860000, 10, 'v3', 'Diamonds & 18K Gold', 'necklace', '45 cm,50 cm', 'White', 2, 5.0, 11, 'A diamond tennis necklace in 18K gold.', ['Necklace', 'unisex', ['Diamonds', '18K Gold'], '18K (750)', '11.2 g', 'Grading report (demo)', '45 / 50 cm']],
    ['j58', 'Soleil Gold Brooch', 'jewellery', 'Brooches', 120000, 0, 'official', '18K Gold', 'brooch', 'One Size', 'Yellow Gold', 8, 4.8, 10, 'A sculpted 18K gold brooch for blazers and coats.', ['Brooch', 'unisex', ['18K Gold'], '18K (750)', '7.4 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j59', 'Nacre Pearl Cufflinks', 'jewellery', 'Cufflinks', 105000, 0, 'official', 'Pearl & Silver', 'cufflinks', 'One Size', 'White', 9, 4.8, 12, 'Mother-of-pearl cufflinks in sterling silver.', ['Cufflinks', 'unisex', ['Pearl', 'Silver'], '925 Silver', '8.6 g', 'Hallmarked 925 (demo)', 'One size']],
    ['j60', 'Rubis Cufflink & Tie Pin Set', 'jewellery', 'Cufflinks', 115000, 0, 'v3', 'Ruby & Silver', 'cufflinks', 'One Size', 'Red', 7, 4.8, 8, 'A ruby-set cufflink and tie pin set in sterling silver.', ['Cufflinks', 'unisex', ['Ruby', 'Silver'], '925 Silver', '9.4 g', 'Gemstone report (demo)', 'One size']],
    ['j61', 'Aurum Two-Tone Watch', 'jewellery', 'Watches', 780000, 0, 'v7', '18K Gold & Steel', 'watch', 'One Size', 'Gold', 3, 4.9, 14, 'A two-tone 18K gold and steel watch on a leather strap.', ['Watch', 'unisex', ['18K Gold', 'Stainless Steel'], '18K (750)', '88 g', 'Hallmarked 18K · warranty card (demo)', 'One size']],
    ['j62', 'Aurum 18K Gold Dress Watch', 'jewellery', 'Watches', 560000, 15, 'v7', '18K Gold', 'watch', 'One Size', 'Gold', 4, 4.9, 16, 'A slim 18K gold dress watch with a champagne dial.', ['Watch', 'unisex', ['18K Gold'], '18K (750)', '79 g', 'Hallmarked 18K · warranty card (demo)', 'One size']],
    ['j63', 'Dune 18K Gold Bangle', 'jewellery', 'Bangles', 1050000, 0, 'v3', '18K Gold', 'bangle', '16 cm,17 cm,18 cm', 'Yellow Gold', 2, 5.0, 7, 'A textured 18K gold bangle with a brushed finish.', ['Bangle', 'unisex', ['18K Gold'], '18K (750)', '18.3 g', 'Hallmarked 18K (demo)', '16 / 17 / 18 cm']],
    ['j64', 'Aurum Gold Drop Earrings', 'jewellery', 'Earrings', 390000, 0, 'v3', '18K Gold', 'earrings', 'One Size', 'Yellow Gold', 4, 4.9, 12, 'Sculpted 18K gold drop earrings.', ['Earrings', 'unisex', ['18K Gold'], '18K (750)', '4.5 g', 'Hallmarked 18K (demo)', 'One size']],
    ['j65', 'Royal Bridal Jewellery Set', 'jewellery', 'Bridal Sets', 430000, 0, 'v4', '22K Gold', 'bridal', 'One Size', 'Yellow Gold', 4, 4.9, 16, 'A bridal set of necklace, earrings and tikka in 22K gold.', ['Bridal Set', 'unisex', ['22K Gold', 'Original Gold'], '22K (916)', '27.5 g', 'Assay certificate (demo)', 'One size']],
    ['j66', 'Original Gold Rope Chain', 'jewellery', 'Chains', 920000, 0, 'v3', 'Original Gold', 'chain', '50 cm,55 cm,60 cm', 'Yellow Gold', 3, 4.9, 13, 'A twisted rope chain in original gold.', ['Chain', 'unisex', ['Original Gold'], 'Original Gold (cast)', '34 g', 'Purity test card (demo)', '50 / 55 / 60 cm']]
  ];

  /* ---------------- Normalisation ---------------- */
  const HEX = { Black: '#0b0b0b', 'Champagne Gold': '#D6B77A', Gold: '#c9a24b', Ivory: '#f3eee2', Ruby: '#9b1c2e', Emerald: '#1f6b4f', 'Pink Multi': '#d8577f', Multi: '#b9583a', Charcoal: '#3a3a3c', Indigo: '#2a3b63', Blush: '#e9c3c4', Navy: '#1c2742', Burgundy: '#6d1f2e', Champagne: '#e6d3b0', 'Blue,Orange': '#1f5fa8', Crimson: '#b3202a', White: '#f7f7f5', Sage: '#a9b89a', 'Sky Blue': '#a8cbe6', Grey: '#8d8f93', 'White,Black': '#e9e9e9', Brown: '#6b4630', Sand: '#d8c7a6', 'Yellow Gold': '#d4af37', Silver: '#c9ccd1', Steel: '#9aa0a6', 'Black,White': '#222', Red: '#b3202a', Cognac: '#9a5b2e', Tan: '#b98a5a', Mustard: '#c99a2e', Caramel: '#b97a45', Sienna: '#a6522b', Rose: '#d99a9a', Amber: '#c9822b', Green: '#1f6b4f', Blue: '#1f4f9c', Pearl: '#f1ece2', 'Blue,Gold': '#274a8a', Olive: '#6b7256', 'Burgundy & Gold': '#6d1f2e', Orange: '#d9762b' };
  const NAMES = ['Adaeze O.', 'Chinedu K.', 'Amara N.', 'Tunde B.', 'Blessing E.', 'Emeka I.', 'Zainab A.', 'Funke D.', 'David O.', 'Sarah M.', 'Kemi A.', 'Uche N.', 'Tobi L.', 'Ngozi P.', 'Ibrahim S.', 'Grace U.', 'Kofi M.', 'Amina Y.', 'Chidi E.', 'Halima B.'];
  const CITIES = ['Port Harcourt', 'Lagos', 'Abuja', 'Ibadan', 'Enugu', 'Kano', 'Accra', 'London', 'Toronto', 'Dubai'];
  const TEXTS = [
    'Exactly as described. The finishing is beautiful and it arrived beautifully packaged.',
    'Wore this to a wedding in Lagos and received so many compliments. Worth every naira.',
    'Quality is top-notch and delivery to Port Harcourt was quick.',
    'The material feels luxurious. Sizing was true to the guide.',
    'Customer care was helpful on WhatsApp. I would happily order again.',
    'Beautiful piece — slightly pricier than others, but the quality justifies it.',
    'Bought as a gift and it was loved. The packaging felt genuinely premium.',
    'Fits perfectly and the colour is rich in person.'
  ];
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  LV.hash = hash;

  const NEW = ['w01', 'm01', 'j01', 'b01', 's01', 'w05', 'w21', 'm20', 'j41', 'j57', 'b12', 's09', 'a03', 'w19', 'm06', 'j65', 's12', 'b08'];
  const TREND = ['w02', 'w04', 'w20', 'w25', 'm02', 'm04', 'm14', 'm22', 's03', 's10', 'b01', 'b04', 'j05', 'j06', 'j25', 'j27', 'a04', 'w17', 'm11'];
  const BEST = ['w01', 'w06', 'w13', 'w15', 'm01', 'm04', 'm05', 'm12', 's01', 's13', 'b03', 'b10', 'j02', 'j03', 'j14', 'j22', 'a01', 'a02', 'w08'];
  const FLASH = ['w20', 'w02', 'm03', 'm14', 's04', 'b04', 'j05', 'j62', 'w13', 'm19', 'a04', 'w04'];

  LV.products = R.map((r, i) => {
    const [id, name, dept, category, price, discount, vendorId, material, tags, sizes, colours, stock, rating, reviewsCount, description, extra] = r;
    const h = hash(id);
    const vendor = LV.vendorById(vendorId);
    const p = {
      id, name, dept, category, price, discount, vendorId, vendor: vendor.name, official: vendorId === 'official',
      material, tags: tags.split(','), sizes: sizes.split(','), colours: colours.split(','),
      stock, rating, reviewsCount, description,
      images: ['images/products/' + id + '.jpg'],
      oldPrice: discount ? Math.round(price / (1 - discount / 100) / 1000) * 1000 : 0,
      inStock: stock > 0, lowStock: stock > 0 && stock <= 5,
      shipping: LV.config.shipping, createdAt: Date.now() - i * 86400000,
      flags: { isNew: NEW.includes(id), trending: TREND.includes(id), bestSeller: BEST.includes(id), flash: FLASH.includes(id) },
      swatches: colours.split(',').map((c) => ({ name: c, hex: HEX[c] || '#888' })),
      reviews: [0, 1, 2].map((n) => ({ name: NAMES[(h + n * 7) % NAMES.length], city: CITIES[(h + n * 3) % CITIES.length], rating: n === 2 ? 4 : 5, text: TEXTS[(h + n * 5) % TEXTS.length], date: ['2 days ago', '1 week ago', '3 weeks ago'][n] }))
    };
    if (extra) {
      p.type = extra[0]; p.gender = extra[1]; p.materials = extra[2]; p.purity = extra[3]; p.weight = extra[4]; p.certificate = extra[5]; p.sizeLabel = extra[6];
    }
    return p;
  });
  LV.productById = (id) => LV.getAllProducts().find((p) => p.id === id);

  /* ---------------- Coupons ---------------- */
  LV.coupons = [
    { code: 'LUXE10', type: 'percent', value: 10, min: 0, desc: '10% off your order' },
    { code: 'WELCOME5', type: 'percent', value: 5, min: 0, desc: '5% off for new customers' },
    { code: 'GOLD25', type: 'fixed', value: 25000, min: 250000, desc: '₦25,000 off orders over ₦250,000' },
    { code: 'VOGUE15', type: 'percent', value: 15, min: 500000, desc: '15% off orders over ₦500,000' },
    { code: 'FREESHIP', type: 'shipping', value: 0, min: 0, desc: 'Free express delivery' }
  ];

  /* ---------------- Editorial & looks ---------------- */
  LV.editorial = [
    { id: 'e1', tag: 'Runway Report', title: 'Colour After Dark: The Boldest Evening Codes of 2026', img: 'images/banners/editorial-1.jpg', read: '4 min read', excerpt: 'From jewel-toned gowns to liquid gold, the new evening wardrobe is unapologetically expressive.', body: ['This season the runway has rejected the idea that luxury must whisper. Jewel tones, saturated satin and generous volume are back — and they are being worn with confidence rather than caution.', 'For Nigerian occasions the message is clear: a single statement gown, anchored by fine jewellery and a structured bag, outshines an over-styled look every time. Choose one hero colour and let texture do the rest.', 'LUXE VOGUE’s edit focuses on pieces that photograph beautifully in low light: satin that catches the room, beading that moves, and silhouettes that hold their line from the first dance to the last.' ] },
    { id: 'e2', tag: 'Craft', title: 'Inside the Ateliers: Independent Designers Redefining Nigerian Luxury', img: 'images/banners/editorial-2.jpg', read: '6 min read', excerpt: 'Small studios in Lagos, Abuja and Port Harcourt are setting a new standard for tailoring.', body: ['Across the country a new generation of independent designers is treating heritage textiles — Aso-Oke, Adire, brocade — with the same discipline as any European house.', 'What separates them is not only cut but transparency: fabric origin, finishing time and pricing are discussed openly with clients.', 'On LUXE VOGUE every independent vendor is labelled clearly, so you always know whether you are buying from the Official Store or an independent studio.'] },
    { id: 'e3', tag: 'Groom', title: 'The Groom’s Guide: Tailoring for the Modern Traditional Wedding', img: 'images/banners/editorial-3.jpg', read: '5 min read', excerpt: 'Agbada, sherwani or tuxedo — how to dress for the ceremony and the reception without changing twice.', body: ['The modern groom is dressing for two audiences: family tradition and the camera. The answer is often a single well-cut outfit with a removable layer.', 'For a traditional ceremony, an embroidered Agbada or sherwani in ivory, indigo or burgundy photographs beautifully against both indoor and outdoor venues.', 'For the reception, a peak-lapel tuxedo or velvet dinner jacket in midnight blue reads as black under warm light while keeping depth in photographs.'] },
    { id: 'e4', tag: 'Jewellery', title: 'Golden Hour: Styling Fine Jewellery Every Day', img: 'images/banners/editorial-4.jpg', read: '3 min read', excerpt: 'The case for wearing your best pieces on ordinary days — and how to layer without clutter.', body: ['Fine jewellery should not live in a box waiting for weddings. A single 18K chain, a pair of hoops or a tennis bracelet elevates even a white shirt.', 'When layering, vary the lengths: a choker, a 45cm chain and a longer pendant create rhythm without tangling.', 'Always check purity and weight before you buy — every LUXE VOGUE jewellery listing shows material, purity, weight and certificate information.'] }
  ];
  LV.looks = [
    { id: 'look1', name: 'Evening Noir', tag: 'Look 01', img: 'images/banners/look-1.jpg', items: ['w01', 's01', 'b02', 'j05'] },
    { id: 'look2', name: 'Modern Tailoring', tag: 'Look 02', img: 'images/banners/look-2.jpg', items: ['m18', 'm07', 's08', 'a02'] },
    { id: 'look3', name: 'Wedding Guest', tag: 'Look 03', img: 'images/banners/look-3.jpg', items: ['w21', 's02', 'b01', 'j06'] }
  ];

  /* ---------------- Admin / marketplace mock data ---------------- */
  LV.mock = {
    customers: [
      { id: 'C-1001', name: 'Adaeze Okonkwo', email: 'adaeze@example.com', city: 'Lagos', orders: 6, spent: 1420000, joined: '2025-02-14', status: 'Active' },
      { id: 'C-1002', name: 'Chinedu Kalu', email: 'chinedu@example.com', city: 'Port Harcourt', orders: 3, spent: 615000, joined: '2025-04-02', status: 'Active' },
      { id: 'C-1003', name: 'Zainab Abubakar', email: 'zainab@example.com', city: 'Abuja', orders: 4, spent: 980000, joined: '2025-05-19', status: 'Active' },
      { id: 'C-1004', name: 'Grace Udo', email: 'grace@example.com', city: 'Uyo', orders: 2, spent: 310000, joined: '2025-07-08', status: 'Active' },
      { id: 'C-1005', name: 'David Okafor', email: 'david@example.com', city: 'Enugu', orders: 1, spent: 185000, joined: '2025-09-27', status: 'Active' },
      { id: 'C-1006', name: 'Amina Yusuf', email: 'amina@example.com', city: 'Kano', orders: 2, spent: 240000, joined: '2025-10-11', status: 'Suspended' },
      { id: 'C-1007', name: 'Sarah Mensah', email: 'sarah@example.com', city: 'Accra', orders: 5, spent: 1210000, joined: '2025-03-30', status: 'Active' },
      { id: 'C-1008', name: 'Tobi Lawal', email: 'tobi@example.com', city: 'Ibadan', orders: 2, spent: 199000, joined: '2026-01-05', status: 'Active' }
    ],
    applications: [
      { id: 'A-201', store: 'Oma Couture', owner: 'Oma Nwachukwu', city: 'Port Harcourt', category: 'Womenswear', submitted: '2026-11-28', status: 'Pending' },
      { id: 'A-202', store: 'Benin Bronze Atelier', owner: 'Osaze Igbinoba', city: 'Benin City', category: 'Jewellery', submitted: '2026-11-30', status: 'Pending' },
      { id: 'A-203', store: 'House of Satin', owner: 'Rukayat Sanni', city: 'Ilorin', category: 'Bridal', submitted: '2026-12-01', status: 'Pending' }
    ],
    complaints: [
      { id: 'T-901', customer: 'Grace Udo', subject: 'Delivery delayed by 2 days', order: 'LV-1042', status: 'Open', date: '2026-11-29' },
      { id: 'T-902', customer: 'Tobi Lawal', subject: 'Size exchange request', order: 'LV-1039', status: 'In progress', date: '2026-11-30' },
      { id: 'T-903', customer: 'Amina Yusuf', subject: 'Item differs from photo', order: 'LV-1031', status: 'Resolved', date: '2026-11-21' }
    ],
    refunds: [
      { id: 'R-301', order: 'LV-1031', customer: 'Amina Yusuf', amount: 95000, reason: 'Item not as expected', status: 'Approved', date: '2026-11-22' },
      { id: 'R-302', order: 'LV-1039', customer: 'Tobi Lawal', amount: 38000, reason: 'Wrong size', status: 'Pending', date: '2026-12-01' }
    ],
    settlements: [
      { id: 'S-501', vendor: 'Maison Adire', gross: 640000, commission: 76800, net: 563200, period: 'Nov 2026', status: 'Paid' },
      { id: 'S-502', vendor: 'Kola & Thread', gross: 820000, commission: 98400, net: 721600, period: 'Nov 2026', status: 'Paid' },
      { id: 'S-503', vendor: 'Zuri Fine Jewels', gross: 2150000, commission: 215000, net: 1935000, period: 'Nov 2026', status: 'Processing' },
      { id: 'S-504', vendor: 'Sahara Leather Co.', gross: 540000, commission: 64800, net: 475200, period: 'Nov 2026', status: 'Processing' },
      { id: 'S-505', vendor: 'Chrono Vault', gross: 1260000, commission: 126000, net: 1134000, period: 'Oct 2026', status: 'Paid' }
    ],
    banners: [
      { id: 'B-1', title: 'Hero — Luxury Has No Limits', placement: 'Homepage hero', status: 'Live', img: 'images/banners/hero-main.jpg' },
      { id: 'B-2', title: 'Announcement — Free Delivery in Port Harcourt', placement: 'Announcement bar', status: 'Live', img: '' },
      { id: 'B-3', title: 'Women’s Edit', placement: 'Homepage split', status: 'Live', img: 'images/banners/banner-women.jpg' },
      { id: 'B-4', title: 'Men’s Edit', placement: 'Homepage split', status: 'Live', img: 'images/banners/banner-men.jpg' },
      { id: 'B-5', title: 'Newsletter', placement: 'Homepage footer', status: 'Paused', img: 'images/banners/banner-newsletter.jpg' }
    ],
    promotions: [
      { id: 'P-1', name: 'Flash Sale', desc: 'Up to 20% off selected pieces', status: 'Live', ends: '2026-12-31' },
      { id: 'P-2', name: 'Wedding Season', desc: 'Bridal & groom edits', status: 'Live', ends: '2027-02-28' },
      { id: 'P-3', name: 'Black Friday', desc: 'Sitewide 15%', status: 'Scheduled', ends: '2027-11-30' }
    ],
    salesSeries: [18, 24, 21, 30, 34, 29, 41, 46, 38, 52, 49, 61] // ₦ millions, Jan–Dec (demo)
  };
})();
