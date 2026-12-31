/**
 * JerryDEALS — Shared Shopping Bag Controller (localStorage + Live Catalog Sync)
 */
(function () {
  var STORAGE_KEY = 'jerrydeals_bag';

  function loadRawBag() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function normalizeBagItem(entry) {
    if (!entry || typeof entry !== 'object') return null;
    var qty = Math.max(1, parseInt(entry.qty, 10) || 1);

    if (entry.productId) {
      return {
        productId: String(entry.productId),
        option: entry.option ? String(entry.option) : (entry.storage ? String(entry.storage) : ''),
        storage: entry.storage ? String(entry.storage) : '',
        qty: qty
      };
    }

    // Backwards-compatible migration if an older bag entry only saved `name`
    if (entry.name && window.JerryStore) {
      var matched = window.JerryStore.getProductByName(entry.name);
      if (matched) {
        var inferredOption = '';
        if (entry.spec) {
          var foundOption = window.JerryStore.getPriceOptions(matched).find(function (option) {
            return entry.spec.indexOf(option.label) !== -1 ||
              (option.storage && entry.spec.indexOf(option.storage) !== -1);
          });
          if (foundOption) inferredOption = foundOption.label;
        }
        return {
          productId: matched.id,
          option: inferredOption || window.JerryStore.getDefaultOption(matched),
          storage: window.JerryStore.getOptionStorage(matched, inferredOption),
          qty: qty
        };
      }
    }
    return null;
  }

  function loadBag() {
    return loadRawBag()
      .map(normalizeBagItem)
      .filter(Boolean);
  }

  function saveBag(bag) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch (e) {}
  }

  function resolveBagEntries(bag) {
    var Store = window.JerryStore;
    return bag.map(function (entry, index) {
      var product = Store.getProductById(entry.productId);
      if (!product) {
        return {
          index: index,
          entry: entry,
          product: null,
          available: false,
          name: 'Unavailable Product',
          spec: entry.option || entry.storage || 'Removed from catalog',
          price: 0,
          lineTotal: 0,
          img: Store.placeholderUrl(false),
          detailHref: 'products.html'
        };
      }

      var option = entry.option || entry.storage || Store.getDefaultOption(product);
      var storage = Store.getOptionStorage(product, option);
      var unitPrice = Store.resolveProductPrice(product, option);
      var isAvailable = product.available !== false;

      return {
        index: index,
        entry: entry,
        product: product,
        available: isAvailable,
        name: product.name,
        spec: Store.resolveSpecLabel(product, option),
        option: option,
        storage: storage,
        price: unitPrice,
        lineTotal: isAvailable ? unitPrice * entry.qty : 0,
        img: Store.getProductImage(product, 0),
        detailHref: 'product-details.html?id=' + encodeURIComponent(product.id)
      };
    });
  }

  function showToast(message) {
    var toast = document.getElementById('jd-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'jd-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className = 'jd-toast px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-md shadow-lg flex items-center gap-gutter-sm';
      document.body.appendChild(toast);
    }
    toast.innerHTML =
      '<span class="material-symbols-outlined text-title-md text-cyan-accent" aria-hidden="true">check_circle</span>' +
      '<span>' + window.JerryStore.escapeHtml(message) + '</span>';
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function openBagDrawer() {
    var overlay = document.getElementById('bag-overlay');
    if (overlay) {
      overlay.hidden = false;
      var closeBtn = document.getElementById('close-bag-btn');
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeBagDrawer() {
    var overlay = document.getElementById('bag-overlay');
    if (overlay) overlay.hidden = true;
  }

  function renderBag() {
    var Store = window.JerryStore;
    if (!Store) return;

    var bag = loadBag();
    var resolved = resolveBagEntries(bag);

    var totalQty = bag.reduce(function (sum, item) { return sum + item.qty; }, 0);
    var subtotalAmt = resolved.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
    var hasUnavailable = resolved.some(function (item) { return !item.available; });

    var countBadge = document.getElementById('bag-count-badge');
    var drawerCount = document.getElementById('bag-drawer-count');
    var subtotalEl = document.getElementById('bag-subtotal');
    var totalEl = document.getElementById('bag-total');
    var listEl = document.getElementById('bag-items-list');
    var checkoutBtn = document.getElementById('whatsapp-checkout-btn');
    var previewEl = document.getElementById('whatsapp-preview');

    if (countBadge) countBadge.textContent = totalQty;
    if (drawerCount) drawerCount.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = Store.formatGHS(subtotalAmt);
    if (totalEl) totalEl.textContent = Store.formatGHS(subtotalAmt);

    if (checkoutBtn) {
      var disabled = bag.length === 0 || hasUnavailable;
      checkoutBtn.disabled = disabled;
      checkoutBtn.classList.toggle('opacity-40', disabled);
      checkoutBtn.classList.toggle('pointer-events-none', disabled);
    }

    if (previewEl && bag.length === 0) {
      previewEl.hidden = true;
      previewEl.innerHTML = '';
    }

    if (!listEl) return;

    if (resolved.length === 0) {
      listEl.innerHTML =
        '<div class="flex flex-col items-center justify-center text-center py-gutter-xl gap-gutter-md">' +
        '<span class="w-12 h-12 rounded-full bg-sky-tint text-light-primary flex items-center justify-center">' +
        '<span class="material-symbols-outlined text-title-lg" aria-hidden="true">shopping_bag</span>' +
        '</span>' +
        '<p class="font-body text-body-md text-light-on-surface-variant">Your bag is empty. Browse the catalog to add devices.</p>' +
        '<a href="products.html" class="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-sky-tint transition-colors duration-state-change">Browse Catalog</a>' +
        '</div>';
      return;
    }

    var fallbackUrl = Store.escapeHtml(Store.placeholderUrl(false));
    var warningBanner = hasUnavailable
      ? '<div class="p-gutter-sm rounded-md bg-light-error-container text-light-on-error-container font-body text-label-sm">Some items in your bag are currently unavailable. Please remove them before proceeding to checkout.</div>'
      : '';

    listEl.innerHTML = warningBanner + resolved.map(function (item) {
      var statusBadge = !item.available
        ? '<span class="inline-block mt-gutter-xs px-gutter-xs py-0.5 rounded bg-light-error-container text-light-on-error-container font-label text-label-sm">Out of Stock</span>'
        : '<p class="font-label text-label-lg text-light-primary tabular-nums mt-gutter-xs">' + Store.escapeHtml(Store.formatGHS(item.price)) + '</p>';

      return (
        '<div class="flex items-center gap-gutter-md p-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface">' +
        '<a href="' + Store.escapeHtml(item.detailHref) + '" class="shrink-0">' +
        '<img src="' + Store.escapeHtml(item.img) + '" alt="' + Store.escapeHtml(item.name) + '" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src=\'' + fallbackUrl + '\'" class="w-16 h-16 rounded-md bg-light-surface-container-low object-contain">' +
        '</a>' +
        '<div class="flex-1 min-w-0">' +
        '<a href="' + Store.escapeHtml(item.detailHref) + '" class="block font-title text-title-md text-light-on-surface truncate hover:text-light-primary">' + Store.escapeHtml(item.name) + '</a>' +
        '<p class="font-body text-label-sm text-light-on-surface-variant truncate">' + Store.escapeHtml(item.spec) + '</p>' +
        statusBadge +
        '</div>' +
        '<div class="flex flex-col items-end gap-gutter-xs shrink-0">' +
        '<div class="flex items-center gap-gutter-xs">' +
        '<button type="button" data-bag-qty="' + item.index + '" data-delta="-1" aria-label="Decrease quantity of ' + Store.escapeHtml(item.name) + '" class="w-7 h-7 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high flex items-center justify-center">−</button>' +
        '<span class="w-5 text-center font-mono text-mono-md tabular-nums">' + item.entry.qty + '</span>' +
        '<button type="button" data-bag-qty="' + item.index + '" data-delta="1" aria-label="Increase quantity of ' + Store.escapeHtml(item.name) + '"' + (item.available ? '' : ' disabled') + ' class="w-7 h-7 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high flex items-center justify-center disabled:opacity-40">+</button>' +
        '</div>' +
        '<button type="button" data-bag-remove="' + item.index + '" aria-label="Remove ' + Store.escapeHtml(item.name) + ' from bag" class="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors duration-state-change">' +
        '<span class="material-symbols-outlined text-body-md" aria-hidden="true">delete</span>' +
        '<span>Remove</span>' +
        '</button>' +
        '</div>' +
        '</div>'
      );
    }).join('');
  }

  function addToBag(productId, option, options) {
    var Store = window.JerryStore;
    var product = Store.getProductById(productId);
    if (!product || product.available === false) {
      showToast('This product is currently unavailable.');
      return false;
    }

    var chosenOption = option || Store.getDefaultOption(product);
    var bag = loadBag();
    var existing = bag.find(function (item) {
      return item.productId === product.id && (item.option || item.storage || '') === chosenOption;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        productId: product.id,
        option: chosenOption,
        storage: Store.getOptionStorage(product, chosenOption),
        qty: 1
      });
    }

    saveBag(bag);
    renderBag();
    showToast(product.name + ' added to bag');
    if (!options || options.openDrawer !== false) {
      openBagDrawer();
    }
    return true;
  }

  function updateQty(index, delta) {
    var bag = loadBag();
    if (!bag[index]) return;
    bag[index].qty += delta;
    if (bag[index].qty <= 0) {
      bag.splice(index, 1);
    }
    saveBag(bag);
    renderBag();
  }

  function removeItem(index) {
    var bag = loadBag();
    if (!bag[index]) return;
    bag.splice(index, 1);
    saveBag(bag);
    renderBag();
  }

  function handleCheckout() {
    var Store = window.JerryStore;
    var config = Store.getConfig();
    var bag = loadBag();
    var resolved = resolveBagEntries(bag);

    if (!resolved.length) return;
    if (resolved.some(function (item) { return !item.available; })) return;

    var lines = resolved.map(function (item) {
      var selectedOption = item.option && item.option !== item.storage ? item.option : item.storage;
      var selection = [item.storage, selectedOption !== item.storage ? selectedOption : '']
        .filter(Boolean)
        .join(', ');
      return '• ' + item.entry.qty + 'x ' + item.name +
        (selection ? ' (' + selection + ')' : '') +
        ' — ' + Store.formatGHS(item.lineTotal) +
        ' [ID: ' + item.product.id + ']';
    });
    var total = resolved.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
    var msg =
      'Hello ' +
      config.storeName +
      '! I would like to order:\n' +
      lines.join('\n') +
      '\n\nEstimated Total: ' +
      Store.formatGHS(total);

    var url = Store.whatsappUrl(msg);
    var preview = document.getElementById('whatsapp-preview');
    if (preview) {
      preview.innerHTML =
        'Order message ready for WhatsApp (' +
        Store.escapeHtml(config.whatsappDisplay) +
        '). <a href="' +
        Store.escapeHtml(url) +
        '" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-light-primary">Open WhatsApp</a>';
      preview.hidden = false;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function initBag() {
    var openBtn = document.getElementById('open-bag-btn');
    var closeBtn = document.getElementById('close-bag-btn');
    var continueBtn = document.getElementById('continue-browsing-btn');
    var overlay = document.getElementById('bag-overlay');
    var checkoutBtn = document.getElementById('whatsapp-checkout-btn');
    var listEl = document.getElementById('bag-items-list');

    if (openBtn) openBtn.addEventListener('click', openBagDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeBagDrawer);
    if (continueBtn) continueBtn.addEventListener('click', closeBagDrawer);
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);

    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeBagDrawer();
      });
    }

    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var qtyBtn = e.target.closest('[data-bag-qty]');
        if (qtyBtn) {
          var idx = parseInt(qtyBtn.getAttribute('data-bag-qty'), 10);
          var delta = parseInt(qtyBtn.getAttribute('data-delta'), 10);
          updateQty(idx, delta);
          return;
        }
        var removeBtn = e.target.closest('[data-bag-remove]');
        if (removeBtn) {
          var removeIdx = parseInt(removeBtn.getAttribute('data-bag-remove'), 10);
          removeItem(removeIdx);
        }
      });
    }

    // Delegate Add to Bag clicks on dynamically rendered product cards.
    document.addEventListener('click', function (e) {
      var buyBtn = e.target.closest('[data-add-to-bag]');
      if (!buyBtn) return;
      var productId = buyBtn.getAttribute('data-add-to-bag');
      var option = buyBtn.getAttribute('data-add-option') ||
        buyBtn.getAttribute('data-add-storage') || '';
      addToBag(productId, option);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && !overlay.hidden) {
        closeBagDrawer();
      }
    });

    window.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY) renderBag();
    });

    renderBag();
  }

  window.JerryBag = {
    addToBag: addToBag,
    updateQty: updateQty,
    removeItem: removeItem,
    open: openBagDrawer,
    close: closeBagDrawer,
    render: renderBag
  };

  // Preserve global helper name used in Stitch templates
  window.addToBag = addToBag;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBag);
  } else {
    initBag();
  }
})();
