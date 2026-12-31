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
// toppen: listen står stille. De andre opgaver træder roligt i baggrunden, og den første står tilbage
{const k=$('#ro'),r=[...k.children];kør('top',k,t=>{const v=blød(P(t,1.4,1.6));r.forEach((e,n)=>e.style.opacity=n?1-.62*v:1)},3,.3)}
// den rodede liste: flag og noter forsvinder, og opgaverne finder deres plads
{const k=$('#rod'),r=$$('.rk5',k);kør('rod',k,t=>{const v=P(t,1.7,.5),o=blød(P(t,2.3,1.1)),n=P(t,3.1,.5);r.forEach((e,i)=>{const til=+e.dataset.til;e.style.transform=`translateY(${(i+(til-i)*o)*62}px)`;e.style.zIndex=til<i?2:1;const m=$('small',e);m.style.opacity=1-v;m.style.height=18*(1-blød(v))+'px';const s=$$('svg',e);s[0].style.opacity=1-v;s[1].style.opacity=n;s[1].style.transform=`scale(${.6+.4*blød(n)})`})},3.8,.55)}
// ét tryk: knappen trykkes, de fire valg kommer frem, og Hurtigt vælges
{const k=$('#tryk'),pk=$('.pk',k),f=$('.fl4',k),r=[...f.children],pr=$$('u,b',pk),ik=$('svg',pk),bag=$('.bagl',k.parentNode);kør('tryk',k,t=>{const y=Math.sin(Math.PI*P(t,1.2,.3)),luk=blød(P(t,3.7,.35)),valgt=P(t,2.95,.3);bag.style.opacity=.5*(1-P(t,1.4,.25)*(1-luk));pk.style.setProperty('--paa',P(t,1.2,.2)*(1-luk));pk.style.transform=`scale(${1-.1*y})`;
r.forEach((e,n)=>{const v=P(t,1.45+n*.08,.45),tr=n===1?Math.sin(Math.PI*P(t,2.85,.3)):0;e.style.opacity=P(t,1.45+n*.08,.12)*(1-luk)*(n===1?1:1-.65*valgt);e.style.transform=`translateY(${-30*(1-spring(v))-70*luk}px) scale(${(.85+.15*spring(v))*(1-.06*tr)*(1-.3*luk)})`});
const i=P(t,3.9,.35);pr.forEach(e=>e.style.opacity=1-P(t,3.75,.2));ik.style.opacity=i>0?1:0;ik.style.transform=`scale(${i<1?.4+.6*spring(i):1})`},4.4,.6)}
// de tre buer: samme form, farver og regler som i appen. Gæsten kan selv trække
{const CX=531.44,CY=891.01,RAD=[439.99,375.99,311.99],TB=34,FOD=[.3286,.3873,.4726],NAVN=['Betydning','Indsats','Konsekvens'],NX=[-3,0,4],F=[0,.1,.3,.5,.7,1],ORD=['','Meget lille','Lille','Mellem','Stor','Meget stor'];
const FARVE=[['var(--qAF6CDA8,#F6CDA8)','var(--qAD0783E,#D0783E)','var(--qA8C431A,#8C431A)'],['var(--qAD9DFA6,#D9DFA6)','var(--qA8E9A3C,#8E9A3C)','var(--qA4F5A17,#4F5A17)'],['var(--qADDBFD6,#DDBFD6)','var(--qAC596BB,#C596BB)','var(--qA5A2751,#5A2751)','var(--qAA968A0,#A968A0)']],topV=r=>Math.acos(13.0154/r)-.62832,pkt=(r,a)=>[CX-r*Math.cos(a),CY-r*Math.sin(a)],p2=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
const bue=(k,f)=>{if(f<=.004)return'';const r=RAD[k],I=r-TB/2,O=r+TB/2,am=FOD[k],tm=topV(r),e=am+(tm-am)*Math.min(f,1),w=Math.max(0,Math.min(1,(f-.8)/.2)),i=e+w*(topV(I)-tm),o=e+w*(topV(O)-tm);return`M${p2(pkt(O,am))}A${O} ${O} 0 0 1 ${p2(pkt(O,o))}L${p2(pkt(I,i))}A${I} ${I} 0 0 0 ${p2(pkt(I,am))}A17 17 0 0 1 ${p2(pkt(O,am))}Z`};
const k=$('#selv'),sætOrd=(e,v)=>{if(e.dataset.v==v)return;e.dataset.v=v;const x=e.getAttribute('x');e.innerHTML=(ORD[v]||'').split(' ').map((o,i)=>`<tspan x="${x}"${i?' dy="16"':''}>${o}</tspan>`).join('')},svg=$('.bs',k),svar=$$('.res0 span',k),sr=$$('.sr',k);
svg.innerHTML='<defs>'+RAD.map((r,n)=>{const a=pkt(r,FOD[n]),b=pkt(r,topV(r)),c=FARVE[n];return`<linearGradient id="bg${n}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/>${c[3]?`<stop offset=".86" stop-color="${c[3]}"/>`:''}<stop offset="1" stop-color="${c[2]}"/></linearGradient>`}).join('')+'</defs>'+RAD.map((r,n)=>{const f=pkt(r,FOD[n]),q=r-5;return`<path d="${bue(n,1)}" fill="var(--qF14181B-07,rgba(20,24,27,.07))"/><path class="fy" fill="url(#bg${n})"/><path id="bn${n}" d="M${p2(pkt(q,FOD[n]+.012))}A${q} ${q} 0 0 1 ${p2(pkt(q,topV(r)+.08))}" fill="none"/><text font-size="20" font-weight="800" dy="1.7" pointer-events="none"><textPath href="#bn${n}">${NAVN[n]}</textPath></text><text class="or" x="${f[0]+NX[n]}" y="789" text-anchor="middle" font-size="15" font-weight="700"></text><path class="gr" data-n="${n}" d="${bue(n,1)}" fill="transparent" stroke="transparent" stroke-width="26"/>`}).join('');
const fy=$$('.fy',svg),or=$$('.or',svg);let nu=[0,0,0],rørt=false;
// appens regel: konsekvens afgør, om det haster, betydning og konsekvens om det er værd at gøre, og indsats om det er hurtigt
const regel=([v,i,c])=>{const træk=Math.max(v,c);return c===5||(c>=4&&v>=4)?3:træk<=2?5:i<=2?2:4};
const svarer=v=>{const m=v.filter(x=>!x).length,j=m?3-m:-1;const n=m===3?0:m?1:regel(v);svar.forEach((e,q)=>e.classList.toggle('paa',q===n));if(m)svar[n].textContent='Mangler '+m};
const tegn=()=>{nu.forEach((v,n)=>{fy[n].setAttribute('d',bue(n,F[v]));sætOrd(or[n],v);or[n].style.opacity=1;sr[n].value=v||3;sr[n].setAttribute('aria-valuetext',ORD[v]||'Ikke valgt')});svarer(nu)};
const DEMO=[4,4,3],S=[.8,1.8,2.8];
kør('buer',k,t=>{if(rørt)return'stop';DEMO.forEach((v,n)=>{fy[n].setAttribute('d',bue(n,F[v]*blød(P(t,S[n],.8))));sætOrd(or[n],v);or[n].style.opacity=P(t,S[n]+.5,.25)});svarer(DEMO.map((v,n)=>t>=S[n]+.7?v:0));$('.hint',k).style.opacity=P(t,3.8,.4)},4.3,.6);
const vælg=(n,v)=>{if(!rørt){rørt=true;nu=[...DEMO];$('.hint',k).style.opacity=1}nu[n]=v;tegn()};
const fra=(e,n)=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),a=Math.atan2(CY-q.y,CX-q.x),f=(a-FOD[n])/(topV(RAD[n])-FOD[n]);return f<.2?1:f<.4?2:f<.6?3:f<.85?4:5};
let tag=null;$$('.gr',svg).forEach(g=>g.addEventListener('pointerdown',e=>{tag=+g.dataset.n;g.setPointerCapture(e.pointerId);vælg(tag,fra(e,tag));e.preventDefault()}));
svg.addEventListener('pointermove',e=>{if(tag!==null)vælg(tag,fra(e,tag))});['pointerup','pointercancel'].forEach(x=>svg.addEventListener(x,()=>tag=null));sr.forEach((e,n)=>e.addEventListener('input',()=>vælg(n,+e.value)))}
// ombestem dig: Forny pas går fra Senere til Haster og flytter øverst
{const k=$('#flyt'),r=$$('.rk5',k),m=r.at(-1),s=$$('em svg',m);kør('flyt',k,t=>{const y=Math.sin(Math.PI*P(t,1,.35)),c=P(t,1.35,.3),l=blød(P(t,1.9,.3)),o=blød(P(t,2.1,.9)),ned=blød(P(t,2.95,.3));r.forEach((e,i)=>e.style.transform=`translateY(${(e===m?i*(1-o):i+o)*62}px) scale(${e===m?1+.05*l*(1-ned)-.03*y:1})`);m.style.zIndex=3;m.style.boxShadow=`0 ${10*l*(1-ned)}px ${26*l*(1-ned)}px rgba(20,24,27,${.22*l*(1-ned)})`;s[0].style.opacity=1-c;s[1].style.opacity=c;s[1].style.transform=`scale(${.5+.5*spring(c)})`},3.4,.55)}
}
