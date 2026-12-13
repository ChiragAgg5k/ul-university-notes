const buildFigure = document.querySelector('.interceptor-build');
if (buildFigure) {
  const steps = [
    ['Model the framework', 'Trace one outgoing request through the client ORB: idle, marshal the arguments, then transport the bytes.'],
    ['Identify interception points', 'Mark the transition before marshalling. This is where a service can inspect the original request.'],
    ['Specify the context', 'Choose what the callback may see or change. This hook receives the unmarshalled request.'],
    ['Specify the interceptor', 'Define the callback interface. Every service at this point must accept the same context type.'],
    ['Specify the dispatcher', 'Give the dispatcher a list of interceptors and operations to register, remove and invoke them.'],
    ['Wire the framework callbacks', 'At the marked transition, the ORB creates the context and calls the dispatcher. It invokes the registered callbacks before marshalling continues.'],
    ['Implement concrete interceptors', 'The application creates and registers a logger. It implements the callback by reading the request from the context.']
  ];
  const prev = buildFigure.querySelector('.build-prev'), next = buildFigure.querySelector('.build-next'), play = buildFigure.querySelector('.build-play');
  let cursor = 0, timer;
  function stop() {
    clearInterval(timer); timer = undefined;
    play.textContent = 'Play'; play.setAttribute('aria-pressed','false');
  }
  function show() {
    buildFigure.querySelectorAll('[data-stage]').forEach((group,i)=>{
      group.classList.toggle('revealed',i<=cursor);
      group.classList.toggle('current',i===cursor);
    });
    const [title, description] = steps[cursor];
    const heading = document.createElement('strong');
    heading.textContent = (cursor+1)+' / 7 · '+title;
    buildFigure.querySelector('figcaption').replaceChildren(heading,description);
    prev.disabled = cursor===0; next.disabled = cursor===6;
    if (next.disabled) stop();
  }
  prev.onclick = ()=>{stop();cursor--;show();};
  next.onclick = ()=>{stop();cursor++;show();};
  play.onclick = ()=>{
    if(timer){stop();return;}
    if(cursor===6){cursor=0;show();}
    play.textContent='Pause';play.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{cursor++;show();},4200);
  };
  buildFigure.closest('details').addEventListener('toggle',event=>{if(!event.target.open)stop();});
  show();
}
