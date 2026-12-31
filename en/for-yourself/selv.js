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
const k=document.createElement('button');k.type='button';k.className='filmpause';const vis=()=>{k.setAttribute('aria-label',pause?'Play the video':'Pause the video');k.classList.toggle('paa',pause);k.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="${pause?'M7 4.500v15l12-7.500z" fill="currentColor':'M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round'}"/></svg>`};vis();
if(getComputedStyle(flade).position==='static')flade.style.position='relative';flade.classList.add('film');flade.append(k);
flade.addEventListener('click',h=>{if(faerdig||(h.target.closest('a,button,input,.gr')&&!k.contains(h.target)))return;pause=!pause;vis();start()})};
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],prøv=window.prøv={};
const kør=(navn,e,male,slut,del)=>{prøv[navn]=male;scene(e,male,slut,del)};
const klaret=(r,f)=>{$('i svg',r).style.opacity=f;$('span',r).style.opacity=1-.5*f};
// toppen: kortet vokser ud af telefonen, og én opgave er klaret
{const k=$('#topkort'),r=$$('.op2',k);kør('top',k.parentNode,t=>{const v=P(t,.6,.6);k.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';k.style.opacity=P(t,.6,.12);klaret(r[0],blød(P(t,2.3,.35)))},2.8,.5)}
// kalenderen: tre kilder lægger sig i samme dag
{const k=$('#kal'),kil=$$('.kilder span',k);kør('kal',k,t=>kil.forEach((e,n)=>{const a=.7+n*1.25,v=blød(P(t,a,.35));e.style.background=`color-mix(in srgb,var(--qBDDF1D3,#DDF1D3) ${v*100}%,var(--qBFFFFFF,#fff))`;$$('.q'+n,k).forEach((x,j)=>{const f=blød(P(t,a+.2+j*.22,.6)),z=e.offsetTop+e.offsetHeight-x.parentNode.offsetTop-x.offsetTop;x.style.opacity=P(t,a+.2+j*.22,.25);x.style.transform=f<1?`translateY(${z*(1-f)}px) scale(${.7+.3*f})`:'';x.style.zIndex=f<1?3:''})}),4.8,.5)}
// spørgsmålet skrives, hullet findes, og træningen lægges ind
{const k=$('#spoerg'),b=k.parentNode,sp=$('.sp',b),p=$('p',sp),bog=[];[...p.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);bog.push(s)}n.replaceWith(f)});
const hul=$('.hul',k),tr=$('.tr2',k),kn=$('.kn2',k),kb=$$('b',kn),ov=$('.ov',k),A=1+bog.length*.05+.5;
kør('spoerg',b,t=>{const v=P(t,.35,.55);sp.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';sp.style.opacity=P(t,.35,.12);bog.forEach((s,i)=>s.style.opacity=t>=1+i*.05?1:0);
const f=blød(P(t,A,.5));k.style.opacity=f;k.style.transform=f<1?`translateY(${24*(1-f)}px)`:'';const h=blød(P(t,A+.8,.45)),l=blød(P(t,A+3.1,.4));hul.style.opacity=h*(1-l);hul.style.transform=`scaleY(${.4+.6*h})`;ov.style.opacity=.0+h;tr.style.opacity=l;
const y=Math.sin(Math.PI*P(t,A+2.75,.3));kn.style.transform=`scale(${1-.05*y})`;kn.style.opacity=h;kb[0].style.opacity=1-P(t,A+3.1,.18);kb[1].style.opacity=P(t,A+3.28,.2)},A+3.8,.6)}
// brevet: fotoet af bordet, tæt på brevet, billedet tages, ordene findes, og de bliver til en aftale og to opgaver
{const k=$('#brev'),b=k.parentNode,[tx,ty,cx,cy,Z]=k.dataset.m.split(',').map(Number),vid=$('.vid',k),naer=$('.naer',k),em=$$('em',k),kam=$('.kam',k),bl=$('.blitz',k),fu=$$('.fund',b);vid.style.transformOrigin=tx+'px '+ty+'px';naer.style.transformOrigin=cx+'px '+cy+'px';
kør('brev',b,t=>{const p=blød(P(t,1,1.2))*(1-blød(P(t,5.5,.9))),s=Z**p;vid.style.transform=`translate(${(cx-tx)*p}px,${(cy-ty)*p}px) scale(${s})`;naer.style.transform=`translate(${(tx-cx)*(1-p)}px,${(ty-cy)*(1-p)}px) scale(${s/Z})`;naer.style.opacity=t<5.3?P(p,.62,.3):1-P(t,5.3,.25);
const r=blød(P(t,2.3,.45));kam.style.opacity=P(t,2.3,.3)*(1-P(t,3.4,.3));kam.style.transform=`scale(${1.08-.08*r})`;bl.style.opacity=.9*P(t,3.05,.06)*(1-P(t,3.13,.35));em.forEach((e,n)=>e.style.setProperty('--m1',blød(P(t,3.6+n*.5,.45))));
fu.forEach((e,n)=>{const f=blød(P(t,5.6+n*.35,.75)),y1=330+n*74;e.style.top=y1+'px';e.style.opacity=P(t,5.6+n*.35,.2);e.style.transform=f<1?`translateY(${(ty-31-y1)*(1-f)}px) scale(${.3+.7*f})`:''})},7.3,.6)}
// påmindelsen
{const k=$('#husk'),b=k.parentNode;kør('husk',b,t=>{const f=P(t,1,.6);k.style.opacity=P(t,1,.2);k.style.transform=f<1?`translateY(${-40*(1-spring(f))}px) scale(${.92+.08*spring(f)})`:''},1.8,.6)}
// det, man ikke nåede, står stille, til man selv flytter det
{const k=$('#naa'),d=$$('.dagn p',k),r=$$('.op3',k),m=(e,liste)=>{const s=$('small',e);s.textContent='';return liste.map(x=>{const b=document.createElement('b');b.textContent=x;s.append(b);return b})},M=[m(r[0],['Today','Yesterday']),m(r[1],['Today','Yesterday','Saturday']),m(r[2],['Today','Yesterday','Today']),m(r[3],['Today','Yesterday'])];
const skift=(l,n,f)=>l.forEach((b,i)=>b.style.opacity=i===n?Math.max(0,2*f-1):i===n-1?Math.max(0,1-2*f):0);
kør('naa',k,t=>{klaret(r[0],blød(P(t,.8,.3)));klaret(r[3],blød(P(t,1.4,.3)));const n=blød(P(t,2.5,.5));d[0].style.opacity=1-P(t,2.5,.25);d[1].style.opacity=P(t,2.75,.25);
const v=blød(P(t,2.75,.45));[0,3].forEach(i=>{r[i].style.opacity=1-v;M[i].forEach((b,j)=>b.style.opacity=j?0:1)});r[1].style.transform=r[2].style.transform=`translateY(${-62*v}px)`;k.style.height=(18+28+16+248-124*v)+'px';
[1,2].forEach((i,j)=>{const a=5+j*1.2,l=M[i],g=P(t,a+.15,.3),u=P(t,2.75,.3);t<a?skift(l,1,u):skift(l,2,g);const tr=P(t,a-.15,.2)*(1-P(t,a+.4,.3));r[i].style.background=tr?`rgba(${NAT.matches?'74,72,68':'233,230,223'},${tr})`:'';$('span',r[i]).style.color=`color-mix(in srgb,#777B79 ${100*u*(1-g)}%,var(--qT14181B,#14181B))`})},7.2,.6)}
}
