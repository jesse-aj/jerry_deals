# jerry_deals

## Project layout

```text
index.html                 Storefront home
products.html              Product catalog and search
product-details.html       Product details
swap.html                  iPhone swap inquiry
css/styles.css             Shared styles
data/config.js             Store settings and WhatsApp number
data/products.js           Product catalog and image paths
js/                        Shared storefront and page controllers
assets/
  brand/                   Store logo
  hero/                    Homepage hero artwork
  placeholders/            Fallback product and hero images
  products/                Product images by category
```

HTML pages use lowercase kebab-case names. Keep product data, business settings, application logic, and images in their respective folders.

## Updating the storefront

- Edit `data/products.js` to add or update products. Each product needs an `id`, `name`, `category`, and `images` array; use `price` for a single price. Add only the specifications that apply to that product, such as `condition`, `storage`, `network`, `batteryHealth`, `colors`, `faults`, or `notes`.
- Use `priceOptions: [{ label, price, storage? }]` when customers can choose between different prices. For example, list storage capacities as separate options, or use a label such as `Sealed option`. Do not add `priceOptions` for a product with only one price.
- Set `supportsSwap: true` only for iPhones eligible for swap. Product images can be added under the matching `assets/products/` category folder; until then, the shared placeholder is used. The optional `mobileImage` path supplies a mobile-specific card or detail-gallery image; without it, the regular `images` are used.
- Edit `data/config.js` to change the store name, WhatsApp number, currency, categories, or homepage hero settings. Enter the WhatsApp number in international digits only (for example, `233503996131`).
- Product-card and detail-page **Buy on WhatsApp** actions start a direct purchase inquiry. **Add to Bag** keeps items for a multi-product WhatsApp checkout. No payment information is collected on the website.
- Swap inquiries are limited to available iPhones marked `supportsSwap: true`. The seller reviews each inquiry manually and responds on WhatsApp; selected photos must be attached in the WhatsApp chat by the customer.
- Mobile layouts reuse the same catalog and page controllers: home and catalog products scroll as carousels, and product details use a swipeable image gallery. Desktop layouts remain unchanged.
