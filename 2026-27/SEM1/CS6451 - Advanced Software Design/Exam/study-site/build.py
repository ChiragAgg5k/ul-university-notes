"""Generate the study guide from the adjacent coursework Markdown with Pandoc."""
from pathlib import Path
import hashlib
import html
import json
import shutil
import re
import subprocess
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent
out = root / 'public'
sources = root.parent
# Render the registry components at build time so lecture pages work without hydration.
bin_dir = root / 'node_modules/.bin'
subprocess.run([bin_dir/'tailwindcss', '-i', 'ui/theme.css', '-o', 'public/components.css', '--minify'], cwd=root, check=True)
ui = json.loads(subprocess.check_output([bin_dir/'tsx', 'ui/render.tsx'], cwd=root, text=True))
shutil.copyfile(root/'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', out/'geist.woff2')

font_dir = root/'node_modules/@fontsource-variable/jetbrains-mono'
for style in ('normal', 'italic'):
    shutil.copyfile(font_dir/'files'/f'jetbrains-mono-latin-wght-{style}.woff2', out/f'jetbrains-mono-{style}.woff2')
shutil.copyfile(font_dir/'LICENSE', out/'jetbrains-mono-license.txt')

subprocess.run([bin_dir/'esbuild', 'ui/trace-motion.js', '--bundle', '--minify',
                '--format=iife', '--global-name=traceMotion', '--outfile=public/trace-motion.js'], cwd=root, check=True)
(out/'motion-licenses.txt').write_text('\n'.join(
    (root/'node_modules'/package/'LICENSE.md').read_text()
    for package in ('motion', 'framer-motion', 'motion-dom', 'motion-utils')))

cytoscape = root/'node_modules/cytoscape'
shutil.copyfile(cytoscape/'dist/cytoscape.min.js', out/'cytoscape.min.js')
shutil.copyfile(cytoscape/'LICENSE', out/'cytoscape-license.txt')

prism = root/'node_modules/prismjs'
(out/'prism-js.min.js').write_text('window.Prism={manual:true};\n' + '\n'.join(
    (prism/'components'/f'prism-{name}.min.js').read_text() for name in ('core', 'clike', 'javascript')))
shutil.copyfile(prism/'LICENSE', out/'prism-license.txt')

def page(file, title, body):
    body = re.sub(r'(?<!<template>)<pre class="sourceCode (?:java|cpp|c)">.*?</pre>', with_pseudocode, body, flags=re.S)
    # Keep previously shared bookmarks working after generalising the project question.
    body = body.replace('<h3 id="your-paper-and-microservice-boundaries">',
                        '<span id="chen-and-microservice-boundaries"></span><h3 id="your-paper-and-microservice-boundaries">')
    (out / file).write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{html.escape(title)} · Software Design</title><link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48 64x64"><link rel="icon" href="favicon.svg" type="image/svg+xml" sizes="any"><link rel="apple-touch-icon" href="apple-touch-icon.png"><script src="study.js"></script><link rel="stylesheet" href="components.css"><link rel="stylesheet" href="style.css"></head><body><a class="skip" href="#main">Skip to content</a>{ui['header']}<main id="main">{body}</main><footer><span>Software Design · Autumn 2026 &nbsp; / &nbsp; Personal study guide · Original slides require UL sign-in.</span><span class="byline">Made by <a href="https://chiragaggarwal.tech/" target="_blank" rel="noopener">Chirag Aggarwal</a></span></footer></body></html>''')

def diagram(match):
    source = match[1].strip()
    key = hashlib.sha256(source.encode()).hexdigest()[:14]
    folder = root / 'diagram-sources'
    folder.mkdir(exist_ok=True)
    (folder / (key+'.mmd')).write_text(source)
    return '\n\nDIAGRAM'+key+'\n\n'

def diagram_figure(match):
    return render_diagram(match[1])

def render_diagram(key):
    src = f'fig/{key}.svg'
    view_box = ET.parse(out/src).getroot().attrib['viewBox']
    width, height = (round(float(value)) for value in view_box.split()[-2:])
    tall = ' tall' if height > 2 * width else ''
    return (f'<figure class="diagram{tall}"><img src="{src}" width="{width}" height="{height}" '
            f'alt="Worked diagram for the section above"><a href="{src}">Open full-size diagram ↗</a></figure>')

def md(s):
    s = re.sub(r'```mermaid\n(.*?)\n```', diagram, s, flags=re.S)
    s = re.sub(r' · \[PDF\]\(pdf/sd/CS6451-G-Command-CODE.pdf\)', '', s)
    output = subprocess.run(['pandoc','-f','gfm-raw_html','-t','html5','--wrap=none','--syntax-highlighting=pygments'],input=s,text=True,capture_output=True,check=True).stdout
    # Fragments render separately, so Pandoc's automatic line IDs would repeat on a page.
    output = re.sub(r' id="cb\d+(?:-\d+)?"', '', output)
    output = re.sub(r'<a href="#cb\d+-\d+" aria-hidden="true" tabindex="-1"></a>', '', output)
    output = re.sub(r'<p>DIAGRAM(\w+)</p>', diagram_figure, output)
    output = output.replace('<a href="https://learn.ul.ie/', '<a target="_blank" rel="noopener" href="https://learn.ul.ie/')
    return output.replace('<table>', '<div class="tablewrap"><table>').replace('</table>', '</table></div>')

def load_pseudocode():
    pairs = re.findall(r'^@@ (.+?)\n([\s\S]*?)(?=^@@ |\Z)', (root/'pseudocode.txt').read_text(), re.M)
    blocks = '\n\n'.join('```java\n'+body.strip()+'\n```' for _,body in pairs)
    rendered = md(blocks)
    snippets = re.findall(r'<pre class="sourceCode java">.*?</pre>', rendered, re.S)
    return dict(zip((key for key,_ in pairs), snippets, strict=True))

short_versions = load_pseudocode()

def with_pseudocode(match):
    full = match[0]
    source = html.unescape(re.sub('<[^>]+>', '', full))
    keys = [key for key in short_versions if not key.startswith('lab-') and key in source]
    if len(keys) != 1:
        raise ValueError(f'Expected one pseudocode match, got {keys} for {source[:220]}')
    return '<template>'+short_versions[keys[0]]+'</template>'+full

answer_art = root/'answer-art'
answer_figures = json.loads((answer_art/'figures.json').read_text())
figure_dir = out/'answer-fig'
figure_dir.mkdir(exist_ok=True)
for path in answer_art.glob('*.dot'):
    subprocess.run(['dot', '-Tsvg', '-Grankdir=TB', '-Gbgcolor=white', '-Gpad=0.15',
                    '-Nshape=box', '-Nstyle=rounded', '-Nfontname=Arial', '-Nfontsize=14',
                    '-Efontname=Arial', '-Efontsize=11', '-Earrowsize=0.75',
                    str(path), '-o', str(figure_dir/(path.stem+'.svg'))], check=True)
for path in answer_art.glob('*.svg'):
    shutil.copyfile(path, figure_dir/path.name)

cd_player = (root/'labs/cd-player.html').read_text()

remote = (root/'labs/remote.html').read_text()
books = json.loads((root/'books.json').read_text())
book_sections = {
    'A': {'polymorphism-with-and-without':'fowler'},
    'D1': {'mvc-intent-forces-and-structure':'posa1'},
    'D2': {'intent-and-applicability':'gof'},
    'D3': {'monolithic-construction-and-weak-packaging':'factories'},
    'E': {'creation-methods-versus-factory-methods-kerievsky':'kerievsky'},
    'G': {'intent-problem-and-participants-s48':'gof', 'replace-conditional-dispatcher-with-command-kerievsky':'kerievsky'},
    'H': {'state-s2022':'fowler', 'gof-classification-s2931':'gof'},
    'I': {'overview':'posa2'},
    'J': {'step-1-model-the-internal-behaviour-of-the-framework-s12':'posa2'},
    'K': {'pluggable-adapters-s1740':'bishop'},
    'L': {'dependency-management-and-solid':'martin'},
}

def insert_section(content, anchor, figure):
    marker = f'id="{anchor}"'
    before, after = content.split(marker, 1)
    return before + marker + after.replace('</summary>', '</summary>' + figure, 1)

def answer_visuals(key, interactive=True):
    if interactive and key == 'H2':
        return render_diagram('6cf5daf90ed89a')
    if interactive and key == 'G2':
        return cd_player
    if key == 'J1':
        return (answer_art/'interceptor-build.html').read_text() + '<script defer src="interceptor-build.js"></script>'
    figures = []
    for entry in answer_figures.get(key, []):
        src, caption = entry['src'], html.escape(entry['caption'], quote=True)
        view_box = ET.parse(out/src).getroot().attrib['viewBox'].split()
        width,height = (round(float(v)) for v in view_box[-2:])
        figures.append(f'<figure class="diagram answer-figure"><img src="{src}" width="{width}" height="{height}" '
                       f'alt="{caption}" loading="lazy"><figcaption>{caption}</figcaption>'
                       f'<a href="{src}">Open full-size diagram ↗</a></figure>')
    return ''.join(figures) + (remote if interactive and key == 'G1' else '')

def practice_card(prompt, answer, label):
    reveal = (f'<details class="practice-answer"><summary>{label}</summary>'
              f'<div class="answer-body">{answer}</div></details>')
    return ui['question'].replace('__PROMPT__', prompt).replace('__ANSWER__', reveal)

def lecture_notes(source, code):
    source = re.sub(r'^([*][*]Answer[.][*][*])[ \t]+(?=\S)', r'\1\n\n', source, flags=re.M)
    rendered = md(source)
    pattern = (r'<p><strong>Q(\d+)\.</strong> (.*?)</p>\s*'
               r'<p><strong>Answer\.</strong></p>\s*(.*?)(?=<p><strong>Q\d+\.</strong>|<h[23] |\Z)')

    def make_card(match):
        number, question, answer = match.groups()
        prompt = f'<span class="question-number">Question {number}</span><p>{question}</p>'
        return practice_card(prompt, answer_visuals(code+number) + answer, 'Answer')

    return re.sub(pattern, make_card, rendered, flags=re.S)

def read_page(file,title,section,content,lead=''):
    entries=re.findall(r'<h3 id="([^"]+)">(.*?)</h3>',content,re.S)
    toc=''.join(f'<a href="#{key}">{text}</a>' for key,text in entries)
    badge = ui['badge'].replace('__LABEL__', html.escape(section))
    if section.startswith('Lecture '):
        badge = ui['back'] + f'<div class="lecture-letter">{html.escape(section)}</div>'
    page(file,title,f'<div class="title">{badge}<h1>{html.escape(title)}</h1>{lead}</div><div class="layout"><article>{content}</article><aside><small>On this page</small>{toc}</aside></div>')

def card(href,category,title):
    template = ui['lecture'+category.split()[-1]] if category.startswith('Lecture ') else ui['card']
    return template.replace('__HREF__', href).replace('__CATEGORY__', html.escape(category)).replace('__TITLE__', html.escape(title))

pattern_illustrations = {
    'G': ('command', 'A switch invokes a command object, which calls light.on() on its lamp.',
          'The button holds the command. The command knows which lamp to turn on.'),
    'I': ('interceptor', 'The framework calls the dispatcher, which invokes the registered interceptor and returns control to the framework.',
          'The application registers a hook before the request arrives. At the interception point, the dispatcher passes the event context to the hook.'),
    'K': ('adapter', 'The client calls readCelsius(). The adapter calls readFahrenheit() on the legacy sensor.',
          'The adapter implements the interface the client expects. It converts the sensor reading of 68 °F to 20 °C before returning it.'),
}

examples = json.loads((root/'labs/examples.json').read_text())

def lab_panel(code):
    title, summary, change, *participants = examples[code]
    source = html.escape((root/'labs'/f'{code}.js').read_text())
    scripts = '<script defer src="cytoscape.min.js"></script><script defer src="lecture-graph.js"></script>'
    board = f'<div class="lecture-graph" data-lecture="{code}" role="img" aria-label="{html.escape(title)}"></div>'
    if code in ('I', 'J', 'L', 'M'):
        scripts += '<script defer src="trace-motion.js"></script>'
    if code in ('I', 'J', 'M'):
        board = (f'<div class="motion-stage">{board}<span class="motion-packet" aria-hidden="true" hidden></span></div>'
                 '<dl class="motion-memory"></dl>')
    if code == 'L':
        board += (root/'labs/metrics-plot.html').read_text()
    if code == 'I':
        board = board.replace('class="lecture-graph"', 'class="lecture-graph hook-graph"') + '<div class="hook-detail"></div>'
        scripts += '<script defer src="hook-graph.js"></script>'
    else:
        board += '<dl class="trace-values">' + ''.join(
            f'<div><dt>{html.escape(name)}</dt><dd><output>—</output></dd></div>' for name in participants) + '</dl>'
        if code == 'A':
            board += '<div class="drawing"><small>Drawing output</small><div class="marks"></div></div>'
    return (f'<section class="lab"><h3 id="worked-example">{title}</h3><p>{summary}</p>'
            f'{board}'
            '<div class="trace-counter"></div>' 
            f'<p class="trace-caption" aria-live="polite"></p>{ui["controls"]}'
            f'<details class="code-editor"><summary>Edit and run JavaScript</summary><p>{change}</p>'
            f'<template>{short_versions["lab-"+code]}</template>'
            '<div class="snippet"><pre class="snippet-colors" aria-hidden="true" hidden></pre>'
            f'<textarea aria-label="JavaScript example" spellcheck="false">{source}</textarea></div>'
            f'{ui["run"]}</details></section><script defer src="prism-js.min.js"></script>{scripts}<script defer src="lab.js"></script>')

def compact_notes(rendered):
    sections = re.split(r'(?=<h3 id=")', rendered)
    result = []
    for section in sections[1:]:
        heading, body = section.split('</h3>', 1)
        if 'id="check-yourself"' in heading:
            result.append(heading+'</h3>'+body)
        else:
            result.append('<details class="reading-section"><summary>'+heading+'</h3></summary>'+body+'</details>')
    # Preserve the original lecture introduction as a selectable reading section.
    intro = '<details class="reading-section"><summary><h3 id="overview">Lecture overview</h3></summary>'+sections[0]+'</details>'
    return '<h2>Lecture notes</h2>'+intro+''.join(result)

lectures = re.split(r'^## (\w+) · (.+)\n', (sources/'LECTURES.md').read_text(),flags=re.M)[1:]
cards=''
for code,title,body in zip(lectures[::3],lectures[1::3],lectures[2::3]):
    if code == 'M':
        body += '\n'+(root/'recap-examples.md').read_text()
    file='lecture-'+code.lower()+'.html'
    cards+=card(file,'Lecture '+code,title)
    link,rest=body.split('\n',1)
    link=link.replace('[Slides]','[Open original lecture on Brightspace ↗]')
    content = lab_panel(code) + compact_notes(lecture_notes(rest, code))
    for anchor, key in book_sections.get(code, {}).items():
        name, authors, cue, url, access = map(html.escape, books[key])
        book_link = f'href="{url}" target="_blank" rel="noopener"'
        search = ('<a target="_blank" rel="noopener" href="https://uol.primo.exlibrisgroup.com/nde/search?'
                  'vid=353UOL_INST:353UOL_NDE1&amp;tab=TAB1&amp;query=9780596527730&amp;displayField=all&amp;lang=en">'
                  'Search UL Library ↗</a>' if key == 'bishop' else '')
        content = insert_section(content, anchor,
            f'<figure class="book-source"><a {book_link}><img loading="lazy" src="books/{key}.jpg" alt="Open {name} ↗"></a>'
            f'<figcaption><b><a {book_link}>{name} ↗</a></b><span>{authors}</span>{cue}'
            f'<small>{access} {search}</small></figcaption></figure>')
    if code == 'G':
        content = insert_section(content, 'the-cd-player-a-reusable-button-s17', cd_player)
        content = insert_section(content, 'the-remote-with-two-columns-of-onoff-and-undo-code-p48', remote)
        content += '<script defer src="cd-player.js"></script><script defer src="remote.js"></script>'
    if code == 'H':
        content = insert_section(content, 'composite-s1014', (root/'labs/composite.html').read_text())
        content += '<script defer src="composite.js"></script>'
    if code in pattern_illustrations:
        filename, description, caption = pattern_illustrations[code]
        src = f'illustrations/{filename}.png?v=sequence'
        height = 370 if filename == 'command' else 550
        figure = (f'<figure class="pattern-illustration"><a href="{src}" aria-label="Open full-size {filename} sequence diagram">'
                  f'<img src="{src}" width="1200" height="{height}" alt="{description}"></a>'
                  f'<figcaption>{caption}</figcaption></figure>')
        content = content.replace('<h2>Lecture notes</h2>', figure + '<h2>Lecture notes</h2>', 1)
    lead = md(link)
    if 'href="https://learn.ul.ie/' not in lead or '<p>href=' in lead:
        raise ValueError(f'Missing Brightspace link in {file}')
    read_page(file,title,'Lecture '+code,content,lead)
revision=(sources/'REVISION.md').read_text()
sheet,practice=revision.split('## Cheat sheet\n')[1].split('## Practice\n')
read_page('revision.html','Revision sheet','Quick reference',md(sheet),ui['print'])
syllabus=(sources/'SYLLABUS.md').read_text().split('## Syllabus\n')[1].split('## Not examined')[0]
topic_html=md(syllabus)
topic_html=re.sub(r'<li>I can (.*?)</li>',r'<li><label><input type="checkbox"> I can \1</label></li>',topic_html)
read_page('topics.html','Revision priorities','Topic checklist',topic_html,'<p>Start with the question about the paper you chose for your module project. Lecture M also flags Interceptor as likely. Tick a skill when you can demonstrate it on paper from memory.</p>')
for file,title,paper in [('mock-a.html','Mock exam A',practice.split('### Past paper drill')[0]),('mock-b.html','Mock exam B',(root/'mock-b.md').read_text())]:
    content=''
    for question in re.split(r'(?=^### Q\d)',paper,flags=re.M)[1:]:
        prompt,answer=question.split('**Marking points**')
        key = file.removesuffix('.html') + re.match(r'^### Q(\d+)', prompt)[1]
        content+=practice_card(md(prompt), answer_visuals(key) + md(answer), 'Marking guide')
    read_page(file,title,'Practice paper',content,'<p>Allow two hours. Answer Q1 (12 marks) and any two of Q2–Q5 (14 each). Work on paper, then open the marking guide for each question you attempted.</p>')

page('index.html','Exam preparation',ui['hero']+ui['separator']+'<h2 id="lectures">'+ui['libraryIcon']+'Lecture library</h2><div class="grid">'+cards+'</div><h2>Revision desk</h2><div class="grid">'+card('revision.html','Reference','Printable revision sheet')+card('topics.html','Self-assessment','Important topics and checklist')+card('lecture-m.html','Lecture M','Final exam guidance')+'</div><h2 id="mocks">Mock exams</h2><div class="grid">'+card('mock-a.html','Paper A · 2 hours','Patterns, architecture and metrics')+card('mock-b.html','Paper B · 2 hours','Contracts, callbacks and design change')+'</div>')

# These IDs are the authenticated Brightspace course contents, grouped by teaching week.
course = 'https://learn.ul.ie/d2l/le/content/91675/viewContent/'
supplements = {
    'a': [(1401836,'Applying Design by Contract'),(1401837,'Fowler’s refactoring example')],
    'b': [(1401838,'Use case description template')],
    'd1': [(1430726,'System design tutorial questions')],
    'd2': [(1401847,'Observer reading'),(1430728,'Weather observer tutorial')],
    'd3': [(1410058,'Software factories reading')],
    'e': [(1401854,'Pizza factory tutorial'),(1401858,'Replace Constructors with Creation Methods')],
    'g': [(1430740,'CD player tutorial'),(1401856,'Refactor a conditional dispatcher with Command')],
}
def resource_links(items):
    return '<ul>'+''.join(f'<li><a target="_blank" rel="noopener" href="{course}{item}/View">{title} ↗</a></li>' for item,title in items)+'</ul>'
for code,items in supplements.items():
    path=out/f'lecture-{code}.html'
    path.write_text(path.read_text().replace('</article>', '<h2>Related course materials</h2>'+resource_links(items)+'</article>'))
drill=practice.split('### Past paper drill')[1]
for filename,item in [('FinalCS5721AY2324.pdf',1401830),('FinalCS5721Sem1AY2223.pdf',1401825),('CS5721-Midterm-Sem1AY2425-HANDOUT.pdf',1401831)]:
    drill=drill.replace('pdf/sd/'+filename,f'{course}{item}/View')
drill=drill[drill.index('| Paper'):]
def past_answers(table):
    diagrams = {
        'BookingMVC': ('answer-fig/booking-mvc.svg','The controller delegates the booking decision to the model. The client displays the result returned as JSON.'),
        'AgateUse': ('answer-fig/agate-use.svg','Agate use cases grouped by actor.'),
        'AgateClass': ('answer-fig/agate-class.svg','Agate entities, responsibilities and association multiplicities.'),
        'AgateSequence': ('fig/73da1e9de160e2.svg','The manager selects a campaign and the campaign creates the new advert.'),
        'OrderState': ('answer-fig/order-state.svg','Order lifecycle from unpaid to delivered or cancelled.'),
    }
    for key,(src,caption) in diagrams.items():
        answer_figures[key] = [dict(src=src, caption=caption)]
    programs = re.findall(r'^```(?:java|cpp|c)\n.*?^```', (sources/'LECTURES.md').read_text(), re.M|re.S)
    papers = {}
    sections = []
    programs.append('```java\n'+(root/'labs/advert.java').read_text()+'```')
    programs.append('```java\n'+(root/'labs/maze-firewall.java').read_text()+'```')
    programs.append('```java\n'+(root/'labs/loan-factory.java').read_text()+'```')
    for paper in re.split(r'^## ',(root/'past-answers.md').read_text(),flags=re.M)[1:]:
        title, *questions = re.split(r'^### ',paper,flags=re.M)
        title = title.strip()
        slug = title.lower().replace(' ','-').replace('/','-')
        papers[title] = slug
        sections.append(f'<h3 id="{slug}">{title}</h3>')
        for item in questions:
            heading, text = item.split('\n',1)
            label, figure, program = (heading.split('|') + ['', ''])[:3]
            number = label.split()[0]
            answer = md(text)
            if program:
                example, = [s for s in programs if program in s]
                answer += '<div class="past-code">'+md(example)+'</div>'
            if figure:
                answer += answer_visuals(figure, interactive=False)
            sections.append(f'<details id="{slug}-q{number}" class="past-answer practice-answer">'
                            f'<summary>Q{html.escape(label)}</summary><div class="answer-body">{answer}</div></details>')
    rows = []
    for row in table.splitlines():
        if row.startswith('| ['):
            _, paper, question, topic, lecture, _ = row.split('|')
            title = paper.split('[')[1].split(']')[0]
            number = re.match(r'[0-9]+[a-z]?',question.strip())[0]
            target = f'{papers[title]}-q{number}'
            if not any(f'id="{target}"' in section for section in sections):
                target += "a"
            assert any(f'id="{target}"' in section for section in sections), target
            question = f'[{question.strip()}](#{target})'
            row = '|'.join(['',paper,question,topic,lecture,''])
        rows.append(row.replace('| Q |','| Answers |'))
    return md('### Questions by paper\n\n'+'\n'.join(rows)) + ''.join(sections)

read_page('past-papers.html','Past-paper questions','Brightspace papers',past_answers(drill),
          '<p>Select a question number to reveal its model answer. Paper titles open the originals on Brightspace. These are study answers, not official marking schemes.</p>')
path=out/'index.html'
path.write_text(path.read_text().replace('</div></main>',card('past-papers.html','Exam archive','Past papers by question and topic')+'</div></main>'))
