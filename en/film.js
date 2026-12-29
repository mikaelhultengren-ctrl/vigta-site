// Filmen "Du vælger" tegnes direkte på siden, så den er skarp i alle størrelser og har gennemsigtig baggrund i alle browsere.
(() => {
const vaert=document.getElementById('film'),rod=vaert.attachShadow({mode:'open'});
rod.innerHTML=`<style>:host{display:block}#ud{position:absolute;left:0;top:0;width:402px;height:874px;transform-origin:0 0;font-family:F;color:#14181B;text-align:left;line-height:normal}

*{box-sizing:border-box;margin:0}
.t{position:absolute;left:118px;top:424px;width:166px;height:360px;border-radius:27px;border:4px solid #0f1214;background:#fff;overflow:hidden;box-shadow:0 8px 22px rgba(20,24,27,.18)}.t img{position:absolute;left:0;top:0;width:158px;opacity:.5}.t b{position:absolute;left:49px;top:6px;width:60px;height:16px;border-radius:9px;background:#000}.t u{position:absolute;left:0;right:0;top:44px;height:258px;background:#fff}
.c{position:absolute;left:29px;width:344px;height:60px;border-radius:18px;background:#fff;}.c i{position:absolute;left:17px;top:18px;width:24px;height:24px;border-radius:50%;border:1.8px solid #858282}.c span{position:absolute;left:56px;top:16px;font:600 20px/28px F;letter-spacing:-.1px;white-space:nowrap}
.v{position:absolute;left:71px;width:260px;height:48px;border-radius:16px;color:#fff;font:700 20px/48px F}.v span{position:absolute;left:58px}.v svg{position:absolute;left:19px;top:12px;width:24px;height:24px}
#ik{position:absolute;width:28px;height:28px}
</style><div id="ud"><div id=sc style="position:absolute;inset:0;transform-origin:201px 784px;transform:scale(.92)"><div class=t><img src=/en/b/film-l.webp><u></u><b></b></div></div></div>`;
const tegn=(()=>{
const U='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M12 6.8v6.4" stroke="#A5463F" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.4" fill="#A5463F"/></svg>';
const N=[['Urgent',U,'#B14C44,#97403A'],['Quick','<svg viewBox="0 0 24 24"><path d="M14 2 4.5 13.6h6L9 22l10-12h-6.3z" fill="#fff"/></svg>','#2F8F7B,#24705F'],['Important','<svg viewBox="0 0 24 24"><path d="m12 2.6 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.500l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9z" fill="#fff" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg>','#AD7920,#855B15'],['Later','<svg viewBox="0 0 24 24"><path d="M20.5 14.2A9 9 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7z" fill="#fff"/></svg>','#737781,#575A63']];
const Y=[470,538,606,674],R=['Send invoice','Buy cake','Prepare budget meeting'],b=rod.getElementById("sc"),ny=(c,h)=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;b.append(e);return e};
const X=['Approve minutes','Call Grandma','Book meeting room','Wash sports kit'].map((x,i)=>{const e=ny('c',`<i></i><span>${x}</span>`);e.style.cssText=`left:123px;top:${476+i*66}px;transform-origin:0 0;transform:scale(.435);background:none`;return e});
const A=R.map(x=>ny('c',`<i></i><span>${x}</span>`)),V=N.map(([n,i,g])=>{const e=ny('v',i+`<span>${n}</span>`);e.style.background=`linear-gradient(90deg,${g})`;return e}),K=ny('c','<i></i><span>Renew passport</span>'),H=ny('','<svg viewBox="0 0 24 24" width=28 height=28 style="display:block"><circle cx="12" cy="12" r="10" fill="#B14C44"/><path d="M12 6.8v6.4" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/><circle cx="12" cy="16.800" r="1.400" fill="#fff"/></svg>');H.id='ik';
const cl=x=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),ud=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(2-2*x)**3/2,fj=x=>x<=0?0:x>=1?1:1-Math.exp(-6*x)*Math.cos(9*x),L=(a,b,x)=>a+(b-a)*x;
const sk=(e,s)=>e.style.boxShadow=`0 0 0 .5px rgba(20,24,27,.07),0 ${L(5,16,s)}px ${L(16,34,s)}px rgba(20,24,27,${L(.12,.26,s)})`;

const B=document.createElement('div');B.style.cssText='position:absolute;right:9px;top:4px;width:62px;height:52px;border-radius:15px';B.innerHTML='<s style="position:absolute;inset:0;border-radius:15px;background:#E6E4DE"></s><div style="position:absolute;left:0;right:0;top:0;bottom:0">'+[['#DB5548',21,8],['#3E9280',33,8],['#B9822B',21,20],['#85868F',33,20]].map(([c,x,y])=>`<em style="position:absolute;left:${x}px;top:${y}px;width:9px;height:9px;border-radius:50%;background:${c}"></em>`).join('')+'<u style="position:absolute;left:0;right:0;top:32px;text-align:center;font:600 12px/16px F;color:#6B6459;text-decoration:none">Prioritise</u></div>';K.append(B);
const TOP=448;
const AN=(l,y=12)=>l.map((p,i)=>`<img src="/da/b/film-${p.slice(2)}.webp" style="position:absolute;right:${15+(l.length-1-i)*30}px;top:${y}px;width:36px;height:36px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2.5px var(--k)">`).join('');
const AF=(n,t,l,h=56)=>`<div style="position:absolute;left:12px;top:10px;width:5px;height:${h-20}px;border-radius:3px;background:#55A63C"></div><span style="left:30px;top:${h>60?9:5}px">${n}</span><span style="left:30px;top:${h>60?35:30}px;font:600 15px/19px F;color:#3F5A38">${t}</span>`+AN(l,(h-36)/2);
const D=[[AF('Team meeting','10:00-12:00',['p-taler3','p-jonas'],88),1],[`<i></i><span>Buy cake</span>`+AN(['p-peter'],10),0],[AF('Swimming','17:00-18:00',[]),1]].map(([h,a])=>{const e=ny('c',h);e.style.height=(h.includes('12:00')?88:56)+'px';if(!a)[...e.children].slice(0,2).forEach(m=>m.style.marginTop='-2px');e.style.setProperty('--k',a?'#DDF1D3':'#fff');if(a)e.style.background='#DDF1D3';return e});
A[1].innerHTML+=AN(['p-peter']);A[2].innerHTML+=AN(['p-jonas']);A.forEach(e=>e.style.setProperty('--k','#fff'));
const ID=ny('','Today');ID.style.cssText='position:absolute;left:34px;top:433px;font:700 20px/26px F';
const SI=ny('c','<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:12px"><img src="/da/b/eu.svg" style="position:static;width:50px;height:50px;flex:none"><div><span style="position:static;display:block;font:700 23px/29px F">Your data is yours</span><span style="position:static;display:block;margin-top:3px;font:600 13.5px/20px F;color:#4A5055;white-space:nowrap">Processed in the EU. Protected by GDPR.</span></div></div>');SI.style.cssText+=';height:94px;top:424px;z-index:9';

const TX=[['Lunch with Lucy','g'],[' at','n'],['12 ... no, ','x'],['1','g'],[', and ',''],['send quote','o']];let nr=0;
const BO=ny('','<svg width="24" height="36" viewBox="0 0 36 56" style="position:absolute;left:-19px;bottom:22px"><path d="M36 0C34 18 22 33 1.5 39.5c-1.6.6-1.5 2.5.2 2.9C13 45 26 46 36 44z" fill="#fff"/></svg><p style="position:relative;font:600 20px/32px F;margin:0;white-space:nowrap">'+TX.map(([t,k])=>`<a data-k="${k}" style="border-radius:8px;padding:2px 0">`+[...t].map(c=>`<q data-i=${nr++} style="quotes:none">${c}</q>`).join('')+'</a>'+(k=='n'?'<br>':'')).join('')+'</p>');
BO.style.cssText='position:absolute;left:80px;top:482px;width:300px;height:98px;border-radius:24px;background:#fff;padding:16px 18px;z-index:9;filter:drop-shadow(0 9px 16px rgba(20,24,27,.17))';
const FA=ny('','');FA.innerHTML='<img src="/da/b/film-anne.webp" style="width:56px;height:56px;border-radius:50%;object-fit:cover;display:block;box-shadow:0 0 0 2.5px #fff,0 5px 14px rgba(20,24,27,.22)">';FA.style.cssText='position:absolute;left:10px;top:538px;z-index:9';
const MI=ny('','<svg viewBox="0 0 24 24" style="position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="8.8" y="2.8" width="6.4" height="11.4" rx="3.2" fill="#fff"/><path d="M5.4 11.500a6.600 6.600 0 0 0 13.200 0M12 18.200v3"/></svg><div style="position:absolute;inset:0">'+Array.from({length:25},(_,i)=>`<em style="position:absolute;left:${24+i*6.600}px;width:3.400px;border-radius:2px;background:#C0504A"></em>`).join('')+'</div>');MI.style.cssText='position:absolute;z-index:9;overflow:hidden';
const N1=ny('c',AF('Lunch with Lucy','13:00-14:00',[])),N2=ny('c','<i></i><span>Send quote</span>');N1.style.background='#DDF1D3';[N1,N2].forEach(e=>{e.style.height='56px';e.style.zIndex=9});[...N2.children].forEach(m=>m.style.marginTop='-2px');
const S0=8.35,TA=9.15,TY=2.25,HI=11.95,KO=12.55,FL=13.95,SE=15.4;
// hvor mange tegn der er sagt: lille pause efter "12,"
const sagt=t=>{const u=t-TA,a=22/24;return u<a?u*24:u<a+.3?22+(u-a)/.1:u<a+.5?25:25+(u-a-.5)*24};
const KA=document.createElement('img');KA.src='/en/b/film-k.webp';rod.querySelector('.t').insertBefore(KA,rod.querySelector('.t u'));
// kortene er 15 % mindre og telefonen 10 % større end i det oprindelige forløb: hvert element flyttes og skaleres samlet, m=1 er foran telefonen, m=0 er på dens skærm
const TK=1.1,KK=.85,tlf=rod.querySelector('.t');tlf.style.transformOrigin='50% 0';tlf.style.scale=TK;
const ret=l=>l.forEach(([es,f])=>{const m=f(),k=TK+(KK-TK)*m,cx=201,ty=(1-m)*(424-424*TK)+m*(608-585*KK);es.flat().forEach(e=>{const w=e.offsetWidth,h=e.offsetHeight,o=(e.style.transformOrigin||'50% 50%').split(' '),v=(q,n)=>q.endsWith('%')?parseFloat(q)/100*n:q==='center'?n/2:parseFloat(q)||0,ox=e.offsetLeft+v(o[0],w),oy=e.offsetTop+v(o[1]||'50%',h);e.style.scale=k;e.style.translate=(cx+(ox-cx)*k-ox)+'px '+(ty+oy*k-oy)+'px'})});
function tegn(T0){const T=T0<1.75?T0:T0<2.35?1.75:T0-.6;
 const g=io(P(T,.9,.75)),op=io(P(T,1.95,.6)),vk=io(P(T,1.9,.6)),til=ud(P(T,5.5,.5)),slut=io(P(T,5.5,.6));
 X.forEach((e,i)=>{const yd=i===0||i===3,m=yd?g:0;e.style.opacity=yd?(1-.45*g)*(1-P(T,5.4,.25))*(i?1:1-op):1-P(T,.9,.25);e.style.top=476+i*66+(i?28:-5)*m+'px'});rod.querySelector('.t img').style.opacity=(1-.5*P(T,.85,.6))*(1-P(T,5.45,.3));KA.style.opacity=.5*P(T,5.45,.3);ID.style.opacity=P(T,5.75,.3);
 const vokse=(e,k)=>{e.style.transformOrigin='0 0';e.style.left=L(123,29,g)+'px';e.style.top=L(509+k*66,Y[k],g)+'px';e.style.transform=`scale(${L(.435,1,g)})`;e.style.boxShadow=`0 0 0 .5px rgba(20,24,27,${.07*g}),0 ${5*g}px ${16*g}px rgba(20,24,27,${.12*g})`};
 A.forEach((e,k)=>{vokse(e,k);if(g>=1){e.style.transformOrigin='50% 50%';sk(e,0);if(T<4){e.style.opacity=1-vk}else e.style.opacity=0}});
 vokse(K,3);if(g>=1){const s=op*(1-slut);K.style.transformOrigin='50% 50%';K.style.transform=`scale(${1+.035*s})`;K.style.top=L(L(Y[3],TOP,op),466,slut)+'px';sk(K,s)}K.style.zIndex=5;K.style.height=60-4*slut+'px';[K.children[0],K.children[1]].forEach(m=>m.style.marginTop=-2*slut+'px');
 const SY=[466,527,620,681];D.forEach((e,k)=>{const p=P(T,5.5+k*.14,.55),q=ud(p);e.style.opacity=cl(p*2.5);e.style.top=SY[k+1]+60*(1-q)+'px';e.style.zIndex=3-k;sk(e,0);e.querySelectorAll('img').forEach((m,j)=>{const a=k===1?1:P(T,6.15+j*.12,.35);m.style.opacity=a>0?1:0;m.style.transform=`scale(${a<=0?0:a+.3*Math.sin(Math.PI*a)*(1-a*.3)})`})});
 const tk=P(T,2.95,.15)*(1-P(T,3.1,.2)),vb=ud(P(T,2.3,.3))*(1-P(T,4.95,.2));B.style.opacity=vb;B.firstChild.style.opacity=ud(P(T,2.95,.15));B.lastChild.style.transform=`scale(${1-.14*tk})`;
 const tr=P(T,4.6,.16)*(1-P(T,4.76,.2)),valgt=ud(P(T,4.6,.3)),fly=io(P(T,4.95,.42));
 V.forEach((e,k)=>{const p=P(T,3.1+k*.07,.5),y=522+k*55;let o=cl(p*5),sc=1,gr=.05+.95*(1-(1-p)**3*(1-1.6*p)),dy=0;e.style.left='113px';e.style.transformOrigin=`${230*(1-cl(p))+130*cl(p)}px ${L(478-y,24,cl(p))}px`;
  let mx=(1-ud(p))*100,my=(1-ud(p))*(478-y-24);
  if(k){e.style.backgroundImage=`linear-gradient(rgba(255,255,255,${.7*valgt}),rgba(255,255,255,${.7*valgt})),linear-gradient(90deg,${N[k][2]})`;o*=1-P(T,4.95,.25);e.style.zIndex=4-k}
  else{sc*=1-.07*tr;const w=L(260,34,fly),h=L(48,34,fly);e.style.width=w+'px';e.style.height=h+'px';e.style.borderRadius=L(16,17,fly)+'px';e.style.left=L(113,322,fly)+'px';dy=L(0,TOP+13-y,fly);e.querySelector('span').style.opacity=e.querySelector('svg').style.opacity=1-cl(fly*3);o*=1-P(T,5.31,.1);e.style.zIndex=fly>0?7:4}
  e.style.transformOrigin=p<1?`230px ${478-y}px`:'50% 50%';e.style.opacity=o;e.style.top=y+dy+'px';e.style.transform=`scale(${p<1?gr:sc})`;e.style.boxShadow='0 6px 16px rgba(20,24,27,.18)';e.style.visibility=p>0?'visible':'hidden'});
 const ip=P(T,5.29,.35);H.style.left='325px';H.style.top=L(TOP,466,slut)+16-2*slut+'px';H.style.zIndex=8;H.style.opacity=ip>0?1:0;H.style.transform=`scale(${ip<=0?0:1+.28*Math.sin(Math.PI*ip)})`;
 const z=io(P(T,7.6,.7)),rum=io(P(T,FL,.65)),ud0=1-io(P(T,SE-.05,.6)),d0=1-.68*ud(P(T,S0+.1,.4))*(1-ud(P(T,FL-.1,.4))),d=d0*ud0,pl=(y)=>488+(y-466)*.435;
 if(z>0){const m=(e,x,y)=>{e.style.transformOrigin='0 0';e.style.left=L(x,126+(x-29)*.435,z)+'px';e.style.top=L(y,pl(y),z)+'px';e.style.transform=`scale(${L(1,.435,z)})`};
  m(K,29,466);D.forEach((e,k)=>m(e,29,SY[k+1]+(k?122*rum:0)));m(H,325,480);m(ID,34,433);[K,...D].forEach(e=>e.style.boxShadow=`0 0 0 .5px rgba(20,24,27,.07),0 ${5*(1-z)}px ${16*(1-z)}px rgba(20,24,27,${.12*(1-z)})`);
  [K,...D,H,ID].forEach(e=>e.style.opacity=d);KA.style.opacity=(.5+.5*z)*(.3+.7*d0)}else{ID.style.transform='none';ID.style.left='34px';ID.style.top='433px'}
 // mikrofon, der bliver til lydbølge
 {const p=P(T,S0,.4),tr=P(T,S0+.55,.14)*(1-P(T,S0+.69,.18)),o=io(P(T,S0+.72,.35)),ud2=P(T,KO,.25),w=L(68,212,o),h=L(68,56,o),v=T<TA?.25:sagt(T)<46&&!(sagt(T)>=22&&sagt(T)<=25)?1:.22;
  MI.style.opacity=cl(p*3)*(1-ud2);MI.style.width=w+'px';MI.style.height=h+'px';MI.style.left=201-w/2+'px';MI.style.top=664-h/2+'px';MI.style.borderRadius=h/2+'px';MI.style.transform=`scale(${(.5+.5*fj(p))*(1-.1*tr)})`;MI.style.background=`rgb(${L(12,255,o)},${L(129,255,o)},${L(101,255,o)})`;MI.style.boxShadow='0 8px 22px rgba(20,24,27,.2)';
  MI.firstChild.style.opacity=1-cl(o*2.5);MI.lastChild.style.opacity=cl(o*2-1);[...MI.lastChild.children].forEach((e,i)=>{const a=5+27*v*Math.abs(Math.sin(T*9+i*1.7)*Math.cos(T*5.3+i*.9))*Math.sin(Math.PI*(i+1)/26);e.style.height=a+'px';e.style.top=28-a/2+'px'})}
 {const p=ud(P(T,TA-.3,.35)),u=P(T,KO,.3),n=sagt(T),h=ud(P(T,HI,.35));BO.style.opacity=p*(1-u);BO.style.transformOrigin='-20px 100px';BO.style.transform=`scale(${.85+.15*p})`;FA.style.opacity=p*(1-u);FA.style.transform=`scale(${.7+.3*p})`;
  BO.querySelectorAll('q').forEach(q=>q.style.opacity=T>=TA&&+q.dataset.i<n?1:0);
  BO.querySelectorAll('a').forEach(a=>{const k=a.dataset.k;if(k=='g'||k=='o'){a.style.background=k=='g'?`rgba(178,222,160,${.75*h})`:`rgba(214,212,205,${.8*h})`;a.style.boxShadow=k=='g'?`0 0 0 2px rgba(178,222,160,${.75*h})`:`0 0 0 2px rgba(214,212,205,${.8*h})`}else a.style.opacity=1-.62*h;if(k=='x')a.style.textDecoration=h>.3?'line-through':'none'})}
 [[N1,484,512,620],[N2,546,576,681]].forEach(([e,y0,y1,yb],k)=>{const p=P(T,KO+.02+k*.12,.45),g=ud(p),f=io(P(T,FL+k*.07,.65));e.style.opacity=(f>=1?d:1)*cl(p*3.5);e.style.transformOrigin='0 0';const sc=L(.78,1,g)*L(1,.435,f);
  e.style.left=L(L(98,29,g),126,f)+'px';e.style.top=L(L(y0,y1,g),pl(yb),f)+'px';e.style.transform=`scale(${sc})`;e.style.zIndex=f>=1?4:9;const q=1-f;e.style.boxShadow=`0 0 0 .5px rgba(20,24,27,.07),0 ${10*q}px ${26*q}px rgba(20,24,27,${.2*q})`});
 rod.querySelector('.t').style.opacity=ud0;ret([[X,()=>0],[A,()=>g],[[K,...D,H,ID],()=>1-z],[V,()=>1],[[MI,BO,FA],()=>1],[[N1,N2],()=>1-io(P(T,FL,.65))]]);if(g<1)ret([[[K],()=>g]]);const si=P(T,SE+.4,.5),q=ud(si);SI.style.opacity=cl(si*2.5);SI.style.transform=`translateY(${26*(1-q)}px) scale(${.94+.06*q})`;sk(SI,.6);SI.style.zIndex=10;
}

return tegn})();
const lag=rod.getElementById('ud'),LAENGDE=18.5,maal=()=>{const z=vaert.clientWidth/402;lag.style.transform=`scale(${z}) translateY(-407px)`};
new ResizeObserver(maal).observe(vaert);maal();tegn(0);
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rolig){tegn(8.6);return}
// kører én gang, kun mens den kan ses, og bliver stående på det sidste billede
let t=0,sidst=0,ses=false,koer=0;
const trin=n=>{koer=0;if(!ses)return;t=Math.min(LAENGDE,t+Math.min(.05,(n-sidst)/1000));sidst=n;window.film.stop||tegn(t);if(t<LAENGDE)koer=requestAnimationFrame(trin)};
const start=()=>{if(!koer&&ses&&t<LAENGDE){sidst=performance.now();koer=requestAnimationFrame(trin)}};
Promise.all([document.fonts.ready,...[...rod.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))]).then(()=>new IntersectionObserver(e=>{ses=e[0].isIntersecting;start()},{threshold:.25}).observe(vaert));
window.film={tegn};
})();
