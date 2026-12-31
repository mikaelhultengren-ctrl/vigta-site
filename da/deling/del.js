{
// baggrundens farve følger det emne, man er nået til
const ram=document.querySelector('.ram'),emner=[...document.querySelectorAll('[data-f]')],tema=document.querySelector('meta[name=theme-color]');
const LYSE={himmel:'#98D2ED',lys:'#F0F4F6',sand:'#F4EBDD',groen:'#C9E4D9',varm:'#F4C6A3',creme:'#FBF8F4',moerk:'#2A1E18'},MOERKE={himmel:'#17323F',lys:'#14191C',sand:'#1F1A13',vendt:'#3A2A12',groen:'#14271F',varm:'#321F14',creme:'#161514',moerk:'#2A1E18'},NAT=matchMedia('(prefers-color-scheme:dark)'),TONE={},vaelgTone=()=>Object.assign(TONE,NAT.matches?MOERKE:LYSE);vaelgTone();NAT.addEventListener('change',()=>{vaelgTone();skift(ram.dataset.farve)});
// Først toner den nye farve ind (FT ms), og umiddelbart bagefter kommer afsnittets dele frem, én gang.
// Hver farve er et lag, der toner ind oven på det gamle, så et skift aldrig springer, heller ikke når man ruller hurtigt eller vender om.
const FT=420,stille=matchMedia('(prefers-reduced-motion:reduce)').matches,lag=document.querySelector('.lag'),gemt=new Set;
if(!stille)emner.forEach((s,i)=>i&&[...s.querySelectorAll(':scope>.wrap>*')].forEach((e,k)=>{if(e.getBoundingClientRect().bottom<0)return;e.classList.add('toner');gemt.add({e,i,k})}));
let vent=0,faerdig=0,tone=null,ur=0;
const vis=(nr,alt)=>{const nu=performance.now();for(const x of gemt){const t=x.e.getBoundingClientRect().top;if(x.i>nr||(t>innerHeight*.96&&!alt))continue;gemt.delete(x);const delay=Math.max(0,faerdig-nu)+x.k*50;x.e.klar=nu+delay;x.e.classList.remove('toner');x.e.animate([{opacity:0},{opacity:1}],{duration:380,delay,easing:'ease-out',fill:'backwards'})}};
const tal=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
// Safaris bjælker følger med i samme tempo
const bjaelke=til=>{cancelAnimationFrame(ur);const fra=tone,t0=performance.now(),trin=n=>{const p=Math.min(1,Math.max(0,(n-t0)/FT)),v=p*p*(3-2*p);tone=fra.map((c,i)=>c+(til[i]-c)*v);tema.content='rgb('+tone.slice(0,3).map(Math.round)+')';document.documentElement.style.backgroundColor='rgb('+tone.slice(3).map(Math.round)+')';lag.style.setProperty('--kant',tone.slice(3).map(Math.round));if(p<1)ur=requestAnimationFrame(trin)};trin(t0+(stille?FT:0));};
const skift=f=>{const foerst=!tone,til=[...tal(TONE[f]),...tal(TONE[f])];ram.dataset.farve=f;if(foerst)tone=til;const l=document.createElement('div');l.className=f;lag.append(l);const ryd=()=>{while(lag.firstChild!==l&&l.parentNode)lag.firstChild.remove()};
if(foerst||stille)ryd();else{l.animate([{opacity:0},{opacity:1}],{duration:FT,easing:'ease-in-out'}).onfinish=ryd;faerdig=performance.now()+FT*.6}bjaelke(til)};
const farv=()=>{vent=0;const g=innerHeight*(innerWidth>=760&&innerWidth<1050?.7:.78);let nr=0;emner.forEach((e,i)=>{if(e.getBoundingClientRect().top<g&&(i<2||nr===i-1))nr=i});if(scrollY<24)nr=0;const bund=innerHeight+scrollY>=document.documentElement.scrollHeight-4;if(bund)nr=emner.length-1;const f=emner[nr].dataset.f;if(!tone||ram.dataset.farve!==f)skift(f);vis(nr,bund)};
const bed=()=>{if(!vent)vent=requestAnimationFrame(farv)};
addEventListener('scroll',bed,{passive:true});addEventListener('resize',bed);farv();

const blød=x=>x<.5?4*x**3:1-(2-2*x)**3/2,P=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d)),spring=x=>x>=1?1:1-Math.pow(1-x,3)*Math.cos(x*4.2);
// hver scene kører i ring, mens den kan ses. Den stopper, når man ruller væk, og fortsætter samme sted, når man kommer tilbage (Mikael 30.12.2026).
// Sidste billede står i HVIL sekunder, og så toner scenen ud og begynder forfra. Tryk på scenen for at sætte den på pause. Den kører igen, når man trykker igen eller har rullet væk fra den (Mikael 31.12.2026). Knappen ses kun med tastatur
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches,HVIL=2.6,TON=.3;
const scene=(e,male,slut,del)=>{if(rolig){male(slut);return}male(0);const del1=e.closest('.sec>.wrap>*'),flade=del1||e;let ses=false,pause=false,tid=0,sidst=0,ur=0,ton=0,faerdig=false;
const trin=n=>{ur=0;if(!ses||pause||faerdig)return;if(del1&&(del1.classList.contains('toner')||n<(del1.klar||0))){sidst=0;ur=requestAnimationFrame(trin);return}
if(sidst)tid+=Math.min(.1,(n-sidst)/1000);sidst=n;const ud=slut+HVIL;if(tid>=ud+TON){tid=0;ton=1}
if(!window.stopScener){if(tid<=slut||tid>=ud||ton===1)faerdig=male(Math.min(tid,slut))==='stop';if(faerdig){flade.style.opacity='';return}
if(tid>=ud)flade.style.opacity=1-(tid-ud)/TON;else if(ton){flade.style.opacity=tid<TON?tid/TON:'';if(tid>=TON)ton=0}}
ur=requestAnimationFrame(trin)};
const start=()=>{if(!ur&&ses&&!pause&&!faerdig){sidst=0;ur=requestAnimationFrame(trin)}};
new IntersectionObserver(l=>{const r=l.at(-1);if(r.intersectionRatio>=del)ses=true;else if(r.intersectionRatio<Math.min(.25,del/2)){ses=false;if(pause){pause=false;vis()}}start()},{threshold:[0,Math.min(.25,del/2),del]}).observe(e);
const k=document.createElement('button');k.type='button';k.className='filmpause';const vis=()=>{k.setAttribute('aria-label',pause?'Afspil filmen':'Sæt filmen på pause');k.classList.toggle('paa',pause);k.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="${pause?'M7 4.500v15l12-7.500z" fill="currentColor':'M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round'}"/></svg>`};vis();
if(getComputedStyle(flade).position==='static')flade.style.position='relative';flade.classList.add('film');flade.append(k);
flade.addEventListener('click',h=>{if(faerdig||(h.target.closest('a,button,input,.gr')&&!k.contains(h.target)))return;pause=!pause;vis();start()})};
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],prøv=window.prøv={};
const kør=(navn,e,male,slut,del)=>{prøv[navn]=male;scene(e,male,slut,del)};
const klaret=(r,f)=>{$('i svg',r).style.opacity=f;$('span',r).style.opacity=1-.5*f};
// toppen: kortet vokser ud af telefonen, og én opgave er klaret
{const k=$('#topkort'),r=$$('.op2',k);kør('top',k.parentNode,t=>{const v=P(t,.6,.6);k.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';k.style.opacity=P(t,.6,.12);klaret(r[0],blød(P(t,2.3,.35)))},2.8,.5)}
// fluebenet: Jens klarer opgaven, og det ses hos Anne
{const k=$('#begge'),r=$$('.tag1',k),b=$$('.kk',k);kør('begge',k,t=>r.forEach((e,n)=>{const a=1.3+n*.9,f=blød(P(t,a,.35));klaret(e,f);e.style.background=`rgba(${NAT.matches?'46,84,62':'221,241,211'},${f*(1-P(t,a+.9,.6))})`;$('i',e).style.transform=`scale(${1+.25*Math.sin(Math.PI*P(t,a,.4))})`}),4,.6)}
// gymnastiktøj: den faste opgave, og beskeden aftenen før hos den, der har den
{const s=$('#gym'),k=$('.fk2',s),l=$$('.li3',k),la=$('.laas',s),m=$('.besk',s),h=$('.hvis',s);kør('gym',s,t=>{l.forEach((e,n)=>e.style.opacity=P(t,.8+n*.8,.35));const u=blød(P(t,4,.45));k.style.opacity=1-u;la.style.opacity=blød(P(t,4.2,.6));h.style.opacity=P(t,4.6,.3);
const f=P(t,5.4,.6);m.style.opacity=P(t,5.4,.2);m.style.transform=f<1?`translateY(${-40*(1-spring(f))}px) scale(${.92+.08*spring(f)})`:''},6.2,.6)}
}
