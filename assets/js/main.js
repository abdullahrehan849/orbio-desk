(function(){
var d=document,$=function(i){return d.getElementById(i)};
/* menu */
var bg=d.querySelector('.burger'),mn=$('menu');
if(bg&&mn){bg.addEventListener('click',function(){mn.classList.toggle('open');bg.setAttribute('aria-expanded',mn.classList.contains('open'))});mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');bg.setAttribute('aria-expanded','false')})})}
/* sticky CTA: only after hero, hidden at contact form and footer */
var hero=d.querySelector('.hero'),ct=$('contact'),ft=d.querySelector('footer');
if('IntersectionObserver' in window&&hero){var st={h:false,c:false,f:false};
var up=function(){d.body.classList.toggle('sk',st.h&&!st.c&&!st.f)};
var mk=function(el,key,inv){if(!el)return;new IntersectionObserver(function(e){st[key]=inv?!e[0].isIntersecting:e[0].isIntersecting;up()},{threshold:0}).observe(el)};
mk(hero,'h',true);mk(ct,'c',false);mk(ft,'f',false)}
/* exit intent (desktop only, once per session) */
var xo=$('xo');
if(xo&&window.matchMedia('(min-width:901px) and (hover:hover)').matches){
var seen=false;try{seen=sessionStorage.getItem('xo')==='1'}catch(e){}
var open=function(){if(seen)return;seen=true;try{sessionStorage.setItem('xo','1')}catch(e){}xo.classList.add('show')};
var close=function(){xo.classList.remove('show')};
setTimeout(function(){d.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<=0&&!d.body.classList.contains('xs'))open()})},6000);
xo.querySelector('.x').addEventListener('click',close);$('xoc').addEventListener('click',close);
xo.addEventListener('click',function(e){if(e.target===xo)close()});d.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
/* enquiry form (Web3Forms, same page) */
var f=$('enq'),b=$('enqbtn'),m=$('enqmsg'),busy=false;
if(f){
var show=function(t,c){m.className='fmsg '+c;m.textContent=t;m.hidden=false;m.scrollIntoView({block:'nearest',behavior:'smooth'})};
f.addEventListener('submit',function(e){
e.preventDefault();if(busy)return;
if(!f.checkValidity()){f.reportValidity();return}
busy=true;b.disabled=true;var label=b.textContent;b.textContent='Sending…';m.hidden=true;
var o={};new FormData(f).forEach(function(v,k){o[k]=v});
var ctl=new AbortController(),t=setTimeout(function(){ctl.abort()},20000);
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o),signal:ctl.signal})
.then(function(r){return r.json().then(function(x){return{ok:r.ok&&x.success}})})
.then(function(x){if(x.ok){f.reset();show('Thank you. Your tailored quote is on its way. Check your email.','ok')}else{show('Sorry, we could not send your request. Please try again, or email info@orbioltd.co.uk.','err')}})
.catch(function(){show('Sorry, we could not send your request. Please check your connection and try again, or email info@orbioltd.co.uk.','err')})
.then(function(){clearTimeout(t);busy=false;b.disabled=false;b.textContent=label});
})}
/* legal pop-ups: open on the same page, fall back to the full page without JavaScript */
var lgm=$('lgm'),lgc=$('lgc'),lastF=null;
if(lgm&&lgc){
var lgClose=function(){lgm.hidden=true;lgc.innerHTML='';d.body.classList.remove('lgo');if(lastF&&lastF.focus)lastF.focus()};
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-lg]');if(!a)return;var t=$('lg-'+a.getAttribute('data-lg'));if(!t)return;
e.preventDefault();lastF=a;var fl=$('lgfull');if(fl)fl.href=a.getAttribute('href');lgc.innerHTML=t.innerHTML;lgm.hidden=false;d.body.classList.add('lgo');lgm.querySelector('.lgb').scrollTop=0;lgm.querySelector('.lgx').focus()});
lgm.querySelector('.lgx').addEventListener('click',lgClose);$('lgdone').addEventListener('click',lgClose);
lgm.addEventListener('click',function(e){if(e.target===lgm)lgClose()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lgm.hidden)lgClose()})}
/* audio players: each player works on its own; starting one pauses the others */
var au=d.querySelectorAll('.ac audio');
au.forEach(function(a){a.addEventListener('play',function(){au.forEach(function(o){if(o!==a)o.pause()})})});
/* business card pop-up */
var bcm=$('bcm'),bcf=$('bcf'),bcLast=null;
if(bcm&&bcf){
var bcOpen=function(el){bcLast=el;if(!bcf.getAttribute('src')&&!bcf.getAttribute('srcdoc')){if(window.__cardHTML)bcf.srcdoc=window.__cardHTML;else bcf.src=bcf.getAttribute('data-src')}bcm.hidden=false;d.body.classList.add('bco');bcm.querySelector('.bcx').focus()};
var bcClose=function(){bcm.hidden=true;d.body.classList.remove('bco');if(bcLast&&bcLast.focus)bcLast.focus()};
d.querySelectorAll('[data-bc]').forEach(function(b){b.addEventListener('click',function(){bcOpen(b)})});
bcm.querySelector('.bcx').addEventListener('click',bcClose);
bcm.addEventListener('click',function(e){if(e.target===bcm)bcClose()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!bcm.hidden)bcClose()});
var fs=$('bcfull');if(fs)fs.addEventListener('click',function(e){if(window.__cardHTML){e.preventDefault();window.open(URL.createObjectURL(new Blob([window.__cardHTML],{type:'text/html'})),'_blank')}})}
window.addEventListener('message',function(e){var f=$('bcf');if(!f||e.source!==f.contentWindow)return;var u=e.data&&e.data.orbioOpen;
if(typeof u==='string'&&/^https:\/\/(wa\.me|www\.orbioltd\.co\.uk)\//.test(u)){var w=window.open(u,'_blank');if(w){try{w.opener=null}catch(_){}}else{window.location.href=u}}});
/* Client reviews carousel: moves on by itself every 5 seconds, with arrows and dots */
var rv=$('rv');
if(rv){var tr=rv.querySelector('.rvt'),sl=rv.querySelectorAll('.rvs'),dots=rv.querySelectorAll('.rvd button'),idx=0,timer=null,hold=false;
var go=function(i){idx=(i+sl.length)%sl.length;tr.style.transform='translateX(-'+idx*100+'%)';dots.forEach(function(d,k){d.classList.toggle('on',k===idx)})};
var play=function(){stop();if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setInterval(function(){if(!hold&&!d.hidden)go(idx+1)},5000)};
var stop=function(){if(timer){clearInterval(timer);timer=null}};
rv.querySelector('.prev').addEventListener('click',function(){go(idx-1);play()});
rv.querySelector('.next').addEventListener('click',function(){go(idx+1);play()});
dots.forEach(function(b,k){b.addEventListener('click',function(){go(k);play()})});
rv.addEventListener('mouseenter',function(){hold=true});rv.addEventListener('mouseleave',function(){hold=false});
rv.addEventListener('focusin',function(){hold=true});rv.addEventListener('focusout',function(){hold=false});
var x0=null;rv.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;hold=true},{passive:true});
rv.addEventListener('touchend',function(e){if(x0!==null){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(dx<0?idx+1:idx-1);play()}}x0=null;hold=false},{passive:true});
go(0);play()}
/* Hero taxis: three cars on three separate roads, exactly two on screen at any moment, transforms only */
(function(){var hero=d.querySelector('.hero'),host=d.querySelector('.hmapw');if(!hero||!host)return;
var inner=d.createElement('div');inner.className='hmapi';host.appendChild(inner);
var NS='http://www.w3.org/2000/svg',YL='#f6b91c',BL='#3d9bf0',COL=[YL,BL,YL],D=.8;
var P={m:{T:11,paths:['M440 104 H900','M900 338 L850 342 L760 334 L688 330 L600 326 L520 323 L440 322','M440 586 H900']},
d:{T:15,paths:['M300 328 L440 321 L688 330 L850 342 L900 351','M900 586 H300','M940 600 V150']}};
var tmp=d.createElementNS(NS,'svg');tmp.setAttribute('width','0');tmp.setAttribute('height','0');tmp.style.cssText='position:absolute;visibility:hidden';d.body.appendChild(tmp);
function sample(def){var p=d.createElementNS(NS,'path');p.setAttribute('d',def);tmp.appendChild(p);var L=p.getTotalLength(),n=Math.ceil(L/4),pts=[];for(var i=0;i<=n;i++){var q=p.getPointAtLength(Math.min(i*4,L));pts.push([q.x,q.y])}return{pts:pts,L:L,n:n}}
var cars=COL.map(function(col,i){var el=d.createElement('div');el.className='tx';el.innerHTML='<svg viewBox="-20 -12 40 24" width="40" height="24"><circle r="17" fill="'+col+'" opacity=".2"/><rect x="-12" y="-6" width="24" height="12" rx="4" fill="'+col+'"/><rect x="-2" y="-4.2" width="8" height="8.4" rx="2" fill="#15203a" opacity=".85"/><rect x="-9.5" y="-4" width="3.5" height="8" rx="1.5" fill="#15203a" opacity=".6"/><circle cx="11" cy="-3.4" r="1.2" fill="#fff"/><circle cx="11" cy="3.4" r="1.2" fill="#fff"/></svg>';inner.appendChild(el);
return{el:el,m:sample(P.m.paths[i]),d:sample(P.d.paths[i])}});

var s=1,mode='d',mk='';
function ymid(x){var Q=[[300,328],[440,321],[688,330],[850,342],[940,362],[1140,402],[1390,482]];for(var i=1;i<Q.length;i++){if(x<=Q[i][0]){var a=Q[i-1],b=Q[i],f=Math.max(0,(x-a[0])/(b[0]-a[0]));return a[1]+(b[1]-a[1])*f}}return 482}
function buildM(x0,x1){var a=Math.round(x0+14),b=Math.round(x1-14);if(b-a<120)return;var key=a+'-'+b;if(key===mk)return;mk=key;
var mid='M'+b+' '+ymid(b).toFixed(0);for(var x=b-30;x>a;x-=30)mid+=' L'+x+' '+ymid(x).toFixed(0);mid+=' L'+a+' '+ymid(a).toFixed(0);
cars[0].m=sample('M'+a+' 104 H'+b);cars[1].m=sample(mid);cars[2].m=sample('M688 150 V292');P.m.T=Math.max(4,(b-a)/(58*D))}
function size(){var W=hero.clientWidth,H=hero.clientHeight,cw=Math.max(W,H*1344/756),ch=cw*756/1344;s=cw/1344;mode=W<861?'m':'d';inner.style.width=cw+'px';inner.style.height=ch+'px';inner.style.left=(W-cw)/2+'px';inner.style.top=(H-ch)/2+'px';if(mode==='m'){var lf=(W-cw)/2;buildM(-lf/s,(W-lf)/s)}}
function render(t){var T=P[mode].T;cars.forEach(function(c,i){var u=(t/T+i/3)%1;if(u>=D){c.el.style.opacity=0;return}
var p=u/D,o=c[mode],dist=p*o.L,k=Math.min(Math.floor(dist/4),o.n-1),f=(dist-k*4)/4,a=o.pts[k],b=o.pts[k+1],x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,ang=Math.atan2(b[1]-a[1],b[0]-a[0])*57.29578;
c.el.style.opacity=Math.min(1,p/.07,(1-p)/.07).toFixed(2);c.el.style.transform='translate3d('+(x*s).toFixed(1)+'px,'+(y*s).toFixed(1)+'px,0) rotate('+ang.toFixed(1)+'deg) scale('+(s*1.45).toFixed(3)+')'})}
size();window.addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(hero);
window.__txAt=function(t){size();render(t)};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduce){render(2);return}
var raf=0,t0=null,vis=true;
function loop(ts){if(t0===null)t0=ts;render((ts-t0)/1000+1);raf=requestAnimationFrame(loop)}
function start(){if(!raf&&vis&&!d.hidden)raf=requestAnimationFrame(loop)}
function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;vis?start():stop()},{threshold:0}).observe(hero)}else{start()}
d.addEventListener('visibilitychange',function(){d.hidden?stop():start()});
start()})();
/* cost savings calculator: every figure grows with the number of dispatchers (1 to 5) */
var dsp=$('dsp'),dv=$('dspv');
if(dsp&&dv){var fm=function(n){return n.toLocaleString('en-GB')};
var upd=function(){var n=+dsp.value;dv.textContent=n;
var a=$('cin'),b=$('cor'),c=$('csv');if(a)a.textContent=fm(5378*n);if(b)b.textContent=fm(1800*n);if(c)c.textContent=fm(3000*n);
dsp.style.setProperty('--pct',((dsp.value-dsp.min)/(dsp.max-dsp.min)*100)+'%')};
dsp.addEventListener('input',upd);upd()}
})();
