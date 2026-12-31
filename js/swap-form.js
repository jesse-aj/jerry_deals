/**
 * JerryDEALS — iPhone Swap Inquiry Controller
 * Populates swap-eligible target devices dynamically from data/products.js.
 */
(function () {
  function initSwapForm() {
    var Store = window.JerryStore;
    if (!Store) return;

    var config = Store.getConfig();
    var products = Store.getProducts();
    var targetSelect = document.getElementById('swap-target');

    // Populate swap-eligible devices from central product catalog
    if (targetSelect) {
      var swapEligible = products.filter(function (p) {
        return p.category === 'iphone' && p.supportsSwap && p.available !== false;
      });

      if (swapEligible.length) {
        targetSelect.innerHTML = '<option value="">Select a replacement iPhone</option>' + swapEligible
          .map(function (p) {
            var defaultOption = Store.getDefaultOption(p);
            var defaultStorage = Store.getOptionStorage(p, defaultOption);
            var label = defaultStorage ? p.name + ' (' + defaultStorage + ')' : p.name;
            return (
              '<option value="' +
              Store.escapeHtml(p.id) +
              '" data-product-id="' +
              Store.escapeHtml(p.id) +
              '" data-product-storage="' +
              Store.escapeHtml(defaultStorage) +
              '" data-product-option="' +
              Store.escapeHtml(defaultOption) +
              '" data-product-name="' +
              Store.escapeHtml(p.name) +
              '">' +
              Store.escapeHtml(label) +
              ' — ' +
              Store.escapeHtml(Store.formatGHS(Store.resolveProductPrice(p, defaultOption))) +
              '</option>'
            );
          })
          .join('');
      } else {
        targetSelect.innerHTML = '<option value="">No swap-eligible devices currently available</option>';
      }

      // Pre-select device from ?target=<id or name>
      var params = new URLSearchParams(window.location.search);
      var targetParam = (params.get('target') || '').trim().toLowerCase();
      if (targetParam) {
        var matchedOption = Array.from(targetSelect.options).find(function (opt) {
          var id = (opt.getAttribute('data-product-id') || '').toLowerCase();
          var name = (opt.getAttribute('data-product-name') || '').toLowerCase();
          var val = (opt.value || '').toLowerCase();
          return id === targetParam || name === targetParam || val.indexOf(targetParam) !== -1;
        });
        if (matchedOption) {
          targetSelect.value = matchedOption.value;
        }
      }
    }

    // Smart mutual exclusion for Replaced Parts ("None (All Original)" vs others)
    var replacedBoxes = Array.from(document.querySelectorAll('input[name="replaced"]'));
    replacedBoxes.forEach(function (box) {
      box.addEventListener('change', function () {
        if (box.value.indexOf('None') === 0 && box.checked) {
          replacedBoxes.forEach(function (other) {
            if (other !== box) other.checked = false;
          });
        } else if (box.checked) {
          replacedBoxes.forEach(function (other) {
            if (other.value.indexOf('None') === 0) other.checked = false;
          });
        }
      });
    });

    // Smart mutual exclusion for Existing Faults ("No Faults" vs others)
    var faultBoxes = Array.from(document.querySelectorAll('input[name="faults"]'));
    faultBoxes.forEach(function (box) {
      box.addEventListener('change', function () {
        if (box.value === 'No Faults' && box.checked) {
          faultBoxes.forEach(function (other) {
            if (other !== box) other.checked = false;
          });
        } else if (box.checked) {
          faultBoxes.forEach(function (other) {
            if (other.value === 'No Faults') other.checked = false;
          });
        }
      });
    });

    // Photo preview
    var photoInput = document.getElementById('swap-photo-input');
    if (photoInput) {
      photoInput.addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var filenameEl = document.getElementById('swap-upload-filename');
        var previewImg = document.getElementById('swap-photo-preview');
        var previewWrap = document.getElementById('swap-photo-preview-wrap');
        if (filenameEl) filenameEl.textContent = file.name;
        var reader = new FileReader();
        reader.onload = function (ev) {
          if (previewImg) previewImg.src = ev.target.result;
          if (previewWrap) previewWrap.hidden = false;
        };
        reader.readAsDataURL(file);
      });
    }

    // Submit form -> WhatsApp Swap Inquiry
    var swapForm = document.getElementById('swap-form');
    if (swapForm) {
      swapForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var targetOption = targetSelect && targetSelect.selectedOptions[0];
        var targetProductId = targetOption ? targetOption.value : '';
        var target = targetOption ? targetOption.getAttribute('data-product-name') : '';
        var targetStorage = targetOption ? targetOption.getAttribute('data-product-storage') : '';
        var targetPurchaseOption = targetOption ? targetOption.getAttribute('data-product-option') : '';
        var targetProduct = Store.getProductById(targetProductId);
        if (!targetProduct) return;
        var model = document.getElementById('swap-model').value;
        var storage = document.getElementById('swap-storage').value;
        var battery = document.getElementById('swap-battery').value;
        var condition = document.getElementById('swap-condition').value;
        var replaced =
          replacedBoxes
            .filter(function (c) { return c.checked; })
            .map(function (c) { return c.value; })
            .join(', ') || 'None (All Original)';
        var faults =
          faultBoxes
            .filter(function (c) { return c.checked; })
            .map(function (c) { return c.value; })
            .join(', ') || 'No Faults';
        var notes = document.getElementById('swap-notes').value.trim();
        var name = document.getElementById('swap-name').value.trim();
        var location = document.getElementById('swap-location').value.trim();
        var hasPhoto = photoInput && photoInput.files && photoInput.files.length > 0;

        var msg =
          'Hello ' +
          config.storeName +
          '! I\'d like an iPhone Swap quote:\n\n' +
          '• Replacement Phone: ' +
          target +
          (targetStorage ? ' (' + targetStorage + ')' : '') +
          (targetPurchaseOption && targetPurchaseOption !== targetStorage ? ' — ' + targetPurchaseOption : '') +
          ' [Product ID: ' +
          targetProduct.id +
          ']' +
          '\n• Current Phone: ' +
          model +
          ' (' +
          storage +
          ')\n• Battery Health: ' +
          battery +
          '%\n• Condition: ' +
          condition +
          '\n• Replaced Parts: ' +
          replaced +
          '\n• Faults: ' +
          faults +
          (hasPhoto ? '\n• Device Photo: Ready to share in chat' : '') +
          (notes ? '\n• Notes: ' + notes : '') +
          '\n\nName: ' +
          name +
          '\nLocation: ' +
          location;

        var url = Store.whatsappUrl(msg);
        var preview = document.getElementById('swap-whatsapp-preview');
        if (preview) {
          preview.innerHTML =
            'Your swap inquiry is ready. The seller will manually review your phone details and respond on WhatsApp (' +
            Store.escapeHtml(config.whatsappDisplay) +
            '). Remember to attach your selected phone photo in the chat. <a href="' +
            Store.escapeHtml(url) +
            '" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-light-primary">Send on WhatsApp</a>';
          preview.hidden = false;
        }
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwapForm);
  } else {
    initSwapForm();
  }
})();
