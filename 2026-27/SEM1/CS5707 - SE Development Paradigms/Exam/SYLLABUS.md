# Dev Paradigms syllabus

## The exam

| | |
| --- | --- |
| When | Wed 9 Dec, 16:00, Schuman SG15/16/17 |
| Weight | 50% of the module |
| Format | **25 multiple-choice questions** covering topics addressed in lectures (overview slides p.11) |
| Strategy | Broad, not deep: every lecture gets questions. MCQ rewards recognising the right term, the difference between close options and what a code snippet returns; you do not write long answers |

Priority: **★★★** worked answers (trace, write, choose), do first · **★★** compare and explain · **★** definitions and lists, skim last.

## Syllabus

Tick a lecture only when you can do every "I can" line without notes.

### L1 · Overview and paradigms ★

*What gets asked:* definition of paradigm, the three kinds (process, technique, language model) with examples, and formal methods as all three at once (objectives p.5: "describe categories of methods", "compare and contrast paradigms"; exam is about 25 short questions, p.11).

- I can define a paradigm (concepts, theories, methods, postulates, standards; Greek for "pattern")
- I can name the three kinds of software paradigm with examples: process, technique, language model
- I can explain why formal methods are all three at once

### L2 · Software process ★★★

*What gets asked:* describe and compare waterfall, V-model (pairs), spiral (quadrants, "meta"), Scrum, R-Scrum, DevOps and open source, then choose one for a given product (objective 5 p.5 "tailor methods to the system"; "Which process?" p.10–22, MRI answer R-Scrum).

- I can draw and describe waterfall (eight phases, feedback one step back) and the lifecycle ring
- I can draw the V-model and pair each design phase with its test phase
- I can describe the spiral's four quadrants and why it is risk-driven and a "meta" model
- I can describe Scrum (backlog, sprint, stand-up, review) and what R-Scrum adds (quality gates, hardening sprint, QA check point, non-conformance reports)
- I can describe the DevOps loop and the open source "itch" cycle
- I can choose a process for a scenario and justify it (MRI scanner: R-Scrum)

### L3 · Configuration management ★★★

*What gets asked:* define CM and configuration (five parts), compare file, commit and change-set versioning (Config 4 example), branching and merging, distributed workflow, the Git commands and caveats (learning objectives p.2: define configuration, understand CM, apply CM with Git).

- I can define CM and list the five parts of a configuration
- I can compare file, commit and change-set versioning using the Config 4 example
- I can explain branching and merging, and why change sets are applied in order
- I can compare centralised (SVN) and distributed (Git) version control
- I can order the Git workflow: clone, edit, add, commit, pull, resolve, push

### L4 · Formal methods (Z) ★★★

*What gets asked:* read and write Z schemas (axiomatic definitions, state schema invariants, Δ, ?, ', pre and post-conditions), the two elevator state machines and the timing diagram, and "What's missing?" (objective 3 p.5: "critique formal development methods"; Z example p.11–13).

- I can explain where specification sits in the process and why "what, not how"
- I can list the elevator constraints and spot the vague ones
- I can read a Z state schema: declarations, invariants
- I can read and write an operation schema: Δ / Ξ, `?` inputs, `!` outputs, `'` after-state, pre- and postconditions
- I can check whether a given state or operation obeys the schema
- I can critique formal methods ("What's missing?": the real world the spec didn't model)

### L5 · Functional programming (Haskell) ★★★

*What gets asked:* the five features, each with its Haskell vs C/Python contrast: referential transparency (why `x = incr 1 x` fails), tail recursion (trace `fibtr`, naive vs tail), lazy evaluation (`zip [1..]`), type inference (`incr "foo" 10` in three languages), and `map`/`foldr`/`foldl` (features p.4, traces p.16, folds p.28).

- I can explain the five features with a Haskell vs C/Python contrast each
- I can explain referential transparency (why `x = incr 1 x` fails)
- I can trace naive and tail-recursive `fib`/`fibtr`
- I can explain lazy evaluation (`zip [1..]`) and type inference
- I can evaluate `map`, `foldr` and `foldl` by hand

### L6 · Logic programming (Prolog) ★★★

*What gets asked:* facts, rules and queries (syntax, "if"/"or"/"and", constants vs variables), how a query is proved (unification, backtracking, "not clairvoyant"), writing small rules, tracing tail-recursive `fibtr`, and the expert-system rule format (features p.3, p.7, Fibonacci p.8–10, rules p.11). Prolog: Colmerauer and Roussel, 1970s; Japan's Fifth Generation project, 1980s.

- I can read facts, rules and queries; tell variables from constants
- I can explain how a query is proved: unification and backtracking
- I can write a small rule from an English description
- I can trace tail-recursive `fibtr` in Prolog

### L7 · Object-oriented programming ★★

*What gets asked:* the four features (abstraction, inheritance, polymorphism, encapsulation) explained with the `Impact` hierarchy, computing `impact()` values, Parnas and information hiding, and the Haskell vs Java comparison (features p.7, examples p.8–11, comparison p.13). Simula (1961) introduced classes vs objects and inheritance.

- I can explain abstraction, inheritance, polymorphism and encapsulation with the `Impact` hierarchy
- I can compute `impact()` values for given objects
- I can explain Parnas information hiding
- I can compare the Haskell and Java versions of the same program

### L8 · DevOps ★★

*What gets asked:* the definition, Humble's maxim, the five process components (TDD, BDD, CI, CD, monitoring) with their XP origins, a tool for each, and "old concepts, new tools" (definition p.3, components p.4, tools p.5, summary p.7). The pipeline diagram is in L2.

- I can define DevOps and give Humble's maxim
- I can list the five components (TDD, BDD, CI, CD, monitoring), their XP origins and a tool for each
- I can explain "old concepts, new tools"

### L9 · Generative AI ★★

*What gets asked:* risks of GenAI in software engineering, each with evidence (Becker 2025, SPACE productivity paradox, CGO pass@1, Lovable security, Goldman ROI, Karpathy), vibe vs agentic coding, and the lecturer's own observations (research p.20–28, observations p.35 and p.49).

- I can list the risks of GenAI in SE, each with its evidence (productivity paradox, security flaws in generated apps, pass@1 accuracy, ROI)
- I can contrast vibe coding and agentic coding
- I can give the lecturer's own observations from his trials

## Not examined

Module admin and assessment details, the software install tutorial, language and tool history, news anecdotes beyond one line each.
