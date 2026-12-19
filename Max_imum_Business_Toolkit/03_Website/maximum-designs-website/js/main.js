(function () {
  var WA = '254112816303';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var fmt = function (n) { return 'KES ' + n.toLocaleString('en-KE'); };
  var usd = function (n) { var v = n / window.RATE; return 'about US$' + (v < 100 ? Math.round(v) : Math.round(v / 5) * 5); };
  // price tabs
  var tabs = $('#tabs'), list = $('#plist'), cats = Object.keys(window.PRICES);
  function show(cat) {
    list.innerHTML = '';
    window.PRICES[cat].forEach(function (p) {
      var d = document.createElement('div'); d.className = 'row';
      d.innerHTML = '<b></b><span class="d"></span><div class="p"></div>';
      d.children[0].textContent = p[0]; d.children[1].textContent = p[1];
      d.children[2].innerHTML = fmt(p[2]) + '<small>' + usd(p[2]) + (cat === 'Monthly retainers' ? ' / month' : '') + '</small>';
      list.appendChild(d);
    });
    tabs.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.c === cat); });
  }
  cats.forEach(function (c, i) {
    var b = document.createElement('button'); b.className = 'tab'; b.type = 'button'; b.dataset.c = c; b.textContent = c; b.setAttribute('role', 'tab');
    b.addEventListener('click', function () { show(c); }); tabs.appendChild(b);
  });
  show(cats[0]);
  // service dropdown from prices
  var sel = $('#service');
  cats.forEach(function (c) { var g = document.createElement('optgroup'); g.label = c; window.PRICES[c].forEach(function (p) { var o = document.createElement('option'); o.textContent = p[0] + ' (' + fmt(p[2]) + ')'; o.value = p[0]; g.appendChild(o); }); sel.appendChild(g); });
  var other = document.createElement('option'); other.value = 'Something else'; other.textContent = 'Something else / not sure'; sel.appendChild(other);
  // quote form -> WhatsApp or email
  var form = $('#quote');
  function msg() {
    var f = new FormData(form);
    return 'Hello Max_imum Designs! I would like a quote.\n\nName: ' + f.get('name') + '\nBusiness: ' + f.get('biz') + '\nService: ' + f.get('service') + '\nDeadline: ' + (f.get('deadline') || 'flexible') + '\nHeard about us from: ' + (f.get('source') || '-') + '\nDetails: ' + (f.get('details') || '-');
  }
  var status = $('#quote-status');
  var config = window.SUPABASE_CONFIG || {};
  function setStatus(text, link) {
    status.textContent = text;
    if (link) {
      var a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      a.rel = 'noopener';
      a.target = '_blank';
      status.appendChild(document.createTextNode(' '));
      status.appendChild(a);
    }
  }
  function externalLinks() {
    var text = msg();
    return {
      whatsapp: 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text),
      email: 'mailto:maxthompson786@gmail.com?subject=' + encodeURIComponent('Quote request') + '&body=' + encodeURIComponent(text)
    };
  }
  function saveQuote() {
    var data = new FormData(form);
    var url = String(config.url || '').replace(/\/+$/, '');
    if (!url || !config.anonKey) return Promise.resolve(false);
    return fetch(url + '/rest/v1/quote_requests', {
      method: 'POST',
      headers: {
        apikey: config.anonKey,
        Authorization: 'Bearer ' + config.anonKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        name: String(data.get('name') || '').trim(),
        business_name: String(data.get('biz') || '').trim(),
        service: String(data.get('service') || ''),
        deadline: String(data.get('deadline') || '').trim(),
        source: String(data.get('source') || ''),
        details: String(data.get('details') || '').trim()
      })
    }).then(function (response) {
      if (!response.ok) {
        return response.text().then(function (message) {
          throw new Error('Supabase rejected the request (' + response.status + '): ' + message.slice(0, 300));
        });
      }
      return true;
    });
  }
  function sendQuote(channel) {
    if (!form.reportValidity()) return;
    var links = externalLinks();
    if (!config.url || !config.anonKey) {
      if (channel === 'email') location.href = links.email;
      else window.open(links.whatsapp, '_blank', 'noopener');
      return;
    }
    var buttons = form.querySelectorAll('button');
    buttons.forEach(function (button) { button.disabled = true; });
    setStatus('Sending your quote request securely...');
    saveQuote().then(function () {
      setStatus('Your request has been saved. Continue by ' + (channel === 'email' ? 'email' : 'WhatsApp') + ':', {
        href: links[channel],
        label: channel === 'email' ? 'Open email' : 'Open WhatsApp'
      });
    }).catch(function (error) {
      console.error(error);
      setStatus('We could not save your request. You can still send it directly:', {
        href: links[channel],
        label: channel === 'email' ? 'Open email' : 'Open WhatsApp'
      });
    }).then(function () {
      buttons.forEach(function (button) { button.disabled = false; });
    });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); sendQuote('whatsapp'); });
  $('#emailbtn').addEventListener('click', function () { sendQuote('email'); });
  // mobile menu
  var m = $('.menu'), ul = $('.nav ul'); m.addEventListener('click', function () { var o = ul.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
  ul.addEventListener('click', function () { ul.classList.remove('open'); });
  // lightbox
  var lb = $('.lb'), lbi = $('.lb img');
  document.querySelectorAll('.work figure').forEach(function (f) { f.tabIndex = 0; var open = function () { lbi.src = f.querySelector('img').src; lbi.alt = f.querySelector('img').alt; lb.classList.add('on'); }; f.addEventListener('click', open); f.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(); }); });
  lb.addEventListener('click', function () { lb.classList.remove('on'); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  $('#yr').textContent = new Date().getFullYear();
})();
