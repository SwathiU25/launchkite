/* Meta Pixel (Launchkite Website, ID 2408610679953245).
   Counts three things: a page visit, a sent booking form (Lead, fired from site.js)
   and a tap on any WhatsApp link (Contact). Kept in its own file because the site's
   security policy blocks inline scripts. */
(function () {
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('set', 'autoConfig', false, '2408610679953245'); /* stop Meta guessing button clicks ("SubscribedButtonClick"); we count only our three events */
  fbq('init', '2408610679953245');
  fbq('track', 'PageView');

  /* any WhatsApp link on the page (footer, icon, booking screen, error message) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a) fbq('track', 'Contact');
  }, true);
})();
