function createHookGraph(container) {
  const cy = createGraphCanvas(container);
  const motion = container.closest('.motion-stage') && traceMotion.create(container, cy);
  const detail = container.closest('.lab').querySelector('.hook-detail');
  let steps = [], cursor = 0, lastWidth = 0;
  function render(travel = false) {
    const width = container.clientWidth;
    lastWidth = width;
    if (!width) return;
    const current = steps[cursor];
    const hooks = new Map();
    for (const step of steps.slice(0, cursor + 1)) {
      if (step.phase === 'register') hooks.set(step.hook, step.value || 'anonymous');
    }
    const narrow = width < 470;
    const box = Math.min(124, Math.floor(width / (narrow ? 2.8 : 4)));
    const height = Math.max(narrow ? 184 : 145, (hooks.size + 1) * 55);
    container.style.height = height + 'px';
    const middle = height / 2;
    const left = box / 2 + 12, right = width - left;
    const elements = [];
    function node(id, label, x, y) {
      elements.push({data:{id, label, width:box, textWidth:box - 10}, position:{x,y}});
    }
    function edge(id, from, to, reverse) {
      const verb = {dispatch:'pass context', invoke:'invoke', return:'return', resume:'resume'};
      const label = narrow ? '' : verb[current?.phase] || '';
      elements.push({data:{id, label, source:reverse ? to : from, target:reverse ? from : to}});
    }
    node('framework', 'Framework', left, narrow ? 34 : middle);
    node('dispatcher', 'Dispatcher', narrow ? left : width / 2, narrow ? height - 34 : middle);
    edge('transfer', 'framework', 'dispatcher', current?.phase === 'resume');
    let row = 0;
    for (const [index, name] of hooks) {
      node('hook'+index, name+'()', right, middle + (row++ - (hooks.size - 1)/2) * 55);
      edge('call'+index, 'dispatcher', 'hook'+index, current?.phase === 'return' && current.hook === index);
    }
    const role = ['framework', 'dispatcher', 'hook'+current?.hook][current?.node];
    let route;
    if (['dispatch','resume'].includes(current?.phase)) route = 'transfer';
    if (['invoke','return'].includes(current?.phase)) route = 'call'+current.hook;
    cy.batch(() => {
      cy.elements().remove();
      cy.add(elements);
      if (role) cy.getElementById(role).addClass('active');
      if (route) cy.getElementById(route).addClass('active');
    });
    cy.resize();
    motion?.(steps, cursor, travel);
    const stage = {register:'Registered', request:'Request', dispatch:'Context', invoke:'Call', return:'Returned', resume:'Framework'};
    detail.textContent = current ? (stage[current.phase] || 'Value') + ' · ' + current.value : '';
    container.setAttribute('aria-label', ['Framework, dispatcher', ...hooks.values(), current?.message].filter(Boolean).join('. '));
  }
  new ResizeObserver(() => {if (container.clientWidth !== lastWidth) render();}).observe(container);
  return (trace, position, travel) => {steps = trace; cursor = position; render(travel);};
}
