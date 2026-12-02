## L1 · Overview and paradigms

[Slides](pdf/dp/overview-lecture-slides-notes.pdf) · 26 slides

**Likely in the exam:** definition of paradigm, the three kinds (process, technique, language model) with examples, and formal methods as all three at once (objectives p.5: "describe categories of methods", "compare and contrast paradigms"; exam is about 25 short questions, p.11).

### Paradigms: definition and three kinds

**Paradigm** (Wikipedia, p.17): "a distinct set of concepts or thought patterns, including theories, research methods, postulates, and standards for what constitute legitimate contributions to a field". The word is Greek for "pattern". The module uses it in that narrower sense: a pattern for developing software (p.18).

| Kind | Meaning | Examples on slide | Covered in |
| --- | --- | --- | --- |
| Process | The processes used to develop software | Waterfall, agile | L2 |
| Technique | The techniques used inside software processes | Configuration management, DevOps | L3, L8 |
| Language model | The conceptual model that drives programming language design | Functional, procedural, object-oriented | L5, L6, L7 |

```mermaid
flowchart TD
  P["Software paradigm"] --> A["Process: how the work is organised"]
  P --> B["Technique: practices used within a process"]
  P --> C["Language model: how programs are expressed"]
  A --> A1["Waterfall, V-model, spiral, Scrum, DevOps, open source"]
  B --> B1["Configuration management, DevOps"]
  C --> C1["Functional, logic, procedural, object-oriented"]
```

**Why "paradigm" and not "pattern" (p.19).** Noll: "paradigm should probably be pattern". But in software "pattern" already means design patterns, which were derived from patterns in building architecture, so using it would cause confusion.

### Formal methods fit all three kinds

| Kind | Formal methods example (p.20) |
| --- | --- |
| Process | "Correctness preserving" transformations from specification to implementation: each step (spec → design → code) provably keeps it correct |
| Technique | Theorem proving: proving a design or program satisfies its specification |
| Language | Many formal languages; Z is possibly the best known (L4) |

So one approach can be a process, a technique and a language at once: the three kinds overlap.

### Check yourself

**Q1.** Define "paradigm" and explain how this module's use of the word differs from its use in science.

**Answer.** In science and philosophy a paradigm is a distinct set of concepts or thought patterns, including theories, research methods, postulates and standards for legitimate contributions to a field; the word is Greek for "pattern". The module uses it closer to that Greek sense: a pattern for developing software, meaning a process, a technique used within a process, or the conceptual model behind a programming language.

**Q2.** Name the three kinds of software paradigm with two examples each. Why is "pattern" not used instead?

**Answer.** Process: waterfall, agile (Scrum). Technique: configuration management, DevOps. Language model: functional, object-oriented (also procedural, logic). "Pattern" already means design patterns, derived from architectural patterns in building design, so it would clash.

**Q3.** Explain how formal methods fit into each of the three kinds.

**Answer.** Process: development by correctness-preserving transformations from specification down to implementation. Technique: theorem proving to show a design or program meets its specification. Language: many formal specification languages, Z being possibly the best known.

## L2 · Software process

[Slides](pdf/dp/process-lecture-slides-notes.pdf) · 22 slides

**Likely in the exam:** describe and compare waterfall, V-model (pairs), spiral (quadrants, "meta"), Scrum, R-Scrum, DevOps and open source, then choose one for a given product (objective 5 p.5 "tailor methods to the system"; "Which process?" p.10–22, MRI answer R-Scrum).

### Lifecycle and waterfall

The lifecycle ring (p.3): initiation → feasibility study → requirement analysis → system design → build → implement → maintain → kill, with **project and change management** in the centre because it runs through every stage (configuration management, L3, tracks those changes).

The **waterfall** (p.4) is a staircase of eight phases; each finishes and produces a document that feeds the next.

```text
Analysis
 └─► System Design
      └─► Detailed Design
           └─► Implementation
                └─► Unit Test
                     └─► Functional Test
                          └─► System Test
                               └─► Acceptance Test
   (dashed arrows go back up one step from each phase to the one before it)
```

- Solid arrows go down when a phase is done; dashed arrows go back one step, so later phases can force rework of the previous phase's output. Feedback exists, but only to the adjacent phase.
- Strength: clear phases and documents, easy to manage and audit.
- Weakness: working software appears late, and a requirements error found late is expensive because many phases must be redone.

### V-model

Same phases folded into a V (p.5). Each design phase on the left is paired with the test phase opposite it, which checks that phase's output.

```text
Analysis ───────────────────────────────────── Acceptance Test
   └─► System Design ───────────────────── System Test ─┘
          └─► Detailed Design ────── Functional Test ─┘
                 └─► Implementation ── Unit Test ─┘
```

| Left side (define) | Right side (verify) | What the test checks |
| --- | --- | --- |
| Analysis | Acceptance test | The system meets the user's requirements |
| System design | System test | The whole system works as designed |
| Detailed design | Functional test | Each function/component behaves as specified |
| Implementation | Unit test | Each unit of code works |

Each test level is planned when its design document is written, so every test traces to a specification. That traceability is why the V-model is common in safety-critical and regulated work.

### Spiral meta-model

A **meta-model** (p.6): a risk-driven model for choosing and combining process models. Each loop passes through four quadrants; the radius grows with cost and commitment.

```mermaid
flowchart LR
  Q1["1. Determine objectives, alternatives, constraints"] --> Q2["2. Evaluate alternatives; identify, resolve risks"]
  Q2 --> Q3["3. Develop, verify next-level product"]
  Q3 --> Q4["4. Plan next phase"]
  Q4 -->|"REVIEW, then next loop"| Q1
```

- Quadrant 2 holds a risk analysis on every loop and prototypes 2, 3 and final, supported by simulations, models and benchmarks.
- Quadrant 3, from the centre outward: operation concepts, requirements validation, product design, design V&V, detailed design, code, unit, integration and acceptance test.
- Quadrant 4: requirements and lifecycle plan, development plan, integration and test plan, service.

Why "meta": each loop is shaped by the biggest remaining risk. Unclear requirements → prototype; low risk → the loop can look like a waterfall step. So the spiral can contain the other models. (Background: Boehm, 1986/88.)

### Scrum

```mermaid
flowchart LR
  IN["Inputs from executives, team, stakeholders, customers, users"] --> PO["Product Owner"]
  PO --> PB["Product Backlog: ranked list of features, stories"]
  PB --> SPM["Sprint Planning Meeting"]
  SPM --> SB["Sprint Backlog: task breakout"]
  SB --> SP["Sprint: 1-4 weeks"]
  SP -->|"every 24 hours"| DS["Daily Scrum Meeting"]
  DS --> SP
  SP --> FW["Finished work"]
  FW --> SR["Sprint Review"]
  SR --> RE["Sprint Retrospective"]
  RE --> PB
```

- **Roles**: Product Owner (owns and ranks the backlog), the Team, Scrum Master (runs the process, removes blockers).
- **Sprint planning**: the team takes items from the top of the backlog, as many as it can commit to, and breaks them into a sprint backlog of tasks.
- **Sprint**: 1–4 weeks; end date and deliverable do not change once it starts. Daily scrum every 24 hours; burndown charts track progress.
- **Sprint review** shows the finished work; **retrospective** improves the process.

Versus waterfall: working software every sprint, and requirement changes are absorbed by re-ranking the backlog, not by redoing a phase.

### DevOps (process view)

The top of p.8 shows which practice covers which stages:

```text
 Plan ► Code ► Build ► Test ► Release ► Deploy ► Operate
 ◄── Agile Development ──►
 ◄──── Continuous Integration ────►
 ◄─────── Continuous Delivery ─────────►
 ◄──── Application Development ────►◄────── Operations ──────►
 ◄─────────────────────────── DevOps ──────────────────────────►
```

The bottom links a development Sprint loop to an operations Monitoring loop:

```mermaid
flowchart LR
  PB["Product Backlog"] --> SPL["Sprint Planning"]
  SPL --> SPR["Sprint: code development, code repository, image/artifact repository, automated testing"]
  SPR --> SE["Sprint Execution"]
  SE --> SRV["Sprint Review"]
  SRV --> PB
  SPL --> RM["Release Management"]
  RM --> CM["Change Management"]
  CM --> OB["Ops Backlog"]
  OB --> CFG["Configuration Management"]
  CFG --> D["Deploy"]
  D --> MON["Monitoring: health reporting, analytics"]
  MON --> ICR["Incident / Change Request"]
  ICR --> PB
```

Key idea: incidents and change requests from monitoring flow straight back into the product backlog. Dev and Ops are one cycle, not a hand-over. Practices and tools are in L8.

### Open source

Cycle (p.9): **Use → "Itch" → Implement → Submit → Integrate → Use**. A user hits a bug or missing feature (the itch), writes the fix, submits a patch or pull request, and maintainers review and merge it. Users' own needs drive the work, not a product owner or a plan (links to objective 6 and the open source affective objective).

### R-Scrum (regulated Scrum)

Scrum plus quality gates so the output satisfies a regulator (p.14).

```mermaid
flowchart LR
  PC["Product Council"] --> PS["Product Strategy, 3-month cycle"]
  PS --> PB["Product Backlog, Product Owner"]
  QC["Quality Control"] --> PB
  PB --> SPM["Sprint Planning Meeting, initial design"]
  SPM --> SB["Sprint backlog, the Team plus user documentation"]
  SB --> S["3-week sprint"]
  S -->|"each task"| DC["Dev. Check"]
  DC -->|"updated design"| QC
  S -->|"1 day"| DSM["Daily standup meeting"]
  S --> H["Hardening sprint"]
  H --> SH["Shippable product, marketing demo material"]
  SH --> SRD["Sprint review plus demo"]
  SRD -->|"feedback"| PB
  SH --> QA["QA Check Point"]
  QA -->|"non-conformance report"| PB
```

| Added to plain Scrum | Purpose |
| --- | --- |
| Product Council, 3-month product strategy | Longer-term direction above the backlog |
| Initial and updated design documents; user documentation in each sprint | Regulators require documentation |
| Dev. Check per task → Quality Control | Each task checked as it is done; QC feeds quality concerns to the backlog |
| Hardening sprint | Stabilise and finish (fixes, docs) before release |
| QA Check Point → non-conformance report | Independent QA of the shippable product; non-conformances go back to the backlog |

R-Scrum keeps Scrum's iterations but produces the evidence (designs, checks, QA reports) a regulated product needs.

### Which process? Choosing a model

| Case | Options shown | Slide's answer |
| --- | --- | --- |
| Rockets, Project Mercury (p.10) | none | 26 flights in under four years: under two months per "iteration". Iteration predates agile |
| MRI scanner (p.11–14) | Waterfall? V-model? | **R-SCRUM!** |
| Mobile phone app (p.15–18) | Waterfall? SCRUM? DevOps? | left open |
| Brightspace (p.19–22) | Waterfall? SCRUM? DevOps? | left open |

Argue from the product's properties: regulation, safety, rate of change, whether you operate it.

| Model | Shape | Change handled by | Best fit |
| --- | --- | --- | --- |
| Waterfall | Linear phases, documents between them | Going back one phase | Stable, well-understood requirements |
| V-model | Each design level paired with a test level | Same as waterfall | Safety-critical work needing traceable tests |
| Spiral | Risk-driven loops through four quadrants | Each loop re-plans around the top risk | Large, high-risk projects |
| Scrum | 1–4 week sprints from a ranked backlog | Re-rank the backlog each sprint | Changing requirements, frequent delivery |
| R-Scrum | Scrum plus QA checks and hardening sprint | Backlog plus non-conformance reports | Regulated products (medical devices) |
| DevOps | Dev loop linked to operations loop | Incidents and change requests feed the backlog | Services you run continuously |
| Open source | Use, itch, implement, submit, integrate | Any user can contribute | Community-developed software |

### Check yourself

**Q1.** Draw the V-model and explain the relationship between its two sides. How does it differ from waterfall?

**Answer.** Left, top down: analysis, system design, detailed design, implementation. Right, bottom up: unit, functional, system, acceptance test. Each test level verifies the design level opposite it (unit ↔ implementation, functional ↔ detailed design, system ↔ system design, acceptance ↔ analysis), so tests trace to specifications. Waterfall has the same phases in a line, with feedback only to the previous phase and no pairing.

**Q2.** Why is the spiral model called a "meta-model"? Name its four quadrants.

**Answer.** It prescribes no fixed sequence: each loop is shaped by the main remaining risk, so a loop can be prototyping, a waterfall step or something else; it is a model for choosing and combining models. Quadrants: determine objectives, alternatives and constraints; evaluate alternatives and identify and resolve risks (prototypes); develop and verify the next-level product; plan the next phase.

**Q3.** Choose a process for (a) an MRI scanner, (b) a mobile app, (c) Brightspace, and justify each.

**Answer.** (a) R-Scrum (the slide's answer): a regulated, safety-critical device needs evidence, so Scrum's sprints are kept but with a Dev. Check per task, quality control of designs, a hardening sprint and a QA checkpoint raising non-conformance reports. (b) Scrum, plus DevOps if it has a back end: requirements change fast and frequent releases bring user feedback. (c) DevOps: a hosted service run continuously and updated in place, so its monitoring loop feeds incidents back into the backlog. Waterfall suits neither (b) nor (c), as requirements keep changing.

## L3 · Configuration management

[Slides](pdf/dp/config-mgt-lecture-slides-notes.pdf) · 33 slides

**Likely in the exam:** define CM and configuration (five parts), compare file, commit and change-set versioning (Config 4 example), branching and merging, distributed workflow, the Git commands and caveats (learning objectives p.2: define configuration, understand CM, apply CM with Git).

### CM, SCM and configurations

**Configuration management (p.5):** keeps track of changes to a product's specification (requirements), design, implementation and deployment, so a delivered piece of functionality can be traced back from deployment to the original requirement. **SCM (p.6)** is CM for software: requirements, design, source code, executables and the tools that create them.

```text
requirement ──► design ──► source code ──► executable ──► deployment
     ◄─────────────── trace back with CM ──────────────────────
```

A **configuration** is the specific versions of (p.7):

1. each module that implements the product;
2. the compiler and other build tools;
3. externally supplied components (databases, UI frameworks);
4. tests and test data;
5. requirements and design artifacts.

All five are needed to rebuild exactly what a customer has: a different compiler or library version can change behaviour. Source code alone is not a configuration.

**CM in agile (p.26).** In waterfall, CM records e.g. which requirements version a design came from. Agile still needs CM: acceptance tests replace functional specifications, so you must track which test versions apply to which software versions.

### Three approaches to version control

| Approach | Tools | What is recorded | Configuration is | Problem |
| --- | --- | --- | --- | --- |
| 1. File versioning | RCS (Tichy, 1985), SCCS | Each file's versions, independently | A list of file versions kept elsewhere; files checked out one by one | Configs recorded ad hoc; removed files hard to track |
| 2. Commit versioning | CVS (Grune, 1986), SVN | All files changed in a commit, one version ID per commit | A set of file versions managed together | History must live in a central repository |
| 3. Change sets | Git, Mercurial, Darcs, Bazaar, Monotone | Operations (add, delete, change) turning one version into the next; each has a unique hash | A sequence of change sets applied to a baseline | Reordering or skipping may fail (dependencies) |

"Modern version control systems are based on change sets" (p.16).

**File versioning (p.9–10).** Configurations written down beside the tool:

```text
 a       b       c        configuration (recorded by hand)
 a1      b1      c1       Config 1 = {a1, b1, c1}
 a2      b2      c2       Config 2 = {a2, b2, c2}
 a3      b3      c3       Config 3 = {a3, b3, c3}
 a4              c4       Config 4 = {a4, b3, c4}    only a and c changed
                 c5       Config 5 = {a4, b3, c5}    only c changed
```

To get Config 4 back: find the list, then check out a4, b3, c4 individually. Error-prone, and nothing records a deleted file.

**Commit versioning (p.12–15).** The tool records each configuration as a numbered snapshot (b3 is carried into Config 4 unchanged), so you check out commit 4 and get every file. One central server:

```mermaid
sequenceDiagram
  participant ws1 as Workspace 1
  participant S as Central server
  participant ws2 as Workspace 2
  S->>ws1: 1. checkout latest version
  S->>ws2: 2. checkout same version
  ws1->>S: 3. commit changes
  S->>ws2: 4. update (merge ws1's commit into ws2)
  ws2->>S: 5. commit
```

Checkout = copy a version from the central repo; commit = new snapshot there; update = bring your workspace to the latest commit, merging with your changes. You must update before committing so you do not overwrite others' work.

### Change sets, branching and merging

A change set is the set of changes that turns one configuration into another (p.17–18).

```text
 a1          b1          c1  ············┐
 │ CS1: a1→a2, b1→b2, c1→c2              ┆
 a2          b2          c2              ┆
 │ CS2: a2→a3, b2→b3, c2→c3              ┆
 a3          b3          c3              ┆
 │ CS3: a3→a4,           c3→c4           ┆
 a4                      c4              ┆
                         CS4: c1→c5 ◄────┘  (applied straight to c1)
                         c5
```

```text
Config 3 = baseline + CS1 + CS2         = a3 b3 c3
Config 4 = baseline + CS1 + CS2 + CS3   = a4 b3 c4
```

**Commit vs change set.** Commit systems also store diffs to save space; the difference is conceptual. A change set is independent of any snapshot (CS4 applies to c1), so in theory it applies to any version. In practice it is recorded as edits at specific line numbers; if those lines are not in the target, it fails. So change sets are normally applied in historical order.

**Branching and merging.** Branch = mark a point in the change-set history and keep working. Merge = apply the branch's change sets to the mainline. "Branching in Subversion is extremely painful; branching in Git is so easy it's possibly done too often" (p.18).

```mermaid
flowchart LR
  v1 --> v2 --> v3 --> v4 --> v5 --> v6 --> vd["..."] --> vn
  v2 -->|"branch"| v1a --> v2a --> v3a --> REL["Release"]
  v2a -->|"merge"| v5
  v3a -->|"merge"| v6
  REL -->|"merge"| vn
```

The branch leaves at v2 and is merged into the mainline several times (v5, v6, vn). A merge can happen locally or follow a push or pull.

### Distributed workflow and Git

Change-set systems are always **distributed** (p.20): no global history is needed, every workspace has a local repository, changes are committed locally and pushed or pulled between repositories. A **bare** repository on a server (e.g. GitHub) is a known location and backup that developers clone once and push and pull through (p.21–22). Darcs is written in Haskell.

```mermaid
sequenceDiagram
  participant W1 as ws1
  participant R1 as repo1
  participant S as Server
  participant R2 as repo2
  participant W2 as ws2
  S-->>R1: 0. clone
  S-->>R2: 0. clone
  W1->>R1: 1. commit
  R1->>S: 2. push
  W2->>W2: 3. edit
  S->>R2: 4. pull (brings developer 1's changes)
  W2->>W2: 5. resolve conflicts
  W2->>R2: 6. commit
  R2->>S: 7. push
  S->>R1: 7. pull
```

| Command | What it does | When |
| --- | --- | --- |
| `git clone` | Copy a remote repository | Once only |
| `git add` | Stage files for the next commit | Before each commit |
| `git commit` | Create a change set from the staged files | Often |
| `git pull` | Fetch others' change sets and merge them with yours | Often; at least before pushing |
| `git push` | Send your change sets to the remote | When stable enough for colleagues |

```bash
git clone https://remote-server/path/to/remote/repo   # 1. once only
# 2. edit files in your local workspace
git add changed-files                                  # 3. stage
git commit -m "Fixed YAML syntax errors"               # 4. message says why
git pull origin master                                 # 5. get teammates' changes
# 6. resolve any conflicts, then add and commit
git push origin master                                 # 7. share your commits
```

In the slides' example (p.31–32), Stig makes two commits for two logical changes and pushes; Fahimeh clones, fixes the YAML, commits with a message, **pulls before she pushes**, then pushes.

**Caveats (p.34–37).**

1. Write a meaningful commit message: the log is the history of why.
2. `git pull` may cause a **merge conflict**: someone else changed the same part of a file. Edit to the correct combined content, then add and commit.
3. **Never, EVER use `--force`**: it can erase remote history or push broken code that corrupts everyone's workspace.

**Why not Dropbox or OneDrive (p.38).** They only do file versioning (solved 30 years ago: no configurations, no history of why); they publish changes almost immediately (you want to commit locally and push after testing); and they have no merge: "he who writes last writes loudest", so one person's work is lost.

### Check yourself

**Q1.** Define configuration management and list what a software configuration consists of. Why does agile still need CM?

**Answer.** CM tracks changes to a product's requirements, design, implementation and deployment so delivered functionality can be traced back to its requirement. A configuration is the specific versions of each module, the compiler and build tools, external components, tests and test data, and requirements and design artifacts. In agile, acceptance tests replace specifications, so you must track which test versions go with which software versions.

**Q2.** Config 4 = {a4, b3, c4}. How is it recorded with file versioning, commit versioning and change sets, and what is each approach's weakness?

**Answer.** File (RCS): a list {a4, b3, c4} kept by hand outside the tool, each file checked out separately; ad hoc and removed files are lost. Commit (CVS, SVN): snapshot number 4 in the central repository; needs a central server and branching is painful. Change sets (Git): baseline + CS1 + CS2 + CS3, each with a hash; change sets are line edits, so they must normally be applied in order.

**Q3.** Why are change-set systems distributed, and why is branching easy in them? Give the Git workflow in order and the rule about `--force`.

**Answer.** A change set does not depend on a snapshot, so no global history is needed; each workspace has a local repository and pushes or pulls to others, with a bare server repo optional. Branch = mark a point in the history; merge = apply the branch's change sets to the mainline. Workflow: clone, edit, add, commit, pull, resolve conflicts, push. Never use `--force`: it can erase remote history or push broken code.

## L4 · Formal methods (Z)

[Slides](pdf/dp/formal-methods-lecture-slides-notes.pdf) · 15 slides

**Likely in the exam:** read and write Z schemas (axiomatic definitions, state schema invariants, Δ, ?, ', pre and post-conditions), the two elevator state machines and the timing diagram, and "What's missing?" (objective 3 p.5: "critique formal development methods"; Z example p.11–13).

### Specification and notations

"Process, revised" (p.4) splits waterfall's analysis phase in two: **acquisition** (gather requirements from stakeholders, informally) then **specification** (state behaviour precisely), before system design. Formal methods work on the specification step.

A specification is (p.5): (formal) constraints on system behaviour; (formal) specification of system behaviour; **what, but not how**. E.g. "the door must be closed while the elevator moves", not which sensor or algorithm. A formal one has precise meaning, so you can check it for consistency and prove a design meets it.

| Notation (p.6) | Strength | Weakness |
| --- | --- | --- |
| Natural language | Anyone can read it | Ambiguous; easy to leave gaps |
| UML (state machines, timing diagrams) | Visual; behaviour over states and time | Semi-formal; can miss cases |
| Z | Mathematical; precise; can be reasoned about and proved | Harder to read; needs training |

### The elevator: constraints, state machines, timing

Seven constraints (p.7):

1. Door must be closed when the elevator is moving; the elevator must not move when the door is open.
2. Door should only open when the elevator reaches a floor; closed between floors.
3. Once open, the door stays open for a certain amount of time.
4. The door stops closing if something obstructs it.
5. Visit every specified floor in the current direction before changing direction.
6. Update the list of specified floors at every stop.
7. Reverse direction at the highest (lowest) floor if there are pending requests the other way.

Note the vagueness: "a certain amount of time", "something obstructs".

**First try (p.8): two separate machines.**

```mermaid
flowchart LR
  subgraph Elevator
    MV["moving"] -->|"arrived"| ST["stationary"]
    ST -->|"(boarded OR timeout) AND pending request"| MV
  end
  subgraph Door
    CL["closed"] -->|"arrived OR summoned to current floor"| OP["open"]
    OP -->|"!blocked AND timeout"| CL
  end
```

It captures constraints 3 and 4 (`!` = NOT), but the machines are independent: nothing stops "moving" while the door is "open", so constraint 1, the key safety rule, is not enforced.

**Second try (p.9): one combined machine.**

```mermaid
stateDiagram-v2
  moving --> stationary : arrived
  stationary --> open
  open --> closed : timeout
  closed --> moving : pending request
  closed --> stationary : no pending request
```

"moving" can only be entered from "closed", so constraint 1 holds by construction. Cost: obstruction and summoning to the current floor are no longer shown.

**Timing diagram (p.10).**

```text
time ─────────────────────────────────────────────────────►
door      │   open        │    closed          │   open
elevator  │   stationary  │    moving          │   stationary
                          ▲                    ▲
                       boarded              arrived
```

On "boarded" the door closes, then the elevator moves; on "arrived" it stops, then the door opens. Constraint 1 shown over time.

### Z notation

| Symbol | Meaning |
| --- | --- |
| `ℤ` | the integers |
| `x : T` | x is a member of type (set) T |
| `==` | abbreviation: names a set |
| `a .. b` | integers from a to b inclusive |
| `∈`, `∉` | is / is not an element of |
| `⇒`, `∨`, `≠` | implies, or, not equal |
| `≙` | is defined as (builds a schema from others) |
| schema box | declarations above the line, predicates below |
| `ΔS` | operation may change state S; brings in S (before) and S' (after) |
| `x?` | input to the operation |
| `x'` | value of x after the operation |

Not in slides: `x!` is an output; `ΞS` reads S without changing it.

**Constants and types (p.11).** An axiomatic definition (unnamed box) and an abbreviation:

```text
│ topFloor : ℤ
│ groundFloor : ℤ
├──────────────────
│ groundFloor < topFloor            (at least two floors)

FLOORS == groundFloor .. topFloor
```

If groundFloor = 0 and topFloor = 5, FLOORS = {0, ..., 5}; with groundFloor = −2 and topFloor = 3, FLOORS = {−2, ..., 3}, six floors.

**State schema (p.12).** Also `noFloor : ℤ` with `noFloor ∉ FLOORS`, a "no floor" marker (declared, never used).

```text
┌─ ElevatorState ────────────────────────────────────────
│ motorState : DIRECTION
│ door : DOOR
│ thisFloor : FLOORS
├────────────────────
│ thisFloor = topFloor    ⇒ motorState ∈ {stopped, down}
│ thisFloor = groundFloor ⇒ motorState ∈ {stopped, up}
│ door ≠ closed           ⇒ motorState = stopped
└────────────────────────────────────────────────────────
```

The predicates are **state invariants**: they hold before and after every operation. DIRECTION includes up, down, stopped; DOOR includes closed (the slides do not define either type).

| Invariant | Meaning | Constraint |
| --- | --- | --- |
| `thisFloor = topFloor ⇒ motorState ∈ {stopped, down}` | cannot go up from the top | physical limit, part of 7 |
| `thisFloor = groundFloor ⇒ motorState ∈ {stopped, up}` | cannot go down from the ground | physical limit, part of 7 |
| `door ≠ closed ⇒ motorState = stopped` | door not closed → motor stopped | constraint 1 |

Worked check, FLOORS = {0..5}:

| thisFloor | motorState | door | Valid? | Why |
| --- | --- | --- | --- | --- |
| 5 | down | closed | yes | at top, going down is allowed |
| 5 | up | closed | no | breaks invariant 1 |
| 0 | down | closed | no | breaks invariant 2 |
| 3 | up | open | no | breaks invariant 3 |
| 3 | stopped | open | yes | door open while stopped |

"door ≠ closed" (not "door = open") also covers half-open or closing states.

### Z operations

Each has `ΔElevatorState` and an input `sensor? : FLOORS`, the floor the position sensor reports (p.13).

```text
┌─ MoveUp ──────────────────────────────
│ ΔElevatorState
│ sensor? : FLOORS
├────────────────────
│ motorState = up
│ sensor? ∈ {thisFloor, thisFloor + 1}
│ thisFloor' = sensor?
└───────────────────────────────────────

┌─ MoveDown ────────────────────────────
│ ΔElevatorState
│ sensor? : FLOORS
├────────────────────
│ motorState = down
│ sensor? ∈ {thisFloor − 1, thisFloor}
│ thisFloor' = sensor?
└───────────────────────────────────────

┌─ StableState ─────────────────────────
│ ΔElevatorState
│ sensor? : FLOORS
├────────────────────
│ motorState = stopped
│ sensor? = thisFloor
│ thisFloor' = sensor?
└───────────────────────────────────────

Move ≙ MoveUp ∨ MoveDown ∨ StableState
```

- **Preconditions** (unprimed, the state before): in MoveUp, `motorState = up` and the sensor reads this floor (still travelling) or the next one up (just arrived).
- **Postcondition** (primed, the state after): `thisFloor' = sensor?`.
- **Move** is the disjunction: whatever the motor is doing, one operation applies.

Worked example, FLOORS = {0..5}, before: thisFloor = 2, motorState = up, door = closed.

```text
sensor? = 2  → MoveUp applies (2 ∈ {2, 3}); thisFloor' = 2   (between floors)
sensor? = 3  → MoveUp applies (3 ∈ {2, 3}); thisFloor' = 3   (arrived at 3)
sensor? = 4  → MoveUp does not apply (4 ∉ {2, 3}): sensor jumped a floor
sensor? = 1  → MoveUp does not apply; MoveDown needs motorState = down
```

Edge case: at topFloor = 5, thisFloor + 1 = 6 ∉ FLOORS, but the invariant already forbids motorState = up there, so the spec is consistent.

### What's missing?

The slides end with "What's missing?" (p.14) and a news story (p.15) about a golfer who fell three floors down a lift shaft. No answer is given; compare the spec with the constraints.

| Constraint | In the Z spec? |
| --- | --- |
| 1. Door closed while moving | Yes: `door ≠ closed ⇒ motorState = stopped` |
| 2. Door opens only at a floor | No: nothing links the door to being at a floor |
| 3. Door stays open for a time | No: no time at all |
| 4. Stop closing if obstructed | No |
| 5–6. Request list, visit in direction | No: no list of requests |
| 7. Reverse at the end | Only partly: invariants stop motion past top/ground; no reversal |

Also missing:

- **No door or motor operations**: only the floor number changes.
- **Unconstrained after-values**: MoveUp does not mention `door'` or `motorState'`, so in Z they are free (limited only by the invariant); the door could open mid-journey. Fix: add `door' = door`, `motorState' = motorState`.
- **One door**: real lifts have a landing door per floor; the lift-shaft accident (a landing door opening with no car) cannot even be expressed. (Interpretation.)

Lesson: a formal spec only protects what it states; a proof is correct with respect to the spec, not to reality.

### Check yourself

**Q1.** State the `ElevatorState` invariants. What do `Δ`, `?` and `'` mean? If thisFloor = 2, motorState = up and sensor? = 3, what does MoveUp do?

**Answer.** At the top floor the motor is stopped or down; at the ground floor stopped or up; if the door is not closed the motor is stopped (constraint 1). `ΔElevatorState`: the operation may change the state, with before and primed after versions, both satisfying the invariant. `sensor?` is an input; `thisFloor'` is the value after. The precondition holds (motorState = up, 3 ∈ {2, 3}), so thisFloor' = 3.

**Q2.** Write an `OpenDoor` operation schema and identify its pre and post-conditions.

**Answer.**

```text
┌─ OpenDoor ────────────────────────────
│ ΔElevatorState
│ sensor? : FLOORS
├────────────────────
│ motorState = stopped        (pre)
│ door = closed               (pre)
│ sensor? = thisFloor         (pre: at a floor)
│ door' = open                (post)
│ motorState' = stopped       (post)
│ thisFloor' = thisFloor      (post)
└───────────────────────────────────────
```

Preconditions use unprimed names, postconditions primed ones. Stating `motorState'` and `thisFloor'` avoids MoveUp's gap of free after-values; the invariant `door ≠ closed ⇒ motorState = stopped` still holds afterwards.

**Q3.** Why was the first elevator state machine inadequate, and name three things the Z specification misses.

**Answer.** It used two independent machines, so the elevator could be moving with the door open; the combined machine fixes this because moving is only reachable from closed. The Z spec has no door or motor operations; no time, obstruction, request list or reversal (constraints 3–7); does not require the door to open only at a floor (constraint 2); and leaves `door'` free in MoveUp, so the door could open between floors.

## L5 · Functional programming

[Slides](pdf/dp/functional-prog-lecture-slides-notes.pdf) · 29 slides

**Likely in the exam:** the five features, each with its Haskell vs C/Python contrast: referential transparency (why `x = incr 1 x` fails), tail recursion (trace `fibtr`, naive vs tail), lazy evaluation (`zip [1..]`), type inference (`incr "foo" 10` in three languages), and `map`/`foldr`/`foldl` (features p.4, traces p.16, folds p.28).

### The five features

| Feature | One-line meaning |
| --- | --- |
| Referential transparency | `y = f(x)` means equality, so `y` can be replaced by `f(x)` anywhere |
| Tail recursion | the recursive call is the last action, so it can run as a loop |
| Lazy evaluation | an expression is evaluated only when its value is needed |
| Type inference | the compiler works out the types and rejects mistakes before running |
| Higher-order functions | functions take other functions as arguments (`map`, `foldr`) |

Not every functional language has all five (Lisp has no static type inference); Haskell has all five. Lineage for context: Lisp 1956 (McCarthy) → Scheme 1975; ML 1973 → OCaml → F#; Miranda 1985 → Haskell 1990, pure functional. Lisp is prefix: `(defun incr (n a) (+ n a))`; Scheme: `(define incr (lambda (n a) (+ n a)))`.

### Referential transparency

In maths, `y = f(x)` means y **is** f(x), so wherever y occurs you can substitute its value (p.6). With `f(a, n) = n + a`, a = 2, n = 1: y = 3 everywhere.

In the C family (C, C++, C#, Java, JavaScript) `y = f(x)` is **assignment**: the memory location y receives a value, and can later receive another (p.7):

```c
y = incr(a, n);   /* y is 3 here */
y = 7;            /* ... and 7 here */
```

In a functional language this is impossible in one scope: it would claim 3 = 7 (p.8).

**Same computation, two styles (p.9–10).** C overwrites the global `x` twice: `x = incr(1, x); x = incr(2, x);` → 3. Haskell names each value instead:

```haskell
incr a n = a + n

main = putStrLn $ show $ incr 2 $ incr 1 0      -- prints 3; $ = apply, low precedence

main = let x   = 0
           x'  = incr 1 x       -- 1
           x'' = incr 2 x'      -- 3
       in putStrLn $ show x''   -- prints 3
```

(The slide prints `show $ x`, which would print 0, and writes `putstrln`; the correct name is `putStrLn`.)

**What does not compile (p.11):**

```haskell
main = let x = 0
           x = incr 1 x       -- error: conflicting definitions of x
       in putStrLn $ show x
```

`let` **binds** a value to a name once per scope. (`x = incr 1 x` would be circular anyway.) C-family `const` / Java `final` emulate this style.

**Loops without assignment (p.11–12).** Use recursion; each call gets a new `i`:

```haskell
incr' i a n = if i == n then reverse a else incr' (i + 1) (i : a) n
incr' 0 [] 3   -- [] → [0] → [1,0] → [2,1,0] → reverse → [0,1,2]

do_something i = i + 10
loop i a n f = if i == n then reverse a else loop (i + 1) ((f i) : a) n f
loop 0 [] 10 do_something    -- [10,11,...,19]
map do_something [0..9]      -- the same, with the built-in higher-order map
```

`:` (cons) adds to the front of a list, so the list is built backwards and reversed at the end.

### Tail recursion

**Naive Fibonacci (p.14–15).** F0 = 0, F1 = 1, Fn = Fn−1 + Fn−2.

```haskell
fib 0 = 0
fib 1 = 1
fib n = fib (n-1) + fib (n-2)     -- equations tried top to bottom (pattern matching)
```

"The current call requires the results of the next call": after `fib (n-1)` returns, the caller must still add, so every frame stays on the stack and **the stack grows with each call**. Values are also recomputed:

```text
fib 4
├── fib 3
│   ├── fib 2
│   │   ├── fib 1 = 1
│   │   └── fib 0 = 0
│   └── fib 1 = 1
└── fib 2              <- computed a second time
    ├── fib 1 = 1
    └── fib 0 = 0
= 3     (9 calls for n = 4; exponential in n)
```

**Tail-recursive version (p.15):**

```haskell
fibtr n = fib' n (0, 1)
fib' 0 (a, _) = a
fib' n (a, b) = fib' (n-1) (b, a+b)
```

The pair is **(current, next)**; each step shifts it one place up the sequence and decrements the counter; at 0 the first element is the answer (`_` = ignore). It computes "from the bottom up".

**Traces (p.16):**

```text
fibtr 0 = fib' 0 (0,1) = 0
fibtr 1 = fib' 1 (0,1) = fib' 0 (1,1) = 1
fibtr 2 = fib' 2 (0,1) = fib' 1 (1,1) = fib' 0 (1,2) = 1
fibtr 3 = fib' 3 (0,1) = fib' 2 (1,1) = fib' 1 (1,2) = fib' 0 (2,3) = 2
fibtr 4 = fib' 4 (0,1) = fib' 3 (1,1) = fib' 2 (1,2) = fib' 1 (2,3) = fib' 0 (3,5) = 3
fibtr 5 = fib' 5 (0,1) = fib' 4 (1,1) = fib' 3 (1,2) = fib' 2 (2,3) = fib' 1 (3,5) = fib' 0 (5,8) = 5
```

- Each element is computed once: n steps, not exponential.
- The recursive call is the **last thing the function does**; nothing waits for it. That is a **tail call**.
- "The tail recursive implementation passes all of the current state to the next call. The compiler can turn this into an iteration": the frame is reused, constant stack.

**Infinite recursion (p.17–19).**

| Language | Code | Behaviour |
| --- | --- | --- |
| C | `void eternity() { eternity(); }` | new frame per call → `Segmentation fault (core dumped)` |
| Scheme | `(define eternity (lambda (x) (eternity x)))` | tail call reuses the frame → runs forever |
| Haskell | `eternity = eternity` | just a definition; lazily, nothing happens until its value is demanded |

### Lazy evaluation

Evaluate an expression only when, and only as far as, its value is needed, so infinite structures work. C numbers the words of a sentence with a mutable counter in a `strsep` loop (p.21). Haskell (p.22):

```haskell
zip [1..] $ words "Haskell uses lazy evaluation, so an infinite sequence of numbers is only evaluated as needed"
-- [(1,"Haskell"),(2,"uses"),(3,"lazy"),(4,"evaluation,"),(5,"so"), ... ,(15,"needed")]
```

`[1..]` is infinite; `words` splits on whitespace; `zip` pairs elements and **stops at the shorter list**, so only 15 numbers are ever produced. In an eager language building `[1..]` would never finish.

### Type inference

The compiler deduces every type without declarations and rejects type errors at **compile time** (p.23–26).

```haskell
incr a n = a + n        -- inferred: incr :: Num a => a -> a -> a
incr "foo" 10
-- error: • No instance for (Num [Char]) arising from a use of 'incr'
```

`+` needs a `Num` type; `"foo"` is `[Char]`, not a number, so the program is never built.

| `incr "foo" 10` in | When is the error found? | What happens |
| --- | --- | --- |
| Haskell | compile time | `No instance for (Num [Char])`, program not built |
| Python | run time | `TypeError: unsupported operand type(s) for +: 'int' and 'str'`, only if that line runs |
| C | never | converts "foo" to its memory address: a different garbage number each run |

"At least Python catches the error at runtime"; a bad call in a rarely used branch can still ship to users.

### Higher-order functions

Take functions as arguments (p.28). **`map`** applies a function to every element; **`reduce`/fold** accumulates the applications into a single result.

```haskell
do_something i = i + 10
let accum x a = a + do_something x
in foldr accum 0 [0..9]          -- 145
```

Sum of (x + 10) for x = 0..9 = 45 + 10 × 10 = 145.

```haskell
foldr f a []     = a
foldr f a (x:xs) = f x (foldr f a xs)     -- NOT tail recursive
foldl f a []     = a
foldl f a (x:xs) = foldl f (f a x) xs     -- tail recursive
```

(The slide writes foldr's base case as `= z`; it must be `a`.) `(x:xs)` = head and tail.

- **foldr**: the recursive call is an argument to `f`, so `f` waits on the stack for it. Not tail recursive.
- **foldl**: the recursive call is the whole result; the new accumulator is computed first. Tail recursive.

```text
foldr (+) 0 [1,2,3] = 1 + (2 + (3 + 0))           = 6   groups from the right
foldl (+) 0 [1,2,3] = ((0 + 1) + 2) + 3           = 6   groups from the left
foldr (-) 0 [1,2,3] = 1 - (2 - (3 - 0))           = 2
foldl (-) 0 [1,2,3] = ((0 - 1) - 2) - 3           = -6
```

foldr calls `f x acc` (element first), foldl calls `f acc x`; hence `accum x a`. Lazy `foldl` still builds the unevaluated sum; `Data.List.foldl'` forces each step.

"So what?" (p.29): errors found earlier (types), easier reasoning (no hidden state changes), loops without mutable variables (recursion, map, folds), and tail recursion makes that recursion as cheap as a loop.

### Check yourself

**Q1.** Define referential transparency. Why does `main = let x = 0; x = incr 1 x in putStrLn $ show x` not compile, and how do you fix it?

**Answer.** `y = f(x)` is a mathematical equality, so y can be replaced by f(x) or its value anywhere without changing meaning. `let` binds a name once per scope, so a second `x` is a conflicting definition (and would be circular). Fix: `let x = 0; x' = incr 1 x in putStrLn $ show x'`, which prints 1. In C, `=` is assignment, so reassigning is legal.

**Q2.** Trace `fibtr 5` and explain why it is better than naive `fib`.

**Answer.** `fib' 5 (0,1) → fib' 4 (1,1) → fib' 3 (1,2) → fib' 2 (2,3) → fib' 1 (3,5) → fib' 0 (5,8) = 5`. The pair (current, next) slides up, so each number is computed once (n steps), and the recursive call is the last action carrying all the state, so the compiler turns it into a loop with constant stack. Naive `fib` must wait to add both results, so the stack grows, and it recomputes values: exponential time.

**Q3.** Evaluate `map do_something [0..9]` and `foldr accum 0 [0..9]` (with `do_something i = i + 10`, `accum x a = a + do_something x`), and `zip [1..] $ words "Haskell uses lazy"`. Which fold is tail recursive?

**Answer.** `[10,11,...,19]`; 45 + 100 = 145; `[(1,"Haskell"),(2,"uses"),(3,"lazy")]` (lazy `[1..]`, zip stops at the shorter list). `foldl f a (x:xs) = foldl f (f a x) xs` is tail recursive; `foldr f a (x:xs) = f x (foldr f a xs)` is not, because `f` waits for the recursive result.

## L6 · Logic programming (Prolog)

[Slides](pdf/dp/logic-prog-lecture-slides-notes.pdf) · 16 slides

**Likely in the exam:** facts, rules and queries (syntax, "if"/"or"/"and", constants vs variables), how a query is proved (unification, backtracking, "not clairvoyant"), writing small rules, tracing tail-recursive `fibtr`, and the expert-system rule format (features p.3, p.7, Fibonacci p.8–10, rules p.11). Prolog: Colmerauer and Roussel, 1970s; Japan's Fifth Generation project, 1980s.

### Facts, rules and queries

| Part (p.3) | Meaning |
| --- | --- |
| **Facts** | things that are true in the "world" of interest |
| **Rules** | define relationships among things in the world |
| **Queries** | inferences that can be computed from the facts and rules |

```prolog
man(socrates).
man(sophroniscus).        % father of Socrates
woman(phaenarete).        % mother of Socrates

human(X) :- man(X).
human(X) :- woman(X).
mortal(X) :- human(X).
immortal(X) :- goddess(X).
immortal(X) :- god(X).
```

- Constants are **lower case**; variables start with a **capital**. `%` starts a comment.
- `:-` reads **"if"**; two clauses with the same head mean **"or"**; `,` in a body means **"and"**.

```prolog
?- man(sophroniscus).
true.
?- man(X).
X = socrates ;
X = sophroniscus.
?- mortal(socrates).
true .
```

A query without variables answers true/false; with a variable it returns a **binding**, and `;` asks for the next. Facts are tried in written order. `true .` means there may be more alternatives and the user stopped.

```mermaid
flowchart TD
  Q["?- mortal(socrates)"] --> R1["rule: mortal(X) :- human(X), X = socrates"]
  R1 --> G1["goal: human(socrates)"]
  G1 --> R2["try rule 1: human(X) :- man(X)"]
  R2 --> G2["goal: man(socrates)"]
  G2 --> F["fact man(socrates) matches"]
  F --> T["true"]
```

**Not clairvoyant (p.7).** `?- goddess(aphrodite).`, `woman`, `man` and `mortal(aphrodite)` are all `false`: "Aphrodite's father is Uranus, a god. That's the only fact we have about her", and it is not in the program. `false` means "not provable" (closed-world assumption, background), not "proven untrue". Adding `goddess(aphrodite).` makes `immortal(aphrodite)` true.

### Unification and backtracking, worked (not in slides)

Prolog matches a goal against a fact or rule head by **unification**: two terms unify if they are identical, or if variables can be bound to make them identical. A variable unifies with anything; constants only with themselves; compound terms if name and arity match and every argument unifies.

```text
man(X)            = man(socrates)       → X = socrates
fib1(0, A, _, A)  = fib1(0, 3, 5, F)    → A = 3, then F = A = 3
man(socrates)     = man(plato)          → fail (different constants)
human(X)          = mortal(X)           → fail (different predicate names)
```

If a goal fails, Prolog **backtracks** to the most recent choice and tries the next clause. Trace of `?- human(X).`:

```text
clause 1: human(X) :- man(X)
  man(X) = man(socrates)          → X = socrates        (user types ;)
  retry man(X): man(sophroniscus) → X = sophroniscus    (;)
  no more man/1 facts → backtrack to the next human/1 clause
clause 2: human(X) :- woman(X)
  woman(X) = woman(phaenarete)    → X = phaenarete
no more clauses → no further answers
```

So `?- mortal(phaenarete).` fails on `man(phaenarete)`, backtracks to the `woman` clause, and answers `true`. Clauses are tried top to bottom, body goals left to right.

### Fibonacci in Prolog

Prolog has no return values: a function becomes a **relation** with an extra result argument. `is` **evaluates arithmetic** (`N1 is N-1`); plain `=` would only bind the unevaluated term `N-1`.

**Naive (p.8–9):**

```prolog
fib(0, 0).
fib(1, 1).
fib(N, F) :- N1 is N-1, N2 is N-2, fib(N1, F1), fib(N2, F2), F is F1+F2.

?- fib(10, N).
N = 55 .
?- fib(40, N).
ERROR: Stack limit (1.0Gb) exceeded
ERROR:   Stack depth: 39, last-call: 3%, Choice points: 3,485,204
```

Two reasons it blows the stack: (1) as in Haskell, each call makes two more, so calls grow exponentially; (2) the facts overlap the general rule (`fib(1, F)` matches both), so each success leaves a **choice point** whose memory cannot be freed. Typing `;` would recurse into negative N. Fix (background): put `N > 1` first in the rule body.

**Tail-recursive (p.10), "compare to the Haskell implementation":**

```prolog
fibtr(0, 0).
fibtr(N, F) :- fib1(N, 0, 1, F).

fib1(0, Answer, _, Answer).
fib1(N, A, B, Answer) :- N1 is N-1, B1 is A + B, fib1(N1, B, B1, Answer).
```

Arguments: (counter, current, next, Answer), mirroring Haskell's `fib' n (a, b)`. The base case uses `Answer` twice, so at 0 the final answer is **unified** with the current value; the query's `F` is passed down unchanged and filled in at the bottom.

```text
fibtr(4, F)
→ fib1(4, 0, 1, F)
→ fib1(3, 1, 1, F)      N1 = 3, B1 = 0+1 = 1
→ fib1(2, 1, 2, F)      B1 = 1+1 = 2
→ fib1(1, 2, 3, F)      B1 = 1+2 = 3
→ fib1(0, 3, 5, F)      B1 = 2+3 = 5
  matches fib1(0, Answer, _, Answer) with Answer = 3
F = 3
```

The recursive call is the last goal, so it runs in constant stack (last-call optimisation).

### "Traditional" AI: expert systems

An expert system encodes a domain expert's knowledge as **condition → action rules** run by a rule engine. The lecturer marks assignments with one built on Prolog (p.11–16). Format: `rule NAME: [COND1, ...] ==> [ACTION1, ...]`.

```prolog
rule mA_1: [ fileExists == no ] ==>
  [ withdraw(score(partA, _)),
    withdraw(comment(partA, 'summary', _, _, _)),
    recommend(score(partA, '0')),
    recommend(comment(partA, 'summary', '', '', 'No research question su...')),
    assert(filesOK, no) ].
rule mA_2: [ fileExists == yes, isYAML == no ] ==>
  [ ..., recommend(score(partA, 'x')), ..., assert(filesOK, no) ].
% mA_3: dataset ID missing; mA_4: dataset ID does not match
rule mA_5: [ fileExists == yes, isYAML == yes,
    datasetIDPresent == yes, datasetIDmatches == yes ] ==>
  [ ..., recommend(score(partA, 'good')), ..., assert(filesOK, yes) ].
```

| Action | Effect |
| --- | --- |
| `withdraw(X)` | remove any earlier recommendation matching X (`_` matches anything) |
| `recommend(X)` | propose a score or comment for the marker |
| `assert(F, V)` | add a new fact, e.g. `filesOK = no`, for later rules |

```mermaid
flowchart TD
  A{"fileExists?"} -- no --> R1["mA_1: score 0, filesOK no"]
  A -- yes --> B{"isYAML?"}
  B -- no --> R2["mA_2: score x, Invalid YAML syntax"]
  B -- yes --> C{"datasetIDPresent?"}
  C -- no --> R3["mA_3: score x, Dataset ID missing"]
  C -- yes --> D{"datasetIDmatches?"}
  D -- no --> R4["mA_4: score x, Dataset ID does not match"]
  D -- yes --> R5["mA_5: score good, filesOK yes"]
```

- **Facts from the rubric (p.13–14).** The marker answers Yes/No questions on a spreadsheet rubric; rules such as `rule rA1y: [ 'A1' == 'Yes' ] ==> [ assert(fileExists, yes) ].` turn answers into facts, and `...comment` rules copy the marker's comments into the feedback. This is forward chaining: asserted facts make further rules fire.
- **Syntax (p.15).** `:-op(600, xfx, ==>).`, `:-op(610, fx, rule).`, `:-op(620, xfx, <=).` declare operators so rules parse as Prolog terms (`xfx` infix, `fx` prefix; lower priority binds tighter). A headless `:-` is a directive run at load time.
- **Matrix (p.16).** Rules are generated from a table: one row per rule, filled columns become conditions (blank = don't care), the mark and comment columns become actions. A table makes it easy to check every combination is covered.

### Check yourself

**Q1.** Define fact, rule and query with Socrates examples. Answer `?- human(X).`, `?- mortal(phaenarete).` and `?- immortal(aphrodite).`, and make the last one true.

**Answer.** Fact: `man(socrates).` Rule: `human(X) :- man(X).` ("X is human if X is a man"). Query: `?- mortal(socrates).` → true. `human(X)` gives `X = socrates ; X = sophroniscus ; X = phaenarete` (backtracking into the `woman` clause). `mortal(phaenarete)` is true (woman → human → mortal). `immortal(aphrodite)` is false: queries are not clairvoyant, and nothing proves it. Add `goddess(aphrodite).`

**Q2.** Write `parent/2` and `grandparent/2` from `father/2` and `mother/2` facts, and give the answers to `?- parent(P, socrates).`

**Answer.**

```prolog
father(sophroniscus, socrates).  mother(phaenarete, socrates).
parent(X, Y) :- father(X, Y).
parent(X, Y) :- mother(X, Y).                      % second clause = "or"
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).   % "," = "and"
?- parent(P, socrates).
P = sophroniscus ;                                 % clause 1
P = phaenarete.                                    % backtrack into clause 2
```

**Q3.** Trace `?- fibtr(4, F).` Why does naive `fib(40, N)` exceed the stack limit?

**Answer.** `fib1(4,0,1,F) → fib1(3,1,1,F) → fib1(2,1,2,F) → fib1(1,2,3,F) → fib1(0,3,5,F)`, which unifies with `fib1(0, Answer, _, Answer)` giving F = 3; arguments are (counter, current, next, Answer). Naive `fib` makes two calls per call (exponential), and the facts overlap the general rule, so every success leaves a choice point; over 3.4 million fill the 1 GB stack.

## L7 · Object-oriented programming

[Slides](pdf/dp/oop-lecture-slides-notes.pdf) · 13 slides

**Likely in the exam:** the four features (abstraction, inheritance, polymorphism, encapsulation) explained with the `Impact` hierarchy, computing `impact()` values, Parnas and information hiding, and the Haskell vs Java comparison (features p.7, examples p.8–11, comparison p.13). Simula (1961) introduced classes vs objects and inheritance.

### The four features and the Impact example

"The obligatory Fibonacci" as a class (p.5): the constructor `Fib(int i)` computes `n = fib(i)` once (naive recursion) into a `private int n`; outside code only calls `number()`, so `new Fib(10).number()` is 55. OO changes the packaging, not the algorithm.

The four features (p.7): **abstraction, inheritance, polymorphism, encapsulation** (information "hiding"). Running example: a carbon footprint calculator.

```mermaid
classDiagram
  class Impact {
    <<abstract>>
    +impact() double
  }
  class Driving {
    int miles
    double mpg
    double CO2PerGallon
    +Driving(double m)
    +impact() double
  }
  class Flight {
    -int len
    -double CO2PerMile
    +Flight(int l, double c)
    +impact() double
  }
  class ShortFlight
  Impact <|-- Driving
  Impact <|-- Flight
  Flight <|-- ShortFlight
```

**Abstraction (p.8).** "Abstract classes capture a concept", here environmental impact:

```java
public abstract class Impact {
    abstract double impact();     // abstract, to be overridden
}
```

An abstract class cannot be instantiated; an abstract method says *what* every impact can do, not *how*. Code elsewhere can work with "an `Impact`".

**Inheritance (p.9)** defines **"is a"** relationships: `Driving` is an `Impact`, `Flight` is an `Impact`, `ShortFlight` is a `Flight`. All inherit `impact()`; `Driving` and `Flight` **must implement** it (the base is abstract); `ShortFlight` **inherits Flight's `impact()` unchanged**. Test: is "a ShortFlight is a Flight" true?

**Polymorphism (p.10)**: "the same method applies to multiple classes".

```java
public class Driving extends Impact {
    int miles;
    double mpg;
    double CO2PerGallon = 19.6;
    public Driving(double m) { mpg = m; }
    public double impact() { return (miles / mpg) * CO2PerGallon; }
}

public class Flight extends Impact {
    private int len;
    private double CO2PerMile;
    public Flight(int l, double c) { len = l; CO2PerMile = c; }
    public double impact() { return len * CO2PerMile; }
}
```

Worked example (illustrative numbers):

```text
Driving: miles = 300, mpg = 40        → (300 / 40) * 19.6 = 7.5 * 19.6 = 147.0
Flight:  len = 500, CO2PerMile = 0.25 → 500 * 0.25 = 125.0

Impact[] trip = { new Flight(500, 0.25), new ShortFlight(120, 0.3) };
for (Impact i : trip) total += i.impact();    // right impact() chosen at run time
total = 125.0 + 36.0 = 161.0
```

The choice of `impact()` is made at run time from the object's class (dynamic dispatch). Catch (not on slides): `Driving`'s constructor never sets `miles`, so it defaults to 0 and every `Driving` impact is 0.

**Encapsulation (p.11)**: "generally attributed to David Parnas, who coined the term **information hiding**". `Flight`'s `len` and `CO2PerMile` are `private`; the only way in is the constructor and `impact()`. So other code cannot put the object into a bad state, and the class can change its representation (km instead of miles) without breaking callers. `Driving`'s fields have no modifier (package-private), so it is not encapsulated. (Strictly, `private` hides fields even from subclasses; the slide's "outside the hierarchy" fits `protected`.)

### Is this anything? Haskell vs Java

| Feature (p.13) | Haskell | Java |
| --- | --- | --- |
| Abstraction | typeclasses | classes |
| Inheritance | none | yes |
| Polymorphism | typeclasses | inheritance |
| Encapsulation | data | classes |

Three of the four features exist in a functional language via other mechanisms; only inheritance is OO-specific. A typeclass declares functions a type must provide (like an interface), giving abstraction and polymorphism; a `data` type whose constructor a module does not export hides its representation. Sketch (not on slides):

```haskell
class Impact a where              -- abstraction
  impact :: a -> Double
data Flight = Flight Int Double   -- len, CO2PerMile
instance Impact Flight where      -- polymorphism: one name, many types
  impact (Flight len c) = fromIntegral len * c
-- impact (Flight 500 0.25) = 125.0
```

### Check yourself

**Q1.** Name the four features of OOP and explain each with the `Impact` example.

**Answer.** Abstraction: the abstract class `Impact` captures a concept and declares `impact()` without a body. Inheritance: "is a" relationships; `ShortFlight` is a `Flight` and inherits its `impact()` unchanged. Polymorphism: the same method on multiple classes with different implementations (`impact()` in `Driving` and `Flight`), chosen at run time. Encapsulation, or information hiding (Parnas): `private len` and `CO2PerMile` in `Flight`, reachable only through its interface.

**Q2.** Compute the impact of `Driving` at 300 miles and 40 mpg, and of `new Flight(500, 0.25)`. What is wrong with `Driving` as written?

**Answer.** (300 / 40) × 19.6 = 147.0; 500 × 0.25 = 125.0. The constructor only sets `mpg`, so `miles` stays 0 and `impact()` always returns 0; its fields are also not private, so it is not encapsulated like `Flight`.

**Q3.** Compare Haskell and Java on the four features. What does it suggest about OO as a paradigm?

**Answer.** Abstraction: typeclasses vs classes. Inheritance: none vs yes. Polymorphism: typeclasses vs inheritance. Encapsulation: `data` vs classes. Most OO features are available in a functional language through other mechanisms; inheritance is the only truly OO-specific one, so OO is less distinct than it first appears.

## L8 · DevOps

[Slides](pdf/dp/devops-lecture-slides-notes.pdf) · 7 slides

**Likely in the exam:** the definition, Humble's maxim, the five process components (TDD, BDD, CI, CD, monitoring) with their XP origins, a tool for each, and "old concepts, new tools" (definition p.3, components p.4, tools p.5, summary p.7). The pipeline diagram is in L2.

### Definition and Humble's maxim

**DevOps**: the "integration of development ('Dev'), deployment, and operations ('Ops') into a single, continuous process" (p.3). It removes the hand-over from developers to a separate operations team: one automated pipeline carries a commit to production, and production data flows back to development.

> "If it hurts, do it more frequently, and bring the pain forward." Jez Humble, *Continuous Delivery*, 2010 (p.2)

Integration and release hurt when done rarely: changes pile up and conflict, and problems surface late, when they are expensive. Doing them often keeps each batch small and easy to trace and forces automation; "bringing the pain forward" means finding problems at commit time, not at release or in production.

### Process components

| Component (p.4) | Origin | What it means |
| --- | --- | --- |
| **Test-Driven Development (TDD)** | popularised by XP | write unit tests first, then code to pass them |
| **Behaviour-Driven Development (BDD)** | XP automated acceptance tests | automated end-to-end tests of the product, **written by customers** |
| **Continuous Integration (CI)** | XP | when a feature is finished, integrate it into the product |
| **Continuous Delivery (CD)** | aka Continuous Deployment | when a feature is integrated, deliver it |
| **Monitoring** | | watch deployed software for performance issues and failures |

```mermaid
flowchart LR
  T["TDD: unit tests, then code"] --> B["BDD: customer acceptance tests pass"]
  B --> C["CI: merge into the product, build, run all tests"]
  C --> D["CD: deliver or deploy the integrated product"]
  D --> M["Monitoring: watch performance and failures"]
  M -- "problems become new work" --> T
```

- **TDD**: failing unit test → just enough code to pass → tidy up; the tests become a safety net.
- **BDD**: the customer, not the developer, defines "done", in near-natural language run automatically. Gherkin example (not on slides):

```text
Scenario: Short flight
  Given a flight of 500 miles at 0.25 kg CO2 per mile
  When I calculate its impact
  Then the impact is 125 kg
```

- **CI**: merge each finished feature at once and run the automated build and all tests; integration problems show up in minutes. Humble's maxim applied to merging.
- **CD**: the product is always releasable. Background: continuous *delivery* = every change *could* be released at a button; continuous *deployment* = every passing change *is* released.
- **Monitoring** closes the loop: Ops findings become Dev work.

### Tools and "old concepts, new tools"

| Purpose (p.5) | Tools |
| --- | --- |
| Build | Make; Ant, Maven, Gradle (Java, Kotlin); Cabal, Stack (Haskell); Rake (Ruby) |
| Version control | Git, SVN, Mercurial |
| TDD | JUnit, nUnit |
| BDD | Cucumber, Gherkin |
| CI | Jenkins, BitBucket Pipelines, GitHub Actions |
| CD | Kubernetes |
| Containerisation | Docker, Kubernetes |
| Monitoring | Grafana (metrics), Graylog (logs) |

Platforms (p.6): AWS, Azure, Google Cloud, IBM Cloud. Containers package the app with everything it needs so it runs the same on a laptop, in test and in production; Kubernetes manages many containers, hence under both CD and containerisation.

**Summary (p.7).** Concepts are (mostly) old and established: automated testing, continuous integration, deployment and delivery. Tools accelerate them: build automation ("really old!", Make), automated testing tools, configuration management with **hooks** that trigger CI and deployment on a commit or push, containerisation, monitoring. DevOps is old XP practice made continuous by tools: a technique paradigm, like CM.

### Check yourself

**Q1.** Define DevOps and explain Humble's "If it hurts, do it more frequently, and bring the pain forward."

**Answer.** DevOps integrates development, deployment and operations into a single, continuous process. Integration and release hurt most when rare, because changes pile up and problems surface late. Doing them often keeps each change small and easy to fix, forces automation, and moves problem discovery to the start of the lifecycle.

**Q2.** List the five DevOps process components with one sentence each and a tool for each.

**Answer.** TDD (XP): unit tests first, then code to pass them; JUnit. BDD (XP acceptance tests): automated end-to-end tests written by customers; Cucumber/Gherkin. CI (XP): integrate each finished feature into the product; Jenkins or GitHub Actions. CD: deliver each integrated feature; Kubernetes. Monitoring: watch deployed software for performance issues and failures; Grafana or Graylog.

**Q3.** "DevOps concepts are old; tools enable them to be accelerated." Explain with examples.

**Answer.** Automated testing, CI, continuous deployment and delivery come from XP and earlier; build automation (Make) is "really old". New is the tooling: CI servers triggered by configuration-management hooks, test frameworks, containers (Docker, Kubernetes) that make deployment repeatable, and monitoring (Grafana, Graylog) feeding production data back. Tools make the cycle cheap enough to run on every change.

## L9 · Generative AI

[Slides](pdf/dp/genai-lecture-slides-notes.pdf) · 53 slides

**Likely in the exam:** risks of GenAI in software engineering, each with evidence (Becker 2025, SPACE productivity paradox, CGO pass@1, Lovable security, Goldman ROI, Karpathy), vibe vs agentic coding, and the lecturer's own observations (research p.20–28, observations p.35 and p.49).

### Vibe coding vs agentic coding

**Vibe coding** (Karpathy, Feb 2025): generating code by prompting a GenAI tool and accepting what it produces without reading it: "fully give in to the vibes ... forget that the code even exists", always "Accept All", paste errors back in. He said it is "not too bad for throwaway weekend projects".

**Agentic coding** ("Vibe coding is so 2025!", p.37): **agents**, autonomous instances of GenAI, generate code, tests, documentation and more, acting over many steps (create files, run commands, run tests) rather than answering one prompt.

```mermaid
flowchart LR
  U["Developer request"] --> A["Agent plans"]
  A --> T["Uses tools: write files, run commands, run tests"]
  T --> C{"Done?"}
  C -- no --> A
  C -- yes --> R["Reports result"]
```

**gstack** (p.50–53) is an agentic environment that "resembles a shell": **skills** typed as commands, e.g. `/office-hours` (pushes back on your framing, writes a design doc), `/review` (finds bugs that pass CI but break in production), `/qa` (opens a real browser, reproduces and fixes bugs), `/ship`. The README example mirrors a human process: design review → engineering review → implement (2,400 lines, 11 files, about 8 minutes) → code review → QA → release. A skill is a **Markdown file with YAML front matter** (`name`, `version`, `description`, `allowed-tools`, `triggers`), whose body is a natural-language specification with guardrails ("Review only", "never invent callers to fill a quota").

### The lecturer's experiments

**Try I: fast doubling (p.4–6).** Copilot (GPT-5 mini), prompt "write a program to compute the fibonacci number of an input number", produced Python using **fast doubling**:

```text
Fib(2n)   = Fib(n) * [2*Fib(n+1) - Fib(n)]
Fib(2n+1) = Fib(n)^2 + Fib(n+1)^2
```

```python
def fib_fast_doubling(n: int):
    """Return (F(n), F(n+1)) using fast doubling."""
    if n == 0:
        return (0, 1)
    a, b = fib_fast_doubling(n >> 1)   # n >> 1 = n // 2
    c = a * ((b << 1) - a)             # F(2k);  b << 1 = 2b
    d = a * a + b * b                  # F(2k+1)
    if n & 1:                          # n odd
        return (d, c + d)
    else:
        return (c, d)
```

Worked example: F(10) needs (F5, F6) = (5, 8); c = 5 × (16 − 5) = 55, d = 25 + 64 = 89; 10 is even → (55, 89), so F(10) = 55. It halves n each step (O(log n)) but is "incomprehensible to a non-Python programmer", and for n = 10000 it took 0.028 s, "about the same as my tail-recursive Haskell" (0.03 s, O(n)).

| Experiment | One-line outcome |
| --- | --- |
| Try II, naive algorithm (p.7–9) | Copilot "has a conversation with itself, like a five-year-old might"; "gone beyond my requirements, but still useful" |
| Try III, caching (p.10–11) | Cached only the last n in module-level globals, never used since the program exits; "not really the same as my Java version" |
| Try IV, object-oriented (p.12–15) | Class-level dictionary, class method, two properties: "overly complicated" |
| Java version (p.16–18) | Better error handling, saves n, simpler per-object cache, `synchronized getValue()` prevents race conditions |
| R calendar script (p.30–35) | Failed with `unexpected '/'` because it contained `// ...existing code...` (C++ commenting, not R); wrote a file instead of stdout; "Works? (Hard to tell without tests.)"; took 54 minutes |
| Agent, Try 1 (p.38–40) | Wrote PowerShell when Python was expected, in a hidden directory; really hard to get into GitHub |
| Agent, push to GitHub (p.41–43) | Many tool calls and multiple-choice questions instead of asking "where is the repository?" |
| Agent, Python/Java/Haskell (p.44–48) | All the same O(n) loop; Haskell used bang patterns (`!` forces lazy evaluation) and a `parseIndex` where `read` would do |

The agent's loop is the L5 tail recursion as iteration: `(previous, current) → (current, previous + current)` while `remaining` counts down.

**Observations on agentic coding (p.49):** all implementations use the same O(n) algorithm; interactions are verbose and unhelpful; agents are compared to pair programmers but behave more like **"think aloud"**, narrating their reasoning rather than conversing; steep learning curve.

### Research evidence

**Becker et al. 2025 (p.25).** Randomised controlled trial: **16** experienced developers, **246** tasks in mature projects they knew (about 5 years' experience), each task randomly allowed or forbidden AI (mainly Cursor Pro with Claude 3.5/3.7 Sonnet).

```text
             change in completion time
forecast     -24%   ███████████████████████   (expected faster)
perceived    -20%   ███████████████████       (felt faster)
actual       +19%   ██████████████████        (was slower)
```

On a 60-minute task: forecast 45.6 min, perceived 48.0 min, actual 71.4 min, a 23.4-minute gap between belief and reality. AI slowed experts down while they felt faster, so self-reported productivity is unreliable.

**Afroz et al. 2025, SPACE (p.26).** Survey of **415** practitioners. SPACE = **S**atisfaction and well-being, **P**erformance, **A**ctivity, **C**ommunication and collaboration, **E**fficiency and flow. Limited overall productivity change; the **productivity paradox**: developers become faster but do not necessarily create better software or feel more fulfilled. More activity can coexist with no gain in performance or satisfaction.

**Chain of Grounded Objectives, CGO (Yeo, Hwang, Ma 2025, p.27–28).** **pass@1** = percentage of problems whose first generated solution passes all tests (background definition).

| GPT-3.5-Turbo, pass@1 | HumanEval | MBPP-sanitized | HumanEval+ | MBPP+ |
| --- | --- | --- | --- | --- |
| Direct prompting | 71.6 | 84.3 | 67.7 | 71.2 |
| Zero-shot CoT | 72.0 | 85.2 | 67.1 | 71.7 |
| Self-Pseudo | 75.4 | 85.4 | 69.1 | 72.2 |
| CGO | 74.6 | 86.0 | 68.5 | 73.7 |

```text
HumanEval, GPT-3.5:  CGO 74.6 − direct 71.6 = +3.0 points (Self-Pseudo, 75.4, is higher)
HumanEval+ (harder tests): every approach drops 3–7 points
LiveCodeBench, LLaMA3.1-70B: CGO 49.0 − direct 41.5 = +7.5, still fails about half
LiveCodeBench, GPT-3.5: best 40.8 → about 59% wrong on the first try
```

Clever prompting buys a few points; generated code must still be tested.

**One-liners.**

- Security (p.23): **170 of 1,645** Lovable-generated web apps (about 1 in 10) had the **same critical flaw**; a generator repeats mistakes at scale.
- ROI (p.24): Goldman Sachs restricted Claude Code and GitHub to engineers only.
- Karpathy (p.21): hand-wrote his LLM project; agents were "net unhelpful", "possibly the repo is too far off the data distribution".

### Overall lessons

| Claim | Evidence from the lecture |
| --- | --- |
| Fast, but opaque | fast doubling: quick, "incomprehensible to a non-Python programmer" |
| Over-complicated | Try IV OO version; Try III global cache |
| Silly errors | `//` comment in an R script |
| Ignores unstated context | PowerShell instead of Python; hidden directory |
| Slower than it feels | Becker 2025: +19% actual vs −20% perceived |
| Insecure at scale | 170/1,645 Lovable apps with the same flaw |
| Doubtful ROI | Goldman limits Claude Code and GitHub to engineers |
| Not better software | Afroz 2025: productivity paradox (SPACE) |
| Still often wrong | CGO: best pass@1 about 75 on HumanEval, about 41–49 on LiveCodeBench |
| Experts avoid it for real work | Karpathy hand-wrote his project; agents "net unhelpful" |

Throughout, the missing piece is **tests**: "Works? (Hard to tell without tests.)"

### Check yourself

**Q1.** What is vibe coding, how does agentic coding differ, and what does Karpathy's own later project show?

**Answer.** Vibe coding (Karpathy) is prompting an LLM and accepting its output without reading the code ("forget that the code even exists"), suitable for "throwaway weekend projects". Agentic coding uses autonomous agents that act over many steps, writing files, running commands and tests. Karpathy hand-wrote his later LLM project because agents were "net unhelpful", possibly as the code was "too far off the data distribution".

**Q2.** Summarise Becker et al. (2025) and the SPACE productivity paradox.

**Answer.** An RCT with 16 experienced developers and 246 tasks: they forecast AI would cut time by 24% and afterwards believed it had cut it by 20%, but it increased completion time by 19%, so self-reports are unreliable. Afroz et al. (415 practitioners) measured Satisfaction, Performance, Activity, Communication and Efficiency and found limited change: developers get faster but do not necessarily produce better software or feel more fulfilled.

**Q3.** Give four risks of GenAI coding, each with evidence from the lecture.

**Answer.** Slower than it feels: Becker, +19% actual vs −20% perceived. Insecure: 170 of 1,645 Lovable apps shared the same critical flaw. Opaque or wrong: fast-doubling code unreadable; R script broken by a `//` comment; CGO improves pass@1 by only about 3 points, and about half of LiveCodeBench problems still fail. Ignores context or poor ROI: the agent wrote PowerShell instead of Python; Goldman limited tools to engineers. Mitigation (not in slides): tests, review, a human who understands the code.
