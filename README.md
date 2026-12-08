# LUXE VOGUE

Static storefront for LUXE VOGUE, a demo fashion marketplace: an official store, independent designers and vendors, wedding edits and the LUXE AI stylist.

Built with HTML5, CSS3 and vanilla JavaScript. There is no build step and no server-side code.

## Run locally

```
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

## Structure

- `index.html` — homepage
- the other `.html` files — catalogue, product, wedding, bag, wishlist, checkout, account, designers, vendors, dashboards and LUXE AI pages
- `assets/css/base.css` — theme, layout and shared components
- `assets/css/pages.css` — inner-page styles
- `assets/js/data.js`, `assets/js/wedding-data.js` — catalogue and marketplace demo data
- `assets/js/core.js` — store helpers, bag, wishlist and compare
- `assets/js/layout.js` — header, footer, search, drawers and the floating AI button
- the remaining scripts — one per page area (`home.js`, `catalog.js`, `product.js`, `cart.js`, `account.js`, `vendors.js`, `admin.js`, `luxe-ai.js`, `wedding.js`, `ai.js`)
- `fonts/`, `images/` — self-hosted fonts and imagery

## Demo notes

- All products, vendors, orders and reviews are demonstration data.
- Bag, wishlist, account and dashboard changes are kept in the browser's `localStorage`.
- No real payment is processed.
