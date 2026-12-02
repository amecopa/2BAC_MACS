(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const plan = $('plan'), flat = $('plan-content'), live = $('space-content'), space=$('space');
  const colors = ['#4c82bb','#45a583','#b06eae','#b68543'];
  const defaults = ['x + y ≤ 50','2x + y ≤ 80','',''];
  const inputRows = [];
  const state = {point:[12,15], dragging:false, model:null, frame:0};
  const finite = n => Number.isFinite(n) && Math.abs(n) < 1e8;
  const fmt = n => { const v=Math.abs(n)<1e-8?0:n; return Number(v.toFixed(2)).toLocaleString('es-ES',{maximumFractionDigits:2}); };
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const view = {min:-10,max:65,left:42,right:502,top:18,bottom:478};
  const map = ([x,y]) => [view.left+(x-view.min)*(view.right-view.left)/(view.max-view.min),view.bottom-(y-view.min)*(view.bottom-view.top)/(view.max-view.min)];
  const unmap = ([sx,sy]) => [view.min+(sx-view.left)*(view.max-view.min)/(view.right-view.left),view.min+(view.bottom-sy)*(view.max-view.min)/(view.bottom-view.top)];
  const orbit={azimuth:-42,elevation:34,drag:null};
  const iso=([x,y,z])=>{const a=orbit.azimuth*Math.PI/180,e=orbit.elevation*Math.PI/180,k=5.1;return [340+(x*Math.cos(a)-y*Math.sin(a))*Math.cos(e)*k,255-(x*Math.sin(a)+y*Math.cos(a))*Math.sin(e)*k-z*Math.cos(e)*k];};
  const path=(pts,close=false)=>pts.length?'M '+pts.map(p=>p.map(n=>n.toFixed(2)).join(' ')).join(' L ')+(close?' Z':''):'';
  const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  const almost=(p,q)=>dist(p,q)<1e-6;

  function linear(text) {
    const source=text.trim().replace(/[−–]/g,'-').replace(/,/g,'.').replace(/\s|\*/g,'').toLowerCase();
    if(!source) throw Error('Escribe una expresión lineal.');
    const terms=source.match(/[+-]?[^+-]+/g);
    if(!terms || terms.join('')!==source) throw Error('Expresión lineal no reconocida.');
    const result={a:0,b:0,d:0};
    for(const term of terms){
      const m=term.match(/^([+-]?)(?:(\d+(?:\.\d*)?|\.\d+)?([xy])|(\d+(?:\.\d*)?|\.\d+))$/);
      if(!m) throw Error('Usa solo números, x, y, suma y resta.');
      const sign=m[1]==='-'?-1:1;
      if(m[3]) result[m[3]==='x'?'a':'b']+=sign*(m[2]?Number(m[2]):1);
      else result.d+=sign*Number(m[4]);
    }
    if(![result.a,result.b,result.d].every(finite)) throw Error('Coeficiente fuera de rango.');
    return result;
  }
  function restriction(text){
    const m=text.match(/^(.*?)\s*(<=|>=|≤|≥)\s*(.*?)$/);
    if(!m) throw Error('Usa ≤ o ≥ entre dos expresiones lineales.');
    const l=linear(m[1]),r=linear(m[3]);
    let s=(m[2]==='>='||m[2]==='≥')?-1:1;
    if(Math.abs(l.a-r.a)+Math.abs(l.b-r.b)<1e-10) throw Error('La restricción debe incluir x o y.');
    return {a:s*(l.a-r.a),b:s*(l.b-r.b),c:s*(r.d-l.d)};
  }
  const inside=(p,c)=>c.a*p[0]+c.b*p[1] <= c.c+1e-7;
  function clip(poly,c){
    const out=[];
    for(let i=0;i<poly.length;i++){
      const p=poly[i],q=poly[(i+1)%poly.length],ip=inside(p,c),iq=inside(q,c);
      if(ip) out.push(p);
      if(ip!==iq){
        const dp=c.a*p[0]+c.b*p[1]-c.c,dq=c.a*q[0]+c.b*q[1]-c.c;
        const t=dp/(dp-dq); out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
      }
    }
    return out.filter((p,i)=>i===0||!almost(p,out[i-1]));
  }
  const square=(min,max)=>[[min,min],[max,min],[max,max],[min,max]];
  function polygon(cons,min,max){return cons.reduce((p,c)=>p.length?clip(p,c):[],square(min,max));}
  function vertices(cons){
    const found=[];
    for(let i=0;i<cons.length;i++) for(let j=i+1;j<cons.length;j++){
      const p=cons[i],q=cons[j],det=p.a*q.b-q.a*p.b;
      if(Math.abs(det)<1e-9) continue;
      const xy=[(p.c*q.b-q.c*p.b)/det,(p.a*q.c-q.a*p.c)/det];
      if(xy.every(finite)&&cons.every(c=>inside(xy,c))&&!found.some(v=>almost(v,xy))) found.push(xy);
    }
    return found.sort((p,q)=>p[1]-q[1]||p[0]-q[0]);
  }
  function lineBox(a,b,c,min,max){
    const pts=[];
    if(Math.abs(b)>1e-10) for(const x of [min,max]){let y=(c-a*x)/b;if(y>=min-1e-6&&y<=max+1e-6)pts.push([x,y]);}
    if(Math.abs(a)>1e-10) for(const y of [min,max]){let x=(c-b*y)/a;if(x>=min-1e-6&&x<=max+1e-6)pts.push([x,y]);}
    return pts.filter((p,i)=>!pts.slice(0,i).some(q=>almost(p,q))).slice(0,2);
  }
  function levelSection(poly,a,b,c){
    const pts=[];
    for(let i=0;i<poly.length;i++){
      const p=poly[i],q=poly[(i+1)%poly.length],u=a*p[0]+b*p[1]-c,v=a*q[0]+b*q[1]-c;
      if(Math.abs(u)<1e-7) pts.push(p);
      if(u*v<0){const t=u/(u-v);pts.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}
    }
    return pts.filter((p,i)=>!pts.slice(0,i).some(q=>almost(p,q))).slice(0,2);
  }
  function buildRows(){
    for(let i=0;i<4;i++){
      const row=document.createElement('div');row.className='restriction-row';
      row.innerHTML=`<span class="number">R${i+1}</span><input type="text" aria-label="Restricción ${i+1}" spellcheck="false" inputmode="text" value="${esc(defaults[i])}"><label><input type="checkbox" checked aria-label="Mostrar restricción ${i+1}"> Ver</label>`;
      $('restriction-controls').append(row);
      inputRows.push({field:row.querySelector('input[type=text]'),check:row.querySelector('input[type=checkbox]')});
    }
  }
  function model(){
    const cons=[], errors=[];
    inputRows.forEach((row,i)=>{
      const str=row.field.value.trim();row.field.removeAttribute('aria-invalid');
      if(!str||!row.check.checked)return;
      try{cons.push({...restriction(str),index:i});}
      catch(err){row.field.setAttribute('aria-invalid','true');errors.push(`R${i+1}: ${err.message}`);}
    });
    if($('x-positive').checked) cons.push({a:-1,b:0,c:0,index:-1});
    if($('y-positive').checked) cons.push({a:0,b:-1,c:0,index:-2});
    let obj;
    $('objective').removeAttribute('aria-invalid');
    try{obj=linear($('objective').value);if(Math.abs(obj.a)+Math.abs(obj.b)<1e-10)throw Error('Incluye x o y.');}
    catch(err){$('objective').setAttribute('aria-invalid','true');errors.push(`Función objetivo: ${err.message}`);obj={a:5,b:4,d:0};}
    $('parse-error').textContent=errors.join(' · ');
    const poly=polygon(cons,view.min,view.max),verts=vertices(cons);
    const bounded=poly.length>0&&!poly.some(p=>p.some(v=>Math.abs(v-view.min)<1e-6||Math.abs(v-view.max)<1e-6));
    const f=p=>obj.a*p[0]+obj.b*p[1]+obj.d;
    const vals=verts.map(f),visibleVals=(verts.length?verts:poly).map(f);
    const lo=visibleVals.length?Math.min(...visibleVals):0,hi=visibleVals.length?Math.max(...visibleVals):1;
    return {cons,obj,poly,verts,vals,lo,hi,bounded,f,errors};
  }
  function drawPlan(m){
    const o=[];
    o.push('<rect x="0" y="0" width="520" height="520" fill="var(--anatomy-card)"/>');
    for(let v=-10;v<=60;v+=10){
      const a1=map([v,view.min]),a2=map([v,view.max]),b1=map([view.min,v]),b2=map([view.max,v]);
      o.push(`<path class="grid" d="${path([a1,a2])} ${path([b1,b2])}"/>`);
      if(v>=0){const tx=map([v,0]),ty=map([0,v]);o.push(`<text x="${tx[0]}" y="${tx[1]+19}" text-anchor="middle">${v}</text><text x="${ty[0]-12}" y="${ty[1]+4}" text-anchor="end">${v}</text>`);}
    }
    const xaxis=map([0,view.min]),xend=map([0,view.max]),yaxis=map([view.min,0]),yend=map([view.max,0]);
    o.push(`<path class="axis" d="${path([xaxis,xend])} ${path([yaxis,yend])}"/><text x="495" y="${yaxis[1]-8}">x</text><text x="${xaxis[0]+8}" y="29">y</text>`);
    m.cons.filter(c=>c.index>=0).forEach(c=>{const ends=lineBox(c.a,c.b,c.c,view.min,view.max);if(ends.length===2)o.push(`<path class="restriction" d="${path(ends.map(map))}" stroke="${colors[c.index]}" ${c.strict?'stroke-dasharray="5 4"':''}/>`);});
    if($('show-region').checked&&m.poly.length)o.push(`<path class="region" d="${path(m.poly.map(map),true)}"/>`);
    const cp=state.point,lev=m.f(cp),levelEnds=lineBox(m.obj.a,m.obj.b,lev-m.obj.d,view.min,view.max);
    if($('show-line').checked&&levelEnds.length===2)o.push(`<path class="level" d="${path(levelEnds.map(map))}"/>`);
    if($('show-vertices').checked)m.verts.forEach((v,i)=>{if(v.some(n=>n<view.min||n>view.max))return;const [x,y]=map(v),optimal=m.bounded&&Math.abs(m.vals[i]-m.hi)<1e-6;o.push(`<circle class="vertex ${optimal?'optimal':''}" data-vertex="${i}" cx="${x}" cy="${y}" r="6"/><text x="${x+8}" y="${y-9}">V${i+1}</text>`);});
    const [px,py]=map(cp);o.push(`<circle class="point" cx="${px}" cy="${py}" r="7"/><text x="${px+10}" y="${py-11}" fill="#99591e">P</text>`);
    flat.innerHTML=o.join('');
  }
  function drawIso(m){
    const o=[],pol=polygon(m.cons,0,60),h=p=>7+((m.f(p)-m.lo)/(m.hi-m.lo||1))*30;
    o.push('<defs><marker id="axis-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#657789"/></marker></defs>');
    const origin=iso([0,0,0]);
    for(const [axis,end,label] of [['x',[62,0,0],'x'],['y',[0,62,0],'y'],['z',[0,0,45],'z']]){
      const q=iso(end);o.push(`<path class="axis3d" d="${path([origin,q])}" marker-end="url(#axis-arrow)"/><text class="axis-label" x="${q[0]+8}" y="${q[1]-5}">${label}</text>`);
      for(let n=10;n<=(axis==='z'?40:60);n+=10){const p=axis==='x'?[n,0,0]:axis==='y'?[0,n,0]:[0,0,n];const t=iso(p);o.push(`<path class="tick3d" d="${path([[t[0]-3,t[1]],[t[0]+3,t[1]]])}"/><text class="tick-label" x="${t[0]+4}" y="${t[1]+14}">${n}</text>`);}
    }
    if($('show-region').checked&&pol.length)o.push(`<path class="board-region" d="${path(pol.map(p=>iso([p[0],p[1],4.25])),true)}"/>`);
    if($('show-surface').checked&&pol.length&&m.verts.length){
      const tops=pol.map(p=>iso([p[0],p[1],h(p)]));
      o.push(`<path class="surface" d="${path(tops,true)}"/>`);
      for(let i=0;i<pol.length;i++){
        const p=pol[i],top=iso([p[0],p[1],h(p)]),bot=iso([p[0],p[1],4.3]);
        o.push(`<path class="support" d="${path([bot,top])}"/>`);
      }
    }
    if($('show-vertices').checked)m.verts.forEach(p=>{if(p.some(n=>n<0||n>60))return;const [x,y]=iso([p[0],p[1],4.4]);o.push(`<circle class="pin" cx="${x}" cy="${y}" r="3.4"/>`);});
    const cp=state.point,z=h(cp),bottom=iso([cp[0],cp[1],4.5]),top=iso([cp[0],cp[1],z]);
    if(cp.every(n=>n>=0&&n<=60)&&m.cons.every(c=>inside(cp,c))){
      if($('show-line').checked){const sect=levelSection(pol,m.obj.a,m.obj.b,m.f(cp)-m.obj.d);if(sect.length===2)o.push(`<path class="level" d="${path(sect.map(p=>iso([p[0],p[1],z])))}"/>`);}
      o.push(`<path class="probe" d="${path([bottom,top])}"/><circle class="probe-head" cx="${top[0]}" cy="${top[1]}" r="5.2"/>`);
    }
    live.innerHTML=o.join('');
  }
  function updateResults(m){
    const feasible=m.cons.every(c=>inside(state.point,c));
    $('point-readout').textContent=`P = (${fmt(state.point[0])}, ${fmt(state.point[1])}) · f(P) = ${fmt(m.f(state.point))}`;
    $('point-status').textContent=feasible?'P factible':'P fuera del recinto';
    $('point-status').style.color=feasible?'#247a68':'#bb4b49';
    $('machine-readout').textContent=`F(P) = ${fmt(m.f(state.point))}`;
    if(!m.poly.length){$('summary').textContent='No hay región factible visible para estas restricciones.';}
    else if(!m.bounded){$('summary').textContent='Región no acotada o fuera de la vista: comprueba los extremos por dirección.';}
    else if(m.verts.length){const ties=m.verts.map((_,i)=>i).filter(i=>Math.abs(m.vals[i]-m.hi)<1e-6);$('summary').textContent=`Máximo ${fmt(m.hi)} en ${ties.map(i=>`V${i+1}`).join(' y ')}. Mínimo ${fmt(m.lo)}.`;}
    else $('summary').textContent='No hay vértices para comparar.';
    $('vertex-table').innerHTML=m.verts.map((v,i)=>`<tr class="${m.bounded&&Math.abs(m.vals[i]-m.hi)<1e-6?'optimal':''}"><td>V${i+1} = (${fmt(v[0])}, ${fmt(v[1])})</td><td>${fmt(m.vals[i])}</td><td><button type="button" data-pick="${i}" aria-label="Mover P al vértice ${i+1}">Elegir</button></td></tr>`).join('');
  }
  function render(){state.model=model();drawPlan(state.model);drawIso(state.model);updateResults(state.model);}
  function movePoint(p){state.point=[Math.max(view.min,Math.min(view.max,p[0])),Math.max(view.min,Math.min(view.max,p[1]))];render();}
  function animatePoint(target){
    cancelAnimationFrame(state.frame);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){movePoint(target);return;}
    const start=[...state.point],begin=performance.now(),duration=380;
    const tick=now=>{const t=Math.min(1,(now-begin)/duration),ease=1-Math.pow(1-t,3);movePoint([start[0]+(target[0]-start[0])*ease,start[1]+(target[1]-start[1])*ease]);if(t<1)state.frame=requestAnimationFrame(tick);};
    state.frame=requestAnimationFrame(tick);
  }
  function pointerPoint(ev){const r=plan.getBoundingClientRect(),x=(ev.clientX-r.left)*520/r.width,y=(ev.clientY-r.top)*520/r.height;return unmap([x,y]);}
  buildRows();
  for(const id of ['restriction-controls','objective','x-positive','y-positive','show-region','show-vertices','show-line','show-surface']) $(id).addEventListener('input',render);
  $('vertex-table').addEventListener('click',ev=>{const button=ev.target.closest('[data-pick]');if(button&&state.model)animatePoint(state.model.verts[Number(button.dataset.pick)]);});
  plan.addEventListener('pointerdown',ev=>{cancelAnimationFrame(state.frame);const hit=ev.target.closest('[data-vertex]');state.dragging=true;plan.setPointerCapture(ev.pointerId);movePoint(hit&&state.model?state.model.verts[Number(hit.dataset.vertex)]:pointerPoint(ev));});
  plan.addEventListener('pointermove',ev=>{if(state.dragging)movePoint(pointerPoint(ev));});
  plan.addEventListener('pointerup',()=>{state.dragging=false;});plan.addEventListener('pointercancel',()=>{state.dragging=false;});
  plan.setAttribute('tabindex','0');plan.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown ArrowLeft ArrowRight');
  plan.addEventListener('keydown',ev=>{const delta={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[ev.key];if(delta){ev.preventDefault();cancelAnimationFrame(state.frame);movePoint([state.point[0]+delta[0],state.point[1]+delta[1]]);}});
  $('reset').addEventListener('click',()=>{cancelAnimationFrame(state.frame);inputRows.forEach((row,i)=>{row.field.value=defaults[i];row.check.checked=true;});$('x-positive').checked=$('y-positive').checked=$('show-region').checked=$('show-vertices').checked=$('show-line').checked=$('show-surface').checked=true;$('objective').value='5x + 4y';state.point=[12,15];render();});
  $('center').addEventListener('click',()=>{const m=state.model;if(m?.verts.length){const p=m.verts.reduce((s,v)=>[s[0]+v[0],s[1]+v[1]],[0,0]);animatePoint(p.map(n=>n/m.verts.length));}else animatePoint([0,0]);});
  space.setAttribute('tabindex','0');space.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
  space.addEventListener('pointerdown',ev=>{orbit.drag={x:ev.clientX,y:ev.clientY,az:orbit.azimuth,el:orbit.elevation};space.setPointerCapture(ev.pointerId);});
  space.addEventListener('pointermove',ev=>{if(!orbit.drag)return;orbit.azimuth=orbit.drag.az+(ev.clientX-orbit.drag.x)*.55;drawIso(state.model);});
  space.addEventListener('pointerup',()=>{orbit.drag=null;});space.addEventListener('pointercancel',()=>{orbit.drag=null;});
  space.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')orbit.azimuth-=5;else if(ev.key==='ArrowRight')orbit.azimuth+=5;else return;ev.preventDefault();drawIso(state.model);});
  $('reset-orbit').addEventListener('click',()=>{orbit.azimuth=-42;orbit.elevation=34;drawIso(state.model);});
  $('theme').addEventListener('click',()=>{const dark=document.body.dataset.theme!=='dark';document.body.dataset.theme=dark?'dark':'light';$('theme').textContent=dark?'Claro':'Oscuro';});
  render();
})();
