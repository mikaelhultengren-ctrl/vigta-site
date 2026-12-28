/* Siden til den inviterede (N797), vigta.app/i/<nøgle>. Slår invitationen op én gang og viser listens navn, fornavn og rolle.
   Siden siger ikke ja til noget og bruger ikke invitationen op. Alt fra serveren sættes ind som tekst (el), aldrig som HTML. */
(function () {
  var OPS = window.VigtaInvitation, TEKSTER = window.VigtaInvitationTekster;
  var UKENDT_LISTE = 'en delt liste';   // serverens ord, når listen intet navn har (ff_invite_preview)
  var VENT_MS = 10000;

  // ---------- sprog, enhed og nøgle ----------
  function vaelgSprog() {
    var oensker = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < oensker.length; i++) {
      var k = String(oensker[i]).toLowerCase().split('-')[0];
      if (k === 'no' || k === 'nn') k = 'nb';
      if (Object.prototype.hasOwnProperty.call(TEKSTER, k)) return k;
    }
    return 'en';
  }
  function findEnhed() {
    var ua = navigator.userAgent;
    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';   // iPad kalder sig Mac
    return 'computer';
  }
  /* Samme nøgler som serveren og appen: 64 hex-tegn eller en kode på 6 tegn. */
  function findNoegle() {
    var m = location.pathname.match(/^\/i\/([0-9a-fA-F]{64}|[A-HJ-NP-Za-hj-np-z2-9]{6})\/?$/);
    return m && m[1];
  }

  var sprog = vaelgSprog(), t = TEKSTER[sprog], enhed = findEnhed(), noegle = findNoegle();
  var link = 'https://vigta.app/i/' + noegle;
  document.documentElement.lang = sprog;

  // ---------- byggeklodser ----------
  function el(navn, attr) {
    var e = document.createElement(navn);
    for (var k in attr || {}) e.setAttribute(k, attr[k]);
    for (var i = 2; i < arguments.length; i++) if (arguments[i] != null) e.append(arguments[i]);
    return e;
  }
  function svg(navn, attr) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', navn);
    for (var k in attr) e.setAttribute(k, attr[k]);
    for (var i = 2; i < arguments.length; i++) e.append(arguments[i]);
    return e;
  }
  /* Pladsen fyldes med en funktion, så $& og lignende i et navn ikke betyder noget. */
  function fyld(skabelon, plads, vaerdi) { return skabelon.replace('{' + plads + '}', function () { return vaerdi; }); }

  function overskrift(tekst) { return el('h1', { tabindex: '-1' }, tekst); }
  function butik(slags) {
    var ios = slags === 'ios', adresse = ios ? OPS.appStore : OPS.googlePlay;
    var a = el('a', { class: 'butik', rel: 'noreferrer' },
      el('img', { src: '/invitation/billeder/' + (ios ? 'app-store' : 'google-play') + '.png', alt: '' }),
      el('span', {}, ios ? t.hentIos : t.hentAndroid, ' ', el('span', {}, ios ? 'App Store' : 'Google Play')));
    if (adresse) a.href = adresse;
    return a;
  }
  function qr() {
    var q = window.qrcode(0, 'M');
    q.addData(link);
    q.make();
    var n = q.getModuleCount(), d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + x + ' ' + y + 'h1v1h-1z';
    return el('div', { class: 'qr' }, svg('svg', { viewBox: '0 0 ' + n + ' ' + n, role: 'img', 'aria-label': t.qr, 'shape-rendering': 'crispEdges' }, svg('path', { d: d, fill: '#14181B' })));
  }
  function ikon(kopieret) {
    var attr = { 'aria-hidden': 'true', width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: kopieret ? '#0A6E56' : 'currentColor', 'stroke-width': kopieret ? 2.5 : 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    return kopieret ? svg('svg', attr, svg('path', { d: 'M20 6 9 17l-5-5' }))
      : svg('svg', attr, svg('rect', { width: 14, height: 14, x: 8, y: 8, rx: 2 }), svg('path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }));
  }
  function kopi() {
    if (!OPS.kopiLink) return null;
    var tekst = el('span', { 'aria-live': 'polite' }, t.kopi), knap = el('button', { type: 'button' }, ikon(false), tekst);
    knap.addEventListener('click', function () {
      navigator.clipboard.writeText(link).then(function () {
        knap.firstChild.replaceWith(ikon(true));
        tekst.textContent = t.kopieret;
      }, function () { /* browseren sagde nej: teksten bliver stående */ });
    });
    return el('div', { class: 'kopi' }, el('p', {}, t.kopiTekst), knap);
  }
  function opgave(navn, dag, billede, person) {
    return el('div', { class: 'opgave' }, el('span', { class: 'ring', 'aria-hidden': 'true' }),
      el('span', { class: 'navn' }, navn, el('span', { class: 'dag' }, dag)),
      el('img', { src: '/invitation/billeder/' + billede + '.jpg', alt: person }));
  }
  function nederst() {
    return el('div', { class: 'nederst' },
      el('section', { class: 'bevis' }, el('h2', {}, t.bevis), el('p', {}, t.bevisTekst),
        el('figure', {}, el('div', { class: 'eksempel' }, opgave(t.opgave1, t.dag1, 'anne', 'Anne'), opgave(t.opgave2, t.dag2, 'peter', 'Peter')),
          el('figcaption', {}, t.eksempel))),
      el('section', { class: 'svar' }, el('dl', {},
        el('div', {}, el('dt', {}, t.pris), el('dd', {}, t.prisSvar)),
        el('div', {}, el('dt', {}, t.se), el('dd', {}, t.seSvar)))));
  }

  // ---------- de tre slags indhold ----------
  function invitation(svar) {
    var navn = typeof svar.afsender === 'string' ? svar.afsender.trim() : '';
    var liste = typeof svar.liste === 'string' ? svar.liste.trim() : '';
    var rolle = svar.rolle === 'editor' ? t.editor : svar.rolle === 'viewer' ? t.viewer : null;
    var top = [
      navn ? el('div', { class: 'fra' }, el('span', { class: 'bogstav', 'aria-hidden': 'true' }, Array.from(navn)[0].toLocaleUpperCase(sprog)), el('span', {}, fyld(t.fra, 'navn', navn))) : null,
      overskrift(liste && liste !== UKENDT_LISTE ? fyld(t.titel, 'liste', liste) : t.titelUden),
      rolle ? el('p', { class: 'rolle' }, rolle) : null
    ];
    var kort = el('section', { class: 'kort' });
    if (enhed === 'computer') {
      var venstre = el('div', { class: 'invitationen' });
      venstre.append.apply(venstre, top.filter(Boolean));
      venstre.append(el('div', { class: 'butikker' }, butik('ios'), butik('android')));
      kort.append(venstre, el('div', { class: 'telefon' }, qr(), el('div', {}, el('b', {}, t.telefon), el('p', { class: 'daempet' }, t.telefonTekst))));
    } else {
      kort.append.apply(kort, top.filter(Boolean));
      kort.append(el('ol', { class: 'trin', role: 'list' },
        el('li', {}, el('b', {}, t.trin1), butik(enhed)),
        el('li', {}, el('b', {}, t.trin2), el('span', { class: 'daempet' }, t.trin2Tekst))));
      var k = kopi();
      if (k) kort.append(k);
    }
    vis([kort, nederst()], 'Vigta', enhed === 'computer');
  }
  function ugyldig() {
    vis([el('section', { class: 'kort besked' }, overskrift(t.ugyldig), el('p', {}, t.ugyldigTekst), el('p', { class: 'sidste' }, t.ugyldigJa),
      el('a', { class: 'primaer', href: '/' + sprog + '/' }, t.omVigta))], t.ugyldig);
  }
  function fejl() {
    var knap = el('button', { type: 'button', class: 'primaer' }, t.igen);
    knap.addEventListener('click', function () { knap.disabled = true; hent(true); });
    vis([el('section', { class: 'kort besked' }, overskrift(t.fejl), el('p', { class: 'sidste' }, t.fejlTekst), knap)], t.fejl);
  }

  // ---------- rammen ----------
  var indhold = el('main', { 'aria-busy': 'true' }), flyt = false;
  var side = el('div', { id: 'invitation' },
    el('header', { class: 'top' }, el('img', { src: '/invitation/billeder/vigta-navn.svg', alt: 'Vigta' })), indhold,
    el('footer', {}, el('a', { href: '/' + sprog + (sprog === 'da' ? '/privatliv/' : '/privacy/') }, t.privatliv), ' · ',
      el('a', { href: '/' + sprog + (sprog === 'da' ? '/vilkaar/' : '/terms/') }, t.vilkaar), ' · ' + t.udgiver));
  function vis(dele, titel, computer) {
    side.classList.toggle('computer', !!computer);
    indhold.replaceChildren.apply(indhold, dele);
    indhold.removeAttribute('aria-busy');
    document.title = titel;   // aldrig listens navn: titlen havner i browserens historik
    if (flyt) indhold.querySelector('h1').focus();   // efter "Prøv igen" er knappen væk
  }

  // ---------- opslaget ----------
  function hent(igen) {
    flyt = !!igen;
    var stop = new AbortController(), ur = setTimeout(function () { stop.abort(); }, VENT_MS);
    fetch(OPS.opslag, {
      method: 'POST', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: stop.signal,
      headers: { 'content-type': 'application/json', apikey: OPS.offentligNoegle },
      body: JSON.stringify({ noegle: noegle })
    }).then(function (r) {
      if (!r.ok) throw new Error('svar ' + r.status);
      return r.json();
    }).then(function (raekker) {
      if (!Array.isArray(raekker)) throw new Error('uventet svar');
      return raekker[0] || null;
    }).then(function (svar) { return function () { if (svar) invitation(svar); else ugyldig(); }; }, function () { return fejl; })
      .then(function (goer) { clearTimeout(ur); goer(); });
  }

  function begynd() {
    document.body.replaceChildren(side);
    if (noegle) hent(false); else ugyldig();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begynd); else begynd();
})();
