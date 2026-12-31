/**
 * JerryDEALS product catalogue.
 *
 * Product-specific details are optional. Use `priceOptions` only when a product
 * has multiple prices, for example different storage sizes or a sealed option.
 * Put product photos in the matching assets/products category folder and list
 * their paths in `images`; use the shared placeholder until photos are added.
 */
window.JERRYDEALS_PRODUCTS = [
  {
    id: 'ipad-pro-m5',
    name: 'iPad Pro M5',
    category: 'ipad',
    price: 10300,
    condition: 'PreOwned',
    storage: '256GB',
    connectivity: 'WiFi / Hotspot',
    display: '11 inches',
    conditionNotes: 'Very neat',
    images: ['assets/products/ipads/ipad-pro-m5.jpg']
  },
  {
    id: 'ipad-11th-generation',
    name: 'iPad 11th Generation',
    category: 'ipad',
    price: 5500,
    condition: 'Brand New',
    chip: 'A16',
    storage: '128GB',
    connectivity: 'WiFi Only',
    conditionNotes: 'Sealed',
    images: ['assets/products/ipads/ipad-11th-generation.jpg']
  },
  {
    id: 'samsung-galaxy-z-fold-6',
    name: 'Samsung Galaxy Z Fold 6',
    category: 'android',
    condition: 'Slightly Used',
    priceOptions: [
      { label: '256GB', storage: '256GB', price: 8900 },
      { label: '512GB', storage: '512GB', price: 9900 }
    ],
    network: 'Factory Unlocked',
    conditionNotes: 'Very neat',
    images: ['assets/products/samsung/samsung-galaxy-z-fold-6.jpg']
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    category: 'iphone',
    price: 8800,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'eSIM Unlocked',
    batteryHealth: '88%',
    colors: ['Black', 'Desert'],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-16-pro-max.jpg']
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    category: 'iphone',
    price: 8800,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'Physical SIM Unlocked',
    batteryHealth: '96%',
    colors: ['Lavender'],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-17.jpg']
  },
  {
    id: 'iphone-18-pro',
    name: 'iPhone 18 Pro',
    category: 'iphone',
    condition: 'Brand New',
    storage: '256GB',
    network: 'eSIM Unlocked',
    colors: ['Black'],
    priceOptions: [
      { label: '256GB', storage: '256GB', price: 15300 },
      { label: 'Sealed option', storage: '256GB', price: 16700 }
    ],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-18-pro.jpg']
  },
  {
    id: 'iphone-se-2',
    name: 'iPhone SE 2',
    category: 'iphone',
    price: 900,
    condition: 'Slightly Used',
    storage: '64GB',
    network: 'Factory Unlocked',
    replacedParts: ['Battery'],
    colors: ['Product Red'],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-se-2.jpg']
  },
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    category: 'iphone',
    price: 2700,
    condition: 'Slightly Used',
    storage: '128GB',
    network: 'Factory Unlocked',
    batteryHealth: '84%',
    replacedParts: ['Screen'],
    colors: ['Midnight'],
    conditionNotes: 'Neat',
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-13.jpg']
  },
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    category: 'iphone',
    price: 11300,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'eSIM Unlocked',
    batteryHealth: '90%',
    colors: ['Cosmic Orange'],
    conditionNotes: 'Very neat',
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-17-pro.jpg']
  },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    category: 'iphone',
    price: 12900,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'Physical SIM Unlocked',
    batteryHealth: '91%',
    colors: ['Silver'],
    conditionNotes: 'Very neat',
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-17-pro-max.jpg']
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    category: 'iphone',
    price: 5900,
    condition: 'Slightly Used',
    storage: '1TB',
    network: 'eSIM Unlocked',
    batteryHealth: '76%',
    faults: ['Back cracked'],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-15-pro-max.jpg']
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    category: 'iphone',
    price: 5350,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'Physical SIM Unlocked',
    batteryHealth: '90%',
    notes: 'Snapchat Ban',
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-16.jpg']
  },
  {
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    category: 'iphone',
    price: 17800,
    condition: 'Slightly Used',
    storage: '256GB',
    network: 'Physical SIM Unlocked',
    batteryHealth: '100%',
    colors: ['Glacier'],
    supportsSwap: true,
    images: ['assets/products/iphones/iphone-18-pro-max.jpg']
  },
  {
    id: 'macbook-air-18',
    name: 'MacBook Air 18',
    category: 'macbook',
    price: 2950,
    condition: 'Slightly Used',
    display: '13 inches',
    ram: '8GB',
    storage: '128GB',
    colors: ['Space Gray'],
    images: ['assets/products/macbooks/macbook-air-18.jpg']
  }
];
