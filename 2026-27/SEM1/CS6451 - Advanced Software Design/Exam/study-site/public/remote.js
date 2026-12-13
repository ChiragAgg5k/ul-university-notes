for (const demo of document.querySelectorAll('.remote-demo')) {
  const auto = demo.querySelector('.remote-auto');
  const message = demo.querySelector('p');
  const lines = demo.querySelectorAll('.remote-status code');
  const memory = demo.querySelector('.remote-memory code');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const actions = [...demo.querySelectorAll('[data-slot],.remote-undo')];
  const sequence = [0,2,1,4,3,1];
  let automatic = !reduced.matches, visible = false, index = 0, pending, last;
  function show(stage, code, text) {
    lines.forEach((line,i) => {
      line.classList.toggle('current',i===stage);
      if (i===stage) line.textContent = code;
      if (i>stage) line.textContent = '—';
    });
    message.textContent = text;
  }
  function cancel() {
    clearTimeout(pending);
    actions.forEach(key => key.classList.remove('pressed'));
  }
  function press(key) {
    cancel();
    key.classList.add('pressed');
    const undo = key.classList.contains('remote-undo');
    const command = undo ? last : key.dataset;
    const call = undo ? 'undoButtonPushed()' : key.dataset.mode+'ButtonPushed('+key.dataset.slot+')';
    show(0,call,undo ? 'The remote looks up the last command.' : 'The remote selects a command from slot '+command.slot+'.');
    pending = setTimeout(() => {
      key.classList.remove('pressed');
      if (!command) {
        show(1,'NoCommand.undo()','No button has run yet. NoCommand leaves both devices alone.');
        return;
      }
      const lamp = command.slot==='0';
      const name = (lamp?'Light':'TV')+(command.mode==='on'?'On':'Off')+'Command';
      const on = (command.mode==='on') !== undo;
      show(1,name+(undo?'.undo()':'.execute()'),undo ? 'The saved command reverses its own action.' : 'The command knows which device to call.');
      pending = setTimeout(() => {
        const device = demo.querySelector(lamp?'.remote-lamp':'.remote-tv');
        device.classList.toggle('powered',on);
        if (!undo) {
          last = command;
          memory.textContent = name;
        }
        show(2,(lamp?'light':'tv')+'.switch'+(on?'On':'Off')+'()', 'The '+(lamp?'lamp':'TV')+' is now '+(on?'on':'off')+'. '+(undo?'Undo used the saved command.':'The remote remembers '+name+'.'));
        if (automatic) pending = setTimeout(advance,2300);
      },1100);
    },1000);
  }
  function advance() {
    press(actions[sequence[index]]);
    index = (index+1)%sequence.length;
  }
  function setMode(enabled) {
    automatic = enabled;
    auto.textContent = enabled ? 'Pause demo' : 'Start demo';
    message.setAttribute('aria-live',enabled?'off':'polite');
    cancel();
    index = 0;
    if (enabled && visible && !document.hidden) advance();
  }
  actions.forEach(key => key.onclick=()=>{setMode(false);press(key);});
  auto.onclick=()=>setMode(!automatic);
  reduced.addEventListener('change',()=>setMode(!reduced.matches));
  show(0,'—','Choose a device to see the command run.');
  setMode(automatic);
  function visibility() {
    if (!automatic) return;
    if (visible && !document.hidden) {index=0; advance();}
    else cancel();
  }
  document.addEventListener('visibilitychange',visibility);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility();}).observe(demo);
}
