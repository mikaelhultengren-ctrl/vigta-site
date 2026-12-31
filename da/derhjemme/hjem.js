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
// ugen: de to dage, der mangler, holdes inde, og et ansigt vælges
{const k=$('#plan'),mg=$$('.mgl',k),tp=$$('.tp',k),ug=$('.ugen',k);kør('uge',k,t=>mg.forEach((r,n)=>{const im=$('img',r),em=$('em',r),v=tp[n],fra=$$('img',v)[n?0:1],a=1.1+n*2.6,aab=P(t,a+.35,.35),luk=blød(P(t,a+1.75,.25)),f=blød(P(t,a+1.45,.6)),sm=im.parentNode;
$('u',r).style.opacity=P(t,a,.2)*(1-P(t,a+2,.3));r.style.transform=`scale(${1-.03*Math.sin(Math.PI*P(t,a,.35))})`;
v.style.visibility=aab>0&&luk<1?'visible':'hidden';v.style.opacity=P(t,a+.35,.1)*(1-luk);v.style.transform=aab<1?`scale(${Math.max(.05,spring(aab))})`:'';
const y=Math.sin(Math.PI*P(t,a+1.2,.3));fra.style.transform=`scale(${1-.12*y})`;fra.style.opacity=t>=a+1.45?0:1;
const x0=v.offsetLeft+fra.offsetLeft+27-(ug.offsetLeft+r.offsetLeft+sm.parentNode.offsetLeft+12),y0=v.offsetTop+fra.offsetTop+27-(ug.offsetTop+r.offsetTop+sm.parentNode.offsetTop+sm.offsetTop+12);
im.style.opacity=t>=a+1.45?1:0;im.style.transform=f<1?`translate(${x0*(1-f)}px,${y0*(1-f)}px) scale(${1+1.25*(1-f)})`:'';em.style.transform=`translateX(${-31*(1-blød(P(t,a+1.45,.4)))}px)`}),6.3,.55)}
// fluebenet: Jens klarer opgaven, og det ses hos Anne
{const k=$('#begge'),r=$$('.tag1',k),b=$$('.kk',k);kør('begge',k,t=>r.forEach((e,n)=>{const a=1.3+n*.9,f=blød(P(t,a,.35));klaret(e,f);e.style.background=`rgba(${NAT.matches?'46,84,62':'221,241,211'},${f*(1-P(t,a+.9,.6))})`;$('i',e).style.transform=`scale(${1+.25*Math.sin(Math.PI*P(t,a,.4))})`}),4,.6)}
// sedlen: fotoet af køleskabet, tæt på sedlen, billedet tages, ordene findes, og de bliver til to aftaler og en opgave
{const k=$('#brev'),b=k.parentNode,[tx,ty,cx,cy,Z]=k.dataset.m.split(',').map(Number),vid=$('.vid',k),naer=$('.naer',k),em=$$('em',k),kam=$('.kam',k),bl=$('.blitz',k),fu=$$('.fund',b);vid.style.transformOrigin=tx+'px '+ty+'px';naer.style.transformOrigin=cx+'px '+cy+'px';
kør('brev',b,t=>{const p=blød(P(t,1,1.2))*(1-blød(P(t,5.5,.9))),s=Z**p;vid.style.transform=`translate(${(cx-tx)*p}px,${(cy-ty)*p}px) scale(${s})`;naer.style.transform=`translate(${(tx-cx)*(1-p)}px,${(ty-cy)*(1-p)}px) scale(${s/Z})`;naer.style.opacity=t<5.3?P(p,.62,.3):1-P(t,5.3,.25);
const r=blød(P(t,2.3,.45));kam.style.opacity=P(t,2.3,.3)*(1-P(t,3.4,.3));kam.style.transform=`scale(${1.08-.08*r})`;bl.style.opacity=.9*P(t,3.05,.06)*(1-P(t,3.13,.35));em.forEach((e,n)=>e.style.setProperty('--m1',blød(P(t,3.6+n*.5,.45))));
fu.forEach((e,n)=>{const f=blød(P(t,5.6+n*.35,.75)),y1=330+n*74;e.style.top=y1+'px';e.style.opacity=P(t,5.6+n*.35,.2);e.style.transform=f<1?`translateY(${(ty-31-y1)*(1-f)}px) scale(${.3+.7*f})`:''})},7.3,.6)}
// gymnastiktøj: den faste opgave, og beskeden aftenen før hos den, der har den
{const s=$('#gym'),k=$('.fk2',s),l=$$('.li3',k),la=$('.laas',s),m=$('.besk',s),h=$('.hvis',s);kør('gym',s,t=>{l.forEach((e,n)=>e.style.opacity=P(t,.8+n*.8,.35));const u=blød(P(t,4,.45));k.style.opacity=1-u;la.style.opacity=blød(P(t,4.2,.6));h.style.opacity=P(t,4.6,.3);
const f=P(t,5.4,.6);m.style.opacity=P(t,5.4,.2);m.style.transform=f<1?`translateY(${-40*(1-spring(f))}px) scale(${.92+.08*spring(f)})`:''},6.2,.6)}
// køreturen: spørgsmålet skrives, turen findes og lægges i kalenderen
{const k=$('#koer'),b=k.parentNode,sp=$('.sp',b),bog=[];[...$('p',sp).childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);bog.push(s)}n.replaceWith(f)});
const hul=$('.hul',k),tr=$('.tr2',k),kn=$('.kn2',k),kb=$$('b',kn),ov=$('.ov',k),A=1+bog.length*.05+.5;
kør('koer',b,t=>{const v=P(t,.35,.55);sp.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';sp.style.opacity=P(t,.35,.12);bog.forEach((s,i)=>s.style.opacity=t>=1+i*.05?1:0);
const f=blød(P(t,A,.5));k.style.opacity=f;k.style.transform=f<1?`translateY(${24*(1-f)}px)`:'';const h=blød(P(t,A+.8,.45)),l=blød(P(t,A+3.1,.4));hul.style.opacity=h*(1-l);hul.style.transform=`scaleY(${.4+.6*h})`;ov.style.opacity=h;$('.ov2',k).style.opacity=h;tr.style.opacity=l;
const y=Math.sin(Math.PI*P(t,A+2.75,.3));kn.style.transform=`scale(${1-.05*y})`;kn.style.opacity=h;kb[0].style.opacity=1-P(t,A+3.1,.18);kb[1].style.opacity=P(t,A+3.28,.2)},A+3.8,.6)}
}
