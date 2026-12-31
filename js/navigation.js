/* The site uses Bootstrap's collapse CSS; no jQuery or Bootstrap JS is needed. */
(function () {
  'use strict';
  document.querySelectorAll('[data-toggle="collapse"][aria-controls]').forEach(function (button) {
    var panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    button.addEventListener('click', function () {
      var open = panel.classList.toggle('show');
      button.setAttribute('aria-expanded', String(open));
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && panel.classList.contains('show')) {
        panel.classList.remove('show');
        button.setAttribute('aria-expanded', 'false');
        button.focus();
      }
    });
  });
})();

/* One persistent interest link on content pages; the homepage already has the form. */
(function () {
  'use strict';
  var contentPages = [
    'arbeitstherapie.html',
    'ergotherapie.html',
    'faq.html',
    'kinder.html',
    'koerperlicher-bereich.html',
    'psychische-gesundheit.html',
    'ueber-mich.html',
    'videotherapie.html'
  ];
  var page = window.location.pathname.split('/').pop();
  if (contentPages.indexOf(page) === -1) return;

  var style = document.createElement('style');
  style.textContent =
    '.floating-interest-cta{position:fixed;right:20px;bottom:20px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:1000;display:inline-flex;align-items:center;justify-content:center;gap:12px;box-sizing:border-box;min-height:48px;max-width:calc(100vw - 32px);padding:10px 18px;border:1.5px solid #006600;border-radius:999px;background:#fff;color:#01354A;font:600 16px/1.2 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.16);transition:background-color .2s,box-shadow .2s,transform .2s}' +
    '.floating-interest-cta:hover{background:#f3f8f3;color:#01354A;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.2);transform:translateY(-2px)}' +
    '.floating-interest-cta:focus-visible{outline:3px solid #01354A;outline-offset:3px}' +
    '.floating-interest-cta svg{flex:none;color:#006600}' +
    '@media(max-width:767.98px){.floating-interest-cta{right:16px;bottom:16px;bottom:calc(16px + env(safe-area-inset-bottom))}}' +
    '@media(prefers-reduced-motion:reduce){.floating-interest-cta{transition:none}.floating-interest-cta:hover{transform:none}}';
  document.head.appendChild(style);

  var link = document.createElement('a');
  link.className = 'floating-interest-cta';
  link.href = '/#termininteresse';
  link.innerHTML = '<span>Interesse anmelden</span><svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  document.body.appendChild(link);
})();
