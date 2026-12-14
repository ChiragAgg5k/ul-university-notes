## Mock-style practice paper

The practice questions from the revision sheet, rewritten in the style of the mock paper: one best answer from A–E, with "not" questions and "all of the above" traps. 30 questions across all nine lectures, with extra DevOps and GenAI questions because the mock's photographed questions stop before them. Pick an option for each, then press **Submit** at the bottom.

### P1 · Paradigm (L1)

In this module, "software paradigm" means:

- A. a feature of a programming language only
- B. a design pattern, as in building architecture
- C. a pattern for developing software: a process, a technique, or the model behind a language
- D. a standard set by a regulator
- E. none of the above.

**Answer.** **C**. The slides use the Greek sense of "pattern": processes (waterfall, agile), techniques (CM, DevOps) and language models (functional, OO). B is the trap: the lecturer says "paradigm should probably be pattern", but "pattern" already means design patterns, which come from building architecture. ([L1 p.18–19](pdf/dp/overview-lecture-slides-notes.pdf#page=18))

### P2 · Formal methods as a paradigm (L1)

Formal methods fit which sense of "software paradigm"?

- A. process: correctness-preserving transformations from specification to implementation
- B. technique: theorem proving
- C. language: Z
- D. all of the above.

**Answer.** **D**. The overview lecture uses formal methods as the example that fits all three senses.

### P3 · V-model pairs (L2)

In the V-model, acceptance testing checks the product against:

- A. the unit design
- B. the detailed design
- C. the requirements analysis
- D. the system design
- E. the code.

**Answer.** **C**. Pairs: analysis ↔ acceptance test, system design ↔ system test, detailed design ↔ functional test, implementation ↔ unit test.

### P4 · Waterfall vs V-model (L2)

Which statement about the V-model is true?

- A. it has completely different phases from waterfall
- B. each test level checks the artifact produced at the same level on the design side
- C. it has no testing phases
- D. it is an iterative, agile model.

**Answer.** **B**. The V-model has the same phases as waterfall, folded into a V so each test level is paired with a design level. Waterfall only feeds back to the previous phase.

### P5 · Spiral quadrants (L2)

Which is **not** one of the spiral model's four quadrants?

- A. determine objectives, alternatives and constraints
- B. evaluate alternatives and resolve risks
- C. develop and verify the next-level product
- D. deploy continuously to production
- E. plan the next phase.

**Answer.** **D**. The four quadrants are A, B, C and E, and each loop is driven by risk. Continuous deployment belongs to DevOps.

### P6 · Which process? (L2)

A hosted web service that its developers also run and update often (Brightspace) fits best with:

- A. waterfall
- B. V-model
- C. DevOps
- D. no process model can be used for hosted services.

**Answer.** **C**, likely. The slides leave this case open, so argue from the product: you operate it yourself and release often, so CI, CD and monitoring fit. Any model can be adapted, so D is wrong.

### P7 · Project Mercury (L2)

What does Project Mercury, with 26 flights in under four years, show?

- A. waterfall is best for rockets
- B. iterative development is older than agile
- C. formal methods are required for spaceflight
- D. DevOps started at NASA.

**Answer.** **B**. That's under two months per "iteration", decades before the word "agile".

### P8 · Configuration (L3)

Which is **not** part of a configuration?

- A. versions of the modules
- B. compiler and build tools
- C. tests and test data
- D. requirements and design artifacts
- E. the developers' working hours.

**Answer.** **E**. A configuration records the versions of modules, compiler and build tools, external components, tests and test data, and requirements and design artifacts.

### P9 · CM in agile (L3)

Why is configuration management still needed in agile development?

- A. acceptance tests replace specifications, so you must track which test version goes with which software version
- B. agile forbids version control
- C. agile projects have no requirements
- D. it is not needed in agile.

**Answer.** **A**. In agile the tests act as the specification, so they need versioning with the code just as requirements do.

### P10 · Change sets (L3)

Config 4 = {a4, b3, c4}. With **change sets**, Config 4 is recorded as:

- A. a list {a4, b3, c4} kept in a separate file
- B. snapshot number 4 in a central repository
- C. a baseline plus change sets CS1, CS2, CS3 applied in order
- D. the latest version of each file.

**Answer.** **C**. A is file versioning (RCS), and B is commit versioning (CVS, SVN).

### P11 · Change-set order (L3)

Why must change sets usually be applied in the order they were made?

- A. Git sorts them alphabetically
- B. the hashes must be increasing
- C. a central server requires it
- D. a change set edits specific lines, which may not exist in another version.

**Answer.** **D**. A change set is a recipe ("edit these lines"). If an earlier change moved or deleted those lines, it fails. Hashes are not ordered, and change-set systems have no central server.

### P12 · Git workflow (L3)

In the slides' Git workflow, what must you do just before you push?

- A. clone the repository again
- B. push with `--force`
- C. pull, and resolve any conflicts
- D. delete your local branch.

**Answer.** **C**. Pull first to merge your teammates' change sets locally, resolve conflicts, then push. Never use `--force`: it can erase remote history.

### P13 · Z symbols (L4)

In a Z operation schema, what do `Δ`, `?` and `'` mean?

- A. the state changes, an input, the value after the operation
- B. delete, optional, derivative
- C. difference, query, prime number
- D. the state is unchanged, an output, the value before.

**Answer.** **A**. Example: `sensor?` is an input, and `thisFloor'` is the floor after the operation.

### P14 · Z invariant (L4)

Which is an invariant of the lift's `ElevatorState` schema?

- A. door open → motor stopped
- B. motor up → door open
- C. top floor → motor up
- D. the lift visits every floor in order.

**Answer.** **A**. The invariants: at the top floor the motor is stopped or down; at the ground floor it is stopped or up; when the door is open the motor is stopped. C is the reverse of the top-floor invariant.

### P15 · What the spec misses (L4)

The lift's Z spec never says the door may open only at a floor. What is the lesson?

- A. Z cannot express that constraint
- B. a spec only protects what it states; a proof is correct with respect to the spec, not reality
- C. formal methods guarantee a correct system
- D. state machines are always better than Z.

**Answer.** **B**. Z could express it; the authors just left it out. A proof can't catch a requirement the spec doesn't contain.

### P16 · Referential transparency (L5)

Why does `main = let x = 0; x = incr 1 x in putStrLn $ show x` not compile in Haskell?

- A. `incr` is a reserved word
- B. Haskell has no `let`
- C. `show` cannot convert numbers
- D. `=` means equality, so `x` cannot be bound twice in the same scope.

**Answer.** **D**. Fix it with a new name: `x' = incr 1 x`. In C, `=` is assignment, so reassigning is legal.

### P17 · Tail recursion (L5)

Which definition is tail recursive?

- A. `fib n = fib (n-1) + fib (n-2)`
- B. `fact n = n * fact (n-1)`
- C. `fib' n (a, b) = fib' (n-1) (b, a+b)`
- D. `len (x:xs) = 1 + len xs`.

**Answer.** **C**. Its recursive call's result is returned unchanged. In A, B and D, an operation (`+`, `*`, `1 +`) still waits for the call to return.

### P18 · Folds (L5)

With `do_something i = i + 10` and `accum x a = a + do_something x`, what is `foldr accum 0 [0..9]`?

- A. 45
- B. 55
- C. 145
- D. 100.

**Answer.** **C**. Each of the 10 elements adds itself plus 10: 45 + 10 × 10 = 145. A is the plain sum of 0–9.

### P19 · Lazy evaluation (L5)

What does `zip [1..] (words "Haskell uses lazy evaluation")` give?

- A. `[(1,"Haskell"),(2,"uses"),(3,"lazy"),(4,"evaluation")]`
- B. an infinite list
- C. a compile error, because `[1..]` is infinite
- D. a stack overflow.

**Answer.** **A**. `[1..]` is lazy, so only the numbers needed are made, and `zip` stops at the shorter list.

### P20 · Type inference (L5)

`incr a n = a + n`. What does `incr "foo" 10` do in Haskell, Python and C?

- A. Haskell: compile error; Python: TypeError at run time; C: prints a garbage number
- B. all three give a compile error
- C. all three print "foo10"
- D. Haskell: run-time error; Python: compile error; C: compile error.

**Answer.** **A**. Haskell infers the types and rejects it before running ("No instance for (Num [Char])"). Python finds out only when it runs. C adds the string's address to the number.

### P21 · Prolog and the closed world (L6)

The knowledge base has no facts or rules that make `aphrodite` immortal. `?- immortal(aphrodite).` returns:

- A. true
- B. an error: unknown constant
- C. false, because anything Prolog cannot prove is treated as false
- D. `X = aphrodite`.

**Answer.** **C**. Prolog is "not clairvoyant": it only knows what you tell it. Add `goddess(aphrodite).` and the query becomes true.

### P22 · Prolog rules (L6)

Which defines `grandparent` correctly?

- A. `grandparent(X, Z) :- parent(X, Y), parent(Y, Z).`
- B. `grandparent(X, Z) :- parent(X, Z), parent(Z, X).`
- C. `grandparent(X, Z) :- parent(Y, X), parent(Y, Z).`
- D. `grandparent(x, z) :- parent(x, y), parent(y, z).`

**Answer.** **A**. X is a parent of Y, and Y is a parent of Z. D is the trap: lowercase `x`, `y`, `z` are constants, not variables. C defines siblings (or X itself).

### P23 · OOP in Haskell (L7)

How does Haskell provide abstraction and polymorphism?

- A. through inheritance
- B. through private fields
- C. through typeclasses
- D. it provides neither.

**Answer.** **C**. Haskell has no inheritance. Typeclasses give both abstraction and polymorphism, and data types give encapsulation.

### P24 · Humble's maxim (L8)

"If it hurts, do it more frequently, and bring the pain forward" means:

- A. integrate and release often, so problems are found early while they are small
- B. release rarely, so there are fewer painful releases
- C. test only after deployment
- D. let the operations team fix problems.

**Answer.** **A**. From Jez Humble, *Continuous Delivery* (2010). It's the idea behind CI and CD.

### P25 · DevOps components (L8)

Which is **not** one of the five DevOps process components on the slides?

- A. Test-Driven Development
- B. Behaviour-Driven Development
- C. Continuous Integration
- D. formal verification
- E. monitoring.

**Answer.** **D**. The five are TDD, BDD, CI, CD and monitoring, mostly borrowed from XP (Extreme Programming).

### P26 · BDD (L8)

In Behaviour-Driven Development, the automated acceptance tests are written by:

- A. developers
- B. the operations team
- C. an AI agent
- D. customers.

**Answer.** **D**. BDD lets the customer define "done" in near-natural language, for example with Cucumber and Gherkin.

### P27 · DevOps tools (L8)

Which practice–tool pairing is **wrong**?

- A. CI: Jenkins
- B. BDD: Cucumber
- C. monitoring: Grafana
- D. TDD: Kubernetes.

**Answer.** **D**. Kubernetes is for CD and containers; TDD uses JUnit or nUnit.

### P28 · Becker et al. 2025 (L9)

In Becker et al.'s 2025 randomised controlled trial with 16 experienced developers, using AI:

- A. made them about 20% faster
- B. had no measurable effect
- C. made them 19% slower, while they believed they were 20% faster
- D. helped only on unfamiliar projects.

**Answer.** **C**. They forecast −24% and perceived −20%, but the actual change was +19%. Self-reported productivity is unreliable.

### P29 · GenAI security (L9)

170 of 1,645 Lovable-generated web apps had the same critical flaw. This shows that:

- A. a code generator repeats the same mistake at scale
- B. AI-generated apps are always insecure
- C. security flaws in generated code are random
- D. all of the above.

**Answer.** **A**. About 1 in 10 apps shared one flaw. B overstates it (9 in 10 didn't have it), and C is the opposite of what the evidence shows.

### P30 · Vibe coding (L9)

Vibe coding (Karpathy, 2025) is:

- A. prompting an AI and accepting its code without reading it
- B. autonomous agents acting over many steps and running tests
- C. pair programming with a human partner
- D. writing BDD scenarios for an AI.

**Answer.** **A**. "Forget that the code even exists". It's fine for "throwaway weekend projects". B is agentic coding.

## Mock-style practice paper 2

25 more questions on the details paper 1 skipped: Scrum and R-Scrum, Git, Z operations, laziness, unification and backtracking, encapsulation, and the GenAI research. Same rules: pick, then **Submit** at the bottom.

### S1 · Three kinds of paradigm (L1)

Configuration management and DevOps are given in L1 as examples of which kind of software paradigm?

- A. process
- B. technique
- C. language model
- D. formal method.

**Answer.** **B**. Process = how the work is ordered (waterfall, agile). Technique = practices used within a process (CM, DevOps). Language model = how programs are expressed (functional, procedural, OO).

### S2 · Waterfall feedback (L2)

In the waterfall diagram, feedback goes:

- A. from any phase back to analysis
- B. nowhere; waterfall has no feedback
- C. only back to the phase immediately before
- D. from acceptance test straight to implementation.

**Answer.** **C**. The dashed arrows go back one step only. So an analysis mistake found at acceptance test means redoing many phases, which is why late errors are expensive.

### S3 · Why the V-model in regulated work (L2)

Why is the V-model common in safety-critical and regulated projects?

- A. it delivers working software every two weeks
- B. each test level is planned with its design level, so every test traces back to a specification
- C. it needs no documentation
- D. it is driven by risk.

**Answer.** **B**. An auditor can follow each test to the requirement it checks. A is Scrum, and D is spiral.

### S4 · Spiral as a meta-model (L2)

The spiral is called a **meta**-model because:

- A. each loop is shaped by the biggest remaining risk, so a loop can use any other process
- B. it has more phases than waterfall
- C. it was the first process model
- D. it is only used for metadata.

**Answer.** **A**. Unclear requirements → build a prototype; low risk → the loop can look like a waterfall step. The spiral can contain the other models.

### S5 · Scrum (L2)

Which statement about Scrum is **false**?

- A. a sprint lasts 1–4 weeks
- B. the Product Owner ranks the product backlog
- C. there is a daily scrum meeting every 24 hours
- D. the sprint's deliverable may change at any time during the sprint
- E. a retrospective improves the process.

**Answer.** **D**. Once a sprint starts, its end date and deliverable don't change. Changes go into the backlog for a later sprint.

### S6 · R-Scrum (L2)

Which was **added** to plain Scrum to make R-Scrum?

- A. a hardening sprint
- B. a QA check point with non-conformance reports
- C. design documents and user documentation in each sprint
- D. all of the above.

**Answer.** **D**. All three produce the evidence a regulator needs. A Product Council, a 3-month product strategy and Dev. Checks per task were added too.

### S7 · Open source (L2)

In the open-source process, what starts each cycle?

- A. a product owner's backlog
- B. a user's "itch": a bug or missing feature they hit themselves
- C. a regulator's audit
- D. a scheduled release date.

**Answer.** **B**. Use → itch → implement → submit → integrate → use. Users' own needs drive the work.

### S8 · Distributed version control (L3)

Why are change-set systems such as Git distributed?

- A. a change set doesn't depend on a global numbered history, so every workspace can hold its own full repository
- B. they store files on many servers for backup
- C. they need a central server to number commits
- D. Git was written for cloud storage.

**Answer.** **A**. With no global revision numbers, repositories can exchange change sets directly, by push and pull.

### S9 · Bare repository (L3)

A **bare** repository, such as the one on GitHub, is:

- A. an empty repository with no history
- B. a repository with history but no working files, kept as a known shared location
- C. a repository without branches
- D. a local copy that can't push.

**Answer.** **B**. Developers clone it once, then push and pull through it.

### S10 · Dropbox vs Git (L3)

Why is Dropbox not a substitute for Git in a team?

- A. it is too slow
- B. it cannot store code files
- C. it has no merge: when two people edit the same file, the last writer wins
- D. it has no web interface.

**Answer.** **C**. Git merges both sets of changes and flags conflicts. Dropbox silently keeps one version.

### S11 · Specification (L4)

A specification describes:

- A. how the system works internally
- B. which algorithm to use
- C. what the system must do, not how
- D. the test cases only.

**Answer.** **C**. For example, "the door must be closed while the lift moves", not which sensor or algorithm enforces it.

### S12 · Implication (L4)

The invariant `thisFloor = topFloor ⇒ motorState ∈ {stopped, down}` says what about the motor when the lift is at floor 2 of 0–5?

- A. it must be stopped
- B. it must go down
- C. nothing: the rule only applies at the top floor
- D. it must go up.

**Answer.** **C**. `P ⇒ Q` only constrains Q when P is true. At floor 2, P is false, so the rule allows any motor state.

### S13 · MoveUp precondition (L4)

`MoveUp` requires `motorState = up` and `sensor? ∈ {thisFloor, thisFloor + 1}`. The lift is at floor 2 going up, and the sensor reports 4. What happens?

- A. `thisFloor'` becomes 4
- B. `MoveUp` doesn't apply: the sensor jumped a floor
- C. the lift reverses
- D. `thisFloor'` becomes 3.

**Answer.** **B**. 4 ∉ {2, 3}, so the precondition fails and the operation can't happen.

### S14 · Lazy evaluation (L5)

Lazy evaluation means:

- A. a value is computed only when it is needed
- B. functions are evaluated in a random order
- C. the compiler skips type checking
- D. recursion is not allowed.

**Answer.** **A**. That's why `[1..]` (an infinite list) is fine as long as you only use part of it.

### S15 · Haskell (L5)

Which is true of Haskell?

- A. it was created in 1956 by McCarthy
- B. it uses `=` for assignment
- C. it is a pure functional language with type inference
- D. it needs explicit type declarations for every function.

**Answer.** **C**. Haskell (1990) is pure functional. A describes Lisp. B is the C family. Type inference makes declarations optional, so D is wrong.

### S16 · Prolog variables (L6)

In `likes(X, pizza).`, which is a variable?

- A. `likes`
- B. `pizza`
- C. `X`
- D. all of them.

**Answer.** **C**. Variables start with a capital letter. Constants (`pizza`) and predicate names (`likes`) are lowercase.

### S17 · Prolog "and" and "or" (L6)

In Prolog, a comma inside a rule body means ___, and two clauses with the same head mean ___.

- A. or, and
- B. and, or
- C. and, and
- D. or, or.

**Answer.** **B**. `grandparent(X,Z) :- parent(X,Y), parent(Y,Z).` needs both goals. The two `human(X)` clauses (man or woman) give alternatives.

### S18 · Unification (L6)

Which pair does **not** unify?

- A. `man(X)` and `man(socrates)`
- B. `fib1(0, A, _, A)` and `fib1(0, 3, 5, F)`
- C. `man(socrates)` and `man(plato)`
- D. `human(Y)` and `human(phaenarete)`.

**Answer.** **C**. Two different constants never match. A binds X = socrates, B binds A = 3 and then F = 3, and D binds Y = phaenarete.

### S19 · Backtracking (L6)

When a Prolog goal fails, Prolog:

- A. stops and reports an error
- B. goes back to the most recent choice point and tries the next clause
- C. restarts the query from the beginning
- D. asks the user for the answer.

**Answer.** **B**. That's backtracking. Clauses are tried from top to bottom, and the goals in a body from left to right.

### S20 · Naive fib in Prolog (L6)

Why does `?- fib(40, N).` with the naive rule exceed the stack?

- A. Prolog can't handle numbers over 39
- B. the number of calls grows exponentially, and the overlapping clauses leave millions of choice points
- C. `fib` is a reserved word
- D. it uses tail recursion.

**Answer.** **B**. The slide shows 3,485,204 choice points. The tail-recursive `fibtr` avoids this.

### S21 · Encapsulation (L7)

Encapsulation (information hiding) is credited to:

- A. Alan Kay
- B. Bjarne Stroustrup
- C. David Parnas
- D. James Gosling.

**Answer.** **C**. Parnas coined "information hiding". Example: `Flight`'s `len` and `CO2PerMile` are `private`. Stroustrup created C++, and Gosling created Java.

### S22 · Only OO-specific feature (L7)

According to L7's Haskell vs Java comparison, which OO feature has **no** equivalent in Haskell?

- A. abstraction
- B. polymorphism
- C. encapsulation
- D. inheritance.

**Answer.** **D**. Haskell gets abstraction and polymorphism from typeclasses and encapsulation from `data`, but it has no inheritance. So OO is less of a separate paradigm than it looks.

### S23 · DevOps summary (L8)

The DevOps lecture's summary claims that:

- A. DevOps concepts are brand new
- B. DevOps concepts are mostly old; new tools let them be accelerated
- C. DevOps replaces testing
- D. DevOps only works with Kubernetes.

**Answer.** **B**. Automated testing, CI and delivery are old (build automation with Make is "really old"). Tools such as CI servers, hooks, containers and monitoring make the cycle fast and cheap.

### S24 · Agentic coding (L9)

How does agentic coding differ from vibe coding?

- A. agents act over many steps (writing files, running commands and tests) in a loop
- B. agentic coding uses no AI
- C. vibe coding runs tests automatically
- D. there is no difference.

**Answer.** **A**. Vibe coding is one prompt and one answer, with the code accepted without reading it. The lecturer found agents verbose, more "think aloud" than a real pair programmer.

### S25 · GenAI research (L9)

Which finding comes from the lecture's research evidence?

- A. Afroz et al. (SPACE, 415 practitioners): limited overall productivity change, a "productivity paradox"
- B. CGO prompting makes generated code always correct
- C. Karpathy used agents to write his whole LLM project
- D. AI made experienced developers 50% faster.

**Answer.** **A**. CGO adds only about 3 points of pass@1 on HumanEval. Karpathy hand-wrote his project because agents were "net unhelpful". Becker found developers were 19% slower.

## Mock-style practice paper 3

30 new questions, weighted like the mock paper (most on configuration management and functional programming), with new angles: Git commands, Z notations, Haskell syntax and traces, Prolog relations, `Impact` calculations and the lecturer's GenAI experiments. Pick, then **Submit** at the bottom.

### T1 · Language-model paradigm (L1)

Which is an example of a **language-model** paradigm?

- A. waterfall
- B. DevOps
- C. configuration management
- D. functional programming.

**Answer.** **D**. Language model = how programs are expressed (functional, procedural, OO, logic). A is a process, and B and C are techniques.

### T2 · Software lifecycle (L2)

In the lecture's software lifecycle ring, what sits in the **centre** because it runs through every stage?

- A. project and change management
- B. testing
- C. system design
- D. maintenance.

**Answer.** **A**. The ring runs initiation → feasibility → requirements → design → build → implement → maintain → kill, with project and change management in the middle.

### T3 · DevOps coverage (L2)

On the DevOps process slide, which practice stretches all the way from **Plan** to **Operate**?

- A. agile development
- B. continuous integration
- C. DevOps
- D. continuous delivery.

**Answer.** **C**. Each practice stretches further to the right. Only DevOps covers operating the live system.

### T4 · Incidents in DevOps (L2)

In the DevOps loop, where do incidents and change requests found by monitoring go?

- A. to a separate operations team, which fixes them alone
- B. back into the product backlog
- C. to a QA check point for regulators
- D. they are logged and closed.

**Answer.** **B**. Dev and Ops form one cycle: monitoring → incident or change request → product backlog → the next sprint.

### T5 · Purpose of CM (L3)

Configuration management lets a delivered piece of functionality be traced back from deployment to:

- A. the developer who wrote it
- B. the compiler that built it
- C. the original requirement
- D. the test team.

**Answer.** **C**. The trace runs requirement → design → source code → executable → deployment, in both directions.

### T6 · Staging (L3)

What is `git add` (staging) for?

- A. sending your changes to the server
- B. marking files for the next commit, so one commit holds one logical change
- C. copying a remote repository
- D. merging teammates' changes.

**Answer.** **B**. A is `push`, C is `clone`, and D is `pull`.

### T7 · Merge conflict (L3)

A merge conflict on `git pull` happens when:

- A. the server is down
- B. you forgot to `git add`
- C. your commit message is empty
- D. someone else changed the same part of a file, and Git can't tell which version is right.

**Answer.** **D**. Edit the file to the correct combined content, then add and commit.

### T8 · Commit messages (L3)

Why does the lecture insist on meaningful commit messages?

- A. the log is the history of **why** each change was made
- B. Git rejects short messages
- C. messages make the repository smaller
- D. they replace the need for tests.

**Answer.** **A**. The code shows what changed, but only the message records why.

### T9 · Dropbox (L3)

Which is **not** one of the lecture's reasons for not using Dropbox or OneDrive as version control?

- A. they only do file versioning, with no configurations
- B. they publish changes almost immediately, instead of you committing locally and pushing after testing
- C. they have no merge: whoever writes last wins
- D. they cannot store source code files.

**Answer.** **D**. They store any file. The problems are A, B and C.

### T10 · Branching (L3)

Which statement matches the slides?

- A. branching in Git is extremely painful
- B. branching in Subversion is extremely painful; in Git it's so easy it's possibly done too often
- C. neither SVN nor Git supports branches
- D. branching is only possible with file versioning.

**Answer.** **B**. In Git a branch just marks a point in the change-set history. SVN branches are copies inside one central history.

### T11 · Git command order (L3)

What is the correct order for sharing a change with your team?

- A. push, edit, commit, add
- B. edit, add, commit, pull, push
- C. clone, push, edit, commit
- D. pull, push, add, commit.

**Answer.** **B**. Clone once, then edit → add → commit → pull (resolve any conflicts) → push.

### T12 · Revised waterfall (L4)

The revised waterfall in L4 splits the analysis phase into:

- A. requirements acquisition and specification
- B. coding and testing
- C. design and implementation
- D. validation and deployment.

**Answer.** **A**. Acquisition gathers requirements in stakeholders' own words, which is informal. Specification states them precisely, and that is where formal methods start.

### T13 · Notations (L4)

Which notation for the lift's requirements is precise enough to reason about and prove things with?

- A. natural language
- B. UML state machine
- C. Z
- D. timing diagram.

**Answer.** **C**. Natural language is ambiguous. UML state machines and timing diagrams are visual but semi-formal and can miss cases.

### T14 · What the Z spec covers (L4)

Which of the lift's constraints **is** in the Z spec?

- A. the door is closed while the lift moves
- B. the door opens only at a floor
- C. the door stays open for a certain time
- D. the door stops closing if obstructed.

**Answer.** **A**. It's the invariant `door ≠ closed ⇒ motorState = stopped`. B, C and D are missing from the spec, which is the point of the "What's missing?" slide.

### T15 · Axiomatic definition (L4)

The constants box says `groundFloor < topFloor`. What does this guarantee?

- A. the lift never moves
- B. the building has at least two floors
- C. the ground floor is floor 0
- D. the lift goes up first.

**Answer.** **B**. Then `FLOORS == groundFloor .. topFloor` holds at least two values. Floor numbers can be negative, for example −2 to 3.

### T16 · Functional history (L5)

Which pairing is correct?

- A. Lisp: John McCarthy, 1956
- B. ML: Robin Milner, Edinburgh
- C. Haskell: 1990, pure functional
- D. all of the above.

**Answer.** **D**. Also on the slide: Scheme 1975, Miranda 1985 (David Turner), OCaml 1996 and F# 2005.

### T17 · Lisp's missing feature (L5)

Which of the five functional features does **Lisp** lack?

- A. higher-order functions
- B. static type inference
- C. recursion
- D. first-class functions.

**Answer.** **B**. Not every functional language has all five features. Haskell has all of them, which is why the lecture uses it.

### T18 · The `$` operator (L5)

What does `show $ incr 2 $ incr 1 0` mean, with `incr a n = a + n`?

- A. `show (incr 2 (incr 1 0))`, giving "3"
- B. `(show incr) 2 incr 1 0`, a type error
- C. a string containing a dollar sign
- D. `show (incr 2) (incr 1 0)`, giving "2".

**Answer.** **A**. `$` applies the function on its left to everything on its right: incr 1 0 = 1, then incr 2 1 = 3.

### T19 · Pattern order (L5)

What happens if `fib n = fib (n-1) + fib (n-2)` is written **above** `fib 0 = 0` and `fib 1 = 1`?

- A. nothing changes
- B. a compile error
- C. `fib 0` matches `n` first, never reaches a base case, and recurses forever
- D. Haskell sorts the equations automatically.

**Answer.** **C**. Equations are tried from top to bottom, and `n` matches everything, so the general case must come last.

### T20 · Infinite recursion (L5)

The same "call yourself forever" function is run in three languages. What happens?

- A. all three crash
- B. C crashes (segmentation fault); Scheme loops forever in one frame; Haskell does nothing, since nothing needs the value
- C. C loops forever; Scheme crashes; Haskell prints an error
- D. all three loop forever.

**Answer.** **B**. C has no tail call optimisation, so its stack overflows. Scheme reuses the frame, and Haskell's laziness means it's never evaluated.

### T21 · Naive fib cost (L5)

How many calls does naive `fib 4` make in total?

- A. 4
- B. 5
- C. 16
- D. 9.

**Answer.** **D**. fib 4 → fib 3 + fib 2; fib 3 → fib 2 + fib 1; each fib 2 → fib 1 + fib 0. That's 1 + 2 + 4 + 2 = 9 calls, with fib 2 computed twice. The count grows exponentially.

### T22 · Accumulator (L5)

`incr' i a n = if i == n then reverse a else incr' (i + 1) (i : a) n`. What is `incr' 0 [] 3`?

- A. `[2,1,0]`
- B. `[0,1,2]`
- C. `[1,2,3]`
- D. `[]`.

**Answer.** **B**. The list is built backwards with `:`, as [0] → [1,0] → [2,1,0], then reversed at the end. A is the trap: it forgets the `reverse`.

### T23 · Relations (L6)

Why does Prolog's `fib(N, F)` take two arguments, when Haskell's `fib n` takes one?

- A. Prolog needs a counter
- B. Prolog has no return values, so the result is an extra argument of a relation
- C. the second argument is a type
- D. Prolog only allows predicates with two arguments.

**Answer.** **B**. `?- fib(10, N).` asks "which N makes fib(10, N) true?", and the answer is N = 55.

### T24 · `is` (L6)

What does `N1 is N-1` do in a Prolog rule?

- A. checks whether N1 and N-1 are the same text
- B. evaluates the arithmetic `N-1` and binds the result to N1
- C. declares N1 as a constant
- D. prints N-1.

**Answer.** **B**. `is` evaluates arithmetic. Plain `=` would only unify, so N1 would become the unevaluated term `N-1`.

### T25 · Dynamic dispatch (L7)

Given these classes:

```java
public abstract class Impact { abstract double impact(); }

public class Flight extends Impact {
    private int len;
    private double CO2PerMile;
    public Flight(int l, double c) { len = l; CO2PerMile = c; }
    public double impact() { return len * CO2PerMile; }
}

public class ShortFlight extends Flight {          // no impact() of its own
    public ShortFlight(int l, double c) { super(l, c); }
}
```

What is `total` after this code runs?

```java
double total = 0;
Impact[] trip = { new Flight(500, 0.25), new ShortFlight(120, 0.3) };
for (Impact i : trip) total += i.impact();
```

- A. 161.0
- B. 0, because `Impact` is abstract
- C. a compile error
- D. 125.0 only.

**Answer.** **A**. 500 × 0.25 = 125.0, plus 120 × 0.3 = 36.0. Each object's actual class decides which `impact()` runs. That's dynamic dispatch, the payoff of polymorphism. `ShortFlight` inherits `Flight`'s `impact()`: 120 × 0.3 = 36.

### T26 · Abstract class (L7)

Which statement about `public abstract class Impact { abstract double impact(); }` is true?

- A. you can create objects with `new Impact()`
- B. it says *what* every impact can do, not *how*; subclasses must implement `impact()`
- C. abstract classes cannot have subclasses
- D. `impact()` returns 0 by default.

**Answer.** **B**. An abstract class can't be instantiated, and `Driving` and `Flight` must override the abstract method.

### T27 · The Driving bug (L7)

Given this class:

```java
public class Driving extends Impact {
    int miles;
    double mpg;
    double CO2PerGallon = 19.6;
    public Driving(double m) { mpg = m; }
    public double impact() { return (miles / mpg) * CO2PerGallon; }
}
```

What does `new Driving(40).impact()` return?

- A. 147.0
- B. 19.6
- C. a compile error
- D. 0.0

**Answer.** **D**. The constructor only sets `mpg`, and an `int` field Java never assigns defaults to 0, so `miles` stays 0: (0 / 40) × 19.6 = 0.0. 147.0 is what 300 miles would give. Its fields also aren't private, so `Driving` isn't encapsulated like `Flight`. (This catch is not in the slides.)

### T28 · Hooks (L8)

In DevOps tooling, a configuration-management **hook** is:

- A. a script that runs automatically on an event, such as a commit or push, to trigger CI or deployment
- B. a Git branch for hotfixes
- C. a monitoring dashboard
- D. a type of container.

**Answer.** **A**. Hooks are how a push starts the pipeline automatically.

### T29 · Fast doubling (L9)

Copilot's fast-doubling Fibonacci in the lecturer's first experiment was:

- A. wrong for all inputs
- B. in Haskell
- C. fast (O(log n)) but "incomprehensible to a non-Python programmer"
- D. slower than naive recursion.

**Answer.** **C**. For n = 10000 it took 0.028 s, about the same as the lecturer's tail-recursive Haskell (0.03 s, O(n)).

### T30 · The missing piece (L9)

Across the lecturer's GenAI experiments, what is identified as the missing piece?

- A. faster models
- B. more prompts
- C. tests: "Works? (Hard to tell without tests.)"
- D. a bigger context window.

**Answer.** **C**. The R calendar script, for example, failed because of a C++-style `//` comment, and nothing tested it. Generated code must be tested.

## Mock-style practice paper 4

30 more questions, all self-contained, on details the first three papers didn't use: Scrum roles, commits vs change sets, Z preconditions, `map` and `foldl`, Prolog clause anatomy, OO history, Gherkin and the remaining GenAI experiments. Pick, then **Submit** at the bottom.

### U1 · Scrum Master (L2)

In Scrum, who runs the process and removes blockers for the team?

- A. the Product Owner
- B. the customer
- C. the Scrum Master
- D. the QA team.

**Answer.** **C**. The Product Owner owns and ranks the backlog. The Team builds the product.

### U2 · Review vs retrospective (L2)

At the end of a sprint, what is the difference between the **review** and the **retrospective**?

- A. the review shows the finished work; the retrospective improves the process
- B. the review improves the process; the retrospective shows the work
- C. both are the same meeting
- D. the retrospective happens every day.

**Answer.** **A**. Review = the product (what we built). Retrospective = the process (how we worked). The daily meeting is the daily scrum.

### U3 · Burndown chart (L2)

A Scrum **burndown chart** plots:

- A. bugs found per release
- B. money spent against budget
- C. lines of code per developer
- D. work remaining against days left in the sprint.

**Answer.** **D**. It shows at a glance whether the sprint will finish on time.

### U4 · Waterfall strength (L2)

What is waterfall's main **strength**?

- A. working software early
- B. clear phases and documents, so it is easy to manage and audit
- C. it absorbs requirement changes cheaply
- D. it is driven by risk.

**Answer.** **B**. Its weakness is the flip side: working software appears late, and late requirement errors are expensive.

### U5 · Hardening sprint (L2)

In R-Scrum, what is the **hardening sprint** for?

- A. adding as many new features as possible
- B. training new team members
- C. stabilising and finishing (fixes, documentation) before release
- D. replacing the daily standup.

**Answer.** **C**. After it comes the QA check point, and any non-conformance report goes back to the backlog.

### U6 · Spiral prototypes (L2)

In which spiral quadrant are prototypes built?

- A. 1: determine objectives, alternatives and constraints
- B. 2: evaluate alternatives; identify and resolve risks
- C. 3: develop and verify the next-level product
- D. 4: plan the next phase.

**Answer.** **B**. Prototypes answer risky questions before the real build, supported by simulations, models and benchmarks.

### U7 · Commit vs change set (L3)

In the notes' analogy, a commit is a ___ and a change set is a ___.

- A. photo; recipe
- B. recipe; photo
- C. file; folder
- D. branch; merge.

**Answer.** **A**. A commit records what the whole project looked like. A change set records what changed ("edit these lines"), so it can be applied elsewhere.

### U8 · Why the compiler version matters (L3)

Why is the compiler version part of a configuration?

- A. compilers are expensive
- B. the source code stores it
- C. it is required by Git
- D. a different compiler or library version can change behaviour, so you need it to rebuild exactly what a customer has.

**Answer.** **D**. Source code alone isn't a configuration.

### U9 · File versioning's weakness (L3)

Which problem belongs to **file** versioning (RCS, SCCS)?

- A. history must live on a central server
- B. configurations are recorded ad hoc, and removed files are hard to track
- C. change sets must be applied in order
- D. branching is too easy.

**Answer.** **B**. A is commit versioning's problem, and C is change sets'.

### U10 · Clone (L3)

How often do you run `git clone` on a project?

- A. once only
- B. before every commit
- C. after every push
- D. every morning.

**Answer.** **A**. After that you keep in sync with `pull` and `push`.

### U11 · Ambiguous requirement (L4)

Which lift requirement, as written in plain English, shows why natural language is risky?

- A. "the door must be closed while moving"
- B. "once open, the door should stay open for a certain amount of time"
- C. `door ≠ closed ⇒ motorState = stopped`
- D. `FLOORS == groundFloor .. topFloor`.

**Answer.** **B**. "A certain amount of time" leaves every designer to choose their own value. C and D are already Z.

### U12 · MoveDown (L4)

The lift is at floor 3 and `motorState = down`. `MoveDown` requires `sensor? ∈ {thisFloor − 1, thisFloor}`. Which sensor readings make `MoveDown` apply?

- A. 3 and 4
- B. 1 and 2
- C. 2 and 3
- D. any floor.

**Answer.** **C**. Going down, the next reading is either the same floor or one below. `thisFloor'` is then set to the reading.

### U13 · Where formal methods start (L4)

In the revised waterfall, formal methods are first used in:

- A. specification, then carried into design
- B. requirements acquisition
- C. acceptance testing
- D. maintenance.

**Answer.** **A**. Acquisition gathers wishes in the stakeholders' own words, which is informal. Specification makes them precise.

### U14 · `door ≠ closed` (L4)

Why does the invariant say `door ≠ closed ⇒ motorState = stopped` rather than `door = open ⇒ …`?

- A. Z has no `=` operator
- B. it is a typo on the slide
- C. it also covers half-open or closing doors, so the motor must be stopped in all of them
- D. so the lift can move with the door open.

**Answer.** **C**. Any door state other than fully closed stops the motor.

### U15 · `map` (L5)

With `do_something i = i + 10`, what is `map do_something [0..9]`?

- A. 145
- B. `[0,1,…,9]`
- C. `[10,20,…,100]`
- D. `[10,11,…,19]`.

**Answer.** **D**. `map` applies the function to every element and returns a new list. A is the `foldr` result, which adds them up.

### U16 · `foldl` (L5)

`foldl f a (x:xs) = foldl f (f a x) xs`. Which is true?

- A. it is tail recursive, because the recursive call is the whole result
- B. it is not tail recursive
- C. it only works on empty lists
- D. it groups from the right.

**Answer.** **A**. `f a x` is worked out before the call, inside the arguments. `foldr` is the one that isn't tail recursive, and it groups from the right.

### U17 · Pure (L5)

Haskell is called **pure** functional because:

- A. it has no syntax errors
- B. no function is allowed to change state
- C. it has no libraries
- D. it was the first functional language.

**Answer.** **B**. The same input always gives the same output, with no side effects. Lisp came first, in 1956.

### U18 · Lisp syntax (L5)

What does Lisp's `(incr 1 2)` show about its syntax, with `(defun incr (n a) (+ n a))`?

- A. infix notation, giving 12
- B. prefix notation: the function comes first inside brackets, giving 3
- C. postfix notation, giving 3
- D. it is a type error.

**Answer.** **B**. Lisp and Scheme put the operator first, as in `(+ n a)`.

### U19 · Emulating `let` in Java (L5)

Which Java feature emulates Haskell's bind-once `let`?

- A. `static`
- B. `final`
- C. `synchronized`
- D. `abstract`.

**Answer.** **B**. A `final` variable can be assigned only once, like a Haskell binding. C's `const` does the same.

### U20 · Clause anatomy (L6)

In `mortal(X) :- human(X).`, which part is the **head**?

- A. `human(X)`
- B. `:-`
- C. `X`
- D. `mortal(X)`.

**Answer.** **D**. Head before `:-`, body after. The rule reads "X is mortal if X is human".

### U21 · Facts, rules, queries (L6)

In Prolog, **queries** are:

- A. things that are true in the world
- B. relationships among things
- C. inferences computed from the facts and rules
- D. comments starting with `%`.

**Answer.** **C**. A is facts, and B is rules (slide p.3).

### U22 · Prolog history (L6)

Which is true about Prolog's history?

- A. created by Colmerauer and Roussel in the 1970s, and adopted by Japan's Fifth Generation project in the 1980s
- B. created by McCarthy in 1956
- C. derived from Java
- D. created at Xerox PARC.

**Answer.** **A**. Its roots are in the lambda calculus (1930s) and Lisp (1950s). B is Lisp, and D is Smalltalk.

### U23 · Prolog fibtr base case (L6)

In `fib1(0, Answer, _, Answer).`, why is `Answer` written twice?

- A. it's a typo
- B. so that at 0, the final answer is unified with the current value
- C. to count the number of calls
- D. Prolog requires four arguments.

**Answer.** **B**. The query's `F` is passed down unchanged and filled in at the bottom: `fib1(0, 3, 5, F)` gives F = 3.

### U24 · OO history (L7)

Which language introduced classes, objects and inheritance, in 1961?

- A. Smalltalk
- B. Java
- C. C++
- D. Simula.

**Answer.** **D**. Then came Smalltalk (1972, Xerox PARC), C++ (1985, Stroustrup), Java (1995, Gosling), C# (2000) and Kotlin (2016).

### U25 · Adding a class (L7)

You add `class TrainJourney extends Impact` with its own `impact()`. What must change in `for (Impact i : trip) total += i.impact();`?

- A. nothing: the loop works with any `Impact`
- B. add an `if` for trains
- C. cast every element to `TrainJourney`
- D. rewrite the loop for each class.

**Answer.** **A**. That's the payoff of polymorphism: new kinds plug in without changing the code that uses them.

### U26 · Continuous delivery vs deployment (L8)

What is the difference between continuous **delivery** and continuous **deployment**?

- A. none
- B. delivery: every change *could* be released at the press of a button; deployment: every passing change *is* released automatically
- C. delivery is manual testing; deployment is automated testing
- D. deployment comes before integration.

**Answer.** **B**. The slides treat CD as "aka Continuous Deployment". The distinction is background, not in the slides.

### U27 · Gherkin (L8)

`Given a flight of 500 miles at 0.25 kg CO2 per mile / When I calculate its impact / Then the impact is 125 kg` is an example of:

- A. a unit test in JUnit
- B. a Z schema
- C. a BDD scenario in Gherkin, readable by customers
- D. a Git commit message.

**Answer.** **C**. BDD acceptance tests are written by customers in near-natural language, and Cucumber runs them automatically.

### U28 · Containers (L8)

A container (Docker) is used in DevOps because:

- A. it compresses source code
- B. it packages the app with everything it needs, so it runs the same on a laptop, in test and in production
- C. it replaces version control
- D. it monitors performance.

**Answer.** **B**. Kubernetes manages many containers, which is why it appears under both CD and containerisation.

### U29 · Agent experiments (L9)

In the lecturer's first agent experiment, what went wrong?

- A. it wrote PowerShell when Python was expected, in a hidden directory
- B. it refused to write code
- C. it wrote perfect code on the first try
- D. it deleted the repository.

**Answer.** **A**. It also took many tool calls and multiple-choice questions to push to GitHub, instead of asking where the repository was. Lesson: agents ignore unstated context.

### U30 · Becker's numbers (L9)

On a 60-minute task in Becker et al. (2025), developers forecast 45.6 min with AI and perceived 48.0 min. What was the actual time?

- A. 30.0 min
- B. 45.6 min
- C. 60.0 min
- D. 71.4 min.

**Answer.** **D**. That's +19%, a 23.4-minute gap between belief and reality. Self-reported productivity is unreliable.
