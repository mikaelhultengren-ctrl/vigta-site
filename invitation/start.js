/* Kører i toppen af 404.html, som GitHub Pages svarer med på alle ukendte adresser. Er adressen /i/<nøgle>, bliver
   siden til invitationen (N797). Alle andre adresser er uændrede. */
(function () {
  if (!/^\/i(\/|$)/.test(location.pathname)) return;
  document.documentElement.classList.add('invitation');
  document.title = 'Vigta';
  var stil = document.getElementById('sitets-stil');
  if (stil) stil.remove();
  document.querySelector('meta[name="theme-color"]').content = '#DE9561';
  ['opsaetning', 'tekster', 'qrkode', 'invitation'].forEach(function (navn) {
    var s = document.createElement('script');
    s.src = '/invitation/' + navn + '.js';
    s.async = false;   // i rækkefølge
    document.head.appendChild(s);
  });
})();
