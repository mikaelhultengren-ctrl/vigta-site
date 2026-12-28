// Alle forsidens adresser står her. null = siden eller butikken findes ikke endnu,
// og så er teksten ikke et link (ingen 404).
(() => {
const LINKS={
tilDigSelv:null,
derhjemme:null,
paaArbejde:null,
pris:null,
prioriterSammen:null,
hjaelp:'/da/support/',
privatliv:'/da/privatliv/',
vilkaar:'/da/vilkaar/',
sletKonto:'/da/slet-konto/',
appStore:null,
googlePlay:null};
// "Prøv gratis" og "Prøv det": butikken på telefonen. Uden butik (og på computer) føres man ned til afsnittet med butikkerne.
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
LINKS.proev=(ios?LINKS.appStore:/Android/.test(ua)?LINKS.googlePlay:null)||'#hent';
document.querySelectorAll('a[data-link]').forEach(a=>{const u=LINKS[a.dataset.link];if(u)a.href=u});
})();
