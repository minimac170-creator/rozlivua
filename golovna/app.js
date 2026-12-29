(function(){
  var h=document.querySelector('.hd'),bu=document.querySelector('.burger');
  function f(){h.classList.toggle('solid',scrollY>30)}addEventListener('scroll',f,{passive:true});f();
  function close(){h.classList.remove('open');bu.setAttribute('aria-expanded','false')}
  bu.addEventListener('click',function(){bu.setAttribute('aria-expanded',h.classList.toggle('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){close();bu.focus()}});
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
