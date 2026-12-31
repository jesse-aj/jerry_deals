/**
 * JerryDEALS — Dynamic Product Detail Page Controller
 * Loads product data by ?id=<product-id> from data/products.js.
 */
(function () {
  function initProductDetail() {
    var Store = window.JerryStore;
    if (!Store) return;

    var config = Store.getConfig();
    var products = Store.getProducts();
    var params = new URLSearchParams(window.location.search);
    var requestedId = params.get('id');

    var product = requestedId
      ? Store.getProductById(requestedId)
      : (Store.getProductById(config.heroProductId) || products[0] || null);

    var contentEl = document.getElementById('detail-content');
    var notFoundEl = document.getElementById('detail-not-found');

    if (!product) {
      if (contentEl) contentEl.hidden = true;
      if (notFoundEl) notFoundEl.hidden = false;
      document.title = 'JerryDEALS — Product Not Found';
      return;
    }

    if (contentEl) contentEl.hidden = false;
    if (notFoundEl) notFoundEl.hidden = true;

    var isAvailable = product.available !== false;
    var categoryLabel = Store.getCategoryLabel(product.category);
    var storageOptions = Store.getStorageOptions(product);
    var currentStorage = Store.getDefaultStorage(product);
    var currentPrice = Store.resolveProductPrice(product, currentStorage);

    document.title = 'JerryDEALS — ' + product.name;

    // Breadcrumb
    var breadcrumbCat = document.getElementById('breadcrumb-category');
    var breadcrumbName = document.getElementById('breadcrumb-product');
    if (breadcrumbCat) {
      breadcrumbCat.textContent = categoryLabel;
      breadcrumbCat.href = 'products.html#' + encodeURIComponent(product.category);
    }
    if (breadcrumbName) {
      breadcrumbName.textContent = product.name;
    }

    // Main image & gallery thumbnails
    var mainImg = document.getElementById('main-product-img');
    var thumbsWrap = document.getElementById('detail-thumbnails');
    var imagesList = Array.isArray(product.images) && product.images.length
      ? product.images.map(function (path) { return Store.assetUrl(path, false); })
      : [Store.placeholderUrl(false)];
    var fallbackUrl = Store.placeholderUrl(false);
    var mobileGalleryEl = document.getElementById('detail-mobile-gallery');
    var mobileGalleryHint = document.getElementById('detail-gallery-hint');
    if (mobileGalleryEl) {
      var mobileImages = product.mobileImage
        ? [Store.assetUrl(product.mobileImage, false)].concat(imagesList)
        : imagesList;
      mobileGalleryEl.innerHTML = mobileImages.map(function (src, index) {
        return (
          '<div class="detail-mobile-slide">' +
          '<img src="' + Store.escapeHtml(src) +
          '" alt="' + Store.escapeHtml(product.name + ' view ' + (index + 1)) +
          '" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src=\'' +
          Store.escapeHtml(fallbackUrl) + '\'">' +
          '</div>'
        );
      }).join('');
      if (mobileGalleryHint) mobileGalleryHint.hidden = mobileImages.length <= 1;
    }

    if (mainImg) {
      mainImg.src = imagesList[0];
      mainImg.alt = product.name;
      mainImg.onerror = function () {
        Store.handleImageError(mainImg, false);
      };
    }

    if (thumbsWrap) {
      if (imagesList.length <= 1) {
        thumbsWrap.hidden = true;
      } else {
        thumbsWrap.hidden = false;
        thumbsWrap.innerHTML = imagesList
          .map(function (src, index) {
            var activeCls = index === 0
              ? 'border-2 border-light-primary'
              : 'border border-light-outline-variant hover:border-light-primary';
            return (
              '<button type="button" data-gallery-index="' +
              index +
              '" class="detail-thumb h-24 rounded-lg bg-light-surface-container-low ' +
              activeCls +
              ' p-gutter-sm flex items-center justify-center">' +
              '<img src="' +
              Store.escapeHtml(src) +
              '" alt="' +
              Store.escapeHtml(product.name + ' view ' + (index + 1)) +
              '" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src=\'' +
              Store.escapeHtml(fallbackUrl) +
              '\'" class="h-full object-contain">' +
              '</button>'
            );
          })
          .join('');

        thumbsWrap.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-gallery-index]');
          if (!btn || !mainImg) return;
          var idx = parseInt(btn.getAttribute('data-gallery-index'), 10);
          delete mainImg.dataset.fallbackApplied;
          mainImg.src = imagesList[idx] || fallbackUrl;
          thumbsWrap.querySelectorAll('.detail-thumb').forEach(function (thumb, i) {
            thumb.className = i === idx
              ? 'detail-thumb h-24 rounded-lg bg-light-surface-container-low border-2 border-light-primary p-gutter-sm flex items-center justify-center'
              : 'detail-thumb h-24 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary p-gutter-sm flex items-center justify-center';
          });
        });
      }
    }

    // Badge, title, subtitle, price, description
    var badgeEl = document.getElementById('detail-badge');
    var titleEl = document.getElementById('detail-title');
    var subtitleEl = document.getElementById('detail-subtitle');
    var priceEl = document.getElementById('detail-price');
    var descEl = document.getElementById('detail-description');

    if (badgeEl) {
      if (!isAvailable) {
        badgeEl.textContent = 'Currently Unavailable · Out of Stock';
        badgeEl.className =
          'inline-flex w-fit px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm';
      } else {
        badgeEl.textContent = product.badge || categoryLabel;
        badgeEl.className =
          'inline-flex w-fit px-gutter-sm py-gutter-xs rounded-full bg-sky-tint text-light-primary font-label text-label-sm';
      }
    }
    if (titleEl) titleEl.textContent = product.name;
    if (subtitleEl) subtitleEl.textContent = Store.resolveSpecLabel(product, currentStorage);
    if (priceEl) priceEl.textContent = Store.formatGHS(currentPrice);
    if (descEl) descEl.textContent = product.description || '';

    // Specifications Grid
    var specsWrap = document.getElementById('detail-specs-grid');
    function renderSpecs() {
      if (!specsWrap) return;
      var specs = Array.isArray(product.specifications) ? product.specifications : [];
      if (!specs.length) {
        specsWrap.hidden = true;
        return;
      }
      specsWrap.hidden = false;
      specsWrap.innerHTML = specs
        .map(function (spec) {
          var val = spec.value;
          if (currentStorage && spec.label && spec.label.toLowerCase() === 'storage') {
            val = currentStorage;
          }
          return (
            '<div class="p-gutter-sm rounded-lg bg-light-surface-container-low text-center">' +
            '<p class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">' +
            Store.escapeHtml(val) +
            '</p>' +
            '<p class="font-body text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">' +
            Store.escapeHtml(spec.label) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }
    renderSpecs();

    // Storage Capacity Selector (only when applicable)
    var storageSection = document.getElementById('detail-storage-section');
    var storageBtnsWrap = document.getElementById('detail-storage-options');

    function renderStorageOptions() {
      if (!storageSection || !storageBtnsWrap) return;
      if (!storageOptions.length) {
        storageSection.hidden = true;
        return;
      }
      storageSection.hidden = false;
      storageBtnsWrap.innerHTML = storageOptions
        .map(function (opt) {
          var isSelected = opt.size === currentStorage;
          var cls = isSelected
            ? 'storage-btn py-gutter-sm px-gutter-md rounded-lg border-2 border-light-primary bg-sky-tint font-label text-label-lg text-light-primary'
            : 'storage-btn py-gutter-sm px-gutter-md rounded-lg border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:border-light-primary';
          return (
            '<button type="button" data-storage-size="' +
            Store.escapeHtml(opt.size) +
            '" class="' +
            cls +
            '">' +
            Store.escapeHtml(opt.size) +
            '</button>'
          );
        })
        .join('');
    }

    if (storageBtnsWrap && storageOptions.length) {
      renderStorageOptions();
      storageBtnsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-storage-size]');
        if (!btn) return;
        currentStorage = btn.getAttribute('data-storage-size');
        currentPrice = Store.resolveProductPrice(product, currentStorage);
        if (priceEl) priceEl.textContent = Store.formatGHS(currentPrice);
        if (subtitleEl) subtitleEl.textContent = Store.resolveSpecLabel(product, currentStorage);
        if (buyBtn && isAvailable) {
          buyBtn.href = Store.whatsappUrl(Store.purchaseMessage(product, currentStorage));
        }
        renderStorageOptions();
        renderSpecs();
      });
    } else if (storageSection) {
      storageSection.hidden = true;
    }

    // Buy & Swap Actions
    var buyBtn = document.getElementById('detail-buy-btn');
    var buyBtnLabel = document.getElementById('detail-buy-label');
    var swapBtn = document.getElementById('detail-swap-btn');

    if (buyBtn) {
      if (!isAvailable) {
        buyBtn.setAttribute('aria-disabled', 'true');
        buyBtn.classList.add('opacity-40', 'pointer-events-none');
        buyBtn.removeAttribute('href');
        if (buyBtnLabel) buyBtnLabel.textContent = 'Currently Unavailable';
      } else {
        buyBtn.removeAttribute('aria-disabled');
        buyBtn.href = Store.whatsappUrl(Store.purchaseMessage(product, currentStorage));
        if (buyBtnLabel) buyBtnLabel.textContent = 'Buy Now';
      }
    }

    var addToBagBtn = document.getElementById('detail-add-to-bag-btn');
    if (addToBagBtn) {
      if (!isAvailable) {
        addToBagBtn.disabled = true;
      } else {
        addToBagBtn.addEventListener('click', function () {
          if (window.JerryBag) window.JerryBag.addToBag(product.id, currentStorage);
        });
      }
    }

    if (swapBtn) {
      if (product.category === 'iphone' && product.supportsSwap && isAvailable) {
        swapBtn.href = 'swap.html?target=' + encodeURIComponent(product.id);
        swapBtn.hidden = false;
      } else {
        swapBtn.hidden = true;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProductDetail);
  } else {
    initProductDetail();
  }
})();
