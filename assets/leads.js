
(function () {
  'use strict';

  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbwHcM0tzQj6AjHFouhSkt-4-M9tPgILcsaxigqgYPSbJ8nG8fbj5p1sTlfpv6_MgLVdAA/exec';
  if (LEAD_URL.indexOf('https://script.google.com/macros/s/') !== 0) return;

  
  var LEAD_TEST = /[?&]test=1/.test(location.search);

  
  var AK = 'bg-attrib';
  function attrib() {
    var keep = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content',
                'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];
    var found = {}, any = false;
    try {
      var q = new URLSearchParams(location.search);
      keep.forEach(function (k) {
        var v = q.get(k);
        if (v) { found[k] = String(v).slice(0, 200); any = true; }
      });
    } catch (e) {}
    try {
      if (any) { sessionStorage.setItem(AK, JSON.stringify(found)); return found; }
      var saved = sessionStorage.getItem(AK);
      return saved ? JSON.parse(saved) : {};
    } catch (e) { return found; }
  }
  
  attrib();

  
  function pagePath() {
    var p = location.pathname || '/';
    var m = p.match(/^\/[^/]+-Demo(\/.*)$/);
    return m ? m[1] : p;
  }

  function sendLead(d) {
    try {
      d.page = pagePath();
      d.referrer = document.referrer || '';
      if (LEAD_TEST) d.test = true;
      var at = attrib();
      for (var k in at) { if (at.hasOwnProperty(k) && !d[k]) d[k] = at[k]; }
      fetch(LEAD_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(d)
      })['catch'](function () {  });
    } catch (e) {  }
  }
  window.bgLead = sendLead;

  
  function where(el) {
    if (!el || !el.closest) return 'page';
    if (el.closest('.wa-float')) return 'whatsapp button';
    if (el.closest('.mobile-menu')) return 'menu';
    if (el.closest('.nav')) return 'header';
    if (el.closest('#qfHost, .qf-card')) return 'quote form';
    if (el.closest('.hero, .page-head')) return 'hero';
    if (el.closest('#contact, .ci-list, .qf-contact')) return 'contact details';
    if (el.closest('.final-cta, .cta-band')) return 'call to action';
    if (el.closest('footer')) return 'footer';
    return 'page';
  }

  
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) {
      sendLead({ type: 'Call click', phone: h.slice(4), source: where(a) });
    } else if (/^https:\/\/wa\.me\//.test(h)) {
      sendLead({ type: 'WhatsApp click', source: where(a) });
    } else if (h.indexOf('mailto:') === 0) {
      sendLead({ type: 'Email click', details: h.slice(7).split('?')[0], source: where(a) });
    }
  }, true);
})();
