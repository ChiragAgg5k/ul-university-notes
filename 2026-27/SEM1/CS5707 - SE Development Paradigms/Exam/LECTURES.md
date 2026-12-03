## L1 · Overview and paradigms

[Slides](pdf/dp/overview-lecture-slides-notes.pdf) · 26 slides

This first lecture sets up the vocabulary for the whole module. Its key word is **paradigm**: a recognised way of doing something. Software can be built in very different ways (different processes, different working practices, different kinds of programming language), and the module studies those ways side by side so you can compare them and pick one to suit a project. Below: what "paradigm" means and the three kinds the module uses, then how formal methods show that one approach can belong to all three kinds at once.

### Paradigms: definition and three kinds

The module borrows the word "paradigm" from science and then narrows it. Start with the general meaning, then see how the module uses it.

**Paradigm**, in science and philosophy: "a distinct set of concepts or thought patterns, including theories, research methods, postulates, and standards for what constitute legitimate contributions to a field" (Wikipedia, p.17). The word is Greek for "pattern". The module uses it in that narrower, Greek sense: a pattern for developing software (p.18).

Those patterns come in three kinds. Each kind answers a different question about building software:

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

Takeaway: process = the order of the work, technique = a practice used inside that order, language model = the way you think when you write the code.

**Why "paradigm" and not "pattern".** The lecturer admits that "paradigm should probably be pattern". But in software, "pattern" already has a fixed meaning: **design patterns**, reusable solutions to common design problems, which were themselves borrowed from patterns in building architecture. Using "pattern" here would cause confusion (p.19).

### Formal methods fit all three kinds

The three kinds are not separate boxes. The lecture shows this with **formal methods**: using mathematics to state exactly what software must do and to prove that it does it (covered in L4). Formal methods turn up in every kind:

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

A **software process** (or process model) is the plan for the order in which software work happens: when you gather requirements, design, code, test and release, and what happens when something changes. It matters because the wrong order is expensive: a misunderstanding found after coding costs far more to fix than one found on day one. Different products need different processes; a heart-scanner and a phone app do not carry the same risks. Below: the lifecycle every product goes through, then six process models from most rigid to most flexible (waterfall, V-model, spiral, Scrum, DevOps, open source), a regulated version of Scrum (R-Scrum), and how to choose between them.

### Lifecycle and waterfall

Before looking at any process model, the lecture shows the **software lifecycle**: every stage a product passes through from the first idea to being switched off. A process model is a way of organising the middle stages of this lifecycle.

The ring runs: initiation → feasibility study (is it worth doing and possible?) → requirement analysis → system design → build → implement (put it into use) → maintain → kill (retire the system). **Project and change management** sits in the centre because it runs through every stage; configuration management (L3) is how those changes are tracked (p.3).

```text
   Kill                         Initiation
    ^                               |
    |                               v
 Maintain                     Feasibility study
    ^        +--------------+       |
    |        |  Project and |       v
    |        |    change    |  Requirement analysis
    |        |  management  |       |
    |        +--------------+       v
 Implement    (runs through    System design
    ^          every stage)         |
    |                               v
    +------------ Build <-----------+

 No arrow from Kill back to Initiation: the ring is open.
```

The **waterfall** is the oldest and simplest process model. It treats development like water going down a staircase: you finish one phase completely, write down its result in a document, and hand that document to the next phase. There are eight phases (p.4).

```text
[Analysis]─┐
  ▲        ▼
  └╌╌╌╌╌╌[System Design]─┐
           ▲             ▼
           └╌╌╌╌╌╌╌╌╌╌╌[Detailed Design]─┐
                         ▲               ▼
                         └╌╌╌╌╌╌╌╌╌╌╌╌╌[Implementation]─┐
                                         ▲              ▼
                                         └╌╌╌╌╌╌╌╌╌╌╌╌[Unit Test]─┐
                                                        ▲         ▼
                                                        └╌╌╌╌╌╌╌[Functional Test]─┐
                                                                  ▲               ▼
                                                                  └╌╌╌╌╌╌╌╌╌╌╌╌►[System Test]─┐
                                                                                  ▲           ▼
                                                                                  └╌╌╌╌╌╌╌╌►[Acceptance Test]

 ─┐ ▼  solid: phase done, its output flows down to the next phase
 ▲ ╌  dashed: feedback up one step to the phase before (rework)
 ►    the last two dashed links point both ways on the slide
```

- Solid arrows go down when a phase is done; dashed arrows go back one step, so later phases can force rework of the previous phase's output. Feedback exists, but only to the adjacent phase.
- Strength: clear phases and documents, easy to manage and audit.
- Weakness: working software appears late, and a requirements error found late is expensive because many phases must be redone.

Takeaway: the waterfall is easy to manage but slow to react; a mistake in Analysis may only be noticed at Acceptance Test, seven phases later.

### V-model

The V-model keeps the waterfall's phases but answers a question the waterfall leaves open: which test checks which piece of design? It folds the staircase into a V, with the design phases going down the left side and the test phases coming up the right (p.5).

```text
Analysis ───────────────────────────────────── Acceptance Test
   └─► System Design ───────────────────── System Test ─┘
          └─► Detailed Design ────── Functional Test ─┘
                 └─► Implementation ── Unit Test ─┘
```

Read it across: each design phase on the left is paired with the test phase opposite it, and that test checks that phase's output.

| Left side (define) | Right side (verify) | What the test checks |
| --- | --- | --- |
| Analysis | Acceptance test | The system meets the user's requirements |
| System design | System test | The whole system works as designed |
| Detailed design | Functional test | Each function/component behaves as specified |
| Implementation | Unit test | Each unit of code works |

Why it is built this way: each test level is planned when its design document is written, so every test **traces** back to a specification (you can point from a test to the exact requirement it checks). That traceability is why the V-model is common in safety-critical and regulated work, where an auditor asks "how do you know this requirement was tested?".

### Spiral meta-model

Waterfall and V-model fix the order of the work in advance. The spiral does not: it is a **meta-model**, a model for choosing and combining other process models. Its guiding idea is **risk**: anything that could make the project fail (unclear requirements, untried technology, tight budget). Each loop of the spiral tackles the biggest risk left (p.6).

Each loop passes through four quadrants; the radius grows as more money and commitment are spent.

```mermaid
flowchart LR
  Q1["1. Determine objectives, alternatives, constraints"] --> Q2["2. Evaluate alternatives; identify, resolve risks"]
  Q2 --> Q3["3. Develop, verify next-level product"]
  Q3 --> Q4["4. Plan next phase"]
  Q4 -->|"REVIEW, then next loop"| Q1
```

- Quadrant 2 holds a risk analysis on every loop and prototypes 2, 3 and final, supported by simulations, models and benchmarks. A **prototype** is a quick, partial version built to answer a question ("will users understand this screen?") before the real thing.
- Quadrant 3, from the centre outward: operation concepts, requirements validation, product design, design V&V, detailed design, code, unit, integration and acceptance test. **V&V** = verification (did we build it right, as specified?) and validation (did we build the right thing, as users need?).
- Quadrant 4: requirements and lifecycle plan, development plan, integration and test plan, service.

Why "meta": each loop is shaped by the biggest remaining risk. Unclear requirements → prototype; low risk → the loop can look like a waterfall step. So the spiral can contain the other models. (Background: Boehm, 1986/88.)

### Scrum

The spiral still plans in big loops. **Agile** processes go further: deliver small pieces of working software often and let the plan change between pieces. **Scrum** is the agile process in the lecture. Its core idea is the **sprint**, a short fixed period (1–4 weeks) at the end of which the team has finished, working software to show.

Three terms first. The **product backlog** is the to-do list for the whole product, ranked with the most valuable item at the top. A **user story** is one backlog item written from the user's point of view ("as a member I can book a class"). The **sprint backlog** is the slice of the product backlog the team commits to in one sprint, broken into tasks.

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
- **Sprint**: 1–4 weeks; end date and deliverable do not change once it starts. Daily scrum every 24 hours (a short stand-up meeting: what I did, what I'll do, what blocks me); burndown charts (work remaining plotted against days left) track progress.
- **Sprint review** shows the finished work; **retrospective** improves the process.

Versus waterfall: working software every sprint, and requirement changes are absorbed by re-ranking the backlog, not by redoing a phase.

### DevOps (process view)

Scrum ends when the software is delivered. But many products today are services that the same company also runs (websites, apps with servers). **DevOps** joins development ("Dev") and operations ("Ops", running the live system) into one continuous loop. Here it is shown as a process; L8 covers its practices and tools.

The top half of the slide shows which practice covers which stages of the work (p.8). **Continuous integration** means merging every finished change into the shared product straight away and testing it automatically; **continuous delivery** means every integrated change is kept ready to release (both explained in L8).

```text
 Plan ► Code ► Build ► Test ► Release ► Deploy ► Operate
 ◄── Agile Development ──►
 ◄──── Continuous Integration ────►
 ◄─────── Continuous Delivery ─────────►
 ◄──── Application Development ────►◄────── Operations ──────►
 ◄─────────────────────────── DevOps ──────────────────────────►
```

Takeaway: each practice stretches further right; only DevOps covers everything from planning to operating the live system.

The bottom half links a development Sprint loop to an operations Monitoring loop (p.8):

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

All the models so far assume one organisation with a plan. **Open source** software is developed in public by a community, and its process is driven by users rather than by a manager (p.9).

The cycle is **Use → "Itch" → Implement → Submit → Integrate → Use**. A user hits a bug or missing feature (the itch), writes the fix, submits a patch or pull request, and maintainers review and merge it. Users' own needs drive the work, not a product owner or a plan (links to objective 6 and the open source affective objective).

### R-Scrum (regulated Scrum)

Some products are **regulated**: a government body (the regulator) must approve them before sale, for example medical devices. Regulators want written evidence: designs, checks, test reports. Plain Scrum produces working software but little paperwork. **R-Scrum** is Scrum plus quality gates so the output satisfies a regulator (p.14).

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

Compare it with the plain Scrum diagram above. Each addition exists to produce evidence or quality:

| Added to plain Scrum | Purpose |
| --- | --- |
| Product Council, 3-month product strategy | Longer-term direction above the backlog |
| Initial and updated design documents; user documentation in each sprint | Regulators require documentation |
| Dev. Check per task → Quality Control | Each task checked as it is done; QC feeds quality concerns to the backlog |
| Hardening sprint | Stabilise and finish (fixes, docs) before release |
| QA Check Point → non-conformance report | Independent QA of the shippable product; non-conformances go back to the backlog |

A **non-conformance report** records where the product does not meet a required standard. R-Scrum keeps Scrum's iterations but produces the evidence (designs, checks, QA reports) a regulated product needs.

### Which process? Choosing a model

No process model is best for everything. The lecture ends by asking which model suits four real products:

| Case | Options shown | Slide's answer |
| --- | --- | --- |
| Rockets, Project Mercury (p.10) | none | 26 flights in under four years: under two months per "iteration". Iteration predates agile |
| MRI scanner (p.11–14) | Waterfall? V-model? | **R-SCRUM!** |
| Mobile phone app (p.15–18) | Waterfall? SCRUM? DevOps? | left open |
| Brightspace (p.19–22) | Waterfall? SCRUM? DevOps? | left open |

The Mercury point: working in short repeated cycles (**iterations**) is much older than the word "agile". For the open cases, argue from the product's properties: regulation, safety, rate of change, whether you operate it. The summary table puts all the models side by side:

| Model | Shape | Change handled by | Best fit |
| --- | --- | --- | --- |
| Waterfall | Linear phases, documents between them | Going back one phase | Stable, well-understood requirements |
| V-model | Each design level paired with a test level | Same as waterfall | Safety-critical work needing traceable tests |
| Spiral | Risk-driven loops through four quadrants | Each loop re-plans around the top risk | Large, high-risk projects |
| Scrum | 1–4 week sprints from a ranked backlog | Re-rank the backlog each sprint | Changing requirements, frequent delivery |
| R-Scrum | Scrum plus QA checks and hardening sprint | Backlog plus non-conformance reports | Regulated products (medical devices) |
| DevOps | Dev loop linked to operations loop | Incidents and change requests feed the backlog | Services you run continuously |
| Open source | Use, itch, implement, submit, integrate | Any user can contribute | Community-developed software |

Takeaway: the more often requirements change, the more you want short iterations; the more a regulator or safety matters, the more you want documents and traceable tests. R-Scrum is the answer when you need both.

### Check yourself

**Q1.** Draw the V-model and explain the relationship between its two sides. How does it differ from waterfall?

**Answer.** Left, top down: analysis, system design, detailed design, implementation. Right, bottom up: unit, functional, system, acceptance test. Each test level verifies the design level opposite it (unit ↔ implementation, functional ↔ detailed design, system ↔ system design, acceptance ↔ analysis), so tests trace to specifications. Waterfall has the same phases in a line, with feedback only to the previous phase and no pairing.

**Q2.** Why is the spiral model called a "meta-model"? Name its four quadrants.

**Answer.** It prescribes no fixed sequence: each loop is shaped by the main remaining risk, so a loop can be prototyping, a waterfall step or something else; it is a model for choosing and combining models. Quadrants: determine objectives, alternatives and constraints; evaluate alternatives and identify and resolve risks (prototypes); develop and verify the next-level product; plan the next phase.

**Q3.** Choose a process for (a) an MRI scanner, (b) a mobile app, (c) Brightspace, and justify each.

**Answer.** (a) R-Scrum (the slide's answer): a regulated, safety-critical device needs evidence, so Scrum's sprints are kept but with a Dev. Check per task, quality control of designs, a hardening sprint and a QA checkpoint raising non-conformance reports. (b) Scrum, plus DevOps if it has a back end: requirements change fast and frequent releases bring user feedback. (c) DevOps: a hosted service run continuously and updated in place, so its monitoring loop feeds incidents back into the backlog. Waterfall suits neither (b) nor (c), as requirements keep changing.

## L3 · Configuration management

[Slides](pdf/dp/config-mgt-lecture-slides-notes.pdf) · 33 slides

Software changes constantly, and many people change it at once. **Configuration management** (CM) is the discipline of recording exactly which version of everything made up a given release, so you can rebuild it, trace a bug back to its cause, and let several developers work without overwriting each other. Without it, "which code is the customer actually running?" has no answer. Below: what CM and a configuration are, three generations of version-control tools (file, commit, change set), how change sets make branching and merging work, and finally the distributed Git workflow and its rules.

### CM, SCM and configurations

Start with the definitions; everything later in the lecture is a way of doing this tracking.

**Configuration management:** keeps track of changes to a product's specification (requirements), design, implementation and deployment, so a delivered piece of functionality can be traced back from deployment to the original requirement (p.5). **SCM** is CM for software: requirements, design, source code, executables and the tools that create them (p.6).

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

Why all five: they are all needed to rebuild exactly what a customer has. A different compiler or library version can change behaviour, so source code alone is not a configuration.

**CM in agile.** In waterfall, CM records e.g. which requirements version a design came from. You might think agile, with fewer documents, does not need CM. It still does: acceptance tests (tests that check the software does what the customer asked) replace functional specifications, so you must track which test versions apply to which software versions (p.26).

### Three approaches to version control

A **version-control system** is the tool that does the recording. Three generations of tool exist; each fixes the main problem of the one before. In all of them, files a, b, c each get numbered versions (a1, a2, ...).

| Approach | Tools | What is recorded | Configuration is | Problem |
| --- | --- | --- | --- | --- |
| 1. File versioning | RCS (Tichy, 1985), SCCS | Each file's versions, independently | A list of file versions kept elsewhere; files checked out one by one | Configs recorded ad hoc; removed files hard to track |
| 2. Commit versioning | CVS (Grune, 1986), SVN | All files changed in a commit, one version ID per commit | A set of file versions managed together | History must live in a central repository |
| 3. Change sets | Git, Mercurial, Darcs, Bazaar, Monotone | Operations (add, delete, change) turning one version into the next; each has a unique hash | A sequence of change sets applied to a baseline | Reordering or skipping may fail (dependencies) |

A **hash** is a short code computed from the content, so it uniquely names that change. A **baseline** is the starting version the changes are applied to. "Modern version control systems are based on change sets" (p.16).

**File versioning.** The tool keeps the versions of each file separately and knows nothing about which versions belong together. So configurations have to be written down by hand beside the tool (p.9–10):

```text
 a       b       c        configuration (recorded by hand)
 a1      b1      c1       Config 1 = {a1, b1, c1}
 a2      b2      c2       Config 2 = {a2, b2, c2}
 a3      b3      c3       Config 3 = {a3, b3, c3}
 a4              c4       Config 4 = {a4, b3, c4}    only a and c changed
                 c5       Config 5 = {a4, b3, c5}    only c changed
```

To get Config 4 back: find the list, then check out a4, b3, c4 individually. Error-prone, and nothing records a deleted file.

**Commit versioning.** The fix: the tool itself records each configuration as a numbered snapshot called a **commit** (b3 is carried into Config 4 unchanged), so you check out commit 4 and get every file (p.12–15). The snapshots live on one central server, and each developer works in a **workspace**, a local copy of the files:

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

Checkout = copy a version from the central repository (the store of all versions); commit = new snapshot there; update = bring your workspace to the latest commit, merging with your changes. You must update before committing so you do not overwrite others' work.

### Change sets, branching and merging

Commit versioning stores whole snapshots on a central server. The third generation records something different: not "what the project looked like" but "what changed". A change set is the set of changes that turns one configuration into another (p.17–18).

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

A configuration is now the baseline plus the change sets applied to it, in order:

```text
Config 3 = baseline + CS1 + CS2         = a3 b3 c3
Config 4 = baseline + CS1 + CS2 + CS3   = a4 b3 c4
```

#### Commit vs change set: what's the difference?

Think of a **commit** as a *photo* and a **change set** as a *recipe*.

| | Commit | Change set |
| --- | --- | --- |
| What it records | The whole project as it looked at one moment | Only the edits: "change line 12 of c from X to Y" |
| Tied to a version? | Yes: commit 4 *is* Config 4 | No: it's a list of edits you can try on any version |
| Example | Check out commit 4, get a4 b3 c4 | CS4 was applied straight to c1, skipping CS1–CS3 |

Under the hood both store differences to save disk space, so the difference is in **how you think about them**, not how they're stored.

**The catch.** A change set says "edit *these* lines". If the version you apply it to doesn't have those lines (because an earlier change moved or deleted them), it fails.

```text
CS: "on line 12, change total = a + b  to  total = a + b + c"

applied to c1 (line 12 is "total = a + b")   -> works
applied to c3 (CS2 deleted that line)        -> fails, nothing to edit
```

So in theory a change set fits any version; in practice you apply them **in the order they were made** (CS1, then CS2, then CS3), so each one finds the lines it expects.

**Branching and merging.** Because a change set is a recipe that can be applied elsewhere, two lines of work can run in parallel and be combined later. **Branch** = mark a point in the change-set history and keep working from there, separately from the main line. **Merge** = apply the branch's change sets to the mainline. "Branching in Subversion is extremely painful; branching in Git is so easy it's possibly done too often" (p.18).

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

Change sets also remove the need for one central server. Since a change set does not depend on a global numbered history, every developer can keep a full history on their own machine. That is what **distributed** version control means, and Git is the best-known example.

Change-set systems are always distributed: no global history is needed, every workspace has a local repository, changes are committed locally and **pushed** (sent) or **pulled** (fetched) between repositories (p.20). A **bare** repository is one with history but no working files, kept on a server (e.g. GitHub) as a known location and backup; developers **clone** (copy) it once and then push and pull through it (p.21–22). Darcs is written in Haskell.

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

Takeaway: each developer commits to their own repository first; the server is only a meeting point.

The five Git commands you need, in the order you meet them:

| Command | What it does | When |
| --- | --- | --- |
| `git clone` | Copy a remote repository | Once only |
| `git add` | Stage files for the next commit | Before each commit |
| `git commit` | Create a change set from the staged files | Often |
| `git pull` | Fetch others' change sets and merge them with yours | Often; at least before pushing |
| `git push` | Send your change sets to the remote | When stable enough for colleagues |

To **stage** a file is to mark it for inclusion in the next commit, so one commit can hold one logical change even if you edited other files too.

```bash
git clone https://remote-server/path/to/remote/repo   # 1. once only
# 2. edit files in your local workspace
git add changed-files                                  # 3. stage
git commit -m "Fixed YAML syntax errors"               # 4. message says why
git pull origin master                                 # 5. get teammates' changes
# 6. resolve any conflicts, then add and commit
git push origin master                                 # 7. share your commits
```

In the slides' example, Stig makes two commits for two logical changes and pushes; Fahimeh clones, fixes the YAML, commits with a message, **pulls before she pushes**, then pushes (p.31–32).

**Caveats (p.34–37).**

1. Write a meaningful commit message: the log is the history of why.
2. `git pull` may cause a **merge conflict**: someone else changed the same part of a file, and Git cannot tell which version is right. Edit to the correct combined content, then add and commit.
3. **Never, EVER use `--force`**: it can erase remote history or push broken code that corrupts everyone's workspace.

**Why not Dropbox or OneDrive.** They only do file versioning (solved 30 years ago: no configurations, no history of why); they publish changes almost immediately (you want to commit locally and push after testing); and they have no merge: "he who writes last writes loudest", so one person's work is lost (p.38).

### Check yourself

**Q1.** Define configuration management and list what a software configuration consists of. Why does agile still need CM?

**Answer.** CM tracks changes to a product's requirements, design, implementation and deployment so delivered functionality can be traced back to its requirement. A configuration is the specific versions of each module, the compiler and build tools, external components, tests and test data, and requirements and design artifacts. In agile, acceptance tests replace specifications, so you must track which test versions go with which software versions.

**Q2.** Config 4 = {a4, b3, c4}. How is it recorded with file versioning, commit versioning and change sets, and what is each approach's weakness?

**Answer.** File (RCS): a list {a4, b3, c4} kept by hand outside the tool, each file checked out separately; ad hoc and removed files are lost. Commit (CVS, SVN): snapshot number 4 in the central repository; needs a central server and branching is painful. Change sets (Git): baseline + CS1 + CS2 + CS3, each with a hash; change sets are line edits, so they must normally be applied in order.

**Q3.** Why are change-set systems distributed, and why is branching easy in them? Give the Git workflow in order and the rule about `--force`.

**Answer.** A change set does not depend on a snapshot, so no global history is needed; each workspace has a local repository and pushes or pulls to others, with a bare server repo optional. Branch = mark a point in the history; merge = apply the branch's change sets to the mainline. Workflow: clone, edit, add, commit, pull, resolve conflicts, push. Never use `--force`: it can erase remote history or push broken code.

## L4 · Formal methods (Z)

[Slides](pdf/dp/formal-methods-lecture-slides-notes.pdf) · 15 slides

**Formal methods** use mathematics to write down exactly what a system must do, so that nothing is left to interpretation and you can check or prove things about it before building it. They exist because requirements written in ordinary language are vague, and in safety-critical systems a vague requirement can kill someone. The lecture works through one running example, a lift (elevator). Below: where specification sits in the process and which notations exist, the elevator's requirements drawn as state machines and a timing diagram, the same requirements written in the Z language (data, then operations), and finally what the Z specification still misses.

### Specification and notations

**Where formal methods fit in the process.** The lecture opens by redrawing the waterfall from L2 with one change. In L2 the first box was just **Analysis**. Here (p.3 → p.4) it is split into two separate steps:

```text
L2 waterfall (p.3)                  Formal methods version (p.4)

[Analysis]                          [Acquisition]     ask stakeholders what they want;
    |                                    |            the result is informal: notes, user stories
    v                                    v
[System Design]                     [Specification]   rewrite those wishes as exact rules
    |                                    |            the system must obey   <-- formal methods work HERE
    v                                    v
   ...                              [System Design]
                                         |
                                        ...  (rest of the waterfall is unchanged)
```

**Why split it?** Requirements as people say them are vague: "the door shouldn't open while it's moving", "stay open for a while". If that vague text goes straight into design, every designer fills the gaps differently. Adding a separate **specification** step turns the wishes into precise statements first. Formal methods (Z in this lecture) are a way of writing that step in maths, so nothing is left ambiguous and you can check it before anyone designs or codes anything.

A specification is (p.5): (formal) constraints on system behaviour; (formal) specification of system behaviour; **what, but not how**. E.g. "the door must be closed while the elevator moves", not which sensor or algorithm. A formal one has precise meaning, so you can check it for consistency and prove a design meets it.

You can write a specification in more or less formal notations. The lecture compares three, from least to most formal:

| Notation (p.6) | Strength | Weakness |
| --- | --- | --- |
| Natural language | Anyone can read it | Ambiguous; easy to leave gaps |
| UML (state machines, timing diagrams) | Visual; behaviour over states and time | Semi-formal; can miss cases |
| Z | Mathematical; precise; can be reasoned about and proved | Harder to read; needs training |

The rest of the lecture uses all three on the same lift: natural language next, then UML diagrams, then Z.

### The elevator: constraints, state machines, timing

The running example starts in natural language: seven requirements, called **constraints** because each one limits what the lift is allowed to do (p.7).

1. Door must be closed when the elevator is moving; the elevator must not move when the door is open.
2. Door should only open when the elevator reaches a floor; closed between floors.
3. Once open, the door stays open for a certain amount of time.
4. The door stops closing if something obstructs it.
5. Visit every specified floor in the current direction before changing direction.
6. Update the list of specified floors at every stop.
7. Reverse direction at the highest (lowest) floor if there are pending requests the other way.

Note the vagueness: "a certain amount of time", "something obstructs". Constraint 1 is the key safety rule.

Next the lecture tries to capture these as UML **state machines**. A state machine lists the states something can be in (boxes) and the events that move it from one state to another (labelled arrows).

**First try: two separate machines (p.8).**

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

It captures constraints 3 and 4 (`!` = NOT, so the door closes only if not blocked and the time is up). But the machines are independent: nothing stops "moving" while the door is "open", so constraint 1, the key safety rule, is not enforced.

**Second try: one combined machine (p.9).**

```mermaid
stateDiagram-v2
  moving --> stationary : arrived
  stationary --> open
  open --> closed : timeout
  closed --> moving : pending request
  closed --> stationary : no pending request
```

"moving" can only be entered from "closed", so constraint 1 holds by construction: there is simply no arrow from "open" to "moving". Cost: obstruction and summoning to the current floor are no longer shown.

**Timing diagram (p.10).** A state machine shows what can follow what, but not when. A **timing diagram** shows each part's state along a time line, so you can see that two things never overlap.

```text
time ─────────────────────────────────────────────────────►
door      │   open        │    closed          │   open
elevator  │   stationary  │    moving          │   stationary
                          ▲                    ▲
                       boarded              arrived
```

On "boarded" the door closes, then the elevator moves; on "arrived" it stops, then the door opens. Constraint 1 shown over time: "moving" only ever lines up with "closed".

Takeaway: each diagram captures some constraints and loses others. Neither is precise enough to prove anything, which is the motivation for Z.

### Z notation

**Z** (pronounced "zed") is a mathematical language for specifications. It describes a system in two parts: the **state** (the variables that describe the system at one moment, such as which floor the lift is on) and the **operations** (the things that change the state, such as moving up). Both are written in boxes called **schemas**: a schema has a name, **declarations** above the line (the variables and their types) and **predicates** below the line (true-or-false rules those variables must obey).

Operations need a way to talk about "before" and "after", inputs and outputs. Z does this by decorating names with small symbols:

- `x'` (x **prime**): the value of x **after** the operation. Plain `x` is the value before. If `thisFloor = 2` and `thisFloor' = 3`, the lift went from floor 2 to floor 3.
- `x?`: an **input** to the operation, a value that comes from outside (a user or a sensor). `sensor?` is the floor number the sensor reports.
- `x!`: an **output** of the operation, a value it hands back (not in slides). E.g. a `ReportFloor` operation could declare `floor! : FLOORS` with `floor! = thisFloor`.
- `ΔS` (**delta** S, "change in S"): written at the top of an operation, it says this operation may change the state S. It brings in two copies of S's variables: the before ones (`thisFloor`) and the after ones (`thisFloor'`). Both copies must obey S's rules.
- `ΞS` (**xi** S): this operation reads S but changes nothing, so every `x' = x` (not in slides). `ReportFloor` above would use `ΞElevatorState`.

The full symbol table:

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

One symbol needs care: `P ⇒ Q` ("P implies Q") means "if P is true, Q must be true". If P is false, the rule says nothing. So `thisFloor = topFloor ⇒ motorState ∈ {stopped, down}` only restricts the motor when the lift is at the top.

**Constants and types.** Before the state, the spec fixes the building. An **axiomatic definition** (an unnamed box) declares global constants and the rules they obey; an **abbreviation** (`==`) gives a set a name (p.11):

```text
│ topFloor : ℤ
│ groundFloor : ℤ
├──────────────────
│ groundFloor < topFloor            (at least two floors)

FLOORS == groundFloor .. topFloor
```

If groundFloor = 0 and topFloor = 5, FLOORS = {0, ..., 5}; with groundFloor = −2 and topFloor = 3, FLOORS = {−2, ..., 3}, six floors.

**State schema.** Now the state itself: what the lift's motor is doing, whether the door is closed, and which floor it is at (p.12). The slide also declares `noFloor : ℤ` with `noFloor ∉ FLOORS`, a "no floor" marker (declared, never used).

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

The predicates in a state schema are **state invariants**: rules that must be true in every state the system is ever in, so they hold before and after every operation. If an operation would break one, that operation is not allowed. DIRECTION includes up, down, stopped; DOOR includes closed (the slides do not define either type).

| Invariant | Meaning | Constraint |
| --- | --- | --- |
| `thisFloor = topFloor ⇒ motorState ∈ {stopped, down}` | cannot go up from the top | physical limit, part of 7 |
| `thisFloor = groundFloor ⇒ motorState ∈ {stopped, up}` | cannot go down from the ground | physical limit, part of 7 |
| `door ≠ closed ⇒ motorState = stopped` | door not closed → motor stopped | constraint 1 |

To check you can read them, test some states against the invariants. Worked check, FLOORS = {0..5}:

| thisFloor | motorState | door | Valid? | Why |
| --- | --- | --- | --- | --- |
| 5 | down | closed | yes | at top, going down is allowed |
| 5 | up | closed | no | breaks invariant 1 |
| 0 | down | closed | no | breaks invariant 2 |
| 3 | up | open | no | breaks invariant 3 |
| 3 | stopped | open | yes | door open while stopped |

"door ≠ closed" (not "door = open") also covers half-open or closing states, so the motor must be stopped in all of them.

### Z operations

The state schema says which states are allowed. Operation schemas say how the state may change. The lecture defines three, one per motor setting (p.13). Each starts with `ΔElevatorState` (so it may change the state, and both the before and after states must obey the invariants above) and takes an input `sensor? : FLOORS`, the floor the position sensor reports.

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

The predicates below the line split into two kinds:

- **Preconditions** (unprimed names, about the state before): what must be true for the operation to apply at all. In MoveUp, `motorState = up` and the sensor reads this floor (still travelling) or the next one up (just arrived).
- **Postcondition** (primed names, about the state after): what the operation guarantees afterwards: `thisFloor' = sensor?`.
- **Move** is the disjunction (`∨` = or) of the three: whatever the motor is doing, one operation applies.

Worked example, FLOORS = {0..5}, before: thisFloor = 2, motorState = up, door = closed.

```text
sensor? = 2  → MoveUp applies (2 ∈ {2, 3}); thisFloor' = 2   (between floors)
sensor? = 3  → MoveUp applies (3 ∈ {2, 3}); thisFloor' = 3   (arrived at 3)
sensor? = 4  → MoveUp does not apply (4 ∉ {2, 3}): sensor jumped a floor
sensor? = 1  → MoveUp does not apply; MoveDown needs motorState = down
```

Edge case: at topFloor = 5, thisFloor + 1 = 6 ∉ FLOORS, but the invariant already forbids motorState = up there, so the spec is consistent (it never asks for an impossible floor).

### What's missing?

The slides end with the question "What's missing?" (p.14) and a news story about a golfer who fell three floors down a lift shaft (p.15). No answer is given. The way to answer is to compare the Z spec with the seven constraints, one by one:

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

**Functional programming** builds programs out of functions in the mathematical sense: give a function the same input and you always get the same output, and calling it changes nothing else. In C or Java, by contrast, `x = x + 1` overwrites a memory location, so the meaning of `x` depends on when you look; that hidden change of state is a common source of bugs. Functional languages remove it, and as a result errors are caught earlier and programs are easier to reason about. Below: a short history and the five features functional languages share, then one section per feature (referential transparency, tail recursion, lazy evaluation, type inference, higher-order functions), mostly in Haskell, with the Fibonacci sequence as the running example.

### The five features

Functional languages go back to Lisp (1956). The family tree, for context (p.3):

- Lisp 1956 (John McCarthy) → Scheme 1975 (Abelson and Steele).
- ML 1973–79 (Robin Milner, Edinburgh) → Standard ML 1990, OCaml 1996 → F# 2005 (Microsoft).
- Miranda 1985 (David Turner; early use of indentation for scope) → Haskell 1990, **pure** functional (no function is allowed to change state).

Lisp and Scheme write the operator first, in brackets (prefix notation): `(defun incr (n a) (+ n a))`; Scheme: `(define incr (lambda (n a) (+ n a)))`. `(incr 1 2)` gives 3 in both.

What makes a language "functional" is not one rule but a set of shared features. A language has "one or more" of these five (p.4):

| Feature | One-line meaning |
| --- | --- |
| Referential transparency | `y = f(x)` means equality, so `y` can be replaced by `f(x)` anywhere |
| Tail recursion | the recursive call is the last action, so it can run as a loop |
| Lazy evaluation | an expression is evaluated only when its value is needed |
| Type inference | the compiler works out the types and rejects mistakes before running |
| Higher-order functions | functions take other functions as arguments (`map`, `foldr`) |

Not every functional language has all five (Lisp has no static type inference); Haskell has all five, which is why the lecture uses it. Each row gets its own section below, in this order.

### Referential transparency

This is the foundation: it is what "no hidden change of state" means in practice. An expression is **referentially transparent** if you can replace it with its value anywhere without changing what the program means. That only works if `=` means "is equal to", as in maths.

In maths, `y = f(x)` means y **is** f(x), so wherever y occurs you can substitute its value. With `f(a, n) = n + a`, a = 2, n = 1: y = 3 everywhere (p.6).

In the C family (C, C++, C#, Java, JavaScript) `y = f(x)` means something else: **assignment**. The memory location named y receives a value, and can later receive another (p.7):

```c
y = incr(a, n);   /* y is 3 here */
y = 7;            /* ... and 7 here */
```

In a functional language this is impossible in one scope: it would claim 3 = 7 (p.8). (A **scope** is the region of code where a name is visible, such as one `let` block or one function body.)

**Same computation, two styles.** C keeps one global `x` and overwrites it twice: `x = incr(1, x); x = incr(2, x);` → 3. Haskell cannot overwrite, so it gives each new value a new name (p.9–10):

```haskell
incr a n = a + n

main = putStrLn $ show $ incr 2 $ incr 1 0      -- prints 3; $ = apply, low precedence

main = let x   = 0
           x'  = incr 1 x       -- 1
           x'' = incr 2 x'      -- 3
       in putStrLn $ show x''   -- prints 3
```

Reading the Haskell: `incr a n = a + n` defines a function (arguments are separated by spaces, not brackets). `$` means "apply the function on the left to everything on the right", so `show $ incr 2 $ incr 1 0` is `show (incr 2 (incr 1 0))`. `show` turns a value into a string and `putStrLn` prints it. `x'` is just a name ("x prime"), the usual Haskell way to say "the next version of x".

(The slide prints `show $ x`, which would print 0, and writes `putstrln`; the correct name is `putStrLn`.)

**What does not compile (p.11):**

```haskell
main = let x = 0
           x = incr 1 x       -- error: conflicting definitions of x
       in putStrLn $ show x
```

`let` **binds** a value to a name once per scope: a binding is a permanent label, not a box you can refill. (`x = incr 1 x` would be circular anyway: x defined in terms of itself.) C-family `const` / Java `final` emulate this style.

**Loops without assignment.** A normal loop needs a counter that changes (`i++`), which is assignment. Functional code uses **recursion** instead: the function calls itself with new arguments, so each call gets a fresh `i` (p.11–12):

```haskell
incr' i a n = if i == n then reverse a else incr' (i + 1) (i : a) n
incr' 0 [] 3   -- [] → [0] → [1,0] → [2,1,0] → reverse → [0,1,2]

do_something i = i + 10
loop i a n f = if i == n then reverse a else loop (i + 1) ((f i) : a) n f
loop 0 [] 10 do_something    -- [10,11,...,19]
map do_something [0..9]      -- the same, with the built-in higher-order map
```

`:` (cons) adds to the front of a list, so the list is built backwards and reversed at the end. `a` here is an **accumulator**: an argument that carries the result built so far from one call to the next.

Takeaway: no variable ever changes; each step is a new call with new values. The next section shows why that does not have to cost more memory than a loop.

### Tail recursion

Recursion replaces loops, so it must be cheap. To see when it is and is not, you need the **call stack**. Each time a function is called, the computer reserves a block of memory called a **stack frame** for its arguments and for "what to do when the call returns". The frame is freed only when that call finishes. If calls nest a million deep, a million frames pile up; past the limit the program crashes.

The running example is the **Fibonacci sequence**: 0, 1, 1, 2, 3, 5, 8, ..., where each number is the sum of the two before. F0 = 0, F1 = 1, Fn = Fn−1 + Fn−2.

**Naive Fibonacci (p.14–15).**

```haskell
fib 0 = 0
fib 1 = 1
fib n = fib (n-1) + fib (n-2)     -- equations tried top to bottom (pattern matching)
```

#### How Haskell picks which line to run: pattern matching

`fib` isn't one formula: it's **three separate equations**, one per case, exactly like the maths definition (F0 = 0, F1 = 1, Fn = Fn−1 + Fn−2). Each equation's left side is a **pattern**: a shape the argument must fit.

| Pattern | What fits it |
| --- | --- |
| `0` | only the number 0 (a literal: must be exactly this value) |
| `1` | only the number 1 |
| `n` | **anything**; the argument gets the name `n` (a variable: always fits) |

When you call `fib`, Haskell checks the equations **top to bottom** and runs the **first one that fits**:

```text
fib 0 :  line 1 `0`? yes            -> 0
fib 1 :  line 1 `0`? no
         line 2 `1`? yes            -> 1
fib 7 :  line 1 `0`? no
         line 2 `1`? no
         line 3 `n`? yes, n = 7     -> fib 6 + fib 5
```

**Order matters.** `n` matches everything, so it must come last. Put it first and `fib 0` would match `n`, never reach the base case, and recurse forever.

It is the same as an `if`/`else if` chain in C, but written as separate equations:

```c
int fib(int n) {
    if (n == 0) return 0;                 // fib 0 = 0
    else if (n == 1) return 1;            // fib 1 = 1
    else return fib(n-1) + fib(n-2);      // fib n = ...
}
```

The same idea works on lists: `[]` matches only the empty list, and `(x:xs)` matches a non-empty list, naming its first element `x` and the rest `xs`. You will see exactly this in `foldr` and `foldl` later in this lecture (p.28): one equation for `[]`, one for `(x:xs)`.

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

Two problems, then: the stack grows, and the work grows exponentially because the same values are computed again and again.

**Tail-recursive version (p.15).** The fix is to carry the running result along in the arguments, so nothing is left to do after the recursive call returns:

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
- The recursive call is the **last thing the function does**; nothing waits for it. That is a **tail call**, and a function whose recursive calls are all tail calls is **tail recursive**.
- "The tail recursive implementation passes all of the current state to the next call. The compiler can turn this into an iteration": since the old frame has nothing left to do, it is reused, so the stack stays constant.

Compare the last lines: naive `fib` ends with `fib (n-1) + fib (n-2)` (the `+` still has to happen, so not a tail call); `fib'` ends with `fib' (n-1) (b, a+b)` (nothing after it, so a tail call).

**Infinite recursion (p.17–19).** The lecture shows the difference by writing a function that calls itself forever, in three languages:

| Language | Code | Behaviour |
| --- | --- | --- |
| C | `void eternity() { eternity(); }` | new frame per call → `Segmentation fault (core dumped)` |
| Scheme | `(define eternity (lambda (x) (eternity x)))` | tail call reuses the frame → runs forever |
| Haskell | `eternity = eternity` | just a definition; lazily, nothing happens until its value is demanded |

Takeaway: C runs out of stack and crashes; Scheme reuses one frame, so it loops forever like a `while (true)`; Haskell does nothing at all, which leads to the next feature.

### Lazy evaluation

Most languages are **eager**: they compute an expression's value as soon as they reach it. Haskell is **lazy**: it computes an expression only when, and only as far as, its value is actually needed. Why it matters: you can describe something infinite and use just the part you need.

The lecture's task is to number the words of a sentence. In C this needs a mutable counter inside a `strsep` loop (`strsep` splits a string at each space) (p.21). In Haskell it is one line (p.22):

```haskell
zip [1..] $ words "Haskell uses lazy evaluation, so an infinite sequence of numbers is only evaluated as needed"
-- [(1,"Haskell"),(2,"uses"),(3,"lazy"),(4,"evaluation,"),(5,"so"), ... ,(15,"needed")]
```

`[1..]` is infinite; `words` splits on whitespace; `zip` pairs elements and **stops at the shorter list**, so only 15 numbers are ever produced. In an eager language building `[1..]` would never finish.

### Type inference

A **type** says what kind of value something is (number, string, list of numbers). Many errors are type errors, such as adding a word to a number. **Type inference** means the compiler deduces every type without you writing declarations, and rejects type errors at **compile time**, before the program ever runs (p.23–26).

```haskell
incr a n = a + n        -- inferred: incr :: Num a => a -> a -> a
incr "foo" 10
-- error: • No instance for (Num [Char]) arising from a use of 'incr'
```

Reading the inferred type: `incr :: Num a => a -> a -> a` says "for any type `a` that is a number type (`Num a`), incr takes an `a`, then another `a`, and returns an `a`". `+` needs a `Num` type; `"foo"` is `[Char]` (a list of characters, i.e. a string), not a number, so the program is never built.

The same mistake in three languages shows why finding it early matters:

| `incr "foo" 10` in | When is the error found? | What happens |
| --- | --- | --- |
| Haskell | compile time | `No instance for (Num [Char])`, program not built |
| Python | run time | `TypeError: unsupported operand type(s) for +: 'int' and 'str'`, only if that line runs |
| C | never | converts "foo" to its memory address: a different garbage number each run |

"At least Python catches the error at runtime"; but a bad call in a rarely used branch can still ship to users. Haskell finds it before shipping; C never finds it.

### Higher-order functions

A **higher-order function** takes another function as an argument (or returns one). This is how functional code replaces most loops: write the loop once, generically, and pass in the "what to do to each item" part as a function (p.28).

The two standard ones: **`map`** applies a function to every element of a list and returns the new list; **`reduce`/fold** combines the elements one by one into a single result, carrying an accumulator.

```haskell
do_something i = i + 10
let accum x a = a + do_something x
in foldr accum 0 [0..9]          -- 145
```

Sum of (x + 10) for x = 0..9 = 45 + 10 × 10 = 145.

How the folds are defined shows which one is tail recursive (connecting back to the tail recursion section):

```haskell
foldr f a []     = a
foldr f a (x:xs) = f x (foldr f a xs)     -- NOT tail recursive
foldl f a []     = a
foldl f a (x:xs) = foldl f (f a x) xs     -- tail recursive
```

(The slide writes foldr's base case as `= z`; it must be `a`.) `(x:xs)` = head and tail: the pattern splits a list into its first element `x` and the rest `xs`.

- **foldr**: the recursive call is an argument to `f`, so `f` waits on the stack for it. Not tail recursive.
- **foldl**: the recursive call is the whole result; the new accumulator is computed first. Tail recursive.

```text
foldr (+) 0 [1,2,3] = 1 + (2 + (3 + 0))           = 6   groups from the right
foldl (+) 0 [1,2,3] = ((0 + 1) + 2) + 3           = 6   groups from the left
foldr (-) 0 [1,2,3] = 1 - (2 - (3 - 0))           = 2
foldl (-) 0 [1,2,3] = ((0 - 1) - 2) - 3           = -6
```

Takeaway: for `+` the grouping does not matter; for `-` it does, so foldr and foldl give different answers.

foldr calls `f x acc` (element first), foldl calls `f acc x`; hence `accum x a`. Lazy `foldl` still builds the unevaluated sum; `Data.List.foldl'` forces each step.

**So what?** The lecture's last slide just asks "So what?" (p.29). Pulling the features together: errors found earlier (types), easier reasoning (no hidden state changes), loops without mutable variables (recursion, map, folds), and tail recursion makes that recursion as cheap as a loop.

### Check yourself

**Q1.** Define referential transparency. Why does `main = let x = 0; x = incr 1 x in putStrLn $ show x` not compile, and how do you fix it?

**Answer.** `y = f(x)` is a mathematical equality, so y can be replaced by f(x) or its value anywhere without changing meaning. `let` binds a name once per scope, so a second `x` is a conflicting definition (and would be circular). Fix: `let x = 0; x' = incr 1 x in putStrLn $ show x'`, which prints 1. In C, `=` is assignment, so reassigning is legal.

**Q2.** Trace `fibtr 5` and explain why it is better than naive `fib`.

**Answer.** `fib' 5 (0,1) → fib' 4 (1,1) → fib' 3 (1,2) → fib' 2 (2,3) → fib' 1 (3,5) → fib' 0 (5,8) = 5`. The pair (current, next) slides up, so each number is computed once (n steps), and the recursive call is the last action carrying all the state, so the compiler turns it into a loop with constant stack. Naive `fib` must wait to add both results, so the stack grows, and it recomputes values: exponential time.

**Q3.** Evaluate `map do_something [0..9]` and `foldr accum 0 [0..9]` (with `do_something i = i + 10`, `accum x a = a + do_something x`), and `zip [1..] $ words "Haskell uses lazy"`. Which fold is tail recursive?

**Answer.** `[10,11,...,19]`; 45 + 100 = 145; `[(1,"Haskell"),(2,"uses"),(3,"lazy")]` (lazy `[1..]`, zip stops at the shorter list). `foldl f a (x:xs) = foldl f (f a x) xs` is tail recursive; `foldr f a (x:xs) = f x (foldr f a xs)` is not, because `f` waits for the recursive result.

## L6 · Logic programming (Prolog)

[Slides](pdf/dp/logic-prog-lecture-slides-notes.pdf) · 16 slides

**Logic programming** is a third way to write programs. Instead of telling the computer the steps to take (as in C or Java) or which functions to compose (as in Haskell), you state facts and rules about a world, then ask questions; the language searches for answers by logical reasoning. It suits problems that are naturally about knowledge and rules, such as diagnosis or marking against a rubric. The language is **Prolog**, created by Colmerauer and Roussel in the 1970s, with roots in lambda calculus (1930s) and Lisp (1950s), and adopted by Japan's Fifth Generation Computer Systems initiative in the 1980s (p.2). Below: the three building blocks (facts, rules, queries), how Prolog finds answers (unification and backtracking), Fibonacci rewritten as a relation, and a real expert system the lecturer uses for marking.

### Facts, rules and queries

A Prolog program has three kinds of statement. Facts and rules are the program; queries are how you run it.

| Part (p.3) | Meaning |
| --- | --- |
| **Facts** | things that are true in the "world" of interest |
| **Rules** | define relationships among things in the world |
| **Queries** | inferences that can be computed from the facts and rules |

Facts and rules are written as **predicates**: a name followed by arguments in brackets, such as `man(socrates)`, read "socrates is a man" (p.4–5).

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

- Constants are **lower case**; variables start with a **capital**. `%` starts a comment. Every statement ends with a full stop.
- `:-` reads **"if"**: `mortal(X) :- human(X).` means "X is mortal if X is human". The part before `:-` is the rule's **head**, the part after is its **body**.
- Two clauses (statements) with the same head mean **"or"**: X is human if X is a man, or if X is a woman. `,` in a body means **"and"**.

Queries are typed at the `?-` prompt:

```prolog
?- man(sophroniscus).
true.
?- man(X).
X = socrates ;
X = sophroniscus.
?- mortal(socrates).
true .
```

A query without variables answers true/false; with a variable it returns a **binding** (the value Prolog found for the variable), and typing `;` asks for the next one. Facts are tried in written order. `true .` means there may be more alternatives and the user stopped.

How Prolog proves `mortal(socrates)`: it works backwards from the question, turning each rule's body into a new goal to prove, until it reaches a fact.

```mermaid
flowchart TD
  Q["?- mortal(socrates)"] --> R1["rule: mortal(X) :- human(X), X = socrates"]
  R1 --> G1["goal: human(socrates)"]
  G1 --> R2["try rule 1: human(X) :- man(X)"]
  R2 --> G2["goal: man(socrates)"]
  G2 --> F["fact man(socrates) matches"]
  F --> T["true"]
```

**Not clairvoyant.** `?- goddess(aphrodite).`, `woman`, `man` and `mortal(aphrodite)` are all `false`: "Aphrodite's father is Uranus, a god. That's the only fact we have about her", and it is not in the program (p.7). So `false` means "not provable from what I was told", not "proven untrue". This is the **closed-world assumption** (background): anything not stated is treated as false. Adding `goddess(aphrodite).` makes `immortal(aphrodite)` true.

### Unification and backtracking, worked (not in slides)

The previous section showed what Prolog answers; this one shows how. Two mechanisms do all the work: unification (matching) and backtracking (trying the next option when a match fails).

Prolog matches a goal against a fact or rule head by **unification**: two terms unify if they are identical, or if variables can be bound to make them identical. A variable unifies with anything; constants only with themselves; compound terms if name and **arity** (number of arguments) match and every argument unifies.

```text
man(X)            = man(socrates)       → X = socrates
fib1(0, A, _, A)  = fib1(0, 3, 5, F)    → A = 3, then F = A = 3
man(socrates)     = man(plato)          → fail (different constants)
human(X)          = mortal(X)           → fail (different predicate names)
```

If a goal fails, Prolog **backtracks**: it goes back to the most recent point where it had a choice and tries the next clause. Trace of `?- human(X).`:

```text
clause 1: human(X) :- man(X)
  man(X) = man(socrates)          → X = socrates        (user types ;)
  retry man(X): man(sophroniscus) → X = sophroniscus    (;)
  no more man/1 facts → backtrack to the next human/1 clause
clause 2: human(X) :- woman(X)
  woman(X) = woman(phaenarete)    → X = phaenarete
no more clauses → no further answers
```

(`man/1` means "the predicate `man` with 1 argument".) So `?- mortal(phaenarete).` fails on `man(phaenarete)`, backtracks to the `woman` clause, and answers `true`. Clauses are tried top to bottom, body goals left to right.

### Fibonacci in Prolog

The lecture now reuses L5's Fibonacci example (0, 1, 1, 2, 3, 5, ...: each number the sum of the two before) to compare Prolog with Haskell. The first difference: Prolog has no return values. A function becomes a **relation** with an extra argument for the result: `fib(N, F)` means "F is the Nth Fibonacci number". `is` **evaluates arithmetic** (`N1 is N-1`); plain `=` would only bind the unevaluated term `N-1`.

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

Two reasons it blows the stack: (1) as in Haskell, each call makes two more, so calls grow exponentially; (2) the facts overlap the general rule (`fib(1, F)` matches both), so each success leaves a **choice point**, a saved "I could still try the other clause here" that backtracking would return to, and its memory cannot be freed. Typing `;` would recurse into negative N. Fix (background): put `N > 1` first in the rule body.

**Tail-recursive.** The slide says "compare to the Haskell implementation": the same (current, next) idea as L5's `fib'` (p.10).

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

The recursive call is the last goal, so it runs in constant stack (**last-call optimisation**, Prolog's name for the tail-call trick in L5).

### "Traditional" AI: expert systems

Before today's machine-learning AI, "AI" mostly meant **expert systems**: programs that capture a human expert's knowledge as rules and apply them automatically. Prolog was a natural fit. An expert system encodes a domain expert's knowledge as **condition → action rules** run by a rule engine. The lecturer marks assignments with one built on Prolog (p.11–16). Rule format: `rule NAME: [COND1, ...] ==> [ACTION1, ...]`, read "if all the conditions hold, do all the actions".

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

The three actions:

| Action | Effect |
| --- | --- |
| `withdraw(X)` | remove any earlier recommendation matching X (`_` matches anything) |
| `recommend(X)` | propose a score or comment for the marker |
| `assert(F, V)` | add a new fact, e.g. `filesOK = no`, for later rules |

Read as a decision tree, rules mA_1 to mA_5 check the submission step by step and stop at the first problem:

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

- **Facts from the rubric (p.13–14).** The marker answers Yes/No questions on a spreadsheet rubric; rules such as `rule rA1y: [ 'A1' == 'Yes' ] ==> [ assert(fileExists, yes) ].` turn answers into facts, and `...comment` rules copy the marker's comments into the feedback. This is **forward chaining**: start from known facts, fire every rule whose conditions hold, and let the newly asserted facts make further rules fire. (Queries in the previous sections worked the other way, backwards from a goal.)
- **Syntax (p.15).** `:-op(600, xfx, ==>).`, `:-op(610, fx, rule).`, `:-op(620, xfx, <=).` declare operators so rules parse as Prolog terms (`xfx` infix, `fx` prefix; lower priority binds tighter). A headless `:-` is a **directive**: a command run once when the file is loaded.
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

**Object-oriented programming** (OO) organises a program around **objects**: bundles of data together with the code that works on that data. A **class** is the template; an object is one instance made from it. OO exists to manage large programs: it lets you describe general concepts, reuse code across related types, and stop other code from tampering with an object's data. Its line runs from Simula (1961, first classes and inheritance) and Smalltalk (1972) to C++ (1985), Java (1995), C# (2000), Swift and Kotlin (p.2). Below: the four features of OO shown on one example (a carbon-footprint calculator), then the lecturer's question of whether OO is really a distinct paradigm, by comparing Haskell and Java.

### The four features and the Impact example

The lecture opens with "the obligatory Fibonacci" as a class, to show that OO changes how code is packaged, not the algorithm (p.5). The constructor `Fib(int i)` (the code that runs when an object is created) computes `n = fib(i)` once, using naive recursion, and stores it in a `private int n`; outside code can only call `number()`, so `new Fib(10).number()` is 55.

The four features of OO are (p.7): **abstraction, inheritance, polymorphism, encapsulation** (information "hiding"). They are all shown on one running example, a carbon footprint calculator: different activities (driving, flying) each have an environmental impact, computed differently.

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

Reading the diagram: arrows with hollow heads point from a subclass to its parent; `+` is public, `-` is private.

**Abstraction.** Abstraction means describing the general idea and leaving out details. "Abstract classes capture a concept", here environmental impact (p.8):

```java
public abstract class Impact {
    abstract double impact();     // abstract, to be overridden
}
```

An abstract class cannot be instantiated (you cannot make a plain `Impact` object); an abstract method says *what* every impact can do, not *how*. Code elsewhere can work with "an `Impact`" without knowing which kind.

**Inheritance** defines **"is a"** relationships: a subclass gets everything its parent class has (p.9). `Driving` is an `Impact`, `Flight` is an `Impact`, `ShortFlight` is a `Flight`. All inherit `impact()`; `Driving` and `Flight` **must implement** it (the base is abstract); `ShortFlight` **inherits Flight's `impact()` unchanged**. Test for correct use: is "a ShortFlight is a Flight" true?

**Polymorphism**: "the same method applies to multiple classes" (p.10). The word means "many forms": one method name, `impact()`, with a different body in each class.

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

The loop only knows it has `Impact`s. Which `impact()` runs is decided at run time from each object's actual class; this is called **dynamic dispatch**. That is the payoff of polymorphism: add a new `TrainJourney` class and the loop needs no change. Catch (not on slides): `Driving`'s constructor never sets `miles`, so it defaults to 0 and every `Driving` impact is 0.

**Encapsulation**: "generally attributed to David Parnas, who coined the term **information hiding**" (p.11). It means keeping an object's data private so other code can only reach it through the object's own methods. `Flight`'s `len` and `CO2PerMile` are `private`; the only way in is the constructor and `impact()`. Why it matters: other code cannot put the object into a bad state, and the class can change its representation (km instead of miles) without breaking callers. `Driving`'s fields have no modifier (package-private: visible to any class in the same package), so it is not encapsulated. (Strictly, `private` hides fields even from subclasses; the slide's "outside the hierarchy" fits `protected`.)

### Is this anything? Haskell vs Java

After listing OO's four features, the lecture asks whether they are really unique to OO. If a functional language can do the same things another way, OO is less of a separate paradigm than it seems. The comparison (p.13):

| Feature (p.13) | Haskell | Java |
| --- | --- | --- |
| Abstraction | typeclasses | classes |
| Inheritance | none | yes |
| Polymorphism | typeclasses | inheritance |
| Encapsulation | data | classes |

Takeaway: three of the four features exist in a functional language via other mechanisms; only inheritance is OO-specific.

Those mechanisms in plain words: a **typeclass** declares functions a type must provide (like a Java interface), giving abstraction and polymorphism; a `data` type whose constructor a module does not export hides its representation, giving encapsulation. Sketch (not on slides):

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

L2 showed DevOps as a process: a development loop joined to an operations loop. This lecture looks at it as a **technique**: the concrete practices and tools that make that loop run. Traditionally developers wrote code and handed it to a separate operations team to install and run, and problems surfaced late, at the hand-over. DevOps removes the hand-over by automating the whole path from a code change to the running system. Below: the definition and the principle behind it, the five practices it is built from, and the tools for each, with the lecture's point that the ideas are old and only the tools are new.

### Definition and Humble's maxim

Start with what DevOps is, then the one idea that explains why it works.

**DevOps**: the "integration of development ('Dev'), deployment, and operations ('Ops') into a single, continuous process" (p.3). It removes the hand-over from developers to a separate operations team: one automated **pipeline** (a fixed series of automatic steps: build, test, deploy) carries a commit to production, and production data flows back to development.

> "If it hurts, do it more frequently, and bring the pain forward." Jez Humble, *Continuous Delivery*, 2010 (p.2)

Why: integration and release hurt when done rarely, because changes pile up and conflict, and problems surface late, when they are expensive. Doing them often keeps each batch small and easy to trace and forces automation. "Bringing the pain forward" means finding problems at commit time, not at release or in production.

### Process components

DevOps is assembled from five practices, most of them borrowed from **XP** (Extreme Programming, an earlier agile method built around testing and frequent integration). Each one is a step in the pipeline (p.4):

| Component (p.4) | Origin | What it means |
| --- | --- | --- |
| **Test-Driven Development (TDD)** | popularised by XP | write unit tests first, then code to pass them |
| **Behaviour-Driven Development (BDD)** | XP automated acceptance tests | automated end-to-end tests of the product, **written by customers** |
| **Continuous Integration (CI)** | XP | when a feature is finished, integrate it into the product |
| **Continuous Delivery (CD)** | aka Continuous Deployment | when a feature is integrated, deliver it |
| **Monitoring** | | watch deployed software for performance issues and failures |

Put in order, they form a loop:

```mermaid
flowchart LR
  T["TDD: unit tests, then code"] --> B["BDD: customer acceptance tests pass"]
  B --> C["CI: merge into the product, build, run all tests"]
  C --> D["CD: deliver or deploy the integrated product"]
  D --> M["Monitoring: watch performance and failures"]
  M -- "problems become new work" --> T
```

- **TDD**: failing unit test → just enough code to pass → tidy up; the tests become a safety net. (A **unit test** checks one small piece of code, such as one method.)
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

Each practice above has standard tools that automate it. The table is mainly for recognising names (p.5):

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

Platforms: AWS, Azure, Google Cloud, IBM Cloud (p.6). A **container** packages the app with everything it needs so it runs the same on a laptop, in test and in production; Kubernetes manages many containers, hence under both CD and containerisation.

**Summary (p.7).** Concepts are (mostly) old and established: automated testing, continuous integration, deployment and delivery. Tools accelerate them: build automation ("really old!", Make), automated testing tools, configuration management with **hooks** (scripts that run automatically when something happens) that trigger CI and deployment on a commit or push, containerisation, monitoring. DevOps is old XP practice made continuous by tools: a technique paradigm, like CM.

### Check yourself

**Q1.** Define DevOps and explain Humble's "If it hurts, do it more frequently, and bring the pain forward."

**Answer.** DevOps integrates development, deployment and operations into a single, continuous process. Integration and release hurt most when rare, because changes pile up and problems surface late. Doing them often keeps each change small and easy to fix, forces automation, and moves problem discovery to the start of the lifecycle.

**Q2.** List the five DevOps process components with one sentence each and a tool for each.

**Answer.** TDD (XP): unit tests first, then code to pass them; JUnit. BDD (XP acceptance tests): automated end-to-end tests written by customers; Cucumber/Gherkin. CI (XP): integrate each finished feature into the product; Jenkins or GitHub Actions. CD: deliver each integrated feature; Kubernetes. Monitoring: watch deployed software for performance issues and failures; Grafana or Graylog.

**Q3.** "DevOps concepts are old; tools enable them to be accelerated." Explain with examples.

**Answer.** Automated testing, CI, continuous deployment and delivery come from XP and earlier; build automation (Make) is "really old". New is the tooling: CI servers triggered by configuration-management hooks, test frameworks, containers (Docker, Kubernetes) that make deployment repeatable, and monitoring (Grafana, Graylog) feeding production data back. Tools make the cycle cheap enough to run on every change.

## L9 · Generative AI

[Slides](pdf/dp/genai-lecture-slides-notes.pdf) · 53 slides

**Generative AI** (GenAI) here means large language models (LLMs) such as GPT or Claude, which generate text, including program code, from a prompt written in plain language. It is the newest candidate for a development paradigm: instead of writing code, you describe it and let a tool write it. The lecture asks whether that actually works, using the lecturer's own experiments and published research. Below: the two styles of AI coding (vibe and agentic), the lecturer's experiments generating Fibonacci and other programs, the research evidence on productivity and correctness, and the overall lessons.

### Vibe coding vs agentic coding

There are two ways to use GenAI for coding, and the lecture's evidence treats them separately. They differ in how much the tool does on its own and how much the human checks.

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

Takeaway: vibe coding is one prompt, one answer, no reading; agentic coding is a loop where the AI acts, checks and acts again.

**gstack** is an agentic environment that "resembles a shell" (p.50–53). You type **skills** as commands, e.g. `/office-hours` (pushes back on your framing, writes a design doc), `/review` (finds bugs that pass CI but break in production), `/qa` (opens a real browser, reproduces and fixes bugs), `/ship`. The README example mirrors a human process: design review → engineering review → implement (2,400 lines, 11 files, about 8 minutes) → code review → QA → release. A skill is a **Markdown file with YAML front matter** (a short block of settings at the top: `name`, `version`, `description`, `allowed-tools`, `triggers`), whose body is a natural-language specification with guardrails ("Review only", "never invent callers to fill a quota").

### The lecturer's experiments

The lecturer tested GenAI on the module's running example, Fibonacci, so the results can be compared directly with the Haskell, Prolog and Java versions from earlier lectures. Speed is described with **big-O notation**: O(n) means the work grows in step with n; O(log n) means it grows much more slowly, by one step each time n doubles.

**Try I: fast doubling (p.4–6).** Copilot (GPT-5 mini), prompt "write a program to compute the fibonacci number of an input number", produced Python using **fast doubling**, a trick based on these two identities:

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

The remaining experiments, one line each:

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

(**Caching** = storing results already computed so they need not be recomputed. A **race condition** is a bug where two threads update the same data at once; `synchronized` lets only one in at a time.)

The agent's loop is the L5 tail recursion as iteration: `(previous, current) → (current, previous + current)` while `remaining` counts down.

**Observations on agentic coding (p.49):** all implementations use the same O(n) algorithm; interactions are verbose and unhelpful; agents are compared to pair programmers but behave more like **"think aloud"**, narrating their reasoning rather than conversing; steep learning curve.

### Research evidence

The experiments are one person's anecdotes. The lecture backs them with published studies on three questions: does AI make developers faster, does it make them more productive overall, and is the code correct?

**Becker et al. 2025: speed (p.25).** A **randomised controlled trial** (RCT: tasks randomly assigned to "AI allowed" or "AI forbidden", so the only systematic difference is the AI): **16** experienced developers, **246** tasks in mature projects they knew (about 5 years' experience), mainly using Cursor Pro with Claude 3.5/3.7 Sonnet.

```text
             change in completion time
forecast     -24%   ███████████████████████   (expected faster)
perceived    -20%   ███████████████████       (felt faster)
actual       +19%   ██████████████████        (was slower)
```

On a 60-minute task: forecast 45.6 min, perceived 48.0 min, actual 71.4 min, a 23.4-minute gap between belief and reality. AI slowed experts down while they felt faster, so self-reported productivity is unreliable.

**Afroz et al. 2025, SPACE: overall productivity (p.26).** Survey of **415** practitioners. SPACE is a framework that measures developer productivity on five dimensions rather than one: **S**atisfaction and well-being, **P**erformance, **A**ctivity, **C**ommunication and collaboration, **E**fficiency and flow. Result: limited overall productivity change, and the **productivity paradox**: developers become faster but do not necessarily create better software or feel more fulfilled. More activity can coexist with no gain in performance or satisfaction.

**Chain of Grounded Objectives, CGO (Yeo, Hwang, Ma 2025, p.27–28): correctness.** CGO is a prompting technique meant to make an LLM's code more correct. It is measured with **pass@1** = percentage of problems whose first generated solution passes all tests (background definition). HumanEval, MBPP and LiveCodeBench are standard sets of programming problems with tests; the "+" versions have harder tests.

| GPT-3.5-Turbo, pass@1 | HumanEval | MBPP-sanitized | HumanEval+ | MBPP+ |
| --- | --- | --- | --- | --- |
| Direct prompting | 71.6 | 84.3 | 67.7 | 71.2 |
| Zero-shot CoT | 72.0 | 85.2 | 67.1 | 71.7 |
| Self-Pseudo | 75.4 | 85.4 | 69.1 | 72.2 |
| CGO | 74.6 | 86.0 | 68.5 | 73.7 |

(Background, not defined on the slides: zero-shot CoT asks the model to "think step by step" without examples; Self-Pseudo has it write pseudocode first.)

```text
HumanEval, GPT-3.5:  CGO 74.6 − direct 71.6 = +3.0 points (Self-Pseudo, 75.4, is higher)
HumanEval+ (harder tests): every approach drops 3–7 points
LiveCodeBench, LLaMA3.1-70B: CGO 49.0 − direct 41.5 = +7.5, still fails about half
LiveCodeBench, GPT-3.5: best 40.8 → about 59% wrong on the first try
```

Takeaway: clever prompting buys a few points; generated code must still be tested.

**One-liners.**

- Security (p.23): **170 of 1,645** Lovable-generated web apps (about 1 in 10) had the **same critical flaw**; a generator repeats mistakes at scale.
- ROI (return on investment, p.24): Goldman Sachs restricted Claude Code and GitHub to engineers only.
- Karpathy (p.21): hand-wrote his LLM project; agents were "net unhelpful", "possibly the repo is too far off the data distribution" (unlike the code the model was trained on).

### Overall lessons

Pulling the experiments and research together, each claim about GenAI coding is backed by something from the lecture:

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
