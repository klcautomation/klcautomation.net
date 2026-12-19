(function(){
  var root=document.documentElement;
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});}

  /* Lane switcher */
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  function select(id,focus){
    tabs.forEach(function(t){var on=t.getAttribute('data-lane')===id;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;if(on&&focus)t.focus();
      if(on&&t.parentNode.scrollWidth>t.parentNode.clientWidth){var p=t.parentNode;var left=t.offsetLeft-p.offsetLeft-(p.clientWidth-t.offsetWidth)/2;p.scrollTo({left:left,behavior:'smooth'});}});
    panels.forEach(function(pn){var on=pn.getAttribute('data-lane')===id;pn.hidden=!on;pn.classList.toggle('is-active',on);});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t.getAttribute('data-lane'));});
    t.addEventListener('keydown',function(e){
      var k=e.key,j=-1;
      if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%tabs.length;
      if(k==='ArrowLeft'||k==='ArrowUp')j=(i-1+tabs.length)%tabs.length;
      if(k==='Home')j=0;
      if(k==='End')j=tabs.length-1;
      if(j>=0){e.preventDefault();select(tabs[j].getAttribute('data-lane'),true);}
    });
  });
  [].slice.call(document.querySelectorAll('[data-goto]')).forEach(function(a){
    a.addEventListener('click',function(){select(a.getAttribute('data-goto'));});
  });

  /* Scroll reveal. Elements are visible by default without JS, with reduced motion, or if observers are missing. */
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items=[].slice.call(document.querySelectorAll('.reveal'));
  function showAll(){items.forEach(function(el){el.classList.add('in');});}
  if(reduce||!('IntersectionObserver' in window)){showAll();}
  else{
    var io=Reflect.construct(IntersectionObserver, [function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05}]);
    items.forEach(function(el){io.observe(el);});
    /* Safety net: anything still hidden after 4 seconds is shown. */
    setTimeout(showAll,4000);
    window.addEventListener('beforeprint',showAll);
  }
})();
