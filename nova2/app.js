(function(){
  var head=document.querySelector('.head'),burger=document.querySelector('.burger');
  burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',head.classList.toggle('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&head.classList.contains('open')){head.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.focus()}});

  var tabs=[].slice.call(document.querySelectorAll('.rail button')),pics=[].slice.call(document.querySelectorAll('.stage a'));
  function show(n,focus){tabs.forEach(function(t,i){var on=i===n;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;pics[i].classList.toggle('on',on)});
    var im=pics[n].querySelector('img');if(im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')} if(focus)tabs[n].focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i)});
    t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)show((i+d+tabs.length)%tabs.length,true)})});
  document.querySelector('.arr--p').addEventListener('click',function(){show((cur()-1+tabs.length)%tabs.length)});
  document.querySelector('.arr--n').addEventListener('click',function(){show((cur()+1)%tabs.length)});
  var x0=null,st=document.querySelector('.stage'),cur=function(){return tabs.findIndex(function(t){return t.getAttribute('aria-selected')==='true'})};
  st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)show((cur()+(d<0?1:-1)+tabs.length)%tabs.length)});
  addEventListener('load',function(){setTimeout(function(){pics.forEach(function(p){var i=p.querySelector('img');if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}})},1200)});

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
