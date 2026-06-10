/* =============================================================
   SITE — Manoella Melim
   Shared behaviour: lean mobile navigation menu.
   Progressive enhancement — without JS the links remain
   reachable (panel falls back to visible flow on small screens
   only via the toggle, which is hidden when JS is off-mode N/A).
   ============================================================= */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var toggle = header.querySelector('.nav-toggle');
  var menu = header.querySelector('#navMenu') || header.querySelector('nav ul');
  if (!toggle || !menu) return;

  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(!header.classList.contains('nav-open'));
  });

  // choosing a link closes the panel
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // Escape closes
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') setOpen(false);
  });

  // returning to desktop width resets the menu
  var mq = window.matchMedia('(min-width: 721px)');
  function onChange() { if (mq.matches) setOpen(false); }
  if (mq.addEventListener) { mq.addEventListener('change', onChange); }
  else if (mq.addListener) { mq.addListener(onChange); }
})();
