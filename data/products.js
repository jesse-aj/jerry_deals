/**
 * ============================================================================
 *  JERRYDEALS — CENTRALIZED PRODUCT CATALOG
 * ============================================================================
 *
 *  HOW TO MANAGE YOUR PRODUCTS (No coding experience needed!):
 *
 *  1. CHANGE A PRICE:
 *     Find the product below and change its `price` number (in GH₵, no commas).
 *     If the product has `storageOptions` (like 128GB, 256GB, 512GB), update the
 *     `price` inside each storage option too.
 *
 *  2. MARK A PRODUCT AS UNAVAILABLE / OUT OF STOCK:
 *     Change `available: true` to `available: false`.
 *     The Buy button will automatically disable and show "Out of Stock",
 *     and any customer who already had it in their bag will be notified.
 *
 *  3. ADD A NEW PRODUCT:
 *     Copy one existing product block (from `{` to `},`), paste it inside
 *     the `PRODUCTS` list below, and give it a unique `id` (lowercase with hyphens,
 *     e.g. `'iphone-14-pro'`).
 *
 *  4. ADD OR UPDATE PRODUCT IMAGES:
 *     Put your photo inside the matching category folder under `assets/products/`:
 *       - assets/products/iphones/
 *       - assets/products/macbooks/
 *       - assets/products/ipads/
 *       - assets/products/watches/
 *       - assets/products/accessories/
 *     Then list the path(s) in `images: ['assets/products/iphones/my-photo.jpg']`.
 *     Optionally set `mobileImage` to a mobile-specific asset path; mobile cards
 *     and the detail gallery use it when present, otherwise they use `images`.
 *     If an image file is missing, a clean placeholder appears automatically.
 *
 *  5. ENABLE OR DISABLE SWAP:
 *     Set `supportsSwap: true` on an iPhone to show its "Swap" button and list it
 *     in the Swap Inquiry form. Other product categories are never swap eligible.
 *
 *  Business settings and the seller's WhatsApp number are in data/config.js.
 *
 * ============================================================================
 */

window.JERRYDEALS_PRODUCTS = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    category: 'iphone',
    price: 14500,
    shortDescription: '256GB · Titanium Blue · A18 Pro · 100% Battery',
    description:
      'Powered by the A18 Pro chip with a 6.3-inch Super Retina XDR ProMotion display, 48MP Fusion camera, and all-day battery life. Available for outright purchase or iPhone Swap.',
    badge: 'Brand New · Factory Unlocked',
    defaultStorage: '256GB',
    storageOptions: [
      { size: '128GB', price: 13200 },
      { size: '256GB', price: 14500 },
      { size: '512GB', price: 16800 }
    ],
    specifications: [
      { label: 'Display', value: '6.3"' },
      { label: 'Storage', value: '256GB' },
      { label: 'Chip', value: 'A18 Pro' },
      { label: 'Battery', value: '100%' }
    ],
    images: [
      'assets/products/iphones/iphone-16-pro.svg',
      'assets/products/iphones/iphone-16-pro-back.svg'
    ],
    mobileImage: 'assets/products/iphones/iphone-16-pro-mobile.webp',
    available: true,
    supportsSwap: true,
    featured: true
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    category: 'iphone',
    price: 11200,
    shortDescription: '128GB · Natural Titanium · A17 Pro · 96% Battery',
    description:
      'Aerospace-grade titanium design with the A17 Pro chip, customizable Action button, USB-C connectivity, and pro-grade 48MP camera system. Tested and verified in Kumasi.',
    badge: 'UK Used · Verified 96% Battery',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', price: 11200 },
      { size: '256GB', price: 12400 },
      { size: '512GB', price: 14100 }
    ],
    specifications: [
      { label: 'Display', value: '6.1"' },
      { label: 'Storage', value: '128GB' },
      { label: 'Chip', value: 'A17 Pro' },
      { label: 'Battery', value: '96%' }
    ],
    images: [
      'assets/products/iphones/iphone-15-pro.svg'
    ],
    mobileImage: 'assets/products/iphones/iphone-15-pro-mobile.webp',
    available: true,
    supportsSwap: true,
    featured: true
  },
  {
    id: 'macbook-air-13-m3',
    name: 'MacBook Air 13" M3',
    category: 'macbook',
    price: 17800,
    shortDescription: '16GB Unified Memory · 512GB SSD · Midnight',
    description:
      'Featherlight 13.6-inch Liquid Retina laptop powered by Apple M3 with 16GB unified memory, up to 18 hours of battery life, MagSafe 3 charging, and fanless silent performance.',
    badge: 'Brand New · Sealed Box',
    defaultStorage: '512GB SSD',
    storageOptions: [
      { size: '256GB SSD', price: 15900 },
      { size: '512GB SSD', price: 17800 },
      { size: '1TB SSD', price: 20500 }
    ],
    specifications: [
      { label: 'Display', value: '13.6"' },
      { label: 'Storage', value: '512GB SSD' },
      { label: 'Chip', value: 'Apple M3' },
      { label: 'Memory', value: '16GB RAM' }
    ],
    images: [
      'assets/products/macbooks/macbook-air-13-m3.svg'
    ],
    mobileImage: 'assets/products/macbooks/macbook-air-13-m3-mobile.webp',
    available: true,
    supportsSwap: false,
    featured: true
  },
  {
    id: 'ipad-air-11-m2',
    name: 'iPad Air 11" M2',
    category: 'ipad',
    price: 8900,
    shortDescription: '128GB · Wi-Fi · Liquid Retina Display',
    description:
      'Supercharged by the Apple M2 chip with an 11-inch Liquid Retina display, landscape 12MP Ultra Wide front camera, Touch ID, and Apple Pencil Pro support for study and creative work.',
    badge: 'Brand New · Wi-Fi Model',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', price: 8900 },
      { size: '256GB', price: 10200 },
      { size: '512GB', price: 12400 }
    ],
    specifications: [
      { label: 'Display', value: '11"' },
      { label: 'Storage', value: '128GB' },
      { label: 'Chip', value: 'Apple M2' },
      { label: 'Connect', value: 'Wi-Fi 6E' }
    ],
    images: [
      'assets/products/ipads/ipad-air-11-m2.svg'
    ],
    mobileImage: 'assets/products/ipads/ipad-air-11-m2-mobile.webp',
    available: true,
    supportsSwap: false,
    featured: false
  },
  {
    id: 'apple-watch-series-10',
    name: 'Apple Watch Series 10',
    category: 'watch',
    price: 6400,
    shortDescription: '46mm GPS · Jet Black · Sport Band',
    description:
      'Thinnest Apple Watch ever with the biggest, brightest wide-angle OLED display, faster charging, water depth and temperature sensors, and all-day fitness and heart health tracking.',
    badge: 'Brand New · 46mm GPS',
    defaultStorage: null,
    storageOptions: [],
    specifications: [
      { label: 'Case', value: '46mm' },
      { label: 'Finish', value: 'Jet Black' },
      { label: 'Chip', value: 'S10 SiP' },
      { label: 'Battery', value: '18h / Fast' }
    ],
    images: [
      'assets/products/watches/apple-watch-series-10.svg'
    ],
    mobileImage: 'assets/products/watches/apple-watch-series-10-mobile.webp',
    available: true,
    supportsSwap: false,
    featured: true
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro (2nd Gen)',
    category: 'accessories',
    price: 3600,
    shortDescription: 'USB-C MagSafe Case · Active Noise Cancellation',
    description:
      'Pro-level Active Noise Cancellation powered by the H2 chip, Adaptive Audio, Personalized Spatial Audio, dust and water resistance, and MagSafe Charging Case (USB-C).',
    badge: 'Brand New · USB-C Case',
    defaultStorage: null,
    storageOptions: [],
    specifications: [
      { label: 'Chip', value: 'Apple H2' },
      { label: 'Audio', value: 'Pro ANC' },
      { label: 'Charging', value: 'USB-C' },
      { label: 'Battery', value: 'Up to 30h' }
    ],
    images: [
      'assets/products/accessories/airpods-pro-2.svg'
    ],
    available: true,
    supportsSwap: false,
    featured: false
  }
];
