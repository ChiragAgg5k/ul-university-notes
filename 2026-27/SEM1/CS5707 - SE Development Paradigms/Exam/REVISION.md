# Dev Paradigms

Exam Wed 9 Dec, 16:00 · 50% · 25 multiple-choice questions ([Assessment slide](pdf/dp/overview-lecture-slides-notes.pdf#page=11)). Start with the mock paper below: the lecturer said the final will be exactly like it.
The practice questions further down are for understanding; answer each in 2–4 lines, using the slides' own words. "(not in slides)" marks anything added.

## ★ Mock MCQ paper (super important)

> **Do this first, and more than once.** The lecturer said the final exam will be exactly like this paper, possibly with the same questions.

The lecturer put this draft paper on screen in class on 9 Nov and said the final exam will be exactly like it: 25 multiple-choice questions, 1 point each. The photos cover Q1–Q20 only; Q21–Q25 (probably DevOps and generative AI) are missing.

On the page, click an option for each question, then press **Submit** at the bottom to see your score and the answers to the ones you missed. **Sure** means the notes back the answer directly. **Likely** means it is the best reading but the wording leaves room.

### M1 · Software paradigm

A "software paradigm" is:

- A. a pattern or model for software development
- B. a style of programming, such as functional or logic
- C. supported by a programming language, such as Haskell for functional programming
- D. all of the above.

**Answer.** **D**, sure. In this module a paradigm is a pattern for developing software: a process, a technique, or the conceptual model behind a language. A, B and C each describe one of those. ([L1 p.18](pdf/dp/overview-lecture-slides-notes.pdf#page=18))

### M2 · Medical device process

Which process model is **not** appropriate for medical device software?

- A. V-model
- B. Waterfall
- C. Scrum
- D. Spiral
- E. any model can be adapted to medical device development.

**Answer.** **E**, likely. The MRI scanner example shows that even Scrum works in a regulated setting once quality-assurance checks are added (R-Scrum). Waterfall and V-model are the traditional fit, and Spiral is risk-driven, so none of them is ruled out.

### M3 · Configuration management

Which artifact should **not** be under configuration management?

- A. program source code
- B. product requirements
- C. design documents
- D. server logs.

**Answer.** **D**, sure. Configuration management tracks what you build and change: requirements, designs and code, so a feature can be traced to its requirement. Server logs are output the running system produces, not part of the product.

### M4 · File versioning

File versioning…

- A. keeps track of versions of individual files (that might comprise a configuration)
- B. keeps track of changes made to individual files, which together comprise a version of a configuration
- C. keeps track of versions of a configuration and the specific version of each file
- D. assigns a unique identifier to a configuration
- E. all of the above.

**Answer.** **A**, sure. RCS and SCCS version each file on its own; the configuration (which file versions belong together) is kept elsewhere by hand. C and D describe commit versioning, and B describes change sets.

### M5 · Commit versioning

Commit versioning…

- A. keeps track of versions of individual files that comprise a configuration
- B. keeps track of versions of a configuration
- C. assigns a unique identifier to a version of a configuration
- D. all of the above.

**Answer.** **D**, sure. Commit versioning builds on file versioning: it still versions the files, but it also records the configuration (the commit) and gives each commit a unique number.

### M6 · Change set versioning

Change set versioning…

- A. keeps track of changes made to each file of a configuration
- B. records the specific changes applied to versions of files in a given version of a configuration, to obtain a new version of a configuration
- C. can produce a new version of a configuration by applying a subset of changes
- D. all of the above.

**Answer.** **D**, sure. A change set is the set of changes that turns one configuration into another. Because it is independent of any one snapshot, you can in theory apply just some change sets, though in practice they are usually applied in order.

### M7 · Local repository

Which source code control systems include a **local** copy of the version repository?

- A. RCS
- B. SCCS
- C. Git
- D. all of the above.

**Answer.** **D**, likely. Git is distributed, so every workspace holds a full local repository. RCS and SCCS also keep their history in files next to your working copy (for example an `RCS/` folder), with no server at all. The trap is to pick only Git. (RCS/SCCS storage detail: not in slides.)

### M8 · Where formal specification fits

Which lifecycle phase does **not** typically involve formal specification?

- A. requirements acquisition
- B. system specification
- C. architecture design
- D. detailed design
- E. none of the above.

**Answer.** **A**, sure. The revised waterfall splits analysis into acquisition (gathering requirements from stakeholders in their own words, which is informal) and specification (stating them precisely). Formal methods start at specification and carry into design. ([L4 p.4](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=4))

### M9 · Validation or verification

Formal specifications **primarily** support:

- A. requirements validation ("are we building the right thing?")
- B. requirements verification ("are we building the thing right?")
- C. both
- D. neither.

**Answer.** **B**, likely. A formal spec has a precise meaning, so you can prove a design or program meets it. That is verification. Checking that the spec matches what users actually want (validation) still needs people. The word "primarily" points to B over C.

### M10 · Not a functional feature

Which is **not** typically a feature of functional programming languages?

- A. referential transparency
- B. first-class functions
- C. tail call optimisation
- D. higher-order functions
- E. local (static) state variables.

**Answer.** **E**, sure. A static variable keeps state that changes between calls, so the same call can return different results. That breaks referential transparency. A–D are all on the functional features list.

### M11 · Referential transparency

Which does **not** violate referential transparency?

- A. modifiable global variables
- B. functions with side effects
- C. assignment after definition (changing a variable's value)
- D. local variables that "shadow" global variables
- E. all of the above.

**Answer.** **D**, sure. Shadowing creates a new name in an inner scope; nothing is changed, so every name still means one value where it is used. A, B and C all change a value after it is defined, so `y` no longer always equals `f(x)`.

### M12 · Tail call optimisation

Tail call optimisation…

- A. enables recursion to replace iteration
- B. enables higher-order functions
- C. facilitates global state
- D. eliminates side effects
- E. all of the above.

**Answer.** **A**, sure. When the recursive call is the last action, the compiler reuses the stack frame, so recursion runs in constant space like a loop. This is why Scheme's `eternity` runs forever while C's crashes with a segmentation fault.

### M13 · Higher-order functions

Higher-order functions are functions that…

- A. take functions as arguments
- B. are anonymous
- C. are recursive
- D. all of the above.

**Answer.** **A**, sure. Examples are `map` and `foldr`. Anonymous functions (lambdas) are a separate idea.

### M14 · Missing from Java

Which functional programming feature is **not** implemented in Java?

- A. anonymous functions
- B. tail call optimisation
- C. higher-order functions
- D. all of the above.

**Answer.** **B**, sure. Java 8 added lambdas (anonymous functions) and lets methods take functions as arguments, for example through streams. The JVM does not perform tail call optimisation, so deep recursion in Java still overflows the stack. (Java detail: not in slides.)

### M15 · Not declarative

Which does **not** follow a declarative programming paradigm?

- A. SQL
- B. Prolog
- C. Lisp
- D. HTML
- E. none of the above (all are declarative).

**Answer.** **E**, likely. SQL (query), Prolog (logic), Lisp (functional) and HTML (markup) are one from each declarative family: the standard taxonomy is declarative = functional + logic, and the functional programming lecture presents Lisp as the first functional language, contrasting it with C-style assignment. There is no imperative language (C, Java) among the options to be the odd one out. Lisp does allow assignment (`setq`) and side effects, so C is arguable, but the course never shows that side of Lisp. Still the least certain answer in this paper. (Declarative/imperative terms: not in slides.)

### M16 · Prolog rule

What does `human(X) :- man(X).` mean in Prolog?

- A. if X is a man, X is a human
- B. all humans are men
- C. women are not human
- D. gods are not human
- E. all of the above.

**Answer.** **A**, sure. `:-` reads "if": X is human if X is a man. It says nothing about women or gods; that is the closed-world trap in B–D. ([L6 p.5](pdf/dp/logic-prog-lecture-slides-notes.pdf#page=5))

### M17 · Prolog variable

In the Prolog query `?- mortal(Z).`, Z…

- A. is a variable
- B. gets "unified" with any value that satisfies "Z is mortal"
- C. is true for any value v defined by a rule `mortal(v).`
- D. all of the above.

**Answer.** **D**, likely. Z is a variable because it starts with a capital letter. Prolog unifies it with each value it can prove mortal, and `;` asks for the next one. C is a loose way of saying the same thing.

### M18 · Not an OO feature

Which is **not** a feature of object-oriented programming?

- A. inheritance
- B. encapsulation
- C. referential transparency
- D. abstraction
- E. none of the above.

**Answer.** **C**, sure. The four OO features are abstraction, inheritance, polymorphism and encapsulation. Referential transparency is a functional feature, and OO objects change state all the time.

### M19 · Not inheritance

Which is **not** related to inheritance?

- A. it enables polymorphism
- B. it supports reuse
- C. it is a form of abstraction
- D. it models "part-of" relationships
- E. all of the above.

**Answer.** **D**, sure. Inheritance models **is a** (ShortFlight is a Flight). "Part of" is composition or aggregation: a wheel is part of a car, not a kind of car.

### M20 · Polymorphism

Polymorphism…

- A. allows the same method to be applied to instances of sub-classes
- B. enables different behaviour with the same interface
- C. is a form of abstraction
- D. all of the above.

**Answer.** **D**, sure. `impact()` is called the same way on Driving and Flight but computes differently in each. The caller works with the abstract `Impact` without knowing which one it has.

### Patterns in this paper

- About one question in three ends in "all of the above" or "none of the above". Check each option on its own before choosing it.
- "Not" questions (2, 3, 8, 10, 14, 15, 18, 19) are where marks get lost. Underline the "not" first.
- Every lecture gets 2–4 questions, each testing one definition or distinction: file vs commit vs change set, validation vs verification, is-a vs part-of.


## Lecture plan

### L1 · Overview and paradigms

[Slides](pdf/dp/overview-lecture-slides-notes.pdf) · Thu 3 Dec

Paradigm: "a distinct set of concepts or thought patterns" ([p17](pdf/dp/overview-lecture-slides-notes.pdf#page=17)). The Greek root means "pattern", but "pattern" already means design patterns, which came from building architecture ([p19](pdf/dp/overview-lecture-slides-notes.pdf#page=19)).

```text
            software paradigm
     ┌──────────────┼──────────────────┐
  process       technique        language model
  waterfall,    config mgt,      functional, logic,
  agile         DevOps           procedural, OO
     └──────── formal methods fit all three ───────┘
  correctness-preserving   theorem      Z language
  transformations          proving
```

- Formal methods slide: [p20](pdf/dp/overview-lecture-slides-notes.pdf#page=20)
- Assessment: presentation 10, report 40, exam 50

### L2 · Software process

[Slides](pdf/dp/process-lecture-slides-notes.pdf) · Thu 3 Dec

Process models are mostly images: [waterfall p4](pdf/dp/process-lecture-slides-notes.pdf#page=4), [V-model p5](pdf/dp/process-lecture-slides-notes.pdf#page=5), [spiral p6](pdf/dp/process-lecture-slides-notes.pdf#page=6), [Scrum p7](pdf/dp/process-lecture-slides-notes.pdf#page=7), [DevOps p8](pdf/dp/process-lecture-slides-notes.pdf#page=8), [R-Scrum p14](pdf/dp/process-lecture-slides-notes.pdf#page=14).

```text
V-model: design level (left) is verified by the test level opposite it (right)
Analysis ─────────────────────────── Acceptance test
  System design ─────────────── System test
    Detailed design ─────── Functional test
      Implementation ─ Unit test
```

```mermaid
flowchart LR
  A["Determine objectives"] --> B["Evaluate alternatives: risk analysis, prototype"]
  B --> C["Develop and verify next level"]
  C --> D["Plan next phase"]
  D --> A
```

| Model | Key idea |
| --- | --- |
| Waterfall | phase → document → next phase |
| V-model | each design level paired with a test |
| Spiral | risk-driven loops; a "meta" model |
| Scrum | backlog, 1–4 wk sprint, daily scrum |
| R-Scrum | regulated: QA checks, hardening sprint |
| Open source | Use → Itch → Implement → Submit → Integrate |

- Project Mercury: 26 flights, under 2 months per iteration
- MRI scanner → R-Scrum (slide's answer)
- Mobile app, Brightspace: left open

### L3 · Configuration management

[Slides](pdf/dp/config-mgt-lecture-slides-notes.pdf) · Thu 3 Dec

CM tracks changes so a delivered feature can be traced back to its requirement ([p5](pdf/dp/config-mgt-lecture-slides-notes.pdf#page=5)). A configuration is the exact versions of: modules, build tools, external components, tests and test data, and requirements and design artifacts ([p7](pdf/dp/config-mgt-lecture-slides-notes.pdf#page=7)).

```text
File versioning (p9)                 Change sets (p17)
a1  b1  c1   Config1 {a1,b1,c1}      baseline {a1,b1,c1}
a2  b2  c2   Config2                 CS1 a1→a2 b1→b2 c1→c2
a3  b3  c3   Config3                 CS2 a2→a3 b2→b3 c2→c3
a4      c4   Config4 {a4,b3,c4}      CS3 a3→a4       c3→c4
        c5   Config5 {a4,b3,c5}      Config4 = base+CS1+CS2+CS3
```

| Approach | Tools | Note |
| --- | --- | --- |
| File | RCS (Tichy 1985), SCCS | configs recorded ad hoc |
| Commit | CVS (Grune 1986), SVN | central repo, numbered snapshots |
| Change set | Git, Mercurial, Darcs | hash per change; distributed |

```mermaid
gitGraph
  commit id: "v1"
  commit id: "v2"
  branch feature
  commit id: "v1a"
  commit id: "v2a"
  checkout main
  commit id: "v3"
  merge feature id: "merge"
  commit id: "release"
```

```bash
git clone URL            # once
git add file             # stage
git commit -m "why"      # often
git pull origin main     # before push; may cause a conflict
git push origin main     # when stable. Never use --force
```

- Branching: painful in SVN, trivial in Git ([p18](pdf/dp/config-mgt-lecture-slides-notes.pdf#page=18))
- Darcs is written in Haskell
- Dropbox: no merge, "last writer wins" ([p38](pdf/dp/config-mgt-lecture-slides-notes.pdf#page=38))
- Agile still needs CM: acceptance tests are versioned too

### L4 · Formal methods (Z)

[Slides](pdf/dp/formal-methods-lecture-slides-notes.pdf) · Thu 3 Dec

A specification says what the system must do, not how. Running example: an elevator, given as [7 constraints](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=7), a [state machine](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=8), a [timing diagram](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=10), then [Z](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=11).

```text
topFloor, groundFloor : ℤ          FLOORS == groundFloor .. topFloor
groundFloor < topFloor             noFloor : ℤ;  noFloor ∉ FLOORS

ElevatorState ──────────────────────────────
  motorState : DIRECTION; door : DOOR; thisFloor : FLOORS
  ────────
  thisFloor = topFloor    ⇒ motorState ∈ {stopped, down}
  thisFloor = groundFloor ⇒ motorState ∈ {stopped, up}
  door ≠ closed           ⇒ motorState = stopped

MoveUp ─────────────────────────────────────
  ΔElevatorState; sensor? : FLOORS
  ────────
  motorState = up; sensor? ∈ {thisFloor, thisFloor+1}   (pre)
  thisFloor' = sensor?                                   (post)

Move ≙ MoveUp ∨ MoveDown ∨ StableState
```

| Symbol | Meaning |
| --- | --- |
| `Δ` | operation changes the state |
| `x?` | input (`x!` output, not in slides) |
| `x'` | value after the operation |
| below the line | invariants or predicates |

- [What's missing? p15](pdf/dp/formal-methods-lecture-slides-notes.pdf#page=15): a man fell down a lift shaft
- The Z spec has no door operations at all

### L5 · Functional programming

[Slides](pdf/dp/functional-prog-lecture-slides-notes.pdf) · Sat 5 Dec

Five [features](pdf/dp/functional-prog-lecture-slides-notes.pdf#page=4): referential transparency, tail recursion, lazy evaluation, type inference, higher-order functions. Timeline: Lisp 1956 (McCarthy), Scheme 1975, ML 1973, Miranda 1985, Haskell 1990 (pure).

```lisp
(defun incr (n a) (+ n a))            ; Lisp
(define incr (lambda (n a) (+ n a)))  ; Scheme
```

```haskell
incr a n = a + n
main = let x = 0; x' = incr 1 x; x'' = incr 2 x'
       in putStrLn $ show x''          -- 3; rebinding x will not compile

fib n = fib (n-1) + fib (n-2)          -- naive: stack grows
fibtr n = fib' n (0, 1)
fib' 0 (a, _) = a
fib' n (a, b) = fib' (n-1) (b, a+b)    -- tail call, so it can run as a loop

zip [1..] $ words "Haskell uses lazy"  -- [(1,"Haskell"),(2,"uses"),(3,"lazy")]
foldr f a (x:xs) = f x (foldr f a xs)  -- not tail recursive
foldl f a (x:xs) = foldl f (f a x) xs  -- tail recursive
```

| `incr "foo" 10` | Result |
| --- | --- |
| Haskell | compile error ([p24](pdf/dp/functional-prog-lecture-slides-notes.pdf#page=24)) |
| Python | TypeError at run time |
| C | garbage number (pointer arithmetic) |

- `=` in C is assignment; in Haskell, equality ([p7](pdf/dp/functional-prog-lecture-slides-notes.pdf#page=7))
- Traces of `fibtr`: [p16](pdf/dp/functional-prog-lecture-slides-notes.pdf#page=16)
- `eternity = eternity`: C segfaults, Scheme runs forever

### L6 · Logic programming (Prolog)

[Slides](pdf/dp/logic-prog-lecture-slides-notes.pdf) · Sat 5 Dec

Facts, rules and queries. Prolog came from Colmerauer and Roussel in the 1970s and was taken up by Japan's Fifth Generation project in the 1980s. A query can only find what the facts and rules prove: "[not clairvoyant](pdf/dp/logic-prog-lecture-slides-notes.pdf#page=7)".

```prolog
man(socrates).  man(sophroniscus).  woman(phaenarete).
human(X) :- man(X).           % :- means "if"
human(X) :- woman(X).         % a second clause means "or"
mortal(X) :- human(X).
immortal(X) :- goddess(X).
?- mortal(aphrodite).         % false: nothing proves it

fibtr(0, 0).
fibtr(N, F) :- fib1(N, 0, 1, F).
fib1(0, Answer, _, Answer).
fib1(N, A, B, Answer) :- N1 is N-1, B1 is A+B, fib1(N1, B, B1, Answer).
```

- Lower case = constant; Capital = variable
- `,` = and; `is` = evaluate arithmetic
- Naive `fib(40,N)`: stack limit exceeded ([p9](pdf/dp/logic-prog-lecture-slides-notes.pdf#page=9))
- Expert systems: `[conds] ==> [actions]` ([p11](pdf/dp/logic-prog-lecture-slides-notes.pdf#page=11))
- Actions: `withdraw`, `recommend`, `assert`; rules generated from a matrix

### L7 · Object-oriented programming

[Slides](pdf/dp/oop-lecture-slides-notes.pdf) · Sat 5 Dec

Four features: abstraction, inheritance, polymorphism and encapsulation. Classes and inheritance first appeared in Simula (1961). Parnas coined "information hiding" ([p11](pdf/dp/oop-lecture-slides-notes.pdf#page=11)).

```text
            Impact  (abstract: impact())
           /       \
      Driving      Flight        "is a"
                     |
                ShortFlight   (inherits Flight.impact unchanged)
```

```java
public abstract class Impact { abstract double impact(); }

public class Flight extends Impact {
    private int len; private double CO2PerMile;   // encapsulation
    public Flight(int l, double c) { len = l; CO2PerMile = c; }
    public double impact() { return len * CO2PerMile; }  // polymorphism
}
// Driving.impact() = (miles / mpg) * 19.6
```

| Feature | Haskell | Java |
| --- | --- | --- |
| Abstraction | typeclasses | classes |
| Inheritance | none | yes |
| Polymorphism | typeclasses | inheritance |
| Encapsulation | data | classes |

- Comparison slide: [p13](pdf/dp/oop-lecture-slides-notes.pdf#page=13)
- Timeline: Smalltalk 1972, C++ 1985, Java 1995, Kotlin 2016

### L8 · DevOps

[Slides](pdf/dp/devops-lecture-slides-notes.pdf) · Sat 5 Dec

DevOps joins Dev, deployment and Ops into one continuous process. Jez Humble: "If it hurts, do it more frequently, and bring the pain forward" ([p2](pdf/dp/devops-lecture-slides-notes.pdf#page=2)).

```mermaid
flowchart LR
  P["Plan"] --> C["Code"] --> B["Build"] --> T["Test"]
  T --> R["Release"] --> D["Deploy"] --> O["Operate"]
  O --> M["Monitor"] --> P
```

| Component ([p4](pdf/dp/devops-lecture-slides-notes.pdf#page=4)) | Idea | Tool ([p5](pdf/dp/devops-lecture-slides-notes.pdf#page=5)) |
| --- | --- | --- |
| TDD | unit tests first (XP) | JUnit |
| BDD | customer-written end-to-end tests | Cucumber, Gherkin |
| CI | integrate each finished feature | Jenkins, GitHub Actions |
| CD | deliver each integrated feature | Kubernetes |
| Monitoring | watch for failures, performance | Grafana, Graylog |

- The concepts are old; tools speed them up
- Build tools: Make, Maven, Gradle, Cabal, Stack

### L9 · Generative AI

[Slides](pdf/dp/genai-lecture-slides-notes.pdf) · Sat 5 Dec

Noll's experiments: AI-generated code was fast but opaque ([fast doubling p5](pdf/dp/genai-lecture-slides-notes.pdf#page=5)) and hard to verify without tests. The research is mixed at best ([p25](pdf/dp/genai-lecture-slides-notes.pdf#page=25)).

```text
Becker et al. 2025 (16 devs, 246 tasks)
forecast   ███████████  −24% time
felt       █████████    −20% time
actual     ████████     +19% time   ← slower
```

| Evidence | Fact |
| --- | --- |
| Security ([p23](pdf/dp/genai-lecture-slides-notes.pdf#page=23)) | 170/1,645 Lovable apps, same flaw |
| ROI ([p24](pdf/dp/genai-lecture-slides-notes.pdf#page=24)) | Goldman: Claude Code, GitHub for engineers only |
| SPACE ([p26](pdf/dp/genai-lecture-slides-notes.pdf#page=26)) | Afroz 2025, 415 people: productivity paradox |
| CGO ([p27](pdf/dp/genai-lecture-slides-notes.pdf#page=27)) | pass@1 +3 points (71.6 → 74.6) |
| Karpathy | hand-wrote it; agents "net unhelpful" |

- R script failed on a C++-style comment ([p34](pdf/dp/genai-lecture-slides-notes.pdf#page=34))
- Agent wrote PowerShell, not Python ([p39](pdf/dp/genai-lecture-slides-notes.pdf#page=39))
- All versions: the same O(n) algorithm ([p49](pdf/dp/genai-lecture-slides-notes.pdf#page=49))
- An agent is "think aloud", not a pair programmer
- gstack skills: Markdown with YAML front matter ([p53](pdf/dp/genai-lecture-slides-notes.pdf#page=53))

## Key terms

| Term | Definition |
| --- | --- |
| **L1 Overview** | |
| Paradigm | distinct set of concepts or thought patterns; Greek "pattern" |
| Software pattern | derived from building architectural patterns |
| **L2 Process** | |
| Waterfall | sequential phases, each artifact feeds the next |
| V-model | each design level verified by a matching test level |
| Spiral meta-model | risk-driven loops; each loop may use a different process |
| Scrum | backlog, 1–4 week sprints, daily scrum, review, retrospective |
| R-Scrum | regulated Scrum: QA check points, hardening sprint |
| **L3 Config mgt** | |
| Configuration management | trace delivered functionality back to its requirement |
| Configuration | specific versions of modules, tools, components, tests, artifacts |
| Change set | add/delete/change operations with a unique hash |
| Bare repository | shared remote repo with no workspace, e.g. GitHub |
| Merge conflict | someone else changed the same part of a file |
| **L4 Formal methods** | |
| Specification | formal constraints on behaviour: what, not how |
| Invariant | predicate in the state schema that always holds |
| Pre / post-condition | predicates on unprimed inputs / on primed after-state |
| **L5 Functional** | |
| Referential transparency | `y = f(x)` is equality, so y is substitutable |
| Tail recursion | recursive call is the last action; it can compile to a loop |
| Lazy evaluation | evaluate only when needed, so `[1..]` works |
| Type inference | compiler deduces types and rejects errors at compile time |
| Higher-order function | takes functions as arguments: `map`, `foldr`, `foldl` |
| **L6 Logic** | |
| Fact / rule / query | true thing / relationship / inference computed from them |
| Expert system | "traditional" AI made of condition ==> action rules |
| **L7 OOP** | |
| Inheritance | "is a" relationship between classes |
| Polymorphism | same method applies to multiple classes |
| Encapsulation | information hiding (Parnas): state behind an interface |
| **L8 DevOps** | |
| DevOps | Dev, deployment and Ops as one continuous process |
| TDD / BDD | unit tests first / customer-written automated acceptance tests |
| CI / CD | integrate each finished feature / deliver each integrated one |
| **L9 GenAI** | |
| Vibe coding | generating code by prompting GenAI (Karpathy) |
| Agentic coding | autonomous agents generate code, tests and docs |
| SPACE | Satisfaction, Performance, Activity, Communication, Efficiency |
| Productivity paradox | faster, but not better software or more fulfilled |

## Practice

### Q1 · Paradigm

Define paradigm. Give its three senses in software, with an example of each.

**Answer.**

```text
paradigm = distinct set of concepts/thought patterns (Greek: "pattern")
process   → waterfall, agile
technique → config mgt, DevOps
language  → functional, procedural, OO
not "pattern": that word already means design patterns (from building architecture)
```

### Q2 · Formal methods as a paradigm

How do formal methods fit all three senses?

**Answer.**

| Sense | Formal methods |
| --- | --- |
| Process | correctness-preserving transformations, spec → implementation |
| Technique | theorem proving |
| Language | Z (best known) |

### Q3 · Waterfall vs V-model

List the V-model pairs. How does the V-model differ from waterfall?

**Answer.**

```text
Analysis ↔ Acceptance test      System design ↔ System test
Detailed design ↔ Functional test   Implementation ↔ Unit test
Waterfall: same phases in a line, feedback only to the previous phase.
V: each test level checks the artifact at the same level.
```

### Q4 · Spiral

Name the four quadrants. Why "meta"?

**Answer.**

```text
1 objectives, alternatives, constraints
2 evaluate alternatives, resolve risks (prototypes)
3 develop and verify the next-level product
4 plan the next phase → loop
meta: each loop can use any process to cut the current risk (partly not in slides)
```

### Q5 · Which process?

Choose a process for (a) an MRI scanner, (b) a mobile app, (c) Brightspace. What does Project Mercury show?

**Answer.**

| System | Process | Why |
| --- | --- | --- |
| MRI | R-Scrum (slide) | regulated: QA check points, hardening sprint |
| Mobile app | Scrum | fast-changing requirements, frequent releases |
| Brightspace | DevOps | hosted service: CI, CD, monitoring |

Mercury: 26 flights at under 2 months each, so iterative development predates agile.

### Q6 · Configuration

Define CM. List the five parts of a configuration. Why is CM still needed in Agile?

**Answer.**

```text
CM: trace delivered function ← deployment ← code ← design ← requirement
config = versions of {modules, compiler/build tools, external components,
                      tests + test data, requirements/design artifacts}
Agile: acceptance tests replace specs, so track which test version goes with which software version
```

### Q7 · Three ways to record Config 4

Config 4 = {a4, b3, c4}. How is it recorded with file versioning, commit versioning and change sets?

**Answer.**

| Approach | Config 4 is | Weakness |
| --- | --- | --- |
| File (RCS) | list {a4,b3,c4} kept elsewhere | ad hoc; removed files lost |
| Commit (CVS/SVN) | snapshot #4 in the central repo | central server; painful branching |
| Change set (Git) | baseline + CS1 + CS2 + CS3 (hashes) | must apply in order (line edits) |

### Q8 · Branch and merge

Why is branching easy with change sets? Why must change sets be applied in order?

**Answer.**

```text
branch = mark a point in the change-set history and keep going
merge  = apply the branch's change sets to the main line
SVN: branches are snapshot copies in one central history, so they are heavy
order: a change set edits specific line numbers, which may not exist in another version
```

### Q9 · Git order

Put these in order: push, commit, clone, pull, add, edit, resolve. Why never use `--force`?

**Answer.**

```bash
git clone URL; edit; git add f; git commit -m "why"
git pull     # merge teammates' change sets locally
# resolve conflicts
git push
```

`--force` can erase remote history or push broken code. Dropbox has no merge: the last writer wins.

### Q10 · Read the Z schema

State the `ElevatorState` invariants. What do `Δ`, `?` and `'` mean? Give the pre and post-conditions of `MoveUp`.

**Answer.**

```text
top floor    → motor stopped or down
ground floor → motor stopped or up
door open    → motor stopped
Δ = state changes   ? = input   ' = after
pre : motorState = up ∧ sensor? ∈ {thisFloor, thisFloor+1}
post: thisFloor' = sensor?
```

### Q11 · Write OpenDoor

Write an `OpenDoor` operation schema in Z.

**Answer.**

```text
OpenDoor ──────────────────────
  ΔElevatorState; sensor? : FLOORS
  ────────
  motorState = stopped        pre
  door = closed               pre
  sensor? = thisFloor         pre: at a floor
  door' = open                post
  motorState' = stopped       post
  thisFloor' = thisFloor      post
```

### Q12 · What's missing?

Name two gaps in the elevator spec, and the lesson.

**Answer.**

```text
1 no "door opens only at a floor"; no door operations at all
2 no timing, obstruction, request list or reversal (constraints 3–7)
+ MoveUp leaves door' unconstrained (not in slides)
lesson: a spec only protects what it states; proof = correct w.r.t. the spec
```

### Q13 · Referential transparency

Why does this not compile? Fix it.
`main = let x = 0; x = incr 1 x in putStrLn $ show x`

**Answer.**

```haskell
-- = means equality, and let binds once per scope, so x cannot be rebound
main = let x = 0; x' = incr 1 x in putStrLn $ show x'   -- 1
```

In C, `=` is assignment, so `y = 7` later is legal.

### Q14 · Trace fibtr

Trace `fibtr 5`. Why is it better than naive `fib`?

**Answer.**

```text
fibtr 5 = fib' 5 (0,1) → fib' 4 (1,1) → fib' 3 (1,2) → fib' 2 (2,3)
        → fib' 1 (3,5) → fib' 0 (5,8) = 5          pair = (current, next)

fib 4 → fib 3 + fib 2
      → (fib 2 + fib 1) + (fib 1 + fib 0)
      → ((fib 1 + fib 0) + 1) + (1 + 0) = 3        fib 2 computed twice
```

Tail call carries all state, so constant stack, O(n). Naive is exponential with a growing stack.

### Q15 · map and folds

With `do_something i = i + 10`: evaluate `map do_something [0..9]` and `foldr accum 0 [0..9]`, where `accum x a = a + do_something x`. Which fold is tail recursive?

**Answer.**

```haskell
map do_something [0..9]   -- [10,11,12,13,14,15,16,17,18,19]
foldr accum 0 [0..9]      -- 45 + 10*10 = 145
foldl f a (x:xs) = foldl f (f a x) xs   -- tail: the recursive call is the result
foldr f a (x:xs) = f x (foldr f a xs)   -- not: f waits for the recursion
```

### Q16 · Laziness and types

Evaluate `zip [1..] $ words "Haskell uses lazy evaluation"`. What does `incr "foo" 10` do in Haskell, Python and C?

**Answer.**

```haskell
[(1,"Haskell"),(2,"uses"),(3,"lazy"),(4,"evaluation")]
-- [1..] is lazy, and zip stops at the shorter list
```

| Language | `incr "foo" 10` |
| --- | --- |
| Haskell | compile error: No instance for (Num [Char]) |
| Python | TypeError at run time |
| C | prints a garbage number |

### Q17 · Prolog queries

With the Socrates knowledge base, answer `?- human(X).`, `?- mortal(phaenarete).` and `?- immortal(aphrodite).` Make the last one true.

**Answer.**

```prolog
?- human(X).            X = socrates ; X = sophroniscus ; X = phaenarete.
?- mortal(phaenarete).  true.     % woman → human → mortal
?- immortal(aphrodite). false.    % not clairvoyant
goddess(aphrodite).     % add this fact, then the query is true
```

### Q18 · Write rules

Write `parent/2` and `grandparent/2`, then query for Socrates's parents.

**Answer.**

```prolog
father(sophroniscus, socrates).  mother(phaenarete, socrates).
parent(X, Y) :- father(X, Y).
parent(X, Y) :- mother(X, Y).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
?- parent(P, socrates).   P = sophroniscus ; P = phaenarete.
```

### Q19 · Trace fibtr in Prolog

Trace `?- fibtr(4, F).` Why does `fib(40, N)` fail?

**Answer.**

```text
fibtr(4,F) → fib1(4,0,1,F) → fib1(3,1,1,F) → fib1(2,1,2,F)
           → fib1(1,2,3,F) → fib1(0,3,5,F) ≡ fib1(0,Answer,_,Answer) → F = 3
args = (N, current, next, Answer), same as Haskell fib'
fib(40,N): slide shows 3,485,204 choice points, then stack limit exceeded
```

### Q20 · OOP features

Explain the four OOP features using the `Impact` example. How does Haskell provide each?

**Answer.**

| Feature | Impact example | Haskell |
| --- | --- | --- |
| Abstraction | `abstract class Impact` | typeclasses |
| Inheritance | ShortFlight is a Flight is an Impact | none |
| Polymorphism | `impact()` on Driving and Flight | typeclasses |
| Encapsulation | `private len, CO2PerMile` (Parnas) | data |

Catch (not in slides): `Driving` never sets `miles`, so its impact is 0.

### Q21 · DevOps

Define DevOps. Explain Humble's maxim. Name a tool each for CI, BDD and monitoring.

**Answer.**

```text
DevOps = Dev + deployment + Ops as one continuous process
"If it hurts, do it more frequently, bring the pain forward"
  → integrate and release early and often, while problems are small
TDD → BDD → CI → CD → monitoring
CI: Jenkins / GitHub Actions   BDD: Cucumber   monitoring: Grafana
```

### Q22 · GenAI risks

Give four risks of GenAI coding, each with evidence from the lecture.

**Answer.**

| Risk | Evidence |
| --- | --- |
| Slower | Becker 2025: +19% time (felt 20% faster) |
| Insecure | 170/1,645 Lovable apps, same flaw |
| Opaque or wrong | fast doubling unreadable; R comment bug; CGO +3 pass@1 |
| Poor ROI, unhelpful agents | Goldman restriction; PowerShell; Karpathy hand-wrote his project |

Mitigation (not in slides): tests, code review, a human who understands the code.


## Appendix · Full forms

Every abbreviation in the notes, by lecture. "(not in slides)" marks a full form the slides don't spell out.

**L3 · Configuration management and version control**

| Short | Full form | Notes |
| --- | --- | --- |
| CM | Configuration Management | |
| SCM | Software Configuration Management | CM applied to software |
| VCS | Version Control System | (not in slides) |
| DVCS | Distributed Version Control System | Git, Mercurial (not in slides) |
| SCCS | Source Code Control System | Bell Labs, 1970s; file versioning |
| RCS | Revision Control System | Tichy; file versioning |
| CVS | Concurrent Versions System | Grune, 1986; commit versioning |
| SVN | Subversion | 2000; commit versioning; `svn` is its command |
| Git | not an acronym | Torvalds, 2005; change sets, distributed |
| Hg | Mercurial's command | Hg is the chemical symbol for mercury (not in slides) |
| YAML | YAML Ain't Markup Language | config file format in the Git example (not in slides) |

**L2 · Software process**

| Short | Full form | Notes |
| --- | --- | --- |
| V&V | Verification and Validation | verification: built it right; validation: built the right thing |
| QA | Quality Assurance | |
| QC | Quality Control | |
| R-Scrum | Regulated Scrum | Scrum with QA checks, for medical devices |
| PO | Product Owner | Scrum role |
| XP | Extreme Programming | agile method |
| TDD | Test-Driven Development | unit tests first, then code |
| BDD | Behaviour-Driven Development | acceptance tests written by customers |
| MRI | Magnetic Resonance Imaging | the medical device example |

**L4 · Formal methods**

| Short | Full form | Notes |
| --- | --- | --- |
| Z | not an acronym | named after Zermelo, of Zermelo–Fraenkel set theory (not in slides) |
| UML | Unified Modeling Language | semi-formal diagrams |

**L5–L7 · Programming paradigms**

| Short | Full form | Notes |
| --- | --- | --- |
| ML | Meta Language | the functional language (Milner, 1973), **not** machine learning |
| Lisp | LISt Processing | McCarthy, 1956 (not in slides) |
| Prolog | PROgrammation en LOGique | French for "programming in logic" (not in slides) |
| SQL | Structured Query Language | declarative |
| OO / OOP | Object-Oriented / Object-Oriented Programming | |

**L8 · DevOps**

| Short | Full form | Notes |
| --- | --- | --- |
| DevOps | Development + Operations | |
| CI | Continuous Integration | integrate each finished feature |
| CD | Continuous Delivery | deliver each integrated feature; sometimes Continuous Deployment (not in slides) |

**L9 · Generative AI**

| Short | Full form | Notes |
| --- | --- | --- |
| AI / GenAI | Artificial Intelligence / Generative AI | |
| LLM | Large Language Model | |
| GPT | Generative Pre-trained Transformer | (not in slides) |
| CGO | Chain of Grounded Objectives | prompting technique for correct code |
| pass@1 | % of problems whose first answer passes all tests | |
| MBPP | Mostly Basic Python Problems | benchmark (not in slides) |
| RCT | Randomised Controlled Trial | the 2025 speed study |
| SPACE | Satisfaction and well-being, Performance, Activity, Communication and collaboration, Efficiency and flow | productivity framework |
| ROI | Return On Investment | |
