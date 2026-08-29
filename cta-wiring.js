// Generic across every product — reads launch-config.js, wires every
// button the converter tagged with data-cta. Never edit this file per
// launch; edit launch-config.js instead.
(function () {
  var cfg = window.LAUNCH_CONFIG || {};
  document.querySelectorAll('[data-cta="download"], [data-cta="nav-download"]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (cfg.downloadUrl && !cfg.downloadUrl.startsWith('REPLACE_')) {
        window.location.href = cfg.downloadUrl;
      } else {
        console.warn('Set downloadUrl in launch-config.js');
      }
    });
  });
  document.querySelectorAll('[data-cta="buy-pro"]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (cfg.checkoutUrl && !cfg.checkoutUrl.startsWith('REPLACE_')) {
        window.location.href = cfg.checkoutUrl;
      } else {
        console.warn('Set checkoutUrl in launch-config.js');
      }
    });
  });
  document.querySelectorAll('[data-cta="watch-demo"]').forEach(function (el) {
    el.addEventListener('click', function () {
      var target = cfg.demoUrl || '#hero-demo';
      if (target === '#hero-demo') {
        var mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var section = document.getElementById('hero-demo-' + mode);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      } else if (target.startsWith('#')) {
        var el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = target;
      }
    });
  });

  // Top-nav links (Features / Compare / Pricing, etc). Each theme block
  // duplicates its sections with a "-dark"/"-light" suffixed id (same
  // pattern as the hero demo above) since both theme copies exist in the
  // DOM at once and only one is visible.
  document.querySelectorAll('[data-scroll-to]').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.getAttribute('data-scroll-to');
      var mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var section = document.getElementById(name + '-' + mode);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
