# JerryDEALS Assets

Storefront assets are grouped by purpose: `brand/`, `hero/`, `placeholders/`, and `products/`.

## Preserved Brand Assets
- `brand/jerrydeals-logo.png` — Main JerryDEALS brand logo used in the top navigation bar and footer.

## How to Add Real Product Photos
1. Place your product photo inside the matching category folder using a simple, lowercase filename (for example, `iphone-16-pro.jpg` or `macbook-air-13-m3.png`):
   - `assets/products/iphones/`
   - `assets/products/macbooks/`
   - `assets/products/ipads/`
   - `assets/products/watches/`
   - `assets/products/accessories/`
   - `assets/hero/` (for the homepage hero banner)
2. Update the `images` path for that product in `data/products.js` (e.g. `'assets/products/iphones/iphone-16-pro.jpg'`).
3. If an image file is missing or unavailable, the website automatically displays `assets/placeholders/product-placeholder.svg` so the layout never breaks.
