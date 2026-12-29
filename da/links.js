// Alle forsidens adresser står her. null = siden eller butikken findes ikke endnu,
// og så skjules menupunktet eller linket. Butiksknapperne står altid.
(() => {
const LINKS={
prioritering:'/da/prioritering/',
tilDigSelv:'/da/til-dig-selv/',
derhjemme:'/da/derhjemme/',
paaArbejde:'/da/paa-arbejde/',
kalender:'/da/kalender/',
sigDet:'/da/sig-det-hoejt/',
dineData:'/da/dine-data/',
flyt:'/da/flyt-til-vigta/',
pris:'/da/pris/',
prioriterSammen:'/da/paa-arbejde/',
hjaelp:'/da/support/',
privatliv:'/da/privatliv/',
vilkaar:'/da/vilkaar/',
sletKonto:'/da/slet-konto/',
appStore:null,
googlePlay:null};
// "Prøv gratis" og "Prøv det": butikken på telefonen. Uden butik (og på computer) føres man ned til afsnittet med butikkerne.
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
LINKS.proev=(ios?LINKS.appStore:/Android/.test(ua)?LINKS.googlePlay:null)||(document.getElementById('hent')?'#hent':'/da/#hent');
document.querySelectorAll('a[data-link]').forEach(a=>{const k=a.dataset.link,u=LINKS[k];if(u)a.href=u;else if(k!=='appStore'&&k!=='googlePlay')a.style.setProperty('display','none','important')});
// topbjælken får sin lyse flade, når man er rullet ned, og menuen lukker, når man har valgt
const tb=document.querySelector('.tb'),me=tb&&tb.querySelectorAll('details');
if(tb){const r=()=>tb.classList.toggle('rullet',scrollY>12);addEventListener('scroll',r,{passive:true});r();
addEventListener('click',e=>{me.forEach(m=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})})}
})();
