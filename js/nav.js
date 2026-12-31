/**
 * JerryDEALS — Shared Navigation & Mobile Drawer Controller
 */
(function () {
  function initNav() {
    var config = window.JerryStore && window.JerryStore.getConfig();
    if (config && config.whatsappDisplay) {
      document.querySelectorAll('[data-whatsapp-display]').forEach(function (element) {
        element.textContent = config.whatsappDisplay;
      });
    }

    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-carousel-track][data-carousel-direction]');
      if (!button) return;
      var track = document.getElementById(button.getAttribute('data-carousel-track'));
      if (!track) return;
      var direction = button.getAttribute('data-carousel-direction') === 'previous' ? -1 : 1;
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
    });

    var toggleBtn = document.getElementById('mobile-menu-btn');
    var mobilePanel = document.getElementById('mobile-nav-panel');
    var backdrop = document.getElementById('mobile-nav-backdrop');
    var closeBtn = document.getElementById('mobile-menu-close');
    var toggleIcon = document.getElementById('mobile-menu-icon');

    if (toggleBtn && mobilePanel) {
      function setMenuOpen(open) {
        mobilePanel.hidden = !open;
        if (backdrop) backdrop.hidden = !open;
        document.body.classList.toggle('mobile-nav-open', open);
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (toggleIcon) {
          toggleIcon.textContent = 'menu';
        }
      }

      toggleBtn.addEventListener('click', function () {
        setMenuOpen(mobilePanel.hidden);
      });

      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          setMenuOpen(false);
          toggleBtn.focus();
        });
      }

      if (backdrop) {
        backdrop.addEventListener('click', function () {
          setMenuOpen(false);
          toggleBtn.focus();
        });
      }

      mobilePanel.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
          setMenuOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !mobilePanel.hidden) {
          setMenuOpen(false);
          toggleBtn.focus();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNav);
  } else {
    initNav();
  }
})();
