// Alle forsidens adresser står her. null = siden eller butikken findes ikke endnu,
// og så skjules menupunktet eller linket. Butiksknapperne står altid.
(() => {
const LINKS={
prioritering:null,
tilDigSelv:null,
derhjemme:null,
paaArbejde:'#at-work',
kalender:null,
sigDet:null,
dineData:null,
flyt:null,
pris:null,
prioriterSammen:null,
hjaelp:'/en/support/',
privatliv:'/en/privacy/',
vilkaar:'/en/terms/',
sletKonto:'/en/delete-account/',
appStore:null,
googlePlay:null};
// "Try for free" og "Try it": butikken på telefonen. Uden butik (og på computer) føres man ned til afsnittet med butikkerne.
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
LINKS.proev=(ios?LINKS.appStore:/Android/.test(ua)?LINKS.googlePlay:null)||(document.getElementById('hent')?'#hent':'/en/#hent');
document.querySelectorAll('a[data-link]').forEach(a=>{const k=a.dataset.link,u=LINKS[k];if(u)a.href=u;else if(k!=='appStore'&&k!=='googlePlay')a.style.setProperty('display','none','important')});
// topbjælken får sin lyse flade, når man er rullet ned, og menuen lukker, når man har valgt
const tb=document.querySelector('.tb'),me=tb&&tb.querySelectorAll('details');
if(tb){const r=()=>tb.classList.toggle('rullet',scrollY>12);addEventListener('scroll',r,{passive:true});r();
addEventListener('click',e=>{me.forEach(m=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})})}
})();
