/* Motion system: GSAP + ScrollTrigger, native scrolling. Everything is visible without this file. */
window.MOTION=(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function split(el){
    if(el.dataset.split||el.children.length)return [];
    var t=el.textContent.trim();el.dataset.split='1';el.setAttribute('aria-label',t);
    el.innerHTML=t.split(/\s+/).map(function(w){return '<span class="w" aria-hidden="true"><span>'+w+'</span></span>'}).join(' ');
    return [].slice.call(el.querySelectorAll('.w>span'));
  }
  function run(root){
    if(reduce||!window.gsap)return;
    var g=window.gsap,ST=window.ScrollTrigger;
    if(ST){g.registerPlugin(ST);ST.getAll().forEach(function(t){t.kill()});}
    var h1=root.querySelector('h1');
    if(h1){var ws=split(h1);if(ws.length)g.from(ws,{yPercent:105,duration:.75,stagger:.04,ease:'power3.out'});
      var sec=h1.closest('section');
      if(sec){g.from(sec.querySelectorAll('.lead,.cta,.cert,.kw,.switch,.vision'),{opacity:0,y:16,duration:.6,stagger:.08,delay:.3,ease:'power2.out',clearProps:'all'});
        var viz=sec.querySelector('.viz');if(viz)g.from(viz,{opacity:0,scale:.96,duration:.9,delay:.2,ease:'power2.out',clearProps:'all'});}}
    if(!ST)return;
    [].forEach.call(root.querySelectorAll('h2'),function(h){var ws=split(h);if(ws.length)g.from(ws,{yPercent:105,duration:.65,stagger:.035,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 90%',once:true}});});
    ST.batch(root.querySelectorAll('.metric,.sol,.cell,.case,.grid3>*,.srow,.pillar,.linecol,.steps li,.tl li'),{start:'top 92%',once:true,
      onEnter:function(b){g.from(b,{opacity:0,y:18,duration:.55,stagger:.05,ease:'power2.out',clearProps:'all'});}});
    setTimeout(function(){ST.refresh()},400);
  }
  return {run:run,reduce:reduce};
})();
