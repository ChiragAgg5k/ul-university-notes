function createGraphCanvas(container) {
  const cy = cytoscape({
    container, elements: [], layout: {name: 'preset'},
    userZoomingEnabled: false, userPanningEnabled: false, autoungrabify: true,
    autounselectify: true, minZoom: 1, maxZoom: 1
  });
  function theme() {
    const css = getComputedStyle(container);
    const color = key => css.getPropertyValue('--' + key).trim();
    cy.style().fromJson([
      {selector: 'node', style: {
        label: 'data(label)', shape: 'round-rectangle', width: 'data(width)', height: 40,
        'background-color': color('surface'), 'border-width': 1, 'border-color': color('subtle'),
        color: color('ink'), 'text-valign': 'center', 'font-size': 13, 'font-family': 'Geist, sans-serif',
        'text-wrap': 'ellipsis', 'text-max-width': 'data(textWidth)'
      }},
      {selector: 'edge', style: {
        width: 1.5, 'curve-style': 'straight', 'line-color': color('subtle'),
        'target-arrow-shape': 'triangle', 'target-arrow-color': color('subtle'), 'arrow-scale': .85
      }},
      {selector: 'node.active', style: {'border-width': 3, 'border-color': color('emphasis'), 'background-color': color('muted'), 'font-weight': 'bold'}},
      {selector: 'edge.active', style: {
        label: 'data(label)', 'font-size': 12, color: color('emphasis'), 'text-margin-y': -12,
        'text-background-opacity': 1, 'text-background-color': color('paper'), 'text-background-padding': 2,
        width: 3, 'line-color': color('emphasis'), 'target-arrow-color': color('emphasis')}},
      {selector: 'edge.lost', style: {'line-style':'dashed','target-arrow-shape':'none'}}
    ]).update();
  }
  theme();
  new MutationObserver(theme).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  return cy;
}

// Columns describe the lesson's structure. Trace values select the actual branch at runtime.
function lectureFrame(code, steps, cursor) {
  const step = steps[cursor];
  const history = steps.slice(0, cursor + 1);
  const last = node => history.findLast(item => item.node === node)?.value;
  const previous = steps[cursor - 1];
  let columns, links, active, flow;
  function chain(labels, actions) {
    columns = labels.map((label, index) => [[String(index), label]]);
    links = actions.map((action, index) => [String(index), String(index+1), action]);
    active = String(step?.node);
    if (previous && previous.node + 1 === step.node) flow = [String(previous.node), active];
  }
  function decision(first, guard, pass, fail, passed) {
    columns = [[['0',first]], [['1',guard]], [['yes',pass],['no',fail]]];
    links = [['0','1','check'],['1','yes','yes'],['1','no','no']];
    active = step?.node === 2 ? (passed ? 'yes' : 'no') : String(step?.node);
    if (step?.node === 1) flow = ['0','1'];
    if (step?.node === 2) flow = ['1',active];
  }
  switch (code) {
    case 'A':
    case 'D2': {
      const shape = code === 'A';
      columns = [[['0',shape ? 'shape.draw()' : 'Subject']], [
        ['1',shape ? 'Circle.draw()' : 'Dial'], ['2',shape ? 'Square.draw()' : 'Table']
      ]];
      if (!shape && steps.length) columns[1] = columns[1].filter(([id]) => steps.some(s => s.node === Number(id)));
      links = columns[1].map(([id]) => ['0',id,shape ? 'dispatch' : 'notify']);
      active = String(step?.node);
      if (step && step.node !== 0) flow = ['0',active];
      break;
    }
    case 'B': decision('Borrow copy','loans < limit','Issue loan','Refuse loan', last(1)==='true'); break;
    case 'C': decision('Campaign','Signed and commissioned?','Enter Active','Keep state',last(1)==='true'); break;
    case 'D1': chain(['Controller','Model','View'],['set threshold','notify']); break;
    case 'D3': decision('Producer','Units match?','Connect','Reject',step?.value==='Connected'); break;
    case 'E': chain([last(0) || 'MazeGame','makeRoom()',last(2) || 'Room product'],['call','create']); break;
    case 'F': {
      const names = ['Base ticket','Footer','Header'];
      const order = [...new Set(steps.map(s=>s.node))];
      columns = (order.length ? order : [0,1,2]).map(id=>[[String(id),names[id]]]);
      links = order.slice(1).map((id,i)=>[String(order[i]),String(id),'wrap result']);
      active = String(step?.node);
      if (previous) flow = [String(previous.node),active];
      break;
    }
    case 'G': chain(['Invoker','Command','Lamp'],[last(0) || 'execute()',last(0)==='undo()' ? 'restore' : 'switch on']); break;
    case 'H': {
      const states = [...new Set(steps.filter(s=>s.node===1).map(s=>s.value))];
      columns = [[['0','Membership']],states.map((name,i)=>['state'+i,name]),[['2','Charge']]];
      links = states.flatMap((_,i)=>[['0','state'+i,'delegate'],['state'+i,'2','price']]);
      const state = 'state'+states.indexOf(last(1));
      active = step?.node===1 ? state : String(step?.node);
      if (step?.node===1) flow = ['0',state];
      if (step?.node===2) flow = [state,'2'];
      break;
    }
    case 'J': {
      const names = [...new Set(steps.filter(s=>s.node===1).map(s=>s.value))];
      const callback = 'fn'+names.indexOf(last(1));
      columns = [[['0','Context']], [['1','Dispatcher']], names.map((name,i)=>['fn'+i,name+'()'])];
      links = [['0','1','pass context'],...names.map((_,i)=>['1','fn'+i,'invoke'])];
      active = step?.node===2 ? callback : String(step?.node);
      if (step?.phase==='returned') flow = [callback,'1','return'];
      else if (step?.node===2) flow = ['1',callback];
      else if (previous?.node===0 && step.node===1) flow = ['0','1'];
      else if (previous?.node===1 && step.node===0) flow = ['1','0','resume'];
      break;
    }
    case 'K':
      chain(['Client','Adapter','Legacy sensor'],['readCelsius','readFahrenheit']);
      if (previous && previous.node===step.node+1) flow = [String(previous.node),active,step.node===1 ? 'return °F' : 'return °C'];
      break;
    case 'L':
      columns = [[['0','Ca and Ce'],['types','Abstract / total types']], [['1','Instability I'],['a','Abstractness A']], [['2','Distance D']]];
      links = [['0','1','derive I'],['types','a','derive A'],['1','2','combine'],['a','2','combine']];
      active = step?.phase==='abstractness' ? 'a' : String(step?.node);
      if (active==='1') flow = ['0','1'];
      if (active==='a') flow = ['types','a'];
      if (active==='2') flow = ['a','2'];
      break;
    case 'M':
      chain(['Membership','Billing','Invoice store'],['issue(id)','find or insert']);
      if (previous && previous.node===step.node+1 && step.phase!=='retry') flow = [String(previous.node),active,'return invoice'];
      break;
  }
  if (code==='M' && step?.phase==='retry') flow = ['1','0','reply lost'];
  return {columns, links, active, flow};
}

function createLectureGraph(container) {
  const cy = createGraphCanvas(container);
  const plot = container.parentElement.querySelector('.metric-plot');
  const motion = plot ? traceMotion.metrics(plot) : container.closest('.motion-stage') && traceMotion.create(container, cy);
  let steps = [], cursor = 0, lastWidth;
  function render(travel = false) {
    const width = container.clientWidth;
    if (!width) return;
    lastWidth = width;
    const {columns, links, active, flow} = lectureFrame(container.dataset.lecture, steps, cursor);
    const narrow = width < 545;
    const rows = Math.max(...columns.map(column=>column.length));
    const height = narrow ? columns.length * 82 : Math.max(145,rows*72);
    container.style.height = height + 'px';
    const elements = [];
    columns.forEach((column,c) => column.forEach(([id,label],r) => {
      const cell = width / (narrow ? column.length : columns.length);
      const box = Math.min(154,cell - 18);
      const x = cell * ((narrow ? r : c) + .5);
      const y = narrow ? 82*(c+.5) : height/2+(r-(column.length-1)/2)*68;
      elements.push({data:{id,label,width:box,textWidth:box-8},position:{x,y},classes:id===active?'active':''});
    }));
    let action = '';
    for (const [from,to,verb] of links) {
      const reverse = flow?.[0]===to && flow[1]===from;
      const selected = reverse || (flow?.[0]===from && flow[1]===to);
      const label = selected ? flow[2] || verb : verb;
      elements.push({data:{id:from+'-'+to,source:reverse?to:from,target:reverse?from:to,label:narrow ? '' : label},classes:selected ? (label==='reply lost' ? 'active lost' : 'active') : ''});
      if (selected) action = label;
    }
    cy.batch(()=>{cy.elements().remove();cy.add(elements);});
    cy.resize();
    motion?.(steps, cursor, travel);
    const step = steps[cursor];
    const labels = columns.flat().map(([,label])=>label).join(', ');
    container.setAttribute('aria-label',[labels,action,step?.message].filter(Boolean).join('. '));
  }
  new ResizeObserver(()=>{if(container.clientWidth!==lastWidth)render();}).observe(container);
  return (trace,position,travel)=>{steps=trace;cursor=position;render(travel);};
}
