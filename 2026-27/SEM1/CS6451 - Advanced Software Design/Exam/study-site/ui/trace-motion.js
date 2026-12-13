import { animate } from 'motion/mini';

// Derive the visible memory from the trace prefix so Previous and edited runs stay exact.
function memory(code, history) {
  const last = predicate => history.findLast(predicate)?.value;
  if (code === 'I') {
    const hooks = history.filter(s => s.phase === 'register').map(s => s.value);
    return [['Registered hooks', hooks.join(' → ')], ['Request route', last(s => s.phase === 'request')],
      ['Callback result', last(s => s.phase === 'return')]];
  }
  if (code === 'J') {
    return [['Shared payload', last(s => s.node === 0 || s.phase === 'write')],
      ['Logger recorded', last(s => s.phase === 'log')]];
  }
  const store = history.findLast(s => s.phase === 'insert' || s.phase === 'reuse');
  return [['Request ID', last(s => s.phase === 'lookup')],
    ['Persisted invoices', store?.value ?? '0'],
    ['Last store action', store && (store.phase === 'insert' ? 'Created invoice' : 'Reused invoice')]];
}

export function create(container, cy) {
  const stage = container.parentElement;
  const packet = stage.querySelector('.motion-packet');
  const panel = stage.nextElementSibling;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animations = [];
  function stop() {
    animations.forEach(animation => animation.cancel());
    animations = [];
    packet.hidden = true;
  }
  reduced.addEventListener('change', stop);
  return (steps, cursor, travel) => {
    stop();
    const moving = travel && !reduced.matches;
    const values = memory(container.dataset.lecture, steps.slice(0, cursor + 1));
    values.forEach(([label, value], i) => {
      let cell = panel.children[i];
      if (!cell) {
        cell = document.createElement('div');
        const term = document.createElement('dt');
        term.textContent = label;
        cell.append(term, document.createElement('dd'));
        panel.append(cell);
      }
      const output = cell.lastElementChild;
      const text = value ?? '—';
      if (output.textContent === text) return;
      output.textContent = text;
      if (moving) animations.push(animate(output, {transform:['translateY(4px)','translateY(0px)'], opacity:[.5,1]}, {duration:.35}));
    });
    const edge = cy.edges('.active').first();
    if (!moving || !edge.length) return;
    const start = edge.renderedSourceEndpoint();
    const end = edge.renderedTargetEndpoint();
    const lost = edge.hasClass('lost');
    const fraction = lost ? .53 : 1;
    const point = t => 'translate('+ (start.x+(end.x-start.x)*t-5) +'px,'+ (start.y+(end.y-start.y)*t-5) +'px)';
    packet.hidden = false;
    packet.classList.toggle('lost', lost);
    const flight = animate(packet, {transform:[point(0),point(fraction)],opacity:[1,1]}, {duration:.72,ease:'easeInOut'});
    animations.push(flight);
    flight.then(() => {
      if (!animations.includes(flight)) return;
      if (lost) {
        packet.textContent = '×';
        packet.classList.add('dropped');
      } else packet.hidden = true;
    });
    packet.textContent = '';
    packet.classList.remove('dropped');
  };
}

export function metrics(figure) {
  const point = figure.querySelector('.metric-package');
  const gap = figure.querySelector('.metric-gap');
  const caption = figure.querySelector('figcaption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animation;
  reduced.addEventListener('change', () => animation?.cancel());
  return (steps, cursor, travel) => {
    animation?.cancel();
    const history = steps.slice(0, cursor + 1);
    const i = Number(history.findLast(s => s.node === 1 && s.phase !== 'abstractness')?.value);
    const a = Number(history.findLast(s => s.phase === 'abstractness')?.value);
    const knownI = i >= 0 && i <= 1;
    const knownA = a >= 0 && a <= 1;
    const x = 37 + 230*i, y = 133 - 105*a;
    const d = history.findLast(s => s.node === 2);
    gap.removeAttribute('d');
    point.setAttribute('visibility', knownI ? 'visible' : 'hidden');
    if (!knownI) {
      caption.textContent = 'The diagonal is the main sequence. Start by finding the package’s instability.';
      return;
    }
    point.setAttribute('cx', x);
    point.setAttribute('cy', knownA ? y : 133);
    caption.textContent = knownA ? `Package position: I = ${i}, A = ${a}.` : `I = ${i} locates the package along the horizontal axis.`;
    if (d && knownA) {
      gap.setAttribute('d', `M${x} ${y}V${133 - 105*(1-i)}`);
      caption.textContent = Number(d.value) === 0 ? 'D = 0. The package lies on the main sequence.' :
        `D = ${d.value}. The vertical gap measures |A + I − 1| at this instability.`;
      if (travel && !reduced.matches)
        animation = animate(gap, {strokeDashoffset:[1, 0]}, {duration:.68});
    } else if (travel && !reduced.matches) {
      const start = knownA ? `translateY(${133-y}px)` : `translateX(${37-x}px)`;
      animation = animate(point, {transform:[start,'translate(0px,0px)']}, {duration:.65,ease:'easeOut'});
    }
  };
}
