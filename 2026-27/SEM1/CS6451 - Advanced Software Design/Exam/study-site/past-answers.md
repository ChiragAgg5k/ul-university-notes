## Final 23/24
### 1a · What makes software good?|A1
**Stevens and Pooley (2000)** · [Lecture A, slide 37 ↗](https://learn.ul.ie/d2l/le/content/91675/viewContent/1401873/View)

> A good system consists of **encapsulated modules** with **high cohesion** and **managed dependencies** that are at the **correct level of abstraction**. The services provided by the system are clearly specified through **interfaces**.

### 1b · Critique UML
- **Weak extensibility.** Two tools can interpret a custom stereotype differently.
- **Bloat.** Numerous overlapping notations make the language harder to learn.
- **Linguistic incoherence.** Similar concepts do not always use consistent rules.
- **Imprecise semantics.** Two implementers can read the same diagram differently.
### 1c · SOLID and dependency inversion|L1|class Copy {
**SOLID** stands for Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation and Dependency Inversion.

- **DIP.** High-level policy and low-level details both depend on abstractions. Details implement those abstractions.
- **Example.** Copy reads through Reader and writes through Writer. Swap the keyboard for a file reader without editing Copy.
- **Benefit.** The policy can be reused and unit-tested with in-memory substitutes.
### 1d · Four principles and a project example|F1
Remember **COPE** for the [four principles on Lecture M, slide 27](https://learn.ul.ie/d2l/le/content/91675/viewContent/1460165/View). Q1c asks about SOLID separately.

**One project example · Gym membership**

- **C — Composition over inheritance.** `MemberService` holds a repository and delegates lookups to it.
- **O — Open/Closed.** We could add a SQL repository without changing the service.
- **P — Program to interfaces.** The constructor takes `MemberRepository`, so the service can call `members.findById(memberId)` without knowing how members are stored.
- **E — Encapsulate what varies.** `JsonFileMemberRepository` keeps file handling and JSON details in one place.

**For two marks**, list all four principles and explain just one using your own project. For example, use the constructor and lookup under **P**.
### 1f · Weak packaging and monolithic construction|D31
- **Problem.** A package exposes signatures while leaving assumptions about data, timing, dependencies or control flow implicit.
- **Example.** Two components accept an integer timeout. One uses seconds and the other milliseconds. Both compile, yet a value of 30 produces very different behaviour.
- **Consequence.** Integrators must inspect and modify internals. Repeating this work couples the components into a single bespoke system.
- **Remedy.** Publish required and provided interfaces, units, contracts and configuration so components can be assembled independently.
### 2a · Composite|H1
- **Motivation.** A player should be able to play one clip or an entire advert through the same call.
- **Applicability.** Use it when parts form a tree and clients should treat groups and individual items uniformly.
- **Structure.** Component declares play(). A leaf performs it. A composite holds components and recursively calls play() on each child.
### 2b · Integrating clips and sequences|H2
**I would choose safety.** Every clip can play, but only a sequence can contain other clips. A video or sound clip has no children to manage.

- **IS-A.** VideoClip, SoundClip and AdSequence all extend MediaClip. A player can call `play()` on any of them.
- **HAS-A.** AdSequence holds a list of MediaClips. A child can itself be another sequence.

**Why safety fits this design.** Only AdSequence declares `addClip()`, `removeClip()` and `getChild()`. Java accepts `advert.addClip(video)` but rejects `video.addClip(sound)` at compile time. An editor needs an AdSequence reference to change the list.

**When to choose transparency.** A generic tree viewer might need to ask every item for its children without checking its type. With child operations on MediaClip, a leaf can report no children. The trade-off is that an invalid call like `video.addClip(sound)` also compiles. The leaf has to reject it at runtime or ignore it.

**Exam shortcut.** Both designs let the player call `play()` uniformly. Safety restricts who can edit the tree. Transparency gives every item the same interface.
### 2c · Implement the sequence in Java||class AdSequence extends
**For the exam**, write the four classes from Q2b. Only `AdSequence` manages children. Its `play()` calls each child in order, even when that child is another sequence.

**To test it**, run the full snippet. The `main()` method builds a nested advert and plays Intro → Jingle → Outro.
### 3a · Remote control with Undo|G1|class RemoteControl {
- **Invoker.** Store on and off commands in arrays indexed by slot. Initialise each slot with NoCommand.
- **Command.** LightOnCommand.execute() calls switchOn(). Its undo() calls switchOff().
- **Client.** Bind both commands in each pair to the same receiver. Execute the selected command, remember it and call its undo() when requested.

[Try the animated remote](lecture-g.html#the-remote-with-two-columns-of-onoff-and-undo-code-p48)
### 3b · Reusable CD player buttons|G2|class CDPlayer {
Button holds a Command. Pressing either button calls execute(). PlayCommand and StopCommand hold the same CDPlayer and choose play() or stop(). A third button can use another command without changing Button.

[Try the CD player](lecture-g.html#the-cd-player-a-reusable-button-s17)
### 3c · Replace Conditional Dispatcher with Command|G3|record HandlerResponse
- **Problem.** CatalogApp mixes routing, workshop creation and list formatting. Each new action changes the same long method.
- **Refactor.** Extract each branch into a Handler subclass. Store the handlers by action name and delegate to the selected object's execute(parameters).
- **Abstract handler.** Keep a protected CatalogApp reference, initialise it in the constructor and declare an abstract execute method returning HandlerResponse.

[Compare the full before and after programs](lecture-g.html#replace-conditional-dispatcher-with-command-kerievsky)
### 4a · Smalltalk MVC and initialisation|D11
**Intent.** Separate domain state from display and input so several views can share one model.

1. The application creates the model and a view.
2. The view attaches to the model, builds its controller using makeController() and gives it access to the model.
3. The controller registers for changes. The view reads the initial data and displays it.

The **view owns its controller** because interpreting a click depends on the view's widgets. A view can substitute a read-only controller and manage its lifetime.
### 4b · MVC at runtime|D12
1. The user edits an advert. The controller translates input into a model operation.
2. The model updates its state and notifies its observers.
3. The view reads the changed data and redraws. The controller also updates, for example disabling further editing once a campaign is complete.
### 4d · Project architecture and MVC|BookingMVC
**Bass, Clements and Kazman** · [Lecture D1, slide 8 ↗](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View)

> “The software architecture of a program or computing system is the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them.”

**How our gym project applied MVC**

Our Spring Boot monolith separated request handling, business rules and presentation. Consider a member trying to book the last place in a class.

1. **Controller.** `BookingController.book()` handles `POST /classes/{classId}/bookings`. It reads the member and class IDs and delegates with `commands.book(request.memberId(), classId)`.
2. **Model.** `BookClassCommand` calls `BookingService.book()`. After checking eligibility, the service asks `gymClass.isFull(queries.placesTaken(classId))`. If a place is free, it saves the booking with `bookings.save(...)`. If another member took the last place, it saves the updated waitlist with `classes.save(gymClass.joinWaitlist(memberId))`.
3. **View.** The controller converts the result using `BookClassResponse.from(...)`. Spring sends JSON. The client handles presentation and can show “Booking confirmed” or “You’re number 1 on the waitlist”.

**Where it differs from classic MVC**

In classic MVC, the view registers with the model as an observer. If a cancellation frees a place and the first waiting member gets it, the model can notify the view to refresh. In our REST API, the original JSON response still contains the old waitlist position. The client must request the latest status to show the change.

### 5a · Refactor maze construction|E1|Maze* MazeGame::CreateMaze
Keep the construction algorithm in MazeGame.createMaze(). Replace direct construction with overridable makeMaze(), makeRoom(n), makeWall() and makeDoor(a,b). Override only makeRoom and makeWall in BombedMazeGame. In the exam show the changed creator and new subclass. The runnable file includes the supporting types.
### 5b · Factory Method as a dependency firewall|E2|class MinedRoom extends Room
**A dependency firewall limits how far a change spreads.** Suppose we add a mined maze. Which parts of the existing game have to change?

- **Before.** If `createMaze()` calls `new Room(111)` directly, it has already chosen the room type. Supporting a second type means editing or duplicating the assembly code.
- **After.** With `Room first = makeRoom(111)`, the algorithm only needs a `Room`. When the game is a `MinedMazeGame`, Java calls its override and returns a `MinedRoom`. The same line works for both games.

| What changes? | What stays the same? |
|---|---|
| Add `MinedRoom` and `BoobyTrappedDoor`. | Existing `Room` and `Door` classes. |
| Add `MinedMazeGame` and override `makeRoom()` and `makeDoor()`. | `createMaze()` still connects the two rooms with a door. |

**Where the dependency stops.** Only the overrides need to name the new products. That is the firewall. The assembly algorithm is **open for extension and closed for modification**.

**Who selects the game?** The example selects both games in `main()` so you can compare their output. If several clients need to select a game, put that choice in `GameFactory.createGame(type)` so only the factory needs to know the new game class.

### 5c · Loan constructors and creation methods|E3|class LoanFactory {
**1. What is wrong with the constructors?**

Can you tell which loan `new Loan(1000, 200, 2, null, expiry)` creates? It creates a **revolver**. You have to know that the fourth argument is the maturity date and that a missing maturity selects the revolver strategy.

The overloaded constructors hide the caller’s intent. Swapping the two dates can change the loan type and still compile.

**2. Replace Constructors with Creation Methods**

Give each loan type a named method on a simple `LoanFactory`. Now the caller writes `LoanFactory.createRevolver(1000, 200, 2, expiry)`. The factory supplies the correct strategy to one private `Loan` constructor.

| Original clue | Named method | Strategy passed to Loan |
|---|---|---|
| Maturity only | `createTermLoan()` | Term loan |
| Expiry only | `createRevolver()` | Revolver |
| Both dates | `createRCTL()` | Revolving credit term loan |

**What to draw.** Show a dashed “creates” arrow from `LoanFactory` to `Loan`. A `Loan` holds one `CapitalStrategy`. Draw the three concrete strategies with hollow triangles pointing to their common base.

**3. Creation Method vs Factory Method**

- **Creation Method.** A method that creates and returns an object. The static `LoanFactory.createRevolver()` makes the caller’s intent clear. It cannot be overridden.
- **Factory Method (GoF).** A creation method that lets subclasses decide which concrete product to return. For example, `BombedMazeGame` overrides `makeWall()` to return a `BombedWall`.

**All Factory Methods are creation methods, but not all creation methods are Factory Methods.** The deciding question is whether a subclass can change the product by overriding the method.

The runnable Java example nests `LoanFactory` inside `Loan` so it can call the private constructor. That is why the full example uses `Loan.LoanFactory`.

## Final 22/23
### 1a · Architecture and the business tier|D13
**Bass, Clements and Kazman** · [Lecture D1, slide 8 ↗](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View)

> “The software architecture of a program or computing system is the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them.”

Draw packages with arrows from the dependent package to the package it needs.

**Illustrative business tier.** Membership application services → membership domain and repository ports. A persistence adapter implements the repository port. Billing uses a membership query interface when checking eligibility. Replace these examples with the package names and dependencies in your project.
### 1b · MVC runtime sequence|D12
The **model** owns state and rules. The **view** displays that state. The **controller** interprets input.

User → controller → model operation → notify observers → view reads model → redraw. A second view can update from the same notification without the controller knowing about it.
### 1c · MVC in a framework|D13
For a Spring Boot example, a request to list orders reaches a controller. It asks a service for orders, the service queries a repository, and the controller returns JSON or a template.

**Critique.** The controller handles requests. A plain HTTP response does not subscribe the browser to the model. The service and repository form layers below the controller. In a microservice version each service can own this stack and its own data.
### 2a · Four principles with examples|F1
Use **COPE** and pair each principle with a pattern.

- **C — Composition over inheritance.** Decorator wraps a component and forwards calls.
- **O — Open/Closed.** Factory Method lets a new subclass change the maze products while keeping the assembly algorithm intact.
- **P — Program to interfaces.** The subject calls update() through the Observer interface.
- **E — Encapsulate what varies.** Strategy puts each pricing algorithm in its own object.
### 2b · Smart home structure|G1
A remote owns two arrays of Command references. Slot 0 binds LightOn and LightOff to one Light. Slot 1 binds TVOn and TVOff to one TV. Each concrete command implements execute() and knows its receiver. The remote only knows the common interface. Undo is optional in this paper.
### 2c · Invoker, command and test|G1|class RemoteControl {
Write Command, LightOnCommand and RemoteControl. In the test, install the light pair in slot 0 and press On. Expect the light to switch on exactly once. The complete file includes supporting classes for running locally. Only reproduce the requested subset in the exam.
### 3a · Maximise Button reuse|G2|class CDPlayer {
Inject a Command into Button. The press() method delegates to execute(). Bind one button to PlayCommand and the other to StopCommand. The receiver is shared and the button has no CDPlayer dependency.
### 3b · Fowler’s movie rentals|H3|class Movie {
Use **State**. Movie holds a Price object that can change as the film moves from new release to regular.

- Rental supplies days rented. Movie delegates charges and points to its current Price.
- RegularPrice, NewReleasePrice and ChildrensPrice implement their own rules. A new category adds a class and a selection case.
- Customer totals the results. Plain text and HTML statements can reuse those totals without duplicating pricing decisions.
### 3c · Concurrent Campaign states|C2
Draw two **orthogonal regions** inside Active. Give each a shallow history marker H with a default transition.

- **Monitoring** starts in Survey. surveyComplete() enters Evaluation and runSurvey() returns to Survey.
- **Running** starts in Advert preparation. advertApproved() / authorise() enters Scheduling. confirmSchedule() enters Running adverts. extendCampaign() / modifyBudget() returns to preparation.
- **Suspend** leaves Active on suspendCampaign() / stopAdverts(). On resumeCampaign() re-enter both regions through their histories. Each restores its own last direct substate.
### 4a · Agate use cases|AgateUse
Draw a system boundary around the use cases. Keep actors outside. The accountant's tasks are specified. The split between account management and creative staff below is a modelling assumption.

Adding a client can be followed by adding a campaign. “Typically” makes this optional. Completing a campaign always produces the accountant's completion form.
### 4b · Agate analysis classes|AgateClass
- Each client has one company contact and one nominated staff contact. Each campaign has one manager who must be a director or account manager.
- Staff and campaigns are many-to-many. Campaigns can share adverts, so deleting one campaign must not delete a shared advert.
- Keep dated grade assignments and rates. End the old interval the day before the next starts. Payment is checked against actual cost.
### 4c · Add an advert|AgateSequence
1. The campaign manager asks the client for its campaigns. Loop over them to display campaign details.
2. Select a campaign and list its adverts. Loop over the adverts to display their details.
3. Call addNewAdvert() on the campaign with the advert details and target date. The campaign creates the Advert and links it to its collection.
### 5a · Creation method versus Factory Method|E3
A **creation method** is a named operation that returns an object. Loan.createTermLoan() clarifies intent but is static, so subclasses do not override it polymorphically.

A **Factory Method** is an overridable creation hook such as MazeGame.makeWall(). A BombedMazeGame chooses BombedWall. Every such hook creates an object, but many named creation methods lack the subclass hook.
### 5b · Maze implementation|E1|Maze* MazeGame::CreateMaze
Move each direct construction behind an overridable method on MazeGame. Let createMaze() call those hooks and assemble the returned products. BombedMazeGame overrides the room and wall factories while inheriting ordinary doors and maze creation.
### 5c · Supporting change|E2|class MinedRoom extends Room
**Same layout, different parts.** Suppose we add a mined maze with special rooms and doors. We can reuse the entire construction algorithm.

- **Before.** If `createMaze()` calls `new Room(111)` directly, it has already chosen the room type. Supporting a second type means editing or duplicating the assembly code.
- **After.** With `Room first = makeRoom(111)`, the algorithm only needs a `Room`. When the game is a `MinedMazeGame`, Java calls its override and returns a `MinedRoom`. The same line works for both games.

| What changes? | What stays the same? |
|---|---|
| Add `MinedRoom` and `BoobyTrappedDoor`. | Existing `Room` and `Door` classes. |
| Add `MinedMazeGame` and override `makeRoom()` and `makeDoor()`. | `createMaze()` still connects the two rooms with a door. |

**Where the dependency stops.** Only the overrides need to name the new products. That is the firewall. The assembly algorithm is **open for extension and closed for modification**.

**Who selects the game?** The example selects both games in `main()` so you can compare their output. If several clients need to select a game, put that choice in `GameFactory.createGame(type)` so only the factory needs to know the new game class.

## Midterm 24/25
### 1 · Include versus extend|B1
- **Include** extracts a required subtask. Draw a dashed arrow from Borrow copy to Check reservation labelled «include».
- **Extend** adds conditional behaviour at an extension point. Draw the arrow from Refuse loan to Borrow copy labelled «extend». The base case makes sense independently.
### 2 · Build a use case class diagram|B3
1. Identify candidate classes from nouns or responsibilities.
2. Realise one use case as collaborating objects.
3. Turn those objects into boundary, control and entity classes with associations.
4. Repeat for the other use cases.
5. Merge duplicate classes into a first-cut model.
6. Check each link against actual messages and required knowledge.
7. Refine inheritance, whole–part relationships and packages.
### 3 · Qualified association|C1|class OrderLine {
Draw the Product qualifier next to Order. Given one order and one product, there is at most one matching line.

- Add using `void addLineItem(Number amount, Product product)`.
- The paper prints `Product getLineItem(...)`. A literal signature would be `Product getLineItem(Product product)`. The lecture's lookup returns the matching **OrderLine**, which carries the quantity. State that assumption if using the lecture signature below.
### 4 · Behavioural subtyping|C3
A subtype must work wherever the base type is expected. It may weaken preconditions and strengthen postconditions. It must preserve the base invariants.

**Counterexample.** A rectangle's setWidth promises to preserve height. A mutable square that changes height as well breaks that promise even though it accepts the same input.
### 5 · Four interaction frame operators
- **alt** chooses a branch whose guard holds, like approved versus refused.
- **opt** runs a single guarded fragment or skips it.
- **loop** repeats a fragment while its condition holds.
- **par** allows messages from different operands to interleave while preserving each operand’s internal order.
### 6 · Campaign authorisation|C2|enum CampaignState
A statechart models how an object's response to events depends on its current state. On authorised(code), check that the campaign is Commissioned and the contract is signed. Perform setCampaignActive() and enter Active. Otherwise leave the state unchanged.
### 7 · Encapsulate variation|F1
A remote's button press is stable. Which appliance action it triggers varies. Store the action in a Command object and let the button call execute().

A second principle is **favour composition**. A decorator adds a feature by wrapping another object.
### 8 · When to use Observer|D22
1. A model and its presentations vary independently. Separate them so one model can support several views.
2. A change must reach a varying number of dependants. Notify them through a shared interface without knowing their concrete types.
### 9 · Observer structure and consequence|D21
Subject stores Observer references and provides attach, detach and notify. ConcreteObserver implements update(). ConcreteSubject holds the state, which observers can read after notification.

**Consequence.** The subject can broadcast to new observers without changing its code. One change may also trigger a costly cascade of updates.
### 10 · MVC initialisation|D11
Application creates Model, then View with that Model. View attaches itself, calls makeController() and associates the controller with the model. The controller registers too. The view requests the initial state.

**Ownership.** The view knows which gestures its widgets support, so it chooses the input strategy and controls the controller's lifetime.
## Midterm 26/27
### 1 · Polymorphism and Fowler’s rentals|H3|class Movie {
Move category-dependent calculations from Customer.statement() to Price subclasses. Movie delegates through the Price interface.

For a three-day rental a regular movie costs 3.50 and a new release costs 9.00. The same getCharge(3) call selects different behaviour. Adding a category changes selection and pricing code while the statement loop stays intact.
### 2 · Quality and modularisation|A1
Good software is **usable, reliable, affordable, flexible and available**.

Measure modularisation by comparing relationships within modules with dependencies between modules. **Modularisation Quality (MQ)** rewards cohesive groups with relatively few cross-module links. Compare alternative partitions of the same dependency graph.
### 3 · Design by Contract and component reuse|A2
A type signature alone cannot say whether a debit is permitted. Publish and check behavioural contracts.

- The client satisfies the **precondition**, such as staying above the overdraft limit.
- The provider guarantees the **postcondition**, such as reducing the balance by the exact amount, and preserves invariants.
- Document required services and assumptions as well as provided operations. Clients should rely only on the contract.
### 4 · What is an extension point?|B2
An extension point names a location in the base use case where optional behaviour may be inserted. At the eligibility check in Borrow copy, Refuse loan can extend the base when someone else has reserved the book. The arrow points from the extension to the base.
### 5 · Weak UML extensibility
A **profile** groups stereotypes and their rules. In a Persistence profile, `«persistent» Order` means save orders to the database, while `«transient» SearchPreview` means keep previews in memory.

A tool without that profile may display the labels without enforcing either rule. That limits portability. [Compare with UML’s built-in «extend»](lecture-c.html#uml-critique-and-extensibility).
### 6 · Implement Order and OrderLine|C1|class OrderLine {
Use a Map keyed by Product. addLineItem creates and stores the line. getLineItem looks it up. A missing key yields null. Replacing a value for the same key preserves the 0..1 multiplicity per product within one order.
### 7 · Purpose of a statechart|OrderState
A statechart shows an object's lifecycle, events, guards and actions. An unpaid order can be cancelled. After dispatch, the same cancellation event is no longer accepted. This makes the state-dependent rule visible.
### 8 · Define software architecture|D13
**Bass, Clements and Kazman** · [Lecture D1, slide 8 ↗](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View)

> “The software architecture of a program or computing system is the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them.”

For example, a booking UI calls an application service. The service enforces booking rules and accesses stored bookings through a repository. The UI has no direct database dependency.
### 9 · MVC runtime and controller ownership|D12
1. The controller interprets a user gesture and asks the model to change.
2. The model updates and notifies its observers. The view reads the latest state and redraws.
3. The view creates its controller because the input mapping depends on the view's widgets. It can replace the controller to support a different interaction mode.
### 10 · Observer and selective updates|D21
A subject maintains Observer references. A concrete observer registers through attach(), receives update() on change and can detach when finished.

**Specifying changes of interest.** Let each observer register for an aspect such as price or stock. A stock change then refreshes the inventory view alone. This reduces wasted updates at the cost of tracking subscriptions by aspect.
