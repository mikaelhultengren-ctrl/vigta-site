{
// baggrundens farve følger det emne, man er nået til
const ram=document.querySelector('.ram'),emner=[...document.querySelectorAll('[data-f]')],tema=document.querySelector('meta[name=theme-color]');
const LYSE={himmel:'#98D2ED',lys:'#F0F4F6',sand:'#F4EBDD',vendt:'#FAE1BB',groen:'#C9E4D9',varm:'#F4C6A3',creme:'#FBF8F4',moerk:'#2A1E18'},MOERKE={himmel:'#17323F',lys:'#14191C',sand:'#1F1A13',vendt:'#3A2A12',groen:'#14271F',varm:'#321F14',creme:'#161514',moerk:'#2A1E18'},NAT=matchMedia('(prefers-color-scheme:dark)'),TONE={},vaelgTone=()=>Object.assign(TONE,NAT.matches?MOERKE:LYSE);vaelgTone();NAT.addEventListener('change',()=>{vaelgTone();skift(ram.dataset.farve)});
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

// de tre buer: samme form, farver og regler som i appen
const CX=531.44,CY=891.01,RAD=[439.99,375.99,311.99],TB=34,FOD=[.3286,.3873,.4726],NAVN=['Betydning','Indsats','Konsekvens'],NX=[-3,0,4];
const FARVE=[['var(--qAF6CDA8,#F6CDA8)','var(--qAD0783E,#D0783E)','var(--qA8C431A,#8C431A)'],['var(--qAD9DFA6,#D9DFA6)','var(--qA8E9A3C,#8E9A3C)','var(--qA4F5A17,#4F5A17)'],['var(--qADDBFD6,#DDBFD6)','var(--qAC596BB,#C596BB)','var(--qA5A2751,#5A2751)','var(--qAA968A0,#A968A0)']];
const topV=r=>Math.acos(13.0154/r)-.62832,pkt=(r,a)=>[CX-r*Math.cos(a),CY-r*Math.sin(a)],p2=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
const bue=(k,f)=>{if(f<=.004)return'';const r=RAD[k],I=r-TB/2,O=r+TB/2,am=FOD[k],tm=topV(r),e=am+(tm-am)*Math.min(f,1),w=Math.max(0,Math.min(1,(f-.8)/.2)),i=e+w*(topV(I)-tm),o=e+w*(topV(O)-tm);return`M${p2(pkt(O,am))}A${O} ${O} 0 0 1 ${p2(pkt(O,o))}L${p2(pkt(I,i))}A${I} ${I} 0 0 0 ${p2(pkt(I,am))}A17 17 0 0 1 ${p2(pkt(O,am))}Z`};
const boks=document.querySelector('.buer'),svg=boks.querySelector('.kort>svg'),svar=[...boks.querySelectorAll('.res0 span')];
svg.innerHTML='<defs>'+RAD.map((r,k)=>{const a=pkt(r,FOD[k]),b=pkt(r,topV(r)),c=FARVE[k];return`<linearGradient id="bg${k}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/>${c[3]?`<stop offset=".86" stop-color="${c[3]}"/>`:''}<stop offset="1" stop-color="${c[2]}"/></linearGradient>`}).join('')+'</defs>'
 +RAD.map((r,k)=>{const f=pkt(r,FOD[k]),q=r-5;return`<path d="${bue(k,1)}" fill="var(--qF14181B-07,rgba(20,24,27,.07))"/><path class="fy" fill="url(#bg${k})"/><path id="bn${k}" d="M${p2(pkt(q,FOD[k]+.012))}A${q} ${q} 0 0 1 ${p2(pkt(q,topV(r)+.08))}" fill="none"/><text font-size="20" font-weight="800" dy="1.7"><textPath href="#bn${k}">${NAVN[k]}</textPath></text><text class="or" x="${f[0]+NX[k]}" y="789" text-anchor="middle" font-size="15" font-weight="700"></text>`}).join('');
const fy=[...svg.querySelectorAll('.fy')],or=[...svg.querySelectorAll('.or')],blød=x=>x<.5?4*x**3:1-(2-2*x)**3/2,P=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d));
// tre opgaver vurderes efter hinanden, og så ordnes listen. Kategorierne er regnet med appens egen regel
const OPG=[{n:'Betal restskatten',f:[.7,.3,1],o:['Stor','Lille','Meget stor'],r:[2,3],a:0,s:[.5,1.8,3.1],d:.9},{n:'Planlæg sommerferien',f:[.7,.7,.5],o:['Stor','Stor','Mellem'],r:[4,4],a:5.2,s:[.4,1.1,1.8],d:.7}],LISTE=8.7,SLUT=10.9;
const titel=boks.querySelector('.kort>.ti0'),lst=boks.querySelector('.lst'),raekker=[...lst.querySelectorAll('.lr')],lo=boks.querySelector('.lo'),vurd=[...boks.querySelectorAll('.kort>:not(.lst):not(.lo)')];
const male=t=>{let i=0;while(i<1&&t>=OPG[i+1].a)i++;const p=OPG[i],u=t-p.a,ud=i<1?P(t,OPG[i+1].a-.3,.3):0;if(titel.textContent!==p.n)titel.textContent=p.n;titel.style.opacity=(i?P(u,0,.25):1)*(1-ud);
p.s.forEach((s,k)=>{fy[k].setAttribute('d',bue(k,p.f[k]*blød(P(u,s,p.d))*(1-blød(ud))));if(or[k].textContent!==p.o[k])or[k].textContent=p.o[k];or[k].style.opacity=P(u,s+p.d*.6,.25)*(1-ud)});
const f=p.s.map(s=>u>=s+p.d*.85),n=!f[0]?0:!f[1]?1:!f[2]?p.r[0]:p.r[1];svar.forEach((e,j)=>e.classList.toggle('paa',j===n&&!ud));
const l=blød(P(t,LISTE,.45)),o=blød(P(t,LISTE+.75,.75)),q=P(t,LISTE+1.35,.35);if(l||titel.dataset.l){titel.dataset.l=l||'';vurd.forEach(e=>e.style.opacity=1-P(t,LISTE,e===titel?.12:.2))}lst.style.opacity=P(t,LISTE+.2,.3);lst.firstElementChild.style.opacity=P(t,LISTE+1.1,.3);
raekker.forEach((e,j)=>e.style.transform=`translateY(${(j<2?j:j+o)*54}px)`);
lo.style.opacity=P(t,LISTE+.12,.14);const s=1.1-.1*o-.02*Math.sin(q*Math.PI),k=l*(1-blød(q));lo.style.transform=`translateY(${-64+172*o}px) scale(${s})`;lo.style.boxShadow=k>.01?`0 0 0 .5px rgba(20,24,27,${.08*k}),0 12px 28px rgba(20,24,27,${.24*k})`:''};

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
scene(boks.querySelector('.kort'),male,SLUT,.55);

// "Sig det højt": ordene skrives, mens han taler, med pauser hvor han tænker sig om
const ord=document.querySelector('.ord'),bog=[];
[...ord.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);bog.push(s)}n.replaceWith(f)});
let tid=1;const naar=bog.map((s,i)=>{const p=bog.slice(Math.max(0,i-3),i).map(x=>x.textContent).join('');tid+=.043;if(p.endsWith('...'))tid+=.45;else if(p.endsWith(','))tid+=.15;return tid});
const bobl=document.querySelector('.bobl'),ud3=[...document.querySelectorAll('.ud3')],spring=x=>x>=1?1:1-Math.pow(1-x,3)*Math.cos(x*4.2);
// når han har talt færdig, bliver hver del af sætningen til sit eget kort: to opgaver og en aftale
const hele=bog.map(x=>x.textContent).join(''),dele=[0,hele.indexOf('og køb'),hele.indexOf('og sæt')],del3=bog.map((x,i)=>i>=dele[2]?2:i>=dele[1]?1:0),LINJE=[29,41,62],B0=tid+.7,BK=k=>B0+k*.6;
const skriv=t=>{const v=P(t,.35,.55),væk=P(t,BK(2)+.15,.3);bobl.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';bobl.style.opacity=P(t,.35,.12)*(1-væk);const ned=9*blød(P(t,BK(1)-.05,.4));bobl.style.height=46.7+ned+'cqw';ord.style.transform=ned?`translateY(${ned}cqw)`:'';bog.forEach((s,i)=>s.style.opacity=t>=naar[i]?1-P(t,BK(del3[i]),.16):0);
ud3.forEach((e,k)=>{const f=blød(P(t,BK(k)+.1,.6)),y=24+k*18.2;e.style.top=y+'cqw';e.style.opacity=P(t,BK(k)+.1,.18);e.style.transform=f<1?`translateY(${(LINJE[k]-y)*(1-f)}cqw) scale(${.82+.18*f})`:''})};
scene(bobl.closest('.tale'),skriv,BK(2)+.9,.6);

// "Samarbejde": kortet Hjemme kommer frem, opgaven får en ansvarlig og trækkes over i kalenderen
const tt=document.querySelector('.sam .tt'),kort=tt.querySelector('.l0'),til=kort.querySelector('.til'),F=q=>til.querySelector(q),flade=F('.tfl'),lille=F(':scope>div>small'),ans=lille.firstChild,tidE=lille.lastChild,pop=F('.tildel'),valgt=pop.querySelector('.pe0'),andre=[...kort.children].filter(e=>e!==til),bag=tt.querySelector('.bagt'),gl=bag.querySelector('.r0'),kal=tt.querySelector('.kald'),sk2=tt.querySelector('.sk2'),nyE=kal.querySelector('.ny'),loft=document.createElement('div');
// det, der trækkes, ligner opgaven på listen. Først når det er landet, bliver det til en aftale i kalenderen
loft.className='fl0 loft';loft.innerHTML='<div class="tr"><i class="ri"></i><div><span>Bestil sommerferie</span><small><b class="av ap16"></b></small></div></div>';tt.append(loft);
const sted=e=>{let x=0,y=0,w=e.offsetWidth,h=e.offsetHeight;for(;e&&e!==tt;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x,y+h/2]};
const tildel=t=>{const frem=blød(P(t,1.5,.6))-blød(P(t,5.75,.6)),ind=blød(P(t,3,.3)),ud=P(t,4.8,.2),v=P(t,4.05,.15),f=blød(P(t,4.9,.35)),tryk=P(t,2.5,.2),kf=blød(P(t,5.35,.35)),loeft=blød(P(t,5.45,.25)),d=blød(P(t,5.75,1)),land=blød(P(t,6.75,.25));
kort.style.transform=frem?`scale(${1+.24*frem})`:'';kort.style.zIndex=frem&&t<5.35?5:'';bag.style.opacity=1-.62*frem;const n=1-.72*ind*(1-ud);andre.forEach(e=>e.style.opacity=n);
pop.style.visibility=ind>0&&ud<1?'visible':'hidden';pop.style.opacity=ind*(1-ud);pop.style.transform=`scale(${.85+.15*ind})`;valgt.firstChild.style.opacity=v;valgt.lastChild.style.opacity=v;
lille.style.cssText=f<1?`height:${2*.85*f+.12}em;margin-top:${.25*f}em;overflow:${f?'visible':'hidden'}`:'';ans.style.transform=f<1?`scale(${f})`:'';tidE.style.opacity=land;
flade.style.background='var(--qBE9E6DF,#E9E6DF)';flade.style.opacity=tryk*(1-ud);til.style.opacity=1-.65*loeft*(1-land);
kal.style.opacity=P(t,5.36,.1);[...gl.children].forEach(e=>e.style.opacity=1-P(t,5.2,.14));[...kal.children].forEach(e=>e.style.opacity=P(t,5.4,.25));sk2.style.opacity=kf;gl.style.opacity=kf<1?1:0;
const p=sted(til),q=sted(nyE),z=1+.24*frem,mx=kort.offsetLeft,my=kort.offsetTop+kort.offsetHeight/2;p[0]=mx+(p[0]-mx)*z-loft.offsetWidth*.04;p[1]=my+(p[1]-my)*z;const s=z+.06*loeft*(1-d);
loft.style.transform=`translate(${p[0]+(q[0]-p[0])*d}px,${p[1]+(q[1]-p[1])*d-Math.sin(d*Math.PI)*14-loft.offsetHeight/2}px) scale(${s})`;loft.style.opacity=P(t,5.45,.08)*(1-P(t,6.95,.14));loft.style.boxShadow=`0 8px 22px rgba(20,24,27,${.26*loeft*(1-P(t,6.7,.2))})`;
nyE.style.background='var(--qBDDF1D3,#DDF1D3)';nyE.style.opacity=P(t,6.85,.12);[...nyE.children].forEach(e=>e.style.opacity=P(t,7.08,.18))};
scene(kort,tildel,7.4,.8);

// "Bliv enige på arbejdet": opgaven fremhæves, fem personer får hver sit kriterium og vurderer det, og opgaven lander i porteføljen
const enig=document.getElementById('enig'),E=q=>enig.querySelector(q),EA=q=>[...enig.querySelectorAll(q)],kt=E('.kt2'),pt=E('.pt'),kri=E('.kri'),sta=E('.sta'),res=E('.res3'),op=E('.op'),opI=op.lastChild,pl=EA('.kt2>.lr:not(.op)'),kr=EA('.kr3');
const VAL=[4,5,3,4,3],VORD=['','Meget lille','Lille','Mellem','Stor','Meget stor'],RY=k=>108+k*54;
kr.forEach((e,k)=>{e.style.top=RY(k)+'px';e.querySelector('em').textContent=VORD[VAL[k]]});
const skm=E('.as'),raek=E('.as .ud');
const enes=T=>{const u=T-1.6,t=u<2.6?u:Math.max(2.6,u-.9),pop1=blød(P(t,0,.7)),aab=blød(P(t,1.5,.6)),tilL=blød(P(t,10.1,.8)),lis=blød(P(t,9.9,.45));
raek.style.opacity=t>0?0:1;skm.style.opacity=1-.72*blød(P(t,.1,.6));kt.style.opacity=t>0?1:0;
const lil=innerWidth<760,ry=raek.offsetTop+raek.offsetHeight/2+6,h=76+320*aab,fra=(lil?(ry*1.1-45)/.95:252+(ry-252)/.88)-104,s0=lil?.632:.62;// tallene for telefonen på mobil følger bred.css
kt.style.height=h+'px';kt.style.transform=`translateY(${(fra+(150-fra)*pop1)*(1-aab)}px) scale(${s0+(1-s0)*pop1+.04*Math.sin(Math.PI*pop1)})`;
kri.style.opacity=P(t,1.9,.4)*(1-P(t,9.6,.3));
let svaret=0;kr.forEach((e,k)=>{const f=blød(P(t,2.9+k*.38,.6)),v=blød(P(t,5.5+k*.5,.7)),a=e.children[1],g=1-f;if(v>.6)svaret++;
a.style.transform=g?`translate(${(190+k*22)*g}px,${(58-RY(k))*(1-blød(Math.min(1,P(t,2.9+k*.38,.6)*2)))}px) scale(${1-.2*g})`:'';a.style.zIndex=9-k;e.firstChild.style.opacity=1-P(f,.8,.2);e.querySelector('q').style.transform=`scaleX(${v*VAL[k]/5})`;e.querySelector('em').style.opacity=P(v,.6,.4)});
const nu=t<5.3?'Hvem vurderer hvad?':svaret+' af 5 har vurderet';if(sta.textContent!==nu)sta.textContent=nu;const r=blød(P(t,8.5,.4));sta.style.opacity=1-P(t,8.3,.2);sta.style.transform=`scale(${1+.08*Math.sin(Math.PI*P(u,2.2,.7))})`;res.style.opacity=r;res.style.transform=`scale(${.8+.2*r})`;
pt.style.opacity=P(t,10.6,.35);pl.forEach((e,k)=>{e.style.opacity=lis;e.style.transform=`translateY(${(k<2?k:k+tilL)*54}px)`});
const y0=11-58+4*aab,s=1.12-.12*tilL;op.style.transform=`translateY(${y0+(108-y0)*tilL}px) scale(${s})`;op.style.width=(332/s)+'px';op.style.right='auto';op.style.boxSizing='border-box';opI.style.opacity=P(t,10.3,.3);const c=Math.sin(tilL*Math.PI);op.style.background=t>9.85&&t<10.95?'var(--qBFFFFFF,#fff)':'none';op.style.boxShadow=c>.01?`0 8px 22px rgba(20,24,27,${.2*c})`:''};
scene(enig,enes,13.9,.6);
window.enig={male:enes};window.buer={male};window.sig={male:skriv,slut:tid+.1};window.sam={male:tildel};
}
