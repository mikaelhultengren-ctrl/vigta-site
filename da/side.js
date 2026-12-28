{
// baggrundens farve følger det emne, man er nået til
const ram=document.querySelector('.ram'),emner=[...document.querySelectorAll('[data-f]')],tema=document.querySelector('meta[name=theme-color]');
const TONE={himmel:'#98D2ED',lys:'#F0F4F6',sand:'#F4DFC4',groen:'#C9E4D9',varm:'#F4C6A3',creme:'#FBF8F4',moerk:'#2A1E18'};
// et afsnits dele toner frem én gang, og først når siden har fået afsnittets farve
const gemt=new Set;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)emner.forEach((s,i)=>i&&[...s.querySelectorAll(':scope>.wrap>*')].forEach((e,k)=>{if(e.getBoundingClientRect().bottom<0)return;e.classList.add('toner');gemt.add({e,i,k})}));
const vis=(nr,alt)=>{for(const x of gemt){const t=x.e.getBoundingClientRect().top;if(x.i>nr||(t>innerHeight*.94&&!alt))continue;gemt.delete(x);x.e.classList.remove('toner');x.e.animate([{opacity:0},{opacity:1}],{duration:800,delay:120+x.k*90,easing:'ease-out',fill:'backwards'})}};
let vent=0;
const farv=()=>{vent=0;const g=innerHeight*(innerWidth>=760&&innerWidth<1050?.6:.74);let nr=0;emner.forEach((e,i)=>{if(e.getBoundingClientRect().top<g)nr=i});const bund=innerHeight+scrollY>=document.documentElement.scrollHeight-4;if(bund)nr=emner.length-1;const f=emner[nr].dataset.f;if(ram.dataset.farve!==f){ram.dataset.farve=f;tema.content=TONE[f];document.documentElement.style.background=TONE[f]}vis(nr,bund)};
const bed=()=>{if(!vent)vent=requestAnimationFrame(farv)};
addEventListener('scroll',bed,{passive:true});addEventListener('resize',bed);farv();

// de tre buer: samme form, farver og regler som i appen
const CX=531.44,CY=891.01,RAD=[439.99,375.99,311.99],TB=34,FOD=[.3286,.3873,.4726],NAVN=['Betydning','Indsats','Konsekvens'],NX=[-3,0,4];
const FARVE=[['#F6CDA8','#D0783E','#8C431A'],['#D9DFA6','#8E9A3C','#4F5A17'],['#DDBFD6','#C596BB','#5A2751','#A968A0']];
const topV=r=>Math.acos(13.0154/r)-.62832,pkt=(r,a)=>[CX-r*Math.cos(a),CY-r*Math.sin(a)],p2=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
const bue=(k,f)=>{if(f<=.004)return'';const r=RAD[k],I=r-TB/2,O=r+TB/2,am=FOD[k],tm=topV(r),e=am+(tm-am)*Math.min(f,1),w=Math.max(0,Math.min(1,(f-.8)/.2)),i=e+w*(topV(I)-tm),o=e+w*(topV(O)-tm);return`M${p2(pkt(O,am))}A${O} ${O} 0 0 1 ${p2(pkt(O,o))}L${p2(pkt(I,i))}A${I} ${I} 0 0 0 ${p2(pkt(I,am))}A17 17 0 0 1 ${p2(pkt(O,am))}Z`};
const boks=document.querySelector('.buer'),svg=boks.querySelector('.kort>svg'),svar=[...boks.querySelectorAll('.res0 span')];
svg.innerHTML='<defs>'+RAD.map((r,k)=>{const a=pkt(r,FOD[k]),b=pkt(r,topV(r)),c=FARVE[k];return`<linearGradient id="bg${k}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/>${c[3]?`<stop offset=".86" stop-color="${c[3]}"/>`:''}<stop offset="1" stop-color="${c[2]}"/></linearGradient>`}).join('')+'</defs>'
 +RAD.map((r,k)=>{const f=pkt(r,FOD[k]),q=r-5;return`<path d="${bue(k,1)}" fill="rgba(20,24,27,.07)"/><path class="fy" fill="url(#bg${k})"/><path id="bn${k}" d="M${p2(pkt(q,FOD[k]+.012))}A${q} ${q} 0 0 1 ${p2(pkt(q,topV(r)+.08))}" fill="none"/><text font-size="20" font-weight="800" dy="1.7"><textPath href="#bn${k}">${NAVN[k]}</textPath></text><text class="or" x="${f[0]+NX[k]}" y="789" text-anchor="middle" font-size="15" font-weight="700"></text>`}).join('');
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

// hver scene kører én gang, når den er kommet til syne, og bliver stående på det sidste billede
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=(e,male,slut,del)=>{if(rolig){male(slut);return}male(0);const io=new IntersectionObserver(l=>{if(!l.at(-1).isIntersecting)return;io.disconnect();let t0;const trin=n=>{t0??=n;const t=Math.min((n-t0)/1000,slut);if(!window.stopScener)male(t);if(t<slut)requestAnimationFrame(trin)};requestAnimationFrame(trin)},{threshold:del});io.observe(e)};
scene(boks.querySelector('.kort'),male,SLUT,.55);

// "Sig det højt": ordene skrives, mens han taler, med pauser hvor han tænker sig om
const ord=document.querySelector('.ord'),bog=[];
[...ord.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.append(s);bog.push(s)}n.replaceWith(f)});
let tid=1;const naar=bog.map((s,i)=>{const p=bog.slice(Math.max(0,i-3),i).map(x=>x.textContent).join('');tid+=.043;if(p.endsWith('...'))tid+=.45;else if(p.endsWith(','))tid+=.15;return tid});
const bobl=document.querySelector('.bobl'),spring=x=>x>=1?1:1-Math.pow(1-x,3)*Math.cos(x*4.2),skriv=t=>{const v=P(t,.35,.55);bobl.style.transform=v<1?`scale(${Math.max(.02,spring(v))})`:'';bobl.style.opacity=P(t,.35,.12);bog.forEach((s,i)=>s.style.opacity=t>=naar[i]?1:0)};
scene(bobl.parentNode,skriv,tid+.1,.6);

// "Samarbejde": kortet Hjemme kommer frem, opgaven får en ansvarlig og trækkes over i kalenderen
const tt=document.querySelector('.sam .tt'),kort=tt.querySelector('.l0'),til=kort.querySelector('.til'),F=q=>til.querySelector(q),flade=F('.tfl'),lille=F(':scope>div>small'),ans=lille.firstChild,tidE=lille.lastChild,pop=F('.tildel'),valgt=pop.querySelector('.pe0'),andre=[...kort.children].filter(e=>e!==til),bag=tt.querySelector('.bagt'),gl=bag.querySelector('.r0'),kal=tt.querySelector('.kald'),sk2=tt.querySelector('.sk2'),nyE=kal.querySelector('.ny');
const sted=e=>{let x=0,y=0,w=e.offsetWidth,h=e.offsetHeight;for(;e&&e!==tt;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x+w/2,y+h/2]};
const tildel=t=>{const frem=blød(P(t,1.5,.6))-blød(P(t,5.75,.6)),ind=blød(P(t,3,.3)),ud=P(t,4.8,.2),v=P(t,4.05,.15),f=blød(P(t,4.9,.35)),tryk=P(t,2.5,.2),kf=blød(P(t,5.35,.35)),loeft=blød(P(t,5.45,.25)),d=blød(P(t,5.75,1)),land=blød(P(t,6.75,.25));
kort.style.transform=frem?`scale(${1+.24*frem})`:'';kort.style.zIndex=frem&&t<5.35?5:'';bag.style.opacity=1-.62*frem;const n=1-.72*ind*(1-ud);andre.forEach(e=>e.style.opacity=n);
pop.style.visibility=ind>0&&ud<1?'visible':'hidden';pop.style.opacity=ind*(1-ud);pop.style.transform=`scale(${.85+.15*ind})`;valgt.firstChild.style.opacity=v;valgt.lastChild.style.opacity=v;
lille.style.cssText=f<1?`height:${2*.85*f+.12}em;margin-top:${.25*f}em;overflow:${f?'visible':'hidden'}`:'';ans.style.transform=f<1?`scale(${f})`:'';tidE.style.opacity=land;
flade.style.background='#E9E6DF';flade.style.opacity=tryk*(1-ud);til.style.opacity=1-.65*loeft*(1-land);
kal.style.opacity=P(t,5.36,.1);[...gl.children].forEach(e=>e.style.opacity=1-P(t,5.2,.14));[...kal.children].forEach(e=>e.style.opacity=P(t,5.4,.25));sk2.style.opacity=kf;gl.style.opacity=kf<1?1:0;
let m='';if(land<1&&loeft){const p=sted(til),q=sted(nyE),z=1+.24*frem,mx=kort.offsetLeft,my=kort.offsetTop+kort.offsetHeight/2;p[0]=mx+(p[0]-mx)*z;p[1]=my+(p[1]-my)*z;m=`translate(${(p[0]-q[0])*(1-d)}px,${(p[1]-q[1])*(1-d)-Math.sin(d*Math.PI)*14}px) scale(${1+.1*loeft*(1-land)})`}nyE.style.transform=m;nyE.style.opacity=P(t,5.45,.05);nyE.style.background=land<1?`color-mix(in srgb,#DDF1D3 ${land*100}%,#fff)`:'#DDF1D3';nyE.style.boxShadow=land<1?`0 8px 22px rgba(20,24,27,${.26*(1-land)})`:''};
scene(kort,tildel,7.2,.8);

// "Bliv enige på arbejdet": opgaven fremhæves, fem personer får hver sit kriterium og vurderer det, og opgaven lander i porteføljen
const enig=document.getElementById('enig'),E=q=>enig.querySelector(q),EA=q=>[...enig.querySelectorAll(q)],kt=E('.kt2'),pt=E('.pt'),kri=E('.kri'),sta=E('.sta'),res=E('.res3'),op=E('.op'),opI=op.lastChild,pl=EA('.kt2>.lr:not(.op)'),kr=EA('.kr3');
const VAL=[4,5,3,4,3],VORD=['','Meget lille','Lille','Mellem','Stor','Meget stor'],RY=k=>108+k*54;
kr.forEach((e,k)=>{e.style.top=RY(k)+'px';e.querySelector('em').textContent=VORD[VAL[k]]});
const skm=E('.as'),raek=E('.as .ud');
const enes=T=>{const u=T-1.6,t=u<2.6?u:Math.max(2.6,u-.9),pop1=blød(P(t,0,.7)),aab=blød(P(t,1.5,.6)),tilL=blød(P(t,10.1,.8)),lis=blød(P(t,9.9,.45));
raek.style.opacity=t>0?0:1;skm.style.opacity=1-.72*blød(P(t,.1,.6));kt.style.opacity=t>0?1:0;
const h=76+320*aab,fra=raek.offsetTop+raek.offsetHeight/2+6-104;kt.style.height=h+'px';kt.style.transform=`translateY(${(fra+(150-fra)*pop1)*(1-aab)}px) scale(${.62+.38*pop1+.04*Math.sin(Math.PI*pop1)})`;
kri.style.opacity=P(t,1.9,.4)*(1-P(t,9.6,.3));
let svaret=0;kr.forEach((e,k)=>{const f=blød(P(t,2.9+k*.38,.6)),v=blød(P(t,5.5+k*.5,.7)),a=e.children[1],g=1-f;if(v>.6)svaret++;
a.style.transform=g?`translate(${(190+k*22)*g}px,${(58-RY(k))*(1-blød(Math.min(1,P(t,2.9+k*.38,.6)*2)))}px) scale(${1-.2*g})`:'';a.style.zIndex=9-k;e.firstChild.style.opacity=1-P(f,.8,.2);e.querySelector('q').style.transform=`scaleX(${v*VAL[k]/5})`;e.querySelector('em').style.opacity=P(v,.6,.4)});
const nu=t<5.3?'Hvem vurderer hvad?':svaret+' af 5 har vurderet';if(sta.textContent!==nu)sta.textContent=nu;const r=blød(P(t,8.5,.4));sta.style.opacity=1-P(t,8.3,.2);sta.style.transform=`scale(${1+.08*Math.sin(Math.PI*P(u,2.2,.7))})`;res.style.opacity=r;res.style.transform=`scale(${.8+.2*r})`;
pt.style.opacity=P(t,10.6,.35);pl.forEach((e,k)=>{e.style.opacity=lis;e.style.transform=`translateY(${(k<2?k:k+tilL)*54}px)`});
const y0=11-58+4*aab,s=1.12-.12*tilL;op.style.transform=`translateY(${y0+(108-y0)*tilL}px) scale(${s})`;op.style.width=(332/s)+'px';op.style.right='auto';op.style.boxSizing='border-box';opI.style.opacity=P(t,10.3,.3);const c=Math.sin(tilL*Math.PI);op.style.background=t>9.85&&t<10.95?'#fff':'none';op.style.boxShadow=c>.01?`0 8px 22px rgba(20,24,27,${.2*c})`:''};
scene(enig,enes,13.9,.6);
window.enig={male:enes};window.buer={male};window.sig={male:skriv,slut:tid+.1};window.sam={male:tildel};
}
