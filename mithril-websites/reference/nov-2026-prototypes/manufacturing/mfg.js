(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var B='#004FFF',N='#0B1F4D',G='#6B7785',T='#DCE6FF';

/* hero: cut-away of a coupon installation, every labelled part is a product */
(function(){
  var s='<svg class="viz pipe" viewBox="0 0 440 350" role="img" aria-label="Cut-away of a pipe with an access fitting, solid plug, protective cover, coupon holder and corrosion coupons in the flow">'+
  '<rect x="0" y="196" width="440" height="110" fill="#EDF2FF"/><rect x="0" y="184" width="440" height="12" fill="'+N+'"/><rect x="0" y="306" width="440" height="12" fill="'+N+'"/>'+
  '<g class="flow">';
  for(var i=0;i<14;i++)s+='<circle cx="0" cy="'+(210+(i*37)%86)+'" r="'+(2+i%3)+'" style="animation-delay:-'+(i*.23).toFixed(2)+'s;animation-duration:'+(2.6+(i%4)*.5)+'s"/>';
  s+='</g>'+
  '<rect x="150" y="184" width="60" height="12" fill="#EDF2FF"/>'+                                    /* opening in pipe wall */
  '<path d="M138 184 V118 H152 V104 H208 V118 H222 V184 H206 V124 H154 V184 Z" fill="'+B+'"/>'+        /* access fitting body */
  '<rect x="156" y="96" width="48" height="50" rx="3" fill="'+N+'"/><rect x="166" y="84" width="28" height="14" rx="2" fill="'+N+'"/>'+ /* solid plug */
  '<path d="M146 104 V78 Q146 58 180 58 Q214 58 214 78 V104 H206 V80 Q206 68 180 68 Q154 68 154 80 V104 Z" fill="'+G+'"/>'+ /* protective cover */
  '<rect x="176" y="146" width="8" height="74" fill="'+G+'"/>'+                                         /* holder rod */
  '<rect x="166" y="218" width="28" height="8" rx="2" fill="'+G+'"/>'+
  '<rect x="168" y="226" width="7" height="62" rx="2" fill="#B9CBFF" stroke="'+B+'" stroke-width="1.5"/><rect x="185" y="226" width="7" height="62" rx="2" fill="#B9CBFF" stroke="'+B+'" stroke-width="1.5"/>'+
  '<text x="16" y="258" font-size="12" fill="'+B+'">Flow</text><path d="M48 254 h30 m-7 -5 l7 5 l-7 5" fill="none" stroke="'+B+'" stroke-width="1.5"/>'+
  '<g class="lbl">';
  [[214,72,'Protective cover',52],[204,92,'Solid plug',96],[222,150,'Access fitting',146],[184,180,'Coupon holder',228],[192,258,'Corrosion coupons',272]].forEach(function(l,i){
    s+='<g class="appear" style="animation-delay:'+(.4+i*.35)+'s"><circle cx="'+l[0]+'" cy="'+l[1]+'" r="3.5"/><line x1="'+l[0]+'" y1="'+l[1]+'" x2="292" y2="'+l[3]+'"/><text x="298" y="'+(l[3]+4)+'">'+l[2]+'</text></g>';});
  s+='</g><text x="0" y="340" font-size="11" fill="'+G+'">Cut-away of a coupon monitoring point. Every labelled part is made by Mithril.</text></svg>';
  $('#heroart').innerHTML=s;
})();

/* product drawings */
function svg(inner){return '<svg viewBox="0 0 200 120" aria-hidden="true"><g class="mv" fill="none" stroke="'+B+'" stroke-width="2" stroke-linejoin="round">'+inner+'</g></svg>';}
var ART={
 coupon:svg('<rect x="30" y="44" width="140" height="32" rx="4" fill="'+T+'"/><circle cx="48" cy="60" r="5" fill="#fff"/><circle cx="66" cy="60" r="5" fill="#fff"/><path d="M120 54h34M120 60h34M120 66h22" stroke="'+G+'" stroke-width="1.5"/>'),
 scale:svg('<rect x="30" y="40" width="140" height="40" rx="4" fill="'+T+'"/>'+[2,3,4,5,6,7,8].map(function(r,i){return '<circle cx="'+(46+i*18)+'" cy="60" r="'+r*.9+'" fill="#fff"/>'}).join('')),
 holder:svg('<rect x="88" y="10" width="24" height="16" fill="'+N+'" stroke="none"/><rect x="96" y="26" width="8" height="48" fill="'+G+'" stroke="none"/><rect x="84" y="72" width="32" height="8" rx="2" fill="'+G+'" stroke="none"/><rect x="86" y="80" width="8" height="32" rx="2" fill="'+T+'"/><rect x="106" y="80" width="8" height="32" rx="2" fill="'+T+'"/>'),
 fitting:svg('<path d="M64 108 V42 H80 V24 H120 V42 H136 V108 H118 V50 H82 V108 Z" fill="'+B+'" stroke="none"/><path d="M84 30h32M84 36h32" stroke="#fff" stroke-width="1.5"/><path d="M40 108h120" stroke="'+N+'" stroke-width="5"/>'),
 plug:svg('<path d="M74 22 h52 l8 12 v10 h-68 v-10 z" fill="'+N+'" stroke="none"/><rect x="80" y="44" width="40" height="46" fill="'+T+'"/><path d="M80 54h40M80 62h40M80 70h40M80 78h40" stroke-width="1.5"/><rect x="92" y="90" width="16" height="14" fill="'+G+'" stroke="none"/>'),
 cover:svg('<path d="M60 96 V58 Q60 26 100 26 Q140 26 140 58 V96 Z" fill="'+T+'"/><path d="M60 82h80" /><rect x="54" y="96" width="92" height="8" rx="2" fill="'+N+'" stroke="none"/>'),
 packing:svg([0,1,2,3,4].map(function(i){return '<path d="M56 '+(30+i*16)+' l44 14 l44 -14 v9 l-44 14 l-44 -14 z" fill="'+(i%2?T:'#B9CBFF')+'"/>'}).join('')),
 plunger:svg('<rect x="24" y="48" width="130" height="24" rx="3" fill="'+T+'"/><path d="M34 54h110" stroke="#fff" stroke-width="3"/><rect x="154" y="42" width="22" height="36" rx="3" fill="'+N+'" stroke="none"/>'),
 pin:svg('<rect x="50" y="54" width="92" height="12" rx="2" fill="'+T+'"/><rect x="142" y="46" width="14" height="28" rx="3" fill="'+N+'" stroke="none"/><circle cx="62" cy="60" r="3" fill="#fff"/>')
};
var RANGE=[
 ['Corrosion control','Parts that measure internal corrosion and scaling',[
  ['coupon','Corrosion coupon','A weighed metal specimen exposed to the process. Its mass loss over the exposure period gives the corrosion rate of your line.',[['Standard sizes','3 in (73 × 22 × 3 mm) and 6 in (152 × 22 × 3 mm) strip'],['Main material','AISI 1018 carbon steel'],['Also in','Stainless steel 304 and 316, structural steel St 37'],['Custom','Any size. Other materials on request'],['Marking','Serial number engraved on every coupon']]],
  ['scale','Scale coupon','A coupon with rows of graded holes. Deposits that bridge the holes show whether scale is forming, and how fast.',[['Use','Scale and deposit tendency'],['Materials','Same range as corrosion coupons'],['Custom','Size and hole pattern to order']]],
  ['holder','Coupon holder','Carries the coupons into the flow from the solid plug, with the coupons set parallel to the flow.',[['Carries','3 in or 6 in strip coupons'],['Fits','2-inch access fitting, on the solid plug'],['Length','Cut to your line size and monitoring position']]],
  ['fitting','Access fitting','The permanent entry point on the pipe or vessel. Coupons and probes are installed and retrieved through it.',[['System','2-inch high-pressure access system'],['Mounting','Flareweld to pipe or vessel. Other connections on request'],['Body','Carbon steel matched to your pipe. Stainless on request'],['Finish','Coated body, machined threads']]],
  ['plug','Solid plug','Threads into the access fitting and makes the seal. The coupon holder attaches to it.',[['Role','Primary seal of the fitting'],['Carries','Coupon holder']]],
  ['cover','Protective cover','Screws over the access fitting to protect its threads from damage, dirt and weather.',[['Role','Thread protection'],['Finish','Coated']]]]]
];
$('#range').innerHTML=RANGE.map(function(c){return '<div class="cat"><h3>'+c[0]+'</h3><span>'+c[1]+'</span></div><div class="grid3">'+c[2].map(function(p){
  return '<article class="prod"><div class="art photo"><img src="assets/p-'+p[0]+'.jpg" alt="'+p[1]+' by Mithril Manufacturing" loading="lazy" width="760" height="500"></div><div class="body"><h3>'+p[1]+'</h3><p>'+p[2]+'</p><dl>'+p[3].map(function(d){return '<dt>'+d[0]+'</dt><dd>'+d[1]+'</dd>'}).join('')+'</dl><button class="btn" type="button" data-q="'+p[1]+'">Quote this</button></div></article>';}).join('')+'</div>';}).join('');
var sel=$('#pr');sel.innerHTML=RANGE.map(function(c){return '<optgroup label="'+c[0]+'">'+c[2].map(function(p){return '<option>'+p[1]+'</option>'}).join('')+'</optgroup>'}).join('')+'<option>Several products</option>';
$$('[data-q]').forEach(function(b){b.addEventListener('click',function(){sel.value=b.dataset.q;$('#quote').scrollIntoView({behavior:reduce?'auto':'smooth'});});});

/* coupon mass-loss animation */
var host=$('#couponart');
host.innerHTML='<svg class="viz" viewBox="0 0 400 130" role="img" aria-label="A coupon thinning as it loses mass during exposure"><rect x="0" y="20" width="400" height="90" rx="10" fill="#EDF2FF"/><rect id="cbody" x="60" y="45" width="280" height="40" rx="4" fill="#B9CBFF" stroke="'+B+'" stroke-width="2"/><circle cx="84" cy="65" r="7" fill="#EDF2FF" stroke="'+B+'" stroke-width="2"/><circle cx="110" cy="65" r="7" fill="#EDF2FF" stroke="'+B+'" stroke-width="2"/><g id="pits"></g></svg>';
var pits=[];for(var i=0;i<22;i++)pits.push([140+(i*53)%190,50+(i*29)%30,1.5+(i%3)]);
function frame(p){var d=Math.round(90*p),m=0.14*p,rate=d?(m*3650)/(22*d*7.86):0;
  $('#cd').textContent=d;$('#cm').textContent=m.toFixed(3)+' g';$('#cr').textContent=d?rate.toFixed(3):'0.000';
  $('#cbody').setAttribute('y',45+3*p);$('#cbody').setAttribute('height',40-6*p);
  $('#pits').innerHTML=pits.slice(0,Math.round(pits.length*p)).map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+q[2]+'" fill="#7FA3FF"/>'}).join('');}
function run(){if(reduce){frame(1);return;}var t0=performance.now();(function tick(t){var p=Math.min(1,(t-t0)/4000);frame(p);if(p<1)requestAnimationFrame(tick);})(t0);}
frame(1);
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();run();}},{threshold:.5});io.observe(host);}
$('#replay').addEventListener('click',run);

/* chrome */
var links=$('#links'),menu=$('#menu');
menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o);});
links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.getAttribute('href').slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:reduce?'auto':'smooth'});}});});
addEventListener('scroll',function(){var d=document.documentElement,m=d.scrollHeight-d.clientHeight;$('#progress').style.width=(m>0?d.scrollTop/m*100:0)+'%';},{passive:true});
if(window.MOTION)MOTION.run(document.querySelector('main'));
$('#f').addEventListener('submit',function(e){e.preventDefault();var note=$('#note'),ok=$('#nm').value.trim()&&/^\S+@\S+\.\S+$/.test($('#em').value);
  note.textContent=ok?'This is a design prototype, so nothing was sent. On the live site this request goes to the sales desk.':'Add your name and a valid work email so we can reply.';note.classList.add('show');});
})();
