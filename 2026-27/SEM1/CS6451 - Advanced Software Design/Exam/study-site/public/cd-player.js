const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
for (const demo of document.querySelectorAll('.cd-demo')) {
  const autoButton = demo.querySelector('.cd-auto');
  const binding = demo.querySelector('select');
  const test = demo.querySelector('.cd-test');
  const clock = demo.querySelector('.cd-clock');
  const keys = demo.querySelectorAll('[data-action]');
  const nodes = demo.querySelectorAll('.cd-path div');
  const commandName = demo.querySelector('.cd-command');
  const method = demo.querySelector('.cd-method');
  const line = demo.querySelector('.cd-line');
  const explanation = demo.querySelector('.cd-explain');
  let automatic = !reduceMotion.matches;
  let visible = false;
  let paused = false;
  let pending, ticker;
  let seconds = 0;
  demo.dataset.action = 'stop';

  function highlight(index, code, message) {
    nodes.forEach((node, i) => node.classList.toggle('calling', index === i));
    line.textContent = code;
    explanation.textContent = message;
  }

  function cancelCall() {
    clearTimeout(pending);
    keys.forEach(key => key.classList.remove('pressed'));
    test.classList.remove('pressed');
  }

  function setAutomatic(enabled) {
    automatic = enabled;
    paused = false;
    demo.classList.remove('paused');
    autoButton.textContent = automatic ? 'Pause demo' : 'Start demo';
    explanation.setAttribute('aria-live', automatic ? 'off' : 'polite');
  }

  function tick() {
    if (paused || demo.dataset.action !== 'play') return;
    seconds++;
    clock.textContent = [Math.floor(seconds / 60), seconds % 60]
      .map(n => String(n).padStart(2, '0')).join(':');
  }

  function receive(action) {
    const play = action === 'play';
    const changed = demo.dataset.action !== action;
    demo.dataset.action = action;
    demo.querySelector('.cd-state').textContent = play ? 'PLAY' : 'STOP';
    method.textContent = action + '()';
    if (!play) {
      seconds = 0;
      clock.textContent = '00:00';
    }
    const result = play ? 'The receiver starts the disc and timer.' : 'The receiver stops the disc and resets the timer.';
    highlight(2, 'player.' + method.textContent + ';', changed ? result :
      'The receiver is already ' + (play ? 'playing.' : 'stopped.'));
    if (automatic) pending = setTimeout(() => press(play ? 'stop' : 'play'), play ? 3700 : 2400);
  }

  function press(action, programmable = false) {
    cancelCall();
    const name = action === 'play' ? 'PlayCommand' : 'StopCommand';
    const key = programmable ? test : demo.querySelector('[data-action="' + action + '"]');
    key.classList.add('pressed');
    commandName.textContent = name;
    method.textContent = '—';
    const button = programmable ? 'button' : action + 'Button';
    highlight(0, button + '.press();', 'The button receives the press. It only knows the Command interface.');
    pending = setTimeout(() => {
      key.classList.remove('pressed');
      highlight(1, 'command.execute();', name + ' handles execute() and calls ' + action + '() on the player.');
      pending = setTimeout(() => receive(action), 1250);
    }, 1100);
  }

  function showBinding() {
    cancelCall();
    const name = binding.selectedOptions[0].textContent;
    commandName.textContent = name;
    method.textContent = '—';
    highlight(1, 'new Button(new ' + name + '(player))', 'The button holds a ' + name + '. Press it to send the command.');
  }

  for (const key of keys) {
    key.onclick = () => {
      setAutomatic(false);
      press(key.dataset.action);
    };
  }
  binding.onchange = () => {
    setAutomatic(false);
    showBinding();
  };
  test.onclick = () => {
    setAutomatic(false);
    press(binding.value, true);
  };
  autoButton.onclick = () => {
    setAutomatic(!automatic);
    if (automatic) press(demo.dataset.action === 'play' ? 'stop' : 'play');
    else {
      cancelCall();
      paused = true;
      demo.classList.add('paused');
      explanation.textContent = 'Demo paused. Press Play or Stop to trace a command yourself.';
    }
  };

  function updateVisibility() {
    const running = visible && !document.hidden;
    demo.classList.toggle('running', running);
    clearInterval(ticker);
    if (running) ticker = setInterval(tick, 1000);
    if (!automatic) return;
    if (running) press(demo.dataset.action === 'play' ? 'stop' : 'play');
    else cancelCall();
  }
  reduceMotion.addEventListener('change', () => {
    setAutomatic(!reduceMotion.matches);
    if (!automatic) showBinding();
    updateVisibility();
  });
  document.addEventListener('visibilitychange', updateVisibility);
  setAutomatic(automatic);
  showBinding();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateVisibility();
  }).observe(demo);
}
