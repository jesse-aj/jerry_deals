/**
 * JerryDEALS — Product Catalog Controller
 * Dynamically renders category pills and product cards from data/products.js.
 */
(function () {
  function getCategoryFromLocation() {
    var params = new URLSearchParams(window.location.search);
    var queryCat = params.get('category');
    if (queryCat) return queryCat.toLowerCase();

    var hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (!hash || hash === 'search' || hash === 'catalog-search') return 'all';
    return hash;
  }

  function initCatalog() {
    var Store = window.JerryStore;
    if (!Store) return;

    var config = Store.getConfig();
    var products = Store.getProducts();
    var pillsWrap = document.getElementById('catalog-category-pills');
    var gridEl = document.getElementById('catalog-grid');
    var mobileGroupsEl = document.getElementById('catalog-mobile-groups');
    var emptyEl = document.getElementById('catalog-empty');
    var searchInput = document.getElementById('catalog-search');
    var filterStatusEl = document.getElementById('catalog-filter-status');

    var validCategories = (config.categories || []).map(function (c) { return c.id; });
    var activeCat = getCategoryFromLocation();
    if (activeCat !== 'all' && activeCat !== 'other' && validCategories.indexOf(activeCat) === -1) {
      activeCat = 'all';
    }

    function renderPills() {
      if (!pillsWrap) return;
      var pills = [{ id: 'all', label: 'All Devices (' + products.length + ')' }].concat(
        (config.categories || []).map(function (cat) {
          return { id: cat.id, label: cat.label };
        })
      );

      pillsWrap.innerHTML = pills
        .map(function (pill) {
          var isActive = activeCat === pill.id;
          var cls = isActive
            ? 'cat-pill px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change'
            : 'cat-pill px-gutter-lg py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-sky-tint hover:text-light-primary font-label text-label-lg transition-colors duration-state-change';
          return (
            '<button type="button" role="tab" aria-selected="' +
            (isActive ? 'true' : 'false') +
            '" data-cat="' +
            Store.escapeHtml(pill.id) +
            '" class="' +
            cls +
            '">' +
            Store.escapeHtml(pill.label) +
            '</button>'
          );
        })
        .join('');
    }

    function renderGrid() {
      if (!gridEl) return;
      var q = searchInput ? searchInput.value.trim().toLowerCase() : '';

      var filtered = products.filter(function (p) {
        var matchCat = true;
        if (activeCat === 'other') {
          matchCat = p.category !== 'iphone';
        } else if (activeCat !== 'all') {
          matchCat = p.category === activeCat;
        }

        if (!matchCat) return false;
        if (!q) return true;

        var searchable = [
          p.name,
          p.category,
          Store.getCategoryLabel(p.category),
          Store.resolveSpecLabel(p, Store.getDefaultOption(p)),
          p.description
        ]
          .join(' ')
          .toLowerCase();
        return searchable.indexOf(q) !== -1;
      });

      if (filterStatusEl) {
        if (activeCat === 'other') {
          filterStatusEl.textContent = 'Showing: Other Devices (Android, MacBook & iPad)';
          filterStatusEl.hidden = false;
        } else {
          filterStatusEl.hidden = true;
        }
      }

      if (!filtered.length) {
        gridEl.innerHTML = '';
        if (mobileGroupsEl) mobileGroupsEl.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      function renderCard(product) {
        return Store.renderProductCard(product, {
          headingTag: 'h2',
          imageHeightClass: 'h-56',
          imagePaddingClass: 'p-gutter-md'
        });
      }

      gridEl.innerHTML = filtered.map(renderCard).join('');
      if (mobileGroupsEl) {
        var groups = (config.categories || [])
          .map(function (category) {
            return {
              category: category,
              products: filtered.filter(function (product) {
                return product.category === category.id;
              })
            };
          })
          .filter(function (group) { return group.products.length > 0; });

        mobileGroupsEl.innerHTML = groups.map(function (group) {
          var trackId = 'catalog-track-' + group.category.id;
          return (
            '<section class="catalog-mobile-group">' +
            '<div class="mobile-carousel-heading">' +
            '<h2 class="font-headline text-headline-md text-light-on-surface">' +
            Store.escapeHtml(group.category.label) +
            '</h2>' +
            (group.products.length > 1 ? '<div class="mobile-carousel-controls">' +
            '<button type="button" data-carousel-track="' + Store.escapeHtml(trackId) + '" data-carousel-direction="previous" aria-label="Previous ' + Store.escapeHtml(group.category.label) + '" class="carousel-arrow"><span class="material-symbols-outlined" aria-hidden="true">chevron_left</span></button>' +
            '<button type="button" data-carousel-track="' + Store.escapeHtml(trackId) + '" data-carousel-direction="next" aria-label="Next ' + Store.escapeHtml(group.category.label) + '" class="carousel-arrow"><span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></button>' +
            '</div>' : '') + '</div>' +
            '<div id="' + Store.escapeHtml(trackId) + '" class="mobile-product-track">' +
            group.products.map(renderCard).join('') +
            '</div></section>'
          );
        }).join('');
      }
    }

    if (pillsWrap) {
      pillsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat');
        if (activeCat === 'all') {
          history.replaceState(null, '', window.location.pathname);
        } else {
          history.replaceState(null, '', '#' + activeCat);
        }
        renderPills();
        renderGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderGrid);
    }

    var resetBtn = document.getElementById('catalog-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeCat = 'all';
        if (searchInput) searchInput.value = '';
        history.replaceState(null, '', window.location.pathname);
        renderPills();
        renderGrid();
      });
    }

    window.addEventListener('hashchange', function () {
      var hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
      if (hash === 'search' || hash === 'catalog-search') {
        if (searchInput) searchInput.focus();
        return;
      }
      var nextCat = getCategoryFromLocation();
      if (nextCat === 'all' || nextCat === 'other' || validCategories.indexOf(nextCat) !== -1) {
        activeCat = nextCat;
        renderPills();
        renderGrid();
      }
    });

    renderPills();
    renderGrid();

    var initialHash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if ((initialHash === 'search' || initialHash === 'catalog-search') && searchInput) {
      searchInput.focus();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalog);
  } else {
    initCatalog();
  }
})();
