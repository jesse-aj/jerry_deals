/**
 * JerryDEALS — Shared Storefront Helpers & Product Card Renderer
 * Reads storefront settings from data/config.js and products from data/products.js.
 */
(function () {
  function getConfig() {
    return window.JERRYDEALS_CONFIG || {
      storeName: 'JerryDEALS',
      currencySymbol: 'GH₵',
      heroProductId: 'iphone-18-pro',
      heroImage: 'assets/hero/hero-featured.svg',
      mobileHeroImage: 'assets/hero/hero-mobile.webp',
      placeholderImage: 'assets/placeholders/product-placeholder.svg',
      heroPlaceholderImage: 'assets/placeholders/hero-placeholder.svg',
      categories: []
    };
  }

  function getProducts() {
    return Array.isArray(window.JERRYDEALS_PRODUCTS) ? window.JERRYDEALS_PRODUCTS : [];
  }

  function getProductById(id) {
    if (!id) return null;
    var products = getProducts();
    return products.find(function (p) { return p.id === id; }) || null;
  }

  function getProductByName(name) {
    if (!name) return null;
    var target = String(name).trim().toLowerCase();
    return getProducts().find(function (p) {
      return p.name && p.name.trim().toLowerCase() === target;
    }) || null;
  }

  function getCategoryLabel(categoryId) {
    var categories = getConfig().categories || [];
    var found = categories.find(function (c) { return c.id === categoryId; });
    if (found) return found.label;
    if (!categoryId) return 'Apple';
    return categoryId.charAt(0).toUpperCase() + categoryId.slice(1);
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatGHS(amount) {
    var symbol = getConfig().currencySymbol || 'GH₵';
    return symbol + ' ' + Number(amount || 0).toLocaleString('en-US');
  }

  function whatsappUrl(message) {
    var number = String(getConfig().whatsappNumber || '').replace(/\D/g, '');
    if (!/^[1-9]\d{7,14}$/.test(number)) {
      throw new Error('Configure a valid international WhatsApp number in data/config.js.');
    }
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  }

  function purchaseMessage(product, optionLabel) {
    var chosenStorage = getOptionStorage(product, optionLabel);
    var selectedOption = getPriceOptions(product).find(function (option) {
      return option.label === optionLabel;
    });
    var lines = [
      'Hello ' + getConfig().storeName + '! I would like to purchase:',
      '',
      'Product: ' + product.name,
      'Price: ' + formatGHS(resolveProductPrice(product, optionLabel))
    ];
    if (chosenStorage) lines.push('Storage: ' + chosenStorage);
    if (selectedOption && selectedOption.label !== chosenStorage) {
      lines.push('Option: ' + selectedOption.label);
    }
    lines.push('Product ID: ' + product.id);
    return lines.join('\n');
  }

  function assetUrl(relPath, isHero) {
    var config = getConfig();
    var fallback = isHero
      ? (config.heroPlaceholderImage || 'assets/placeholders/hero-placeholder.svg')
      : (config.placeholderImage || 'assets/placeholders/product-placeholder.svg');
    var chosen = relPath && String(relPath).trim() ? String(relPath).trim() : fallback;
    if (/^(https?:|data:|blob:|\/)/i.test(chosen)) {
      return chosen;
    }
    return chosen.replace(/^\.\//, '');
  }

  function placeholderUrl(isHero) {
    var config = getConfig();
    var fallback = isHero
      ? (config.heroPlaceholderImage || 'assets/placeholders/hero-placeholder.svg')
      : (config.placeholderImage || 'assets/placeholders/product-placeholder.svg');
    return fallback;
  }

  function handleImageError(imgEl, isHero) {
    if (!imgEl || imgEl.dataset.fallbackApplied === 'true') return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = placeholderUrl(Boolean(isHero));
  }

  function getProductImage(product, index) {
    var idx = typeof index === 'number' ? index : 0;
    if (product && Array.isArray(product.images) && product.images.length > idx && product.images[idx]) {
      return assetUrl(product.images[idx], false);
    }
    if (product && Array.isArray(product.images) && product.images[0]) {
      return assetUrl(product.images[0], false);
    }
    return placeholderUrl(false);
  }

  function getPriceOptions(product) {
    if (!product || !Array.isArray(product.priceOptions)) return [];
    return product.priceOptions.filter(function (option) {
      return option && option.label && typeof option.price === 'number';
    });
  }

  function getDefaultOption(product) {
    var options = getPriceOptions(product);
    return options.length ? options[0].label : '';
  }

  function getOptionStorage(product, optionLabel) {
    var options = getPriceOptions(product);
    var selected = options.find(function (option) {
      return option.label === optionLabel;
    });
    return (selected && selected.storage) || (product && product.storage) || '';
  }

  function getDefaultStorage(product) {
    return getOptionStorage(product, getDefaultOption(product));
  }

  function resolveProductPrice(product, optionLabel) {
    if (!product) return 0;
    var selectedOption = getPriceOptions(product).find(function (option) {
      return option.label === optionLabel;
    });
    if (selectedOption) return Number(selectedOption.price);
    return Number(product.price || 0);
  }

  function getProductDetails(product, optionLabel) {
    if (!product) return [];
    var details = [];
    function add(label, value) {
      if (value == null || value === '') return;
      var formatted = Array.isArray(value) ? value.filter(Boolean).join(', ') : String(value);
      if (formatted) details.push({ label: label, value: formatted });
    }

    add('Condition', product.condition);
    add('Storage', getOptionStorage(product, optionLabel));
    add('Connectivity', product.connectivity);
    add('Display', product.display);
    add('Chip', product.chip);
    add('Network', product.network);
    add('Battery Health', product.batteryHealth);
    add('Battery', product.battery);
    add('RAM', product.ram);
    add('Colours', product.colors);
    add('Condition Notes', product.conditionNotes);
    add('Replaced Parts', product.replacedParts);
    add('Faults', product.faults);
    add('Notes', product.notes);
    return details;
  }

  function resolveSpecLabel(product, optionLabel) {
    return getProductDetails(product, optionLabel).map(function (detail) {
      return detail.value;
    }).join(' · ');
  }

  function isPlaceholderImg(src, fallbackSrc) {
    if (!src) return true;
    return src === fallbackSrc || src.indexOf('product-placeholder.svg') !== -1;
  }

  function renderProductCard(product, options) {
    var opts = options || {};
    var headingTag = opts.headingTag === 'h2' ? 'h2' : 'h3';
    var imgHeightClass = opts.imageHeightClass || 'h-48';
    var imgPaddingClass = opts.imagePaddingClass || 'p-gutter-sm';
    var isAvailable = product.available !== false;
    var categoryLabel = getCategoryLabel(product.category);
    var detailHref = 'product-details.html?id=' + encodeURIComponent(product.id);
    var swapEligible = product.category === 'iphone' && product.supportsSwap;
    var swapHref = 'swap.html?target=' + encodeURIComponent(product.id);
    var imgSrc = escapeHtml(getProductImage(product, 0));
    var mobileImgSrc = product.mobileImage ? escapeHtml(assetUrl(product.mobileImage, false)) : '';
    var fallbackSrc = escapeHtml(placeholderUrl(false));
    var defaultOption = getDefaultOption(product);
    var displayPrice = resolveProductPrice(product, defaultOption);
    var productSummary = resolveSpecLabel(product, defaultOption);

    var badgeHtml = '';
    if (!isAvailable) {
      badgeHtml =
        '<span class="inline-block px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm mb-gutter-xs" data-design-text-token="label-sm">Out of Stock</span>';
    } else if (swapEligible) {
      badgeHtml =
        '<span class="inline-block px-gutter-sm py-gutter-xs rounded-full bg-sky-tint text-light-primary font-label text-label-sm mb-gutter-xs" data-design-text-token="label-sm">' +
        escapeHtml(categoryLabel) +
        ' · Swap Eligible</span>';
    } else {
      badgeHtml =
        '<span class="inline-block px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm mb-gutter-xs" data-design-text-token="label-sm">' +
        escapeHtml(categoryLabel) +
        '</span>';
    }

    var actionsHtml = '';
    if (!isAvailable) {
      actionsHtml =
        '<button type="button" disabled data-component-id="button-primary-disabled" data-component-type="button" data-component-variant="primary" class="w-full inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg opacity-40 pointer-events-none">' +
        '<span data-design-text-token="label-lg">Unavailable</span>' +
        '</button>';
    } else {
      actionsHtml =
        '<a href="' +
        escapeHtml(whatsappUrl(purchaseMessage(product, defaultOption))) +
        '" target="_blank" rel="noopener noreferrer" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="product-action-buy inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-sea-blue active:scale-[0.98] transition duration-state-change">' +
        '<span data-design-text-token="label-lg">Buy Now</span>' +
        '</a>' +
        '<button type="button" data-add-to-bag="' +
        escapeHtml(product.id) +
        '" data-add-option="' +
        escapeHtml(defaultOption) +
        '" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="product-action-secondary inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-sky-tint active:scale-[0.98] transition duration-state-change">' +
        '<span data-design-text-token="label-lg">Add to Bag</span>' +
        '</button>';

      if (swapEligible) {
        actionsHtml +=
          '<a href="' +
          escapeHtml(swapHref) +
          '" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="product-action-secondary inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-sky-tint active:scale-[0.98] transition duration-state-change">' +
          '<span data-design-text-token="label-lg">Swap</span>' +
          '</a>';
      }
    }

    return (
      '<article data-product-id="' +
      escapeHtml(product.id) +
      '" data-category="' +
      escapeHtml(product.category) +
      '" data-name="' +
      escapeHtml((product.name || '').toLowerCase()) +
      '" data-component-id="card-action" data-component-type="card" data-component-variant="action" class="product-card' +
      (mobileImgSrc ? ' has-mobile-image' : '') +
      ' flex flex-col justify-between p-gutter-lg rounded-xl bg-light-surface border border-light-outline-variant shadow-sm transition-transform duration-card-lift ease-card-lift hover:-translate-y-1 hover:shadow-md' +
      (isAvailable ? '' : ' opacity-80') +
      '">' +
      '<a href="' +
      escapeHtml(detailHref) +
      '" class="flex flex-col gap-gutter-md">' +
      '<div class="product-card-media relative w-full ' +
      imgHeightClass +
      ' rounded-lg bg-light-surface-container-low overflow-hidden flex items-center justify-center ' +
      imgPaddingClass +
      (isPlaceholderImg(imgSrc, fallbackSrc) ? ' is-fallback' : '') +
      '">' +
      '<img src="' +
      imgSrc +
      '" alt="" aria-hidden="true" onerror="this.remove()" class="product-card-media-backdrop product-card-backdrop-default">' +
      (mobileImgSrc
        ? '<img src="' +
          mobileImgSrc +
          '" alt="" aria-hidden="true" onerror="this.remove()" class="product-card-media-backdrop product-card-backdrop-mobile">'
        : '') +
      '<img src="' +
      imgSrc +
      '" alt="' +
      escapeHtml(product.name) +
      '" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src=\'' +
      fallbackSrc +
      '\';if(this.parentElement)this.parentElement.classList.add(\'is-fallback\')" class="product-card-default-image product-card-media-fg">' +
      (mobileImgSrc
        ? '<img src="' +
          mobileImgSrc +
          '" alt="" aria-hidden="true" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src=\'' +
          fallbackSrc +
          '\';if(this.parentElement)this.parentElement.classList.add(\'is-fallback\')" class="product-card-mobile-image product-card-media-fg">'
        : '') +
      '</div>' +
      '<div>' +
      badgeHtml +
      '<' +
      headingTag +
      ' class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">' +
      escapeHtml(product.name) +
      '</' +
      headingTag +
      '>' +
      '<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">' +
      escapeHtml(productSummary) +
      '</p>' +
      '</div>' +
      '<p class="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token="headline-md">' +
      escapeHtml(formatGHS(displayPrice)) +
      '</p>' +
      '</a>' +
      '<footer class="product-card-actions mt-gutter-lg grid grid-cols-2 items-center gap-gutter-sm' +
      (swapEligible ? ' product-card-actions-swap' : '') +
      '">' +
      actionsHtml +
      '</footer>' +
      '</article>'
    );
  }

  window.JerryStore = {
    getConfig: getConfig,
    getProducts: getProducts,
    getProductById: getProductById,
    getProductByName: getProductByName,
    getCategoryLabel: getCategoryLabel,
    escapeHtml: escapeHtml,
    formatGHS: formatGHS,
    whatsappUrl: whatsappUrl,
    purchaseMessage: purchaseMessage,
    assetUrl: assetUrl,
    placeholderUrl: placeholderUrl,
    handleImageError: handleImageError,
    getProductImage: getProductImage,
    getPriceOptions: getPriceOptions,
    getProductDetails: getProductDetails,
    getOptionStorage: getOptionStorage,
    getDefaultOption: getDefaultOption,
    getDefaultStorage: getDefaultStorage,
    resolveProductPrice: resolveProductPrice,
    resolveSpecLabel: resolveSpecLabel,
    renderProductCard: renderProductCard
  };
})();
