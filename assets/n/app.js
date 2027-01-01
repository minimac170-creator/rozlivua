(function(){
  var h=document.querySelector('.hd'),bu=document.querySelector('.burger');
  function close(){h.classList.remove('open');bu.setAttribute('aria-expanded','false')}
  bu.addEventListener('click',function(){bu.setAttribute('aria-expanded',h.classList.toggle('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){close();bu.focus()}});
  document.querySelectorAll('.gal').forEach(function(g){var b=[].slice.call(g.querySelectorAll('.gal__t button')),p=[].slice.call(g.querySelectorAll('.gal__b img')),n=0,x0=null;
    function s(i){n=(i+p.length)%p.length;p.forEach(function(e,k){e.classList.toggle('on',k===n)});b.forEach(function(e,k){e.classList.toggle('on',k===n)})}
    b.forEach(function(e,k){e.addEventListener('click',function(){s(k)})});var q=g.querySelector('.gal__b');
    q.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});q.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)s(n+(d<0?1:-1))})});
  var rq=document.getElementById('req');
  if(rq){var upd=function(){var t='Добрий день! Хочу дізнатися ціну.';['Продукт','Тара','Продуктивність'].forEach(function(n){var c=rq.querySelector('input[name="'+n+'"]:checked');if(c)t+='\n'+n+': '+c.value+(n==='Продуктивність'&&/\d/.test(c.value)?' пляшок на годину':'')});
    rq.querySelector('[data-go=mail]').href='mailto:'+rq.dataset.mail+'?subject='+encodeURIComponent('Запит ціни з сайту')+'&body='+encodeURIComponent(t.replace(/\n/g,'\r\n'));
    rq.querySelector('[data-go=wa]').href='https://wa.me/'+rq.dataset.wa+'?text='+encodeURIComponent(t)};rq.addEventListener('change',upd);rq.addEventListener('submit',function(e){e.preventDefault()});upd()}
  var au=document.querySelector('.auto');
  if(au){var g=[].slice.call(au.querySelectorAll('.stage a')),ls=[].slice.call(au.querySelectorAll('.cap span,.dots i,.strip a,.list a')),st=au.querySelector('.stage'),k=0,hold=false,x0=null;
    var go=function(i){k=(i+g.length)%g.length;g.forEach(function(e,j){e.classList.toggle('on',j===k);});ls.forEach(function(e,j){e.classList.toggle('on',j%g.length===k)})};
    var t,run=function(){clearInterval(t);t=setInterval(function(){if(!hold&&!document.hidden)go(k+1)},4500)};
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)run();
    st.addEventListener('mouseenter',function(){hold=true});st.addEventListener('mouseleave',function(){hold=false});
    st.addEventListener('focusin',function(){hold=true});st.addEventListener('focusout',function(){hold=false});
    st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    st.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45){go(k+(d<0?1:-1));if(t)run()}})}
  var sl=document.querySelectorAll('.slides img'),wh=document.querySelectorAll('.where span'),q=0;
  if(sl.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){if(document.hidden)return;q=(q+1)%sl.length;[sl,wh].forEach(function(z){z.forEach(function(e,j){e.classList.toggle('on',j===q)})})},7000);
  document.querySelectorAll('.sl').forEach(function(v){var a=[].slice.call(v.querySelectorAll('.stage a')),b=[].slice.call(v.querySelectorAll('.tabs button')),n=0;function s(i){n=(i+a.length)%a.length;a.forEach(function(e,k){e.classList.toggle('on',k===n)});b.forEach(function(e,k){e.classList.toggle('on',k===n)})}b.forEach(function(e,k){e.addEventListener('click',function(){s(k)})});var p=v.querySelector('.pr'),x=v.querySelector('.nx');if(p){p.addEventListener('click',function(){s(n-1)});x.addEventListener('click',function(){s(n+1)})}});
  // цифри дораховуються один раз, коли їх видно
  if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var ob=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;ob.unobserve(en.target);
      var el=en.target,to=+el.dataset.n,s=el.dataset.s||'',t0=performance.now();
      (function f(t){var k=Math.min(1,(t-t0)/1100);k=1-Math.pow(1-k,3);el.textContent=Math.round(to*k)+s;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
    document.querySelectorAll('[data-n]').forEach(function(e){ob.observe(e)});
  }

  var dlg=document.querySelector('dialog'),frame=dlg.querySelector('iframe');
  document.querySelectorAll('[data-v]').forEach(function(a){a.addEventListener('click',function(e){
    if(!dlg.showModal||e.metaKey||e.ctrlKey)return;e.preventDefault();frame.title=a.dataset.t;frame.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0';dlg.showModal()})});
  dlg.addEventListener('close',function(){frame.removeAttribute('src')});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  dlg.querySelector('button').addEventListener('click',function(){dlg.close()});
})();

(function(){document.querySelectorAll('.g360').forEach(function(g){var q=g.querySelector('.gal__b'),v=g.querySelector('.v360'),cv=v.querySelector('canvas'),cx=cv.getContext('2d'),bt=g.querySelector('.gal__t button'),N=+v.dataset.frames,dir=v.dataset.f+(innerWidth<=700?'/s/':'/b/'),TURN=10000,fr=[],ok=false,full=false,asked=false,net=navigator.connection||{},pos=0,last=-1,drag=null,off=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=0,seen=true,t0=0,raf=0;
function draw(){var k=Math.floor(pos);if(!full)k-=k%2;if(k===last)return;last=k;cx.drawImage(fr[k],0,0,cv.width,cv.height)}
function set(p){pos=(p%N+N)%N;if(ok)draw()}
function tick(t){raf=0;var d=Math.min(t-t0,100);t0=t;if(!drag&&!off&&t>wait)set(pos+d/TURN*N);run()}
function run(){if(ok&&seen&&!raf&&q.classList.contains('is360')&&!document.hidden)raf=requestAnimationFrame(tick)}
function part(a,done){var n=0,c=Math.ceil((N-a)/2);for(var i=a;i<N;i+=2){var x=new Image();x.onload=function(){if(++n===c)done()};x.src=dir+('00'+i).slice(-3)+'.webp';fr[i]=x}}
function load(){if(asked)return;asked=true;part(0,function(){cv.width=fr[0].naturalWidth;cv.height=fr[0].naturalHeight;ok=true;draw();v.classList.add('go');t0=performance.now();run();part(1,function(){full=true})})}
function auto(){if(!net.saveData&&!/2g/.test(net.effectiveType||''))load()}
if(document.readyState==='complete')auto();else addEventListener('load',auto);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;run()}).observe(v);
document.addEventListener('visibilitychange',run);
v.addEventListener('pointerdown',function(e){if(!ok){load();return}if(e.button)return;drag={x:e.clientX,p:pos,m:0};v.setPointerCapture(e.pointerId)});
v.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));if(drag.m>4)v.classList.add('used');set(drag.p-d/v.getBoundingClientRect().width*N*.9)});
v.addEventListener('pointerup',function(){if(!drag)return;if(drag.m<5)off=!off;else off=false;drag=null;wait=performance.now()+(off?0:1200)});
v.addEventListener('pointercancel',function(){drag=null});
['touchstart','touchend'].forEach(function(n){v.addEventListener(n,function(e){e.stopPropagation()},{passive:true})});
v.addEventListener('keydown',function(e){var d={ArrowLeft:-4,ArrowRight:4}[e.key];if(d){e.preventDefault();v.classList.add('used');set(pos+d);wait=performance.now()+3000}else if(e.key===' '){e.preventDefault();off=!off}});
new MutationObserver(function(){q.classList.toggle('is360',bt.classList.contains('on'));run()}).observe(bt,{attributes:true,attributeFilter:['class']})})})();
