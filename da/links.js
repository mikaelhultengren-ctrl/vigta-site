// Alle forsidens adresser står her. null = siden eller butikken findes ikke endnu,
// og så skjules menupunktet eller linket. Butiksknapperne står altid.
(() => {
const LINKS={
prioritering:'/da/prioritering/',
tilDigSelv:'/da/til-dig-selv/',
derhjemme:'/da/derhjemme/',
paaArbejde:'/da/#paa-arbejde',
kalender:'/da/kalender/',
sigDet:'/da/sig-det-hoejt/',
dineData:'/da/dine-data/',
deling:'/da/deling/',
vejledninger:'/da/vejledninger/',
flyt:'/da/flyt-til-vigta/',
pris:'/da/pris/',
prioriterSammen:null,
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
tb.querySelectorAll('.bu .mg').forEach(m=>m.addEventListener('toggle',()=>{if(m.open)tb.querySelectorAll('.bu .mg[open]').forEach(x=>{if(x!==m)x.open=false})}));
addEventListener('click',e=>{me.forEach(m=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))(m===bu&&!e.target.closest('a')?rul(false):m.open=false)})});
// på computer åbner rullegardinerne, når musen rører dem. Med finger og tastatur åbner de ved tryk
const fu=[...tb.querySelectorAll('.fu')];fu.forEach(m=>{let ur=0,mus=false;
m.addEventListener('pointerenter',e=>{mus=e.pointerType==='mouse';if(!mus)return;clearTimeout(ur);fu.forEach(x=>{x.open=x===m})});
m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')ur=setTimeout(()=>{m.open=false},180)});
m.querySelector('summary').addEventListener('click',e=>{if(mus&&e.detail)e.preventDefault()})});
addEventListener('keydown',e=>{if(e.key==='Escape')fu.forEach(m=>{m.open=false})});
// telefonens menu rulles ned og op igen
const bu=tb.querySelector('.bu'),rude=bu&&bu.querySelector('div'),stille=matchMedia('(prefers-reduced-motion:reduce)').matches;let an=null;
const rul=ned=>{if(stille||!rude.animate){bu.open=ned;return}const fra=an?rude.offsetHeight:ned?22:0;if(an)an.cancel();bu.open=true;bu.classList.toggle('lukker',!ned);const h=rude.offsetHeight;
rude.style.overflow='hidden';an=rude.animate([{height:(ned?fra:fra||h)+'px',opacity:ned&&fra<30?0:1},{opacity:1,offset:ned?.25:.75},{height:(ned?h:22)+'px',opacity:ned?1:0}],{duration:ned?340:220,easing:ned?'cubic-bezier(.22,.8,.3,1)':'ease-in'});
an.onfinish=()=>{an=null;rude.style.overflow='';if(!ned){bu.open=false;bu.classList.remove('lukker')}}};
if(bu)bu.querySelector('summary').addEventListener('click',e=>{e.preventDefault();rul(!bu.open||bu.classList.contains('lukker'))})}
})();
