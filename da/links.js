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
// Sprogene. Et nyt sprog tilføjes her og kommer med i listen på computer og telefon. false = siden vises ikke i listen endnu.
// Har siden selv en udgave på sproget (hreflang i hovedet), føres man dertil, ellers til forsiden på det sprog.
const SPROG=[
['da','Dansk','/da/',true],
['de','Deutsch','/de/',true],
['en','English','/en/',true],
['es','Español','/es/',true],
['fr','Français','/fr/',true],
['it','Italiano','/it/',true],
['nb','Norsk','/nb/',true],
['fi','Suomi','/fi/',true],
['sv','Svenska','/sv/',true],
['ja','日本語','/ja/',true]].filter(s=>s[3]);
(()=>{const bj=document.querySelector('.tb');if(!bj)return;const nu=document.documentElement.lang||'da',mit=(SPROG.find(s=>s[0]===nu)||SPROG[0])[1];
const glob='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.600 2.600 3.800 5.600 3.800 9S14.600 18.400 12 21c-2.600-2.600-3.800-5.600-3.800-9S9.400 5.600 12 3z"/></svg>';
const vink='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
const liste=`<ul class="sprogliste" style="--r:${Math.ceil(SPROG.length/2)}">`+SPROG.map(([k,n,u])=>{const a=document.querySelector(`link[rel="alternate"][hreflang="${k}"]`);
return `<li><a href="${k===nu?'#':a?a.getAttribute('href'):u}" lang="${k}" hreflang="${k}"${k===nu?' aria-current="true"':''}>${n}${k===nu?vink:''}</a></li>`}).join('')+'</ul>';
const knap=glob+`<span aria-hidden="true">${nu.toUpperCase()}</span><i aria-hidden="true"></i>`,navn=`Sprog: ${mit}. Skift sprog`;
const log=bj.querySelector('.logind')||bj.querySelector('.gratis');
if(log)log.insertAdjacentHTML('beforebegin',`<details class="fu sprog"><summary aria-label="${navn}">${knap}</summary><div>${liste}</div></details>`);
const menu=bj.querySelector('.bu>div');if(!menu)return;
menu.insertAdjacentHTML('beforeend',`<p class="sprogbund"><button type="button" aria-haspopup="dialog" aria-label="${navn}">${knap}</button></p>`);
document.body.insertAdjacentHTML('beforeend',`<dialog class="sprogark" aria-labelledby="sprogtitel"><div><h2 id="sprogtitel">Vælg sprog</h2><button type="button" aria-label="Luk"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>${liste}</dialog>`);
const ark=document.querySelector('.sprogark'),aabner=menu.querySelector('.sprogbund button'),ro=matchMedia('(prefers-reduced-motion:reduce)').matches;
const luk=()=>{if(ro||!ark.animate){ark.close();return}ark.classList.add('ud');ark.animate([{transform:'none'},{transform:'translateY(110%)'}],{duration:180,easing:'ease-in'}).onfinish=()=>{ark.close();ark.classList.remove('ud')}};
aabner.addEventListener('click',()=>{ark.showModal();(ark.querySelector('[aria-current]')||ark).focus({preventScroll:true})});
ark.addEventListener('click',e=>{e.stopPropagation();if(e.target===ark||e.target.closest('div>button')||e.target.closest('[aria-current]')){e.preventDefault();luk()}});
ark.addEventListener('cancel',e=>{e.preventDefault();luk()});
bj.querySelector('.sprog [aria-current]')?.addEventListener('click',e=>e.preventDefault())})();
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
