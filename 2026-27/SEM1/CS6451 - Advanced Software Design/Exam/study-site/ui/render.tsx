import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { ArrowRight, BookOpen, CalendarDays, Clock3, Layers, MapPin, Moon, Printer } from "lucide-react"
import { ArrowLeft, Shapes, ListChecks, Workflow, Network, Radio, Factory, Hammer, Layers2, Terminal, GitBranch, ListFilter, Route, Plug, Ruler, Boxes } from "lucide-react"
import { Button } from "./button"
import { Card, CardHeader, CardTitle, CardContent } from "./card"
import { Badge } from "./badge"
import { Separator } from "./separator"

const sections = [
  ["Lectures", "index.html#lectures"], ["Revision sheet", "revision.html"],
  ["Priorities", "topics.html"], ["Mock exams", "index.html#mocks"],
]
const parts = {
  header: <header><div className="bar"><a className="brand" href="index.html"><Layers size={19}/>Software Design</a>
    <nav aria-label="Study sections">{sections.map(([title,href])=><Button asChild key={href} variant="ghost" size="sm"><a href={href}>{title}</a></Button>)}</nav>
    <Button className="theme-toggle" variant="outline" size="sm" aria-pressed="false" aria-label="Dark mode"><Moon/> <span>Dark mode</span></Button></div></header>,
  hero: <section className="hero"><div><h1>Software Design</h1>
    <p>Lecture notes, worked diagrams and practice papers for the final exam.</p>
    <div className="actions"><Button asChild><a href="lecture-i.html">Study Interceptor <ArrowRight/></a></Button>
    <Button variant="outline" asChild><a href="revision.html">Revision sheet</a></Button></div></div>
    <Card className="exam-card"><CardHeader><CardTitle>Final exam</CardTitle></CardHeader><CardContent>
    <div><CalendarDays/>Tuesday 15 December 2026</div><div><MapPin/>PE Building · PG053</div>
    <div><Clock3/>09:00–11:00</div><Separator/><p>40 marks · Q1 and two of Q2–Q5</p></CardContent></Card></section>,
  card: <a className="library-link" href="__HREF__"><Card className="library-card"><CardHeader>
    <div className="card-meta"><Badge variant="secondary">__CATEGORY__</Badge><ArrowRight size={16}/></div>
    <CardTitle>__TITLE__</CardTitle></CardHeader></Card></a>,
  ...Object.fromEntries(Object.entries({ A: Shapes, B: ListChecks, C: Workflow, D1: Network,
    D2: Radio, D3: Factory, E: Hammer, F: Layers2, G: Terminal, H: GitBranch,
    I: ListFilter, J: Route, K: Plug, L: Ruler, M: Boxes }).map(([code, Icon]) =>
    ["lecture"+code, <a className="library-link" href="__HREF__"><Card className="library-card"><CardHeader>
      <div className="card-meta"><span className="lecture-topic"><Icon size={28} strokeWidth={1.5} aria-hidden="true"/>Lecture {code}</span><ArrowRight size={16} aria-hidden="true"/></div>
      <CardTitle>__TITLE__</CardTitle></CardHeader></Card></a>])),
  back: <Button asChild size="sm" variant="ghost"><a className="lecture-back" href="index.html#lectures"><ArrowLeft/>Back to lecture library</a></Button>,
  badge: <Badge variant="secondary">__LABEL__</Badge>,
  question: <Card className="practice-card"><CardContent className="practice-prompt">__PROMPT__</CardContent>__ANSWER__</Card>,
  controls: <div className="lab-controls"><Button type="button" className="prev-step" size="sm" variant="outline">← Previous</Button>
    <Button type="button" className="next-step" size="sm">Next step →</Button><Button className="play-steps" type="button" size="sm" variant="ghost" aria-pressed="false">Play</Button></div>,
  run: <div className="lab-controls"><Button className="run-example" type="button" size="sm">Run example</Button>
    <Button className="reset-example" type="button" size="sm" variant="outline">Reset code</Button></div>,
  print: <Button variant="outline" id="print-sheet"><Printer/>Print revision sheet</Button>,
  separator: <Separator/>,
  libraryIcon: <BookOpen size={22} aria-hidden="true"/>,
}
console.log(JSON.stringify(Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,renderToStaticMarkup(v)]))))
