/**
 * JerryDEALS — Homepage Controller
 * Populates hero links, category bento images, and Popular Now products dynamically.
 */
(function () {
  function initHome() {
    var Store = window.JerryStore;
    if (!Store) return;

    var config = Store.getConfig();
    var products = Store.getProducts();

    // 1. Hero section (image fallback + dynamic title & product links)
    var heroProduct = Store.getProductById(config.heroProductId)
      || products.find(function (p) { return p.category === 'iphone'; })
      || products[0]
      || null;
    var heroTitleText = config.heroTitle || (heroProduct ? heroProduct.name : '');
    var heroImg = document.getElementById('hero-img');
    if (heroImg) {
      heroImg.src = Store.assetUrl(config.heroImage, true);
      heroImg.onerror = function () {
        Store.handleImageError(heroImg, true);
      };
      if (heroTitleText) {
        heroImg.alt = heroTitleText;
      }
    }
    var mobileHeroImg = document.getElementById('hero-mobile-img');
    if (mobileHeroImg) {
      mobileHeroImg.src = Store.assetUrl(config.mobileHeroImage || config.heroImage, true);
      mobileHeroImg.onerror = function () {
        Store.handleImageError(mobileHeroImg, true);
      };
    }

    var heroTitle = document.getElementById('hero-title');
    var heroShopLink = document.getElementById('hero-shop-link');
    var heroSwapLink = document.getElementById('hero-swap-link');
    if (heroTitle && heroTitleText) heroTitle.textContent = heroTitleText;
    if (heroShopLink) {
      heroShopLink.href = 'products.html#iphone';
    }
    if (heroSwapLink) {
      if (heroProduct && heroProduct.category === 'iphone' && heroProduct.supportsSwap) {
        heroSwapLink.href = 'swap.html?target=' + encodeURIComponent(heroProduct.id);
        heroSwapLink.hidden = false;
      } else {
        heroSwapLink.hidden = true;
      }
    }

    // 2. Category Bento images (prefer configured Stitch category images, then first product image)
    var categoryImages = config.categoryImages || {};
    document.querySelectorAll('[data-category-img]').forEach(function (imgEl) {
      var catId = imgEl.getAttribute('data-category-img');
      if (categoryImages[catId]) {
        imgEl.src = Store.assetUrl(categoryImages[catId], false);
      } else {
        var match = products.find(function (p) { return p.category === catId; });
        imgEl.src = match ? Store.getProductImage(match, 0) : Store.placeholderUrl(false);
      }
      imgEl.onerror = function () {
        Store.handleImageError(imgEl, false);
      };
    });

    // 3. Popular Now grid
    var featuredGrid = document.getElementById('home-featured-grid');
    if (featuredGrid) {
      var featured = products.filter(function (p) { return p.featured; });
      if (!featured.length) featured = products;
      var displayList = featured.slice(0, 4);

      if (!displayList.length) {
        featuredGrid.innerHTML =
          '<p class="col-span-full font-body text-body-md text-light-on-surface-variant py-gutter-xl text-center">No products available right now. Add products in data/products.js.</p>';
        return;
      }

      featuredGrid.innerHTML = displayList
        .map(function (p) {
          return Store.renderProductCard(p, {
            headingTag: 'h3',
            imageHeightClass: 'h-48',
            imagePaddingClass: 'p-gutter-sm'
          });
        })
        .join('');
    }

    var iphoneTrack = document.getElementById('home-iphone-track');
    var otherTrack = document.getElementById('home-other-track');
    if (iphoneTrack) {
      iphoneTrack.innerHTML = products
        .filter(function (product) { return product.category === 'iphone'; })
        .map(function (product) { return Store.renderProductCard(product); })
        .join('');
    }
    if (otherTrack) {
      otherTrack.innerHTML = products
        .filter(function (product) { return product.category !== 'iphone'; })
        .map(function (product) { return Store.renderProductCard(product); })
        .join('');
    }

  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome);
  } else {
    initHome();
  }
})();
