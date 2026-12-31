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
const om=(q,f)=>{const k=$(q);if(k)f(k)},frem=(e,t,a,d=.45,y=18)=>{const v=blød(P(t,a,d));e.style.opacity=v;e.style.transform=v<1?`translateY(${y*(1-v)}px)`:''};
const bogst=p=>{const b=[];[...p.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);b.push(s)}n.replaceWith(f)});return b};
// toppen: rolige kort. Det vigtigste bliver stående, resten træder i baggrunden
om('#roen',k=>{const r=[...k.children].filter(e=>e.dataset.ned!==undefined);kør('top',k,t=>{const v=blød(P(t,1.4,1.4));r.forEach(e=>e.style.opacity=1-.6*v)},2.8,.3)});
om('#toptale',k=>{const f=$$('.fund',k),b=bogst($('.sp p',k));kør('top',k,t=>{b.forEach((s,i)=>s.style.opacity=t>=.5+i*.045?1:0);f.forEach((e,n)=>frem(e,t,.9+b.length*.045+n*.4))},1.4+b.length*.045+f.length*.4,.3)});
om('#topkort',k=>{kør('top',k.parentNode,t=>{const v=P(t,.6,.6);k.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';k.style.opacity=P(t,.6,.12)},1.4,.5)});
if($('#kal')){const k=$('#kal'),kil=$$('.kilder span',k);kør('kal',k,t=>kil.forEach((e,n)=>{const a=.7+n*1.25,v=blød(P(t,a,.35));e.style.background=`color-mix(in srgb,var(--qBDDF1D3,#DDF1D3) ${v*100}%,var(--qBFFFFFF,#fff))`;$$('.q'+n,k).forEach((x,j)=>{const f=blød(P(t,a+.2+j*.22,.6)),z=e.offsetTop+e.offsetHeight-x.parentNode.offsetTop-x.offsetTop;x.style.opacity=P(t,a+.2+j*.22,.25);x.style.transform=f<1?`translateY(${z*(1-f)}px) scale(${.7+.3*f})`:'';x.style.zIndex=f<1?3:''})}),4.8,.5)}
if($('#spoerg')){const k=$('#spoerg'),b=k.parentNode,sp=$('.sp',b),p=$('p',sp),bog=[];[...p.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);bog.push(s)}n.replaceWith(f)});
const hul=$('.hul',k),tr=$('.tr2',k),kn=$('.kn2',k),kb=$$('b',kn),ov=$('.ov',k),A=1+bog.length*.05+.5;
kør('spoerg',b,t=>{const v=P(t,.35,.55);sp.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';sp.style.opacity=P(t,.35,.12);bog.forEach((s,i)=>s.style.opacity=t>=1+i*.05?1:0);
const f=blød(P(t,A,.5));k.style.opacity=f;k.style.transform=f<1?`translateY(${24*(1-f)}px)`:'';const h=blød(P(t,A+.8,.45)),l=blød(P(t,A+3.1,.4));hul.style.opacity=h*(1-l);hul.style.transform=`scaleY(${.4+.6*h})`;ov.style.opacity=.0+h;tr.style.opacity=l;
const y=Math.sin(Math.PI*P(t,A+2.75,.3));kn.style.transform=`scale(${1-.05*y})`;kn.style.opacity=h;kb[0].style.opacity=1-P(t,A+3.1,.18);kb[1].style.opacity=P(t,A+3.28,.2)},A+3.8,.6)}
// tale: sætningen skrives, og kortene kommer efter hinanden. Et kort med to tider skifter til den sidste
$$('.tale4').forEach((k,m)=>{const sp=$('.sp',k),b=bogst($('p',sp)),u=$$('.ud4',k),A=1+b.length*.048+.45,slut=A+u.length*.55+1.2;kør('tale'+m,k,t=>{const v=P(t,.35,.55);sp.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';sp.style.opacity=P(t,.35,.12);b.forEach((s,i)=>s.style.opacity=t>=1+i*.048?1:0);
u.forEach((e,n)=>{const q=+(e.dataset.ved??-1),a=q>=0?1+q*.048+.3:A+n*.55;frem(e,t,a);const x=$$('small b',e);if(x.length>1){const c=P(t,A+.1,.3);x[0].style.opacity=1-c;x[1].style.opacity=c;$('.fund',e).style.transform=`scale(${1+.04*Math.sin(Math.PI*P(t,A,.5))})`}})},slut,.6)});
// kalenderen: én dag, tre dage og hele ugen
om('#zoom',k=>{const d=$$('.dag7',k),u=$('.niv u',k),W=$('.dage',k).clientWidth;kør('zoom',k,t=>{const a=blød(P(t,1.3,1)),b=blød(P(t,3.4,1)),n=1+2*a+4*b,w=W/n,s=2-2*b;u.style.transform=`translateX(${(a+b)*100}%)`;d.forEach((e,i)=>{e.style.width=w+'px';e.style.left=(i-s)*w+'px';$$('span',e).forEach(x=>x.style.opacity=Math.max(0,Math.min(1,(w-58)/26)))})},4.6,.55)});
// opgaven kommer også ind i ens egen kalender
om('#egen',k=>{const e=$('.tr2',k),c=$$('.kk',k)[1];kør('egen',k,t=>{frem(c,t,.7);const f=blød(P(t,1.9,.8));e.style.opacity=P(t,1.9,.25);e.style.transform=f<1?`translateY(${-190*(1-f)}px) scale(${.8+.2*f})`:''},2.9,.6)});
// lyden bliver til tekst på telefonen
om('#lyd',k=>{const i=$$('.boel i',k),b=bogst($('.tek',k)),l=$('.laast',k),H=i.map((e,n)=>.25+.75*Math.abs(Math.sin(n*1.7)*Math.cos(n*.6)));kør('lyd',k,t=>{const s=1-blød(P(t,3.2,.5));i.forEach((e,n)=>e.style.transform=`scaleY(${.08+.92*H[n]*s*(.62+.38*Math.sin(t*7+n*1.3))})`);b.forEach((x,n)=>x.style.opacity=t>=.9+n*.085?1:0);frem(l,t,3.6)},4.3,.6)});
// rækker, der kommer frem efter hinanden
$$('.efter').forEach((k,m)=>{const r=$$('.ef',k),d=+(k.dataset.d||.55);kør('efter'+m,k,t=>r.forEach((e,n)=>frem(e,t,.6+n*d,.5,12)),1.3+r.length*d,.55)});
// kontakterne: kun det, man selv vælger
om('#valg',k=>{const s=$$('.kont',k).at(-1);kør('valg',k,t=>{const v=blød(P(t,1.8,.35));s.style.setProperty('--p',1-v)},2.4,.6)});
// uenighed: svarene kommer, og kun den linje, man skal tale om, bliver tydelig
om('#uenig',k=>{const r=$$('.kv5',k);kør('uenig',k,t=>{const n=blød(P(t,2.9,.7));r.forEach((e,i)=>{const f=blød(P(t,.7+i*.22,.7));$('u',e).style.transform=`scaleX(${f})`;const x=e.classList.contains('uenig');e.style.opacity=x?1:1-.6*n;if(x){$$('img',e).forEach((m,j)=>{const v=P(t,2+j*.2,.45);m.style.opacity=P(t,2+j*.2,.12);m.style.transform=`scale(${spring(v)})`});$('.ue',e).style.opacity=P(t,2.5,.3)}})},3.7,.6)});
// beskeden på låst skærm
om('#svar',k=>{const m=$('.besk',k);kør('svar',k,t=>{const f=P(t,1,.6);m.style.opacity=P(t,1,.2);m.style.transform=f<1?`translateY(${-40*(1-spring(f))}px) scale(${.92+.08*spring(f)})`:''},1.8,.6)});
// opgaverne får hver sit ansigt
om('#giv',k=>{const m=$$('.rl img',k);kør('giv',k,t=>m.forEach((e,n)=>{const v=P(t,1+n*.7,.5);e.style.opacity=P(t,1+n*.7,.12);e.style.transform=`scale(${spring(v)})`}),3.2,.6)});
// planen hentes, opgaverne prioriteres, og prioriteten sendes tilbage
om('#hentsend',k=>{const [a,b]=$$('.kk',k),vi=$$('.pl svg',b),o=$$('.pl b',a);kør('hentsend',k,t=>{frem(b,t,1,.6,-60);vi.forEach((e,n)=>{const v=P(t,2+n*.45,.4);e.style.opacity=P(t,2+n*.45,.1);e.style.transform=`scale(${spring(v)})`});o.forEach((e,n)=>frem(e,t,4+n*.25,.4,14))},5.2,.6)});
// listerne fra den gamle app lægger sig under ens egne
om('#ind',k=>{const r=$$('.nyr',k);kør('ind',k,t=>r.forEach((e,n)=>{const v=blød(P(t,1.1+n*.5,.6));e.style.opacity=P(t,1.1+n*.5,.25);e.style.transform=v<1?`translateX(${70*(1-v)}px)`:''}),3.4,.6)});
// vælg, hvor man kommer fra
om('.kilv',k=>{const b=$$('button',k),v=$$('.vej');b.forEach((e,n)=>e.addEventListener('click',()=>{b.forEach((x,i)=>x.setAttribute('aria-pressed',i===n));v.forEach((x,i)=>x.hidden=i!==n)}))});
// månedligt eller årligt
om('.per',k=>{const b=$$('button',k);b.forEach((e,n)=>e.addEventListener('click',()=>{b.forEach((x,i)=>x.setAttribute('aria-pressed',i===n));$$('[data-per]').forEach(x=>x.hidden=+x.dataset.per!==n)}))});
}
