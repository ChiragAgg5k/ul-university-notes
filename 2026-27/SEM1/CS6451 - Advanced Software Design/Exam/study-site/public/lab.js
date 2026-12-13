const lab = document.querySelector('.lab');
if (lab) {
  const editor = lab.querySelector('textarea');
  const original = editor.value;
  const colors = lab.querySelector('.snippet-colors');
  function highlightEditor() {
    if (!window.Prism?.languages.javascript) return;
    colors.innerHTML = Prism.highlight(editor.value + '\n', Prism.languages.javascript, 'javascript');
    colors.hidden = false;
    colors.parentElement.classList.add('highlighted');
    syncEditorScroll();
  }
  function syncEditorScroll() {
    colors.style.width = editor.clientWidth + 'px';
    colors.style.height = editor.clientHeight + 'px';
    colors.scrollTop = editor.scrollTop;
    colors.scrollLeft = editor.scrollLeft;
  }
  editor.addEventListener('input', highlightEditor);
  editor.addEventListener('scroll', syncEditorScroll);
  new ResizeObserver(syncEditorScroll).observe(editor);
  highlightEditor();
  const outputs = [...lab.querySelectorAll('.trace-values output')];
  const status = lab.querySelector('.trace-caption');
  const counter = lab.querySelector('.trace-counter');
  const previous = lab.querySelector('.prev-step');
  const next = lab.querySelector('.next-step');
  const play = lab.querySelector('.play-steps');
  const graphContainer = lab.querySelector('.lecture-graph');
  const renderGraph = graphContainer.dataset.lecture === 'I' ? createHookGraph(graphContainer) : createLectureGraph(graphContainer);
  let playback;
  function pause() {
    clearInterval(playback);
    playback = undefined;
    play.textContent = 'Play';
    play.setAttribute('aria-pressed', 'false');
  }
  let steps = [], cursor = 0, runner, watchdog;

  function drawShapes(history) {
    const marks = history.filter(step => step.node !== 0).map(step => {
      const mark = document.createElement('span');
      if (step.value === '○' || step.value === '□') {
        const shape = step.value === '○' ? 'circle' : 'square';
        mark.className = 'mark ' + shape;
        mark.setAttribute('role', 'img');
        mark.setAttribute('aria-label', shape);
      } else {
        mark.textContent = step.value;
      }
      return mark;
    });
    lab.querySelector('.marks').replaceChildren(...(marks.length ? marks : ['Empty canvas']));
  }

  function draw(travel = false) {
    const current = steps[cursor];
    const history = steps.slice(0, cursor + 1);
    const values = ['—', '—', '—'];
    for (const step of history) values[step.node] = step.value;
    outputs.forEach((output, i) => {output.textContent = values[i];});
    renderGraph(steps, cursor, travel);
    if (graphContainer.dataset.lecture === 'A') drawShapes(history);
    play.disabled = steps.length < 2;
    counter.textContent = current ? `Step ${cursor + 1} of ${steps.length}` : 'No steps';
    status.textContent = current?.message || 'Call trace(node, value, message) to record a step.';
    previous.disabled = !current || cursor === 0;
    next.disabled = !current || cursor === steps.length - 1;
  }
  function stop() {
    clearTimeout(watchdog);
    runner?.remove();
    runner = undefined;
  }
  function run() {
    pause(); stop(); steps = []; cursor = 0; draw();
    status.textContent = 'Running…';
    const frame = document.createElement('iframe');
    runner = frame;
    frame.hidden = true;
    frame.title = 'Isolated example runner';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.onload = () => frame.contentWindow.postMessage(editor.value, '*');
    frame.src = 'runner.html';
    lab.append(frame);
    watchdog = setTimeout(() => {stop(); status.textContent = 'Could not run the example. Try again.';}, 6000);
  }
  addEventListener('message', event => {
    if (!runner || event.source !== runner.contentWindow) return;
    stop();
    if (event.data?.error) {status.textContent = event.data.error; return;}
    const result = event.data?.steps;
    if (!Array.isArray(result) || !result.every(step => step && Number.isInteger(step.node) && step.node >= 0 && step.node < 3)) {
      status.textContent = 'The example returned an invalid trace.'; return;
    }
    steps = result; draw();
  });
  previous.onclick = () => {pause(); cursor--; draw();};
  next.onclick = () => {pause(); cursor++; draw(true);};
  play.onclick = () => {
    if (playback) {pause(); return;}
    if (cursor === steps.length - 1) cursor = 0;
    draw();
    play.textContent = 'Pause';
    play.setAttribute('aria-pressed', 'true');
    playback = setInterval(() => {
      cursor++; draw(true);
      if (cursor === steps.length - 1) pause();
    }, 1400);
  };
  lab.querySelector('.run-example').onclick = run;
  lab.querySelector('.reset-example').onclick = () => {editor.value = original; highlightEditor(); run();};
  run();
}

function revealLinkedSection() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const section = target?.closest('details');
  if (section) {section.open = true; target.scrollIntoView();}
}
window.addEventListener('hashchange', revealLinkedSection);
if (location.hash) revealLinkedSection();
