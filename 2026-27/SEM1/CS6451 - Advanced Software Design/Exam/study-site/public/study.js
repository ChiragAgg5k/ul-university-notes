const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'software-design:theme';
let preference;
try { preference = localStorage.getItem(themeKey); } catch {}

function applyTheme() {
  const dark = preference === 'dark' || (preference !== 'light' && systemTheme.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', String(dark));
}

applyTheme();
systemTheme.addEventListener('change', applyTheme);
window.addEventListener('storage', event => {
  if (event.key === themeKey || event.key === null) {
    preference = event.newValue;
    applyTheme();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(themeKey, preference); } catch {}
    applyTheme();
  });

  document.querySelectorAll('label input[type=checkbox]').forEach(box => {
    const key = 'software-design:' + box.parentElement.textContent.trim();
    try { box.checked = localStorage.getItem(key) === 'yes'; } catch {}
    box.addEventListener('change', () => {
      try { localStorage.setItem(key, box.checked ? 'yes' : 'no'); } catch {}
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('print-sheet')?.addEventListener('click', () => window.print());
});

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.querySelector('.layout aside');
  if (!sidebar) return;
  const sections = [...sidebar.querySelectorAll('a[href^="#"]')].map(link => ({
    link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  })).filter(item => item.heading);
  if (!sections.length) return;
  let active;
  let scheduled = false;
  function updateSection() {
    scheduled = false;
    const visible = sections.filter(item => item.heading.getClientRects().length);
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? visible.at(-1) :
      visible.findLast(item => item.heading.getBoundingClientRect().top <= 48) || visible[0];
    if (active === current) return;
    active?.link.removeAttribute('aria-current');
    active = current;
    if (!active) return;
    active.link.setAttribute('aria-current','location');
    const bounds = sidebar.getBoundingClientRect();
    const rect = active.link.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      sidebar.scrollTop += rect.top - bounds.top - bounds.height / 2;
    }
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(updateSection);
    scheduled = true;
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  document.addEventListener('toggle', schedule, true);
  new ResizeObserver(schedule).observe(document.querySelector('article'));
  schedule();
});

document.addEventListener('DOMContentLoaded', () => {
  const commands = {
    java: 'Main.java · java Main.java (JDK 17+)',
    cpp: 'Main.cpp · c++ -std=c++17 Main.cpp && ./a.out',
    c: 'Main.c · cc Main.c && ./a.out',
    javascript: 'JavaScript · node example.js'
  };
  let programCount = 0;
  for (const block of document.querySelectorAll('pre.sourceCode, .lab .snippet')) {
    const editor = block.querySelector('textarea');
    const lang = editor ? 'javascript' : [...block.classList].find(name => commands[name]);
    if (!lang) continue;
    const template = block.previousElementSibling;
    if (!(template instanceof HTMLTemplateElement)) continue;
    const brief = template.content.firstElementChild;
    const panel = document.createElement('div');
    const id = 'program-' + ++programCount;
    panel.className = 'program';
    panel.innerHTML = `
      <div class="program-tools">
        <div role="tablist" aria-label="Code version">
          <button type="button" role="tab">Pseudocode</button>
          <button type="button" role="tab">Full snippet</button>
        </div>
        <button class="copy-source" type="button">Copy snippet</button>
      </div>
      <div class="program-caption"></div>
      <div class="program-body" role="tabpanel"><div class="numbers" aria-hidden="true"></div></div>`;
    template.replaceWith(panel);
    const body = panel.querySelector('.program-body');
    body.id = id;
    body.append(brief, block);
    const button = panel.querySelector('.copy-source');
    const tabs = [...panel.querySelectorAll('[role=tab]')];
    const gutter = panel.querySelector('.numbers');
    const controls = panel.closest('.code-editor')?.querySelector('.lab-controls');
    let reset, target;
    const source = () => target === editor ? editor.value : target.querySelector('code').textContent;
    function sync() {
      gutter.scrollTop = target.scrollTop;
    }
    function numberLines() {
      const n = source().split('\n').length;
      gutter.textContent = Array.from({length:n}, (_,i) => i+1).join('\n');
      sync();
    }
    function select(index) {
      tabs.forEach((tab,i) => {
        tab.tabIndex = i === index ? 0 : -1;
        tab.setAttribute('aria-selected', String(i === index));
      });
      body.setAttribute('aria-labelledby',tabs[index].id);
      brief.hidden = index === 1;
      block.hidden = index === 0;
      if (controls) controls.hidden = block.hidden;
      target = index ? (editor || block) : brief;
      body.tabIndex = target === editor ? -1 : 0;
      panel.querySelector('.program-caption').textContent = index ? commands[lang] :
        editor ? 'Java-style outline of the original example' : 'Java-style outline · for reading';
      button.textContent = 'Copy snippet';
      numberLines();
    }
    tabs.forEach((tab,i) => {
      tab.id = id+'-tab-'+i;
      tab.setAttribute('aria-controls',id);
      tab.onclick = () => select(i);
      tab.onkeydown = event => {
        const next = {ArrowLeft:1-i, ArrowRight:1-i, Home:0, End:1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        tabs[next].focus();
        select(next);
      };
    });
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(source());
        button.textContent = 'Copied ✓';
      } catch {
        if (target === editor) editor.select();
        else window.getSelection().selectAllChildren(target.querySelector('code'));
        button.textContent = document.execCommand('copy') ? 'Copied ✓' : 'Select & copy';
      }
      clearTimeout(reset);
      reset = setTimeout(() => button.textContent = 'Copy snippet', 1800);
    };
    brief.addEventListener('scroll',sync,{passive:true});
    (editor || block).addEventListener('scroll',sync,{passive:true});
    if (editor) {
      editor.wrap = 'off';
      editor.addEventListener('input',numberLines);
      panel.closest('.lab').querySelector('.reset-example').addEventListener('click',numberLines);
    }
    select(editor || panel.closest('.past-code') ? 1 : 0);
  }
});

function revealPastAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (!answer?.matches('.past-answer')) return;
  answer.open = true;
  answer.scrollIntoView();
}
window.addEventListener('hashchange', revealPastAnswer);
document.addEventListener('DOMContentLoaded', revealPastAnswer);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) revealPastAnswer();
});
