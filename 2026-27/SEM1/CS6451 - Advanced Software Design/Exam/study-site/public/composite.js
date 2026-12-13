(() => {
  const demo = document.querySelector('.parade');
  if (!demo) return;
  const get = selector => demo.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const soldiers = ['A1', 'A2', 'B1', 'B2'].map(name => ({name}));
  const army = {name:'Army',children:[
    {name:'Alpha',children:soldiers.slice(0,2)},
    {name:'Bravo',children:soldiers.slice(2)}
  ]};
  const buttons = new Map();
  function drawTree(node, parent) {
    const button = document.createElement('button');
    button.type = 'button';
    const title = node === army ? 'Army' : node.children ? node.name+' squad' : 'Soldier '+node.name;
    button.innerHTML = '<span>'+title+'</span><small>'+(node.children?'Composite':'Leaf')+'</small>';
    button.setAttribute('aria-label','March '+title);
    button.onclick = () => start(node,true);
    buttons.set(node,button);
    parent.append(button);
    if (node.children) {
      const group = document.createElement('div');
      group.className = 'parade-children';
      parent.append(group);
      for (const child of node.children) drawTree(child,group);
    }
  }
  drawTree(army,get('.parade-tree'));
  const ranks = get('.parade-ranks');
  ranks.innerHTML = soldiers.map(({name},i)=>`
    <g transform="translate(${54+i*96} 150)" color="${i<2?'#ca4653':'#387fb9'}" style="--skin:${['#db996c','#955d47','#ecc397','#bd7e59'][i]}">
      <ellipse cy="49" rx="33" ry="5" fill="#101620" opacity=".45"/>
      <g class="guard">
        <use href="#parade-arm" x="5" y="-36" class="far-arm" opacity=".8"/>
        <use href="#parade-leg" class="far-leg"/>
        <use href="#parade-leg" class="near-leg"/>
        <use href="#parade-coat"/>
        <use href="#parade-arm" x="-7" y="-36" class="near-arm"/>
      </g>
      <rect x="-23" y="64" width="46" height="24" rx="6" fill="#182233"/>
      <text x="0" y="81" text-anchor="middle" font-size="14" font-weight="600" fill="white">${name}</text>
    </g>`).join('');
  // Snapshot the call stack and the leaves reached so far for reversible playback.
  function trace(node, parents, reached) {
    const path = [...parents,node];
    const caller = parents.at(-1);
    const call = caller ? caller.name.toLowerCase()+'.children['+caller.children.indexOf(node)+'].march();' : 'unit.march();  // '+node.name;
    if (!node.children) reached.push(node);
    const message = node.children
      ? node.name+' is a composite. It calls march() on '+node.children.map(c=>c.name).join(' and then ')+'.'
      : node.name+' is a leaf. It starts marching in place and has no children to call.';
    frames.push({node,path,call,message,reached:[...reached]});
    for (const child of node.children || []) {
      trace(child,path,reached);
      if (child.children && child !== node.children.at(-1)) {
        frames.push({node,path,call:'return;  // '+child.name+'.march()',
          message:'Alpha has finished its loop. Control returns to Army, which can now call Bravo.',reached:[...reached]});
      }
    }
  }
  let frames, root, index, elapsed, playing, visible=false, raf, last;
  const toggle = get('.parade-toggle');
  const duration=2350;
  function paint() {
    const {node,path,call,message,reached,done} = frames[index];
    for (const [item,button] of buttons) {
      button.classList.toggle('on-path',path.includes(item));
      button.setAttribute('aria-current',String(item===node && !done));
      button.setAttribute('aria-pressed',String(root===item));
    }
    soldiers.forEach((s,i)=>{
      const group = ranks.children[i];
      group.classList.toggle('marching',reached.includes(s));
      group.classList.toggle('receiving',s===node && !done);
    });
    get('.parade-status').textContent = reached.length+' of 4 marching'+(reached.length?' · '+reached.map(s=>s.name).join('  '):'');
    get('.parade-trace code').textContent = call;
    get('.parade-trace p').textContent = message;
    get('.parade-controls small').textContent = (index+1)+' / '+frames.length;
    get('.parade-prev').disabled = index===0;
    get('.parade-next').disabled = !!done;
    toggle.textContent = done?'Replay':playing?'Pause':'Play';
    animate();
  }
  function animate() {
    const t = elapsed/duration;
    get('.parade-meter span').style.width = (100*(index+t)/(frames.length-1))+'%';
    const phase = reduced.matches ? 1 : (index*duration+elapsed)*Math.PI/490;
    for (const group of ranks.children) {
      const active=group.classList.contains('marching');
      const swing=active?Math.sin(phase):0;
      const lift=active?Math.abs(swing)*3:0;
      group.querySelector('.guard').setAttribute('transform','translate(0 '+lift+')');
      for (const [part, angle, x, y] of [['near-leg',26,0,0],['far-leg',-26,0,0],['near-arm',-32,-7,-36],['far-arm',32,5,-36]]) {
        group.querySelector('.'+part).setAttribute('transform','rotate('+(angle*swing)+' '+x+' '+y+')');
      }
    }
  }
  function tick(time) {
    elapsed += last===undefined?0:Math.min(100,time-last);
    last=time;
    if (elapsed>=duration) {
      index++; elapsed=0;
      if (frames[index].done) playing=false;
      paint();
    } else animate();
    if (playing) raf=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last=undefined;
    if (visible && playing && !document.hidden) raf=requestAnimationFrame(tick);
  }
  function start(node,run) {
    root=node;frames=[];index=0;elapsed=0;playing=run;
    const reached=[];
    trace(node,[],reached);
    frames.push({node,path:[],done:true,reached,call:'// '+node.name+'.march() complete',
      message:node.children?'One client call reached '+reached.length+' soldiers. Each formation delegated to its own children.':'Only '+node.name+' received the order. The client used the same march() call as for the whole army.'});
    paint();sync();
  }
  function step(delta) {
    index=Math.max(0,Math.min(frames.length-1,index+delta));
    elapsed=0;playing=false;paint();sync();
  }
  get('.parade-prev').onclick=()=>step(-1);
  get('.parade-next').onclick=()=>step(1);
  get('.parade-reset').onclick=()=>start(army,true);
  toggle.onclick=()=>{
    if (frames[index].done) return start(root,true);
    playing=!playing;paint();sync();
  };
  start(army,!reduced.matches);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(demo);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;paint();sync();}});
})();
