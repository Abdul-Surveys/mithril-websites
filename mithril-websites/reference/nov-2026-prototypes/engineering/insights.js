(function(){
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s,r){return (r||document).querySelector(s)}, $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* ---------- animated insights ---------- */
var INS = {
  flow: function(){
    var src=['Inspection records','Work orders','Drawings','Permits','Procedures','Sensor data'], out=['Inspection plan','Root cause','Cited answer'];
    var s='<svg class="viz flow" viewBox="0 0 400 452" role="img" aria-label="Plant records flow into a private AI inside your network, which returns plans, causes and cited answers">';
    src.forEach(function(t,i){var x=8+(i%3)*131,y=8+Math.floor(i/3)*50,cx=x+59,cy=y+36;
      s+='<line class="base" x1="'+cx+'" y1="'+cy+'" x2="200" y2="232"/><line class="pulse" style="animation-delay:-'+(i*.4)+'s" x1="'+cx+'" y1="'+cy+'" x2="200" y2="232"/>';});
    out.forEach(function(t,i){var cx=67+i*133;
      s+='<line class="base" x1="200" y1="232" x2="'+cx+'" y2="400"/><line class="pulse" style="animation-delay:-'+(1.2+i*.5)+'s" x1="200" y1="232" x2="'+cx+'" y2="400"/>';});
    src.forEach(function(t,i){var x=8+(i%3)*131,y=8+Math.floor(i/3)*50;
      s+='<g class="chip"><rect x="'+x+'" y="'+y+'" width="118" height="36" rx="18"/><text x="'+(x+59)+'" y="'+(y+22)+'" text-anchor="middle">'+t+'</text></g>';});
    s+='<circle class="ring" cx="200" cy="232" r="62"/><circle cx="200" cy="232" r="62" fill="#0B1F4D"/>'+
       '<image href="assets/mark-white.png" x="182" y="188" width="36" height="36"/>'+
       '<text x="200" y="246" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">Your own AI</text>'+
       '<text x="200" y="263" text-anchor="middle" fill="#D5DEF5" font-size="10.5">inside your network</text>';
    out.forEach(function(t,i){var x=8+i*133;
      s+='<g class="out"><rect x="'+x+'" y="400" width="118" height="40" rx="10"/><text x="'+(x+59)+'" y="425" text-anchor="middle">'+t+'</text></g>';});
    return {svg:s+'</svg>'};
  },
  ladder: function(){
    var st=['Paper and spreadsheets','Clean digital records','Connected systems','Search and cited answers','Agents doing engineering work'];
    var s='<svg class="viz" viewBox="0 0 400 300" role="img" aria-label="Five rungs of AI readiness, each resting on the one below">';
    st.forEach(function(t,i){var w=140+i*0,x=10+i*52,y=244-i*54,f=['#DCE6FF','#B9CBFF','#7FA3FF','#004FFF','#0B1F4D'][i],c=i>2?'#fff':'#0B1F4D';
      s+='<g class="appear" style="animation-delay:'+(i*.45)+'s"><rect x="'+x+'" y="'+y+'" width="'+(390-x)+'" height="46" rx="8" fill="'+f+'"/><text x="'+(x+14)+'" y="'+(y+28)+'" font-size="13.5" fill="'+c+'">'+t+'</text></g>';});
    return {svg:s+'</svg>',say:'AI is only as good as the layer beneath it.',why:'Most AI projects fail on missing records and disconnected systems, long before the model matters. We build each rung in order, so the top one holds.',note:'The five rungs we take a client through.'};
  },
  risk: function(){
    var seed=11;function r(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    var s='<svg class="viz" viewBox="0 0 320 300" role="img" aria-label="Risk matrix of forty equipment items; a handful sit in the high-risk corner">',n=0,hi=0;
    for(var i=0;i<5;i++)for(var j=0;j<5;j++)s+='<rect class="cell" data-k="'+(i+(4-j))+'" x="'+(40+i*54)+'" y="'+(10+j*50)+'" width="52" height="48" rx="4" fill="#EDF2FF" style="transition:fill .6s"/>';
    for(var k=0;k<40;k++){var px=Math.pow(r(),1.5),py=Math.pow(r(),1.5);if(k<6){px=.68+r()*.3;py=.66+r()*.3;}
      var h=k<6;if(!h&&px>.6&&py>.6)py*=.5;if(h)hi++;n++;
      s+='<circle class="dot" data-h="'+(h?1:0)+'" cx="'+(44+px*262)+'" cy="'+(256-py*242)+'" r="5" fill="#004FFF"/>';}
    s+='<text x="175" y="290" text-anchor="middle" font-size="11.5" fill="#6B7785">Consequence of failure</text><text transform="translate(16,135) rotate(-90)" text-anchor="middle" font-size="11.5" fill="#6B7785">Probability of failure</text></svg>';
    return {svg:s,say:hi+' of these '+n+' items carry most of the risk.',why:'Inspecting everything on the same calendar spends most of the budget where little can go wrong. Risk-based inspection moves the effort to the few items that matter.',note:'Illustrative data.',btn:['Rank by risk','Show all equal'],
      toggle:function(el,on){$$('.dot',el).forEach(function(d){var h=d.dataset.h==='1';d.setAttribute('fill',on?(h?'#C62828':'#C8D2E6'):'#004FFF');d.setAttribute('r',on&&h?7:5);});
        $$('.cell',el).forEach(function(c){var k=+c.dataset.k;c.setAttribute('fill',on?(k>=6?'#F9D9D9':k>=4?'#FBEBCF':'#DDF1E6'):'#EDF2FF');});}};
  },
  cips: function(){
    var W=400,H=220,seed=7;function r(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    function y(mv){return 20+(mv+1250)/600*(H-60);}
    var p=[],a=[];for(var x=0;x<=W;x+=4){var mv=-1040+Math.sin(x/30)*45+Math.sin(x/8)*16+(r()-.5)*28+Math.exp(-Math.pow((x-270)/22,2))*300;p.push(x+','+y(mv).toFixed(1));if(mv>-850)a.push(x+','+y(mv).toFixed(1));}
    var s='<svg class="viz" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Pipe-to-soil potential along a pipeline with one span above the protection criterion">'+
      '<line x1="0" x2="'+W+'" y1="'+y(-850)+'" y2="'+y(-850)+'" stroke="#6B7785" stroke-dasharray="6 5"/><text x="4" y="'+(y(-850)+15)+'" font-size="11" fill="#6B7785">−850 mV criterion (Cu/CuSO₄)</text>'+
      '<polyline class="draw" pathLength="1" points="'+p.join(' ')+'" fill="none" stroke="#004FFF" stroke-width="2" stroke-linejoin="round"/>'+
      '<polyline class="appear" style="animation-delay:2.2s" points="'+a.join(' ')+'" fill="none" stroke="#B86A00" stroke-width="4" stroke-linejoin="round"/>'+
      '<text class="appear" style="animation-delay:2.4s" x="270" y="'+(H-8)+'" text-anchor="middle" font-size="11.5" fill="#B86A00" font-weight="bold">Under-protected span</text></svg>';
    return {svg:s,say:'A pipeline can pass on average and still be corroding at one spot.',why:'Test-post readings every kilometre miss what happens between them. A close-interval survey reads the whole line and finds the span where protection has failed.',note:'Illustrative close-interval potential survey.'};
  },
  barrier: function(){
    var b=[['Design','ok'],['Alarms and trips','warn'],['Relief','ok'],['Emergency response','warn']],col={ok:'#0E8A4F',warn:'#B86A00'};
    var s='<svg class="viz" viewBox="0 0 400 240" role="img" aria-label="Four safety barriers between a hazard and an incident; two are degraded">'+
      '<text x="6" y="118" font-size="12" fill="#C62828" font-weight="bold">Hazard</text><text x="394" y="118" text-anchor="end" font-size="12" fill="#6B7785">Incident</text>'+
      '<line class="draw" pathLength="1" x1="56" y1="113" x2="262" y2="113" stroke="#C62828" stroke-width="3" stroke-linecap="round"/>';
    b.forEach(function(v,i){var x=84+i*68;
      s+='<g class="appear" style="animation-delay:'+(i*.3)+'s"><rect x="'+x+'" y="30" width="14" height="'+(v[1]==='warn'?60:166)+'" rx="4" fill="'+col[v[1]]+'"/>'+(v[1]==='warn'?'<rect class="blink" x="'+x+'" y="136" width="14" height="60" rx="4" fill="'+col.warn+'"/>':'')+
        '<text x="'+(x+7)+'" y="216" text-anchor="middle" font-size="10.5" fill="#2A3342">'+v[0].split(' ')[0]+'</text><text x="'+(x+7)+'" y="230" text-anchor="middle" font-size="10.5" fill="#2A3342">'+v[0].split(' ').slice(1).join(' ')+'</text></g>';});
    return {svg:s+'</svg>',say:'Two of these four barriers are degraded. Would you know that today?',why:'Major accidents happen when the gaps in several barriers line up. Barrier management shows the live state of each one, so a weak barrier is fixed before the next one is tested.',note:'Illustrative. Amber marks a degraded barrier.'};
  },
  pf: function(){
    var s='<svg class="viz" viewBox="0 0 400 250" role="img" aria-label="P-F curve: condition falls from first defect to failure, and monitoring detects it early">'+
      '<line x1="30" y1="210" x2="392" y2="210" stroke="#C8D2E6"/><line x1="30" y1="14" x2="30" y2="210" stroke="#C8D2E6"/>'+
      '<text x="210" y="240" text-anchor="middle" font-size="11.5" fill="#6B7785">Time</text><text transform="translate(14,112) rotate(-90)" text-anchor="middle" font-size="11.5" fill="#6B7785">Condition</text>'+
      '<path class="draw" pathLength="1" d="M30 40 L120 40 C230 44 320 80 372 204" fill="none" stroke="#004FFF" stroke-width="3"/>';
    [[120,40,'Defect starts','#004FFF',.6,-10],[205,54,'Monitoring detects it','#0E8A4F',1.1,-12],[322,112,'You can hear it','#B86A00',1.6,-12],[372,204,'Failure','#C62828',2.1,-12]].forEach(function(m){
      s+='<g class="appear" style="animation-delay:'+m[4]+'s"><circle cx="'+m[0]+'" cy="'+m[1]+'" r="6" fill="'+m[3]+'"/><text x="'+(m[0]+(m[0]>300?-10:8))+'" y="'+(m[1]+m[5])+'" text-anchor="'+(m[0]>300?'end':'start')+'" font-size="11.5" fill="'+m[3]+'" font-weight="bold">'+m[2]+'</text></g>';});
    s+='<g class="appear" style="animation-delay:2.5s"><line x1="205" y1="180" x2="372" y2="180" stroke="#0B1F4D" stroke-width="1.5"/><line x1="205" y1="174" x2="205" y2="186" stroke="#0B1F4D" stroke-width="1.5"/><line x1="372" y1="174" x2="372" y2="186" stroke="#0B1F4D" stroke-width="1.5"/><text x="288" y="172" text-anchor="middle" font-size="11.5" fill="#0B1F4D">Time to plan the repair</text></g></svg>';
    return {svg:s,say:'Equipment tells you it is failing long before it stops.',why:'The gap between the first detectable sign and the failure is your planning window. Good monitoring widens it, and the repair becomes a planned job.',note:'The P-F curve, illustrative.'};
  },
  ta: function(){
    var s='<svg class="viz" viewBox="0 0 400 200" role="img" aria-label="Eight years of operation: four fixed-interval shutdowns compared with two risk-based shutdowns">';
    [['Fixed interval',[1,3,5,7],'#6B7785',40],['Risk-based interval',[3,7],'#004FFF',120]].forEach(function(row,ri){
      s+='<text x="0" y="'+(row[3]-8)+'" font-size="12" fill="#2A3342" font-weight="bold">'+row[0]+'</text><rect x="0" y="'+row[3]+'" width="400" height="26" rx="6" fill="#EDF2FF"/>';
      row[1].forEach(function(yv,i){s+='<rect class="appear" style="animation-delay:'+(ri*1.2+i*.3)+'s" x="'+(yv*50-9)+'" y="'+row[3]+'" width="18" height="26" rx="4" fill="'+row[2]+'"/>';});});
    for(var i=0;i<=8;i+=2)s+='<text x="'+Math.min(392,Math.max(8,i*50))+'" y="184" text-anchor="middle" font-size="11" fill="#6B7785">Year '+i+'</text>';
    return {svg:s+'</svg>',say:'The calendar is a poor reason to stop a plant.',why:'When equipment condition and risk set the interval, some plants can run longer between shutdowns, and each shutdown carries only the work that needs it.',note:'Illustrative. Each block is one shutdown.'};
  }
};
function insightHTML(k){var I=INS[k]();
  return '<div class="insight" data-ins="'+k+'"><div>'+I.svg+'</div><div><p class="say">'+I.say+'</p><p class="why">'+I.why+'</p>'+(I.btn?'<button class="btn" type="button" data-tog>'+I.btn[0]+'</button>':'')+'<p class="note">'+I.note+'</p></div></div>';}
function wireInsights(root){$$('.insight[data-ins]',root).forEach(function(el){var I=INS[el.dataset.ins](),b=$('[data-tog]',el),on=false;
  if(b)b.addEventListener('click',function(){on=!on;I.toggle(el,on);b.textContent=I.btn[on?1:0];});});}


INS.defect=function(){
  var seed=5;function r(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  function X(l){return 44+l/300*346;}function Y(d){return 200-d/80*184;}function lim(l){return 20+60*Math.exp(-l/70);}
  var s='<svg class="viz" viewBox="0 0 400 240" role="img" aria-label="Metal-loss features plotted by length and depth against an acceptance curve">'+
    '<line x1="44" y1="200" x2="392" y2="200" stroke="#C8D2E6"/><line x1="44" y1="14" x2="44" y2="200" stroke="#C8D2E6"/>',c=[],n=0,hi=0;
  for(var l=0;l<=300;l+=6)c.push(X(l)+','+Y(lim(l)).toFixed(1));
  s+='<polyline class="draw" pathLength="1" points="'+c.join(' ')+'" fill="none" stroke="#0B1F4D" stroke-width="2"/>';
  for(var k=0;k<26;k++){var l=10+r()*280,d=6+Math.pow(r(),1.6)*62,h=d>lim(l);n++;if(h)hi++;
    s+='<circle class="appear" style="animation-delay:'+(1+k*.05)+'s" cx="'+X(l).toFixed(1)+'" cy="'+Y(d).toFixed(1)+'" r="'+(h?6:4.5)+'" fill="'+(h?'#C62828':'#004FFF')+'"/>';}
  s+='<text x="388" y="'+(Y(lim(300))-8)+'" text-anchor="end" font-size="11" fill="#0B1F4D">Acceptance curve</text>'+
     '<text x="218" y="232" text-anchor="middle" font-size="11.5" fill="#6B7785">Defect length, 0 to 300 mm</text><text transform="translate(16,107) rotate(-90)" text-anchor="middle" font-size="11.5" fill="#6B7785">Depth, % of wall</text><text x="38" y="204" text-anchor="end" font-size="10" fill="#6B7785">0</text><text x="38" y="20" text-anchor="end" font-size="10" fill="#6B7785">80</text></svg>';
  return {svg:s,say:hi+' of '+n+' reported defects need a repair now.',why:'Each feature from an inline inspection is assessed against the remaining strength of the pipe. Only those above the curve need action. The rest get a growth rate and a re-inspection date.',note:'Illustrative. Curve of the modified B31G type.'};
};
INS.lopa=function(){
  var st=[['Initiating event','10⁻¹ per year',-1,'#C62828'],['After alarm and operator response','10⁻² per year',-2,'#B86A00'],['After the safety instrumented function','2 × 10⁻⁵ per year',-4.7,'#0E8A4F']];
  function X(e){return 8+(e+6)/6*384;}
  var s='<svg class="viz" viewBox="0 0 400 236" role="img" aria-label="Layer of protection analysis: event frequency falls from one in ten years to the tolerable target after each protection layer">';
  st.forEach(function(v,i){var y=22+i*62;s+='<text x="8" y="'+(y-6)+'" font-size="12" fill="#2A3342" font-weight="bold">'+v[0]+'</text><rect x="8" y="'+y+'" width="384" height="22" rx="5" fill="#EDF2FF"/>'+
    '<rect class="appear" style="animation-delay:'+(i*.7)+'s" x="8" y="'+y+'" width="'+(X(v[2])-8).toFixed(0)+'" height="22" rx="5" fill="'+v[3]+'"/><text class="appear" style="animation-delay:'+(i*.7)+'s" x="'+(X(v[2])+(i?8:-8)).toFixed(0)+'" y="'+(y+16)+'" text-anchor="'+(i?'start':'end')+'" font-size="11.5" fill="'+(i?'#2A3342':'#fff')+'">'+v[1]+'</text>';});
  s+='<line x1="'+X(-4.7)+'" y1="10" x2="'+X(-4.7)+'" y2="196" stroke="#0B1F4D" stroke-dasharray="5 4"/><text x="'+(X(-4.7)+6)+'" y="212" font-size="11" fill="#0B1F4D">Tolerable frequency</text>'+
     '<text class="appear" style="animation-delay:2.2s" x="392" y="230" text-anchor="end" font-size="12" fill="#0B1F4D" font-weight="bold">Risk reduction still required: 500, so SIL 2</text></svg>';
  return {svg:s,say:'The risk that is left over sets the integrity level.',why:'Layer of protection analysis credits each independent layer. The reduction still missing becomes the required integrity level of the safety instrumented function, and that drives its design and proof-test interval.',note:'Illustrative, logarithmic scale.'};
};

INS.bowtie=function(){
  var T=['Corrosion','Overpressure','Impact'],C=['Fire','Explosion','Spill'],ys=[40,120,200];
  var s='<svg class="viz" viewBox="0 0 400 240" role="img" aria-label="Bow-tie diagram: three threats lead through barriers to a loss of containment, and on through barriers to three consequences">';
  ys.forEach(function(y,k){
    s+='<line class="draw" pathLength="1" x1="82" y1="'+y+'" x2="172" y2="120" stroke="#6B7785" stroke-width="1.5"/><line class="draw" pathLength="1" style="animation-delay:.8s" x1="228" y1="120" x2="318" y2="'+y+'" stroke="#6B7785" stroke-width="1.5"/>';
    [[.38,0],[.68,1]].forEach(function(b){var t=b[0],lx=82+90*t,ly=y+(120-y)*t,rx=228+90*(1-t),ry=120+(y-120)*(1-t),bad=(k===1&&b[1]===1);
      s+='<rect class="appear'+(bad?' blink':'')+'" style="animation-delay:'+(1.2+b[1]*.3)+'s" x="'+(lx-4)+'" y="'+(ly-13)+'" width="8" height="26" rx="2" fill="'+(bad?'#B86A00':'#004FFF')+'"/>'+
         '<rect class="appear" style="animation-delay:'+(1.8+b[1]*.3)+'s" x="'+(rx-4)+'" y="'+(ry-13)+'" width="8" height="26" rx="2" fill="#0E8A4F"/>';});
    s+='<rect x="2" y="'+(y-15)+'" width="80" height="30" rx="6" fill="#EDF2FF"/><text x="42" y="'+(y+4)+'" text-anchor="middle" font-size="11.5" fill="#0B1F4D">'+T[k]+'</text>'+
       '<rect x="318" y="'+(y-15)+'" width="80" height="30" rx="6" fill="#F9D9D9"/><text x="358" y="'+(y+4)+'" text-anchor="middle" font-size="11.5" fill="#7A1414">'+C[k]+'</text>';});
  s+='<circle cx="200" cy="120" r="34" fill="#0B1F4D"/><text x="200" y="117" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="bold">Loss of</text><text x="200" y="131" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="bold">containment</text>'+
     '<text x="120" y="234" text-anchor="middle" font-size="10.5" fill="#004FFF">Prevention barriers</text><text x="280" y="234" text-anchor="middle" font-size="10.5" fill="#0E8A4F">Mitigation barriers</text></svg>';
  return {svg:s,say:'One picture shows every route to a major accident, and what stands in the way.',why:'A bow-tie maps each threat and each consequence of one top event, with the barriers on every path. It shows at a glance which path depends on a single barrier, and which barrier is degraded today.',note:'Illustrative. Amber marks a degraded barrier.'};
};
INS.contour=function(){
  var s='<svg class="viz" viewBox="0 0 400 250" role="img" aria-label="Individual risk contours around a process unit, with a control room inside the middle contour and housing outside the outer one">';
  [[150,104,'#DDF1E6','10⁻⁶',1.6],[104,72,'#FBEBCF','10⁻⁵',.9],[58,40,'#F9D9D9','10⁻⁴',.2]].forEach(function(c){
    s+='<g class="appear" style="animation-delay:'+c[4]+'s"><ellipse cx="180" cy="125" rx="'+c[0]+'" ry="'+c[1]+'" fill="'+c[2]+'" stroke="#6B7785" stroke-dasharray="4 4"/><text x="'+(180+c[0]-6)+'" y="121" text-anchor="end" font-size="10.5" fill="#2A3342">'+c[3]+'</text></g>';});
  s+='<rect x="156" y="108" width="48" height="34" rx="4" fill="#0B1F4D"/><text x="180" y="129" text-anchor="middle" font-size="10" fill="#fff">Unit</text>'+
     '<rect x="232" y="150" width="34" height="20" rx="3" fill="#004FFF"/><text x="249" y="184" text-anchor="middle" font-size="10" fill="#004FFF">Control room</text>'+
     '<rect x="350" y="60" width="16" height="14" fill="#6B7785"/><rect x="372" y="70" width="16" height="14" fill="#6B7785"/><rect x="356" y="84" width="16" height="14" fill="#6B7785"/><text x="368" y="112" text-anchor="middle" font-size="10" fill="#6B7785">Housing</text>'+
     '<text x="6" y="244" font-size="10.5" fill="#6B7785">Individual risk per year</text></svg>';
  return {svg:s,say:'Risk has a shape on the map.',why:'A quantitative risk assessment sums every release scenario into contours of individual risk. They show which buildings and neighbours sit inside the limits, and what a design change is worth.',note:'Illustrative contours.'};
};
window.MI={INS:INS,insightHTML:insightHTML,wireInsights:wireInsights,$:$,$$:$$,reduce:reduce};
})();
