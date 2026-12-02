## A · Good software and OO recap
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1401873/View) · 65 slides

**Likely in the exam:** characteristics of good software and the Stevens and Pooley summary (23/24 Q1a, midterm 26/27 Q2), measuring modularisation with MQ, interfaces with pre/postconditions and CBD via Meyer (midterm 26/27 Q3; M s.26 item 3), syntax versus semantics, polymorphism with and without, including Fowler's movie rental (midterm 26/27 Q1), and UML benefits and liabilities (23/24 Q1b).

### Good software and modules

> Good systems should be **usable, reliable (bug free), affordable, flexible, and available** (s.23).

Why design matters: maintenance is **50–70%** of lifecycle budget, and **50%** of maintenance is **comprehension**.

**Parnas** (early 1970s): a system is a collection of **modules** (file, class, package, library, subsystem), each hiding a design decision likely to change. "The connections between modules are the **assumptions** which the modules make about each other" (s.29), so document assumptions in interfaces and check them, ideally automatically.

Measuring modularisation: **MQ (Modularisation Quality)** (Mancoridis et al.) scores a decomposition high when intra-module links (cohesion) are many and inter-module links (coupling) few. Supporting measures: fan-in/fan-out, McCabe cyclomatic complexity, duplicated code.

Definitions (s.25, s.36), learn word for word:
- **A depends on B** if a change to B could require a change to A (A client, B server). Avoid **circular** dependencies: neither module can change or be reused without the other.
- **High cohesion**: the module's interface provides an abstraction of some intuitively understood concept.
- **Abstraction**: a client **does not need** to know more than is in the interface.
- **Encapsulation**: a client **is not allowed** to know more than is in the interface.
- **Information hiding** = encapsulation + abstraction.

Stevens and Pooley (s.37), the model answer:

> A good system consists of **encapsulated modules** with **high cohesion** and **managed dependencies** that are at the **correct level of abstraction**. The services provided by the system are clearly specified through **interfaces**.

### Benefits and liabilities of a design notation (UML)

| Benefits (s.19) | Liabilities (s.20) |
| --- | --- |
| reason about the problem, explore the solution space | cost of learning the notation |
| a picture conveys a thousand words; communication in distributed teams | cost of producing designs |
| manage product complexity | cost of maintaining them (they go stale) |
| stress-test the design before construction; bugs cheaper to fix at design time | managers rewarded for code, not design |
| move from artisan to factory-level production | agile approaches tend to dislike UML |

The four-point UML critique (weak extensibility, bloat, linguistic incoherence, poor semantics) is in lecture C.

### Interfaces as contracts

An interface is a **contract**: methods the provider must provide and the client may use (s.26). One class can offer several interfaces, one per client perspective (car sharing: `IEnquirer`, `ICarSharer`, both implemented by `Person`). A client typed by an interface can only call what it promises.

The services a module **requires** are its **context dependencies**; provided interfaces plus context dependencies form its contract (s.31).

**Syntax versus semantics** (s.30). Server: `+ debit(amount: integer, accountNo: integer): integer`; Jim has 100 in account 176588932.

| Client call | Syntactically correct | Semantically correct |
| --- | --- | --- |
| `debit(100, 176588932)` | yes | yes |
| `debit(100.00, 176588932)` | no (not an integer) | yes |
| `debit(176588932, 100)` | yes | no (arguments swapped) |

**Compilers enforce syntax, not semantics**, so contracts need more than signatures.

### Design by Contract and CBD

Pre- and postconditions are the contract's fine print (s.33). `debit(amount)` on `Account`:

```text
Pre:  balance - amount > overdraftLimit
Post: balance decremented by amount; transaction persisted; transaction logged
```

Worked example, balance 100, limit -50: `debit(120)` gives -20 > -50, so it must succeed; `debit(200)` gives -100, precondition fails, the server has no obligation.

Rules (s.34): precondition false → provider has **no obligation**; precondition true → provider **guarantees** the postcondition; the **client** ensures the precondition, which removes **defensive programming**. Meyer, "Design by Contract" (1992), led to **Eiffel**. Subclass rules ("demand no more, promise no less") are in lecture C.

**Component-Based Development** (s.38): a highly cohesive, loosely coupled module with several interfaces can be **reused or replaced** as a pluggable component, provided it fits the architecture it was built for (**architecture-centric CBD**). To realise CBD (midterm 26/27 Q3) components must ship with **complete contracts**: provided and required interfaces, pre/postconditions and invariants, not just signatures (syntax cannot stop semantic misuse); clients must stop relying on undocumented assumptions (Parnas); contracts should be checked automatically. Weak packaging (D3) is the same problem.

### Polymorphism with and without

> Polymorphism: **"one interface, multiple methods"** (s.56). Compile time: overloading. Run time: overriding, i.e. **dynamic (late) binding**, choosing the code to run by the object's type at run time.

With polymorphism (interface or abstract superclass):

```java
interface IDraw { void draw(); }
class Circle implements IDraw { public void draw() { System.out.println("circle"); } }
class Square implements IDraw { public void draw() { System.out.println("square"); } }

List<IDraw> shapes = List.of(new Circle(), new Square());
for (IDraw s : shapes) s.draw();          // dynamic binding picks the method
```

Without polymorphism, type tests (s.51–53):

```java
for (Object o : list) {
    if (o instanceof Circle)      Circle.draw();
    else if (o instanceof Square) Square.draw();
}                                  // o.draw() will not compile: Object has no draw()
```

Problems: adding `Triangle` forces a change to the client's **core business logic**; each `if` raises **McCabe cyclomatic complexity**, V(G) = decisions + 1. Here for, if, else-if give V(G) = 4, and Triangle makes it 5; the polymorphic loop stays at 2. The other non-polymorphic option, one list and one loop per type, **duplicates business logic** (up to 30% of codebases are duplicates).

Benefits (s.57): with a supertype, server-side change (new subclass) has minimal client impact, so polymorphism supports **extensibility and evolution**. In C++ the base method must be `virtual`, otherwise `Shape* s = new Circle(); s->draw();` runs `Shape::draw()`; in Java non-static, non-final, non-private methods are virtual by default.

Pay example (s.59): `:PaySlip` sends `calculatePay()` to hourly, weekly and monthly paid employees; same message, three methods. Fowler's movie rental (midterm 26/27 Q1) is worked in lecture H: the `priceCode` switch becomes a `Price` hierarchy, so a new category is a new subclass and `statement()` never changes.

### Check yourself

**Q1.** What are the key characteristics of good quality software? How might one measure modularisation? (Final 23/24 Q1a, Midterm 26/27 Q2)

**Answer.** Usable, reliable, affordable, flexible and available. Structurally (Stevens and Pooley): encapsulated modules with high cohesion and managed dependencies, at the correct level of abstraction, with services specified through interfaces. It matters because maintenance is 50–70% of cost, half of it comprehension. Measure modularisation with MQ, which rewards many intra-module and few inter-module connections; also fan-in/fan-out, cyclomatic complexity and duplication.

**Q2.** What changes would need to happen in software practice to realise Component-Based Development? Refer to Meyer's Design by Contract. (Midterm 26/27 Q3)

**Answer.** Components need contracts, not only signatures, because compilers check syntax but not semantics (`debit(176588932, 100)` compiles). Each operation states pre- and postconditions: the client guarantees the precondition, the provider then guarantees the postcondition, e.g. `pre: balance - amount > overdraftLimit; post: balance decremented, transaction persisted and logged`. Components must also declare required interfaces (context dependencies) and architectural assumptions, clients must rely only on the documented contract (Parnas), and contracts should be checked automatically. Then a cohesive, loosely coupled component can be replaced or reused as a pluggable part.

**Q3.** Polymorphism supports evolution. Explain with code. (Midterm 26/27 Q1)

**Answer.** Without polymorphism the client tests types: `if (o instanceof Circle) Circle.draw(); else if (o instanceof Square) Square.draw();`. A new Triangle means editing the client's business logic and V(G) rises from 4 to 5. With `interface IDraw { void draw(); }` and `for (IDraw s : list) s.draw();`, dynamic binding picks the right method, so adding Triangle is one new class and the client is unchanged. Fowler's movie rental is the same move: the `priceCode` switch in `statement()` becomes polymorphic `Price.getCharge(days)`, so new categories and `htmlStatement()` need no edits to existing pricing code.

## B · Requirements and analysis
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1409976/View) · 58 slides

**Likely in the exam:** use case diagrams (22/23 Q4a), `<<include>>` versus `<<extend>>` and extension points (midterm 24/25 Q1, 26/27 Q4), and the seven steps from use case realisation to the analysis class diagram (midterm 24/25 Q2, 22/23 Q4b); NFRs and lifecycles are on the module summary (M s.26).

### Lifecycles and requirements in brief

- **RUP**: use case driven, architecture centric, iterative and incremental; phases Inception, Elaboration, Construction, Transition; strong up-front design. **Agile Manifesto**: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan. XP adds TDD, refactoring, pair programming. Large agile projects still sketch UML in architecture workshops.
- **Functional** requirements: what the system does (credit, debit). **NFRs**: availability, reliability, performance, extensibility. Gorton splits NFRs into quality attributes ("ilities"), business constraints (Sarbanes-Oxley) and technical constraints (must use Java).
- **Requirements model** = use case diagram + use case descriptions + NFRs + prototypes.

### Use cases: rules and the library example

- A **use case** is a coherent unit of functionality done with the system's support; name it with a verb ("Borrow copy of book").
- An **actor** is a **role** played by anything external (person, system, device). **Primary** actors get value; **secondary** take part without benefit.
- A scenario is an instance of a use case; each use case has a textual description.
- Identifying them: find actors; for each, what they need; estimate risk and time; prioritise by risk into iterations; walk the use cases to validate (they give system tests).

Library: members borrow up to six items for three weeks, staff up to 12, only staff borrow journals.

```mermaid
flowchart LR
  BB(["BookBorrower"])
  JB(["JournalBorrower"])
  BR(["Browser"])
  LI(["Librarian"])
  subgraph LIB["Library system"]
    U1(["Reserve book"])
    U2(["Borrow copy of book"])
    U3(["Return copy of book"])
    U4(["Extend loan"])
    U5(["Borrow journal"])
    U6(["Return journal"])
    U7(["Browse"])
    U8(["Update catalog"])
  end
  BB --- U1
  BB --- U2
  BB --- U3
  BB --- U4
  JB --- U5
  JB --- U6
  BR --- U7
  LI --- U8
```

On paper: stick-figure actors outside a system box, ovals inside, plain lines.

### `<<include>>`, `<<extend>>` and generalisation

**`<<include>>`** (s.29): factors out **common, mandatory** behaviour; arrow **from base to included**; always runs.

```mermaid
flowchart LR
  BB(["BookBorrower"]) --- B(["Borrow copy of book"])
  BB --- E(["Extend loan"])
  B -. "include" .-> C(["Check for reservation"])
  E -. "include" .-> C
```

**`<<extend>>`** (s.30–31): a main use case plus **optional variant** behaviour; arrow **from extension to base**. The description states the **condition** and the **extension point**, the place in the base flow where the condition is tested and behaviour diverges. The base stays unaware of, and complete without, the extension.

```mermaid
flowchart LR
  BB(["BookBorrower"]) --- B(["Borrow copy of book. Extension point: status validation, after confirming identity"])
  R(["Refuse loan"]) -. "extend [too many books on loan]" .-> B
```

On paper: a line across the base oval with "extension points" listed underneath, and the condition as a note on the arrow.

| | `<<include>>` | `<<extend>>` |
| --- | --- | --- |
| Purpose | shared, mandatory behaviour | optional, conditional variant |
| Arrow | base → included | extension → base |
| Runs | always | only if the condition holds at the extension point |
| Base complete without it? | no | yes |

**Generalisation** (s.32) applies to actors and use cases (hollow triangle at the general end). Agate: Campaign Manager specialises Staff Contact; abstract *Assign staff to work on a campaign* is specialised by Assign individual staff and Assign team of staff.

### The seven steps to the analysis class diagram

Analysis = WHAT, design = HOW. The preferred method is **use case realisation** (s.42–53).

**Step 1. Candidate classes.** **Data-driven design (DDD)**: noun identification, underline nouns in the requirements. **Responsibility-driven design (RDD)**: find responsibilities, assign them to classes (CRC cards). Keep candidates with **state, behaviour and identity**; discard vague, redundant, events, meta-language, attributes, operations and associations. Library: discard library (out of scope), short term loan (event), member of the library (redundant), week (measure), item (vague), system and rules (meta-language); keep book, journal, copy, library member, member of staff.

```mermaid
classDiagram
  Book "1" -- "1..*" Copy : is a copy of
  LibraryMember "1" -- "0..*" Copy : borrows/returns
  MemberOfStaff "1" -- "0..*" Journal : borrows/returns
  LibraryMember <|-- MemberOfStaff
```

**Step 2. Realise each use case.** Identify its collaboration (dashed oval linked by `<<realize>>`), then draw a **communication diagram** with **boundary, control and entity** objects; it shows links, from which associations are derived. Check with **CRC cards** (Class, Responsibilities, Collaborators): too many collaborators means high coupling, too many responsibilities means poor cohesion. Agate, *Add a new advert to a campaign*:

```mermaid
flowchart LR
  CM(["Campaign Manager"]) -->|"3: selectClient() / 4: selectCampaign() / 5: createNewAdvert()"| UI[":AddAdvertUI (boundary)"]
  CT[":AddAdvert (control)"] -->|"2: startInterface()"| UI
  UI -->|"3.1: showClientCampaigns() / 4.1: showCampaignAdverts() / 5.1: addNewAdvert()"| CT
  CT -->|"1: *getClient() / 3.1.1: listCampaigns()"| CL[":Client (entity)"]
  CT -->|"3.1.2: *getCampaignDetails() / 4.1.1: listAdverts() / 5.1.1: addNewAdvert()"| CA[":Campaign (entity)"]
  CT -->|"4.1.2: *getAdvertDetails()"| AD[":Advert (entity)"]
  CA -->|"5.1.1.1: createAdvert()"| NA["newAd:Advert"]
```

Stereotype icons: boundary is a circle with a T on its side, control a circle with an arrowhead, entity a circle with a line underneath.

**Step 3. Use case class diagram** from the realisation.

```mermaid
classDiagram
  class AddAdvertUI {
    <<boundary>>
    startInterface()
    selectClient()
    selectCampaign()
  }
  class AddAdvert {
    <<control>>
    showClientCampaigns()
    showCampaignAdverts()
    createNewAdvert()
  }
  class Client {
    <<entity>>
    companyName
    getClientCampaigns()
  }
  class Campaign {
    <<entity>>
    title
    campaignStartDate
    addNewAdvert()
  }
  class Advert {
    <<entity>>
    setCompleted()
  }
  Client "1" -- "0..*" Campaign : places
  Campaign "1" -- "0..*" Advert : conducted by
```

No associations between boundary, control and entity classes: those links are transient for one use case, and associations record lasting domain relationships (between entities).

**Step 4.** Repeat steps 2–3 for every use case. **Step 5.** Merge into a first-cut class diagram. **Step 6.** Sanity-check associations: A is associated with B if A **sends B a message**, **creates** B, has an **attribute** of type B (or a collection), or **receives B as an argument**. **Step 7.** Second cut: add **generalisations** (top-down "is a kind of", bottom-up shared attributes and messages), **aggregation/composition**, and allocate classes to **packages**.

Boundary maps to MVC view/controller, entity to model, control to service classes. Stereotypes and profiles as UML's extension mechanism are critiqued in lecture C.

### Check yourself

**Q1.** What is the difference between `<<include>>` and `<<extend>>`? Illustrate with a diagram. (Midterm 24/25 Q1)

**Answer.** Include factors out behaviour common to several use cases; the base always runs it; arrow from base to included (Borrow copy of book and Extend loan both include Check for reservation). Extend adds optional variant behaviour under a condition; arrow from extension to base; the base is complete without it (Refuse loan extends Borrow copy of book when there are too many books on loan). Both are dashed arrows labelled with the stereotype.

**Q2.** What is the purpose of an extension point in a use case diagram? Illustrate. (Midterm 26/27 Q4)

**Answer.** It names the place in the base use case's flow where the extension's condition is tested and, if true, behaviour diverges into the extending use case, so the base documents where variation happens without knowing the variant. Draw Borrow copy of book with a compartment "extension points: status validation: after confirming identity", and Refuse loan with a dashed `<<extend>>` arrow to it, noted with the condition "too many books on loan".

**Q3.** List the steps to create the use case class diagram. (Midterm 24/25 Q2)

**Answer.** (1) Find candidate classes by noun identification (DDD) or responsibilities (RDD); discard vague, redundant, events, meta-language, attributes, operations and associations, keeping things with state, behaviour and identity. (2) For a use case, identify its collaboration and draw a communication diagram with boundary, control and entity objects; check with CRC cards. (3) Derive the use case class diagram. Then (4) repeat per use case, (5) merge into a first-cut class diagram, (6) check associations (sends a message, creates, holds as attribute, receives as argument), (7) add generalisation, aggregation/composition and packages for the second cut.

## C · Analysis diagrams and LSP
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1414384/View) · 66 slides

**Likely in the exam:** qualified association code for Order/OrderLine (midterm 24/25 Q3, 26/27 Q6), interaction operators (24/25 Q5), the Campaign statechart with concurrent regions and history plus `authorised()` code (22/23 Q3c, 24/25 Q6, 26/27 Q7), behavioural subtyping and LSP (24/25 Q4), the sequence diagram for adding an advert (22/23 Q4c), and the UML critique (23/24 Q1b, 26/27 Q5).

### Class diagram notation for analysis

**Aggregation** (open diamond at the whole): part-whole; the part can belong to other wholes (a Module is part of several Honours Courses). **Composition** (filled diamond): the whole strongly owns the part; a part has one whole; delete or copy the whole and its parts go with it; multiplicity at the whole end is 1 or 0..1 (each Square is part of one Board). In C++, aggregation holds a pointer, composition holds by value.

```mermaid
classDiagram
  HonoursCourse "1..*" o-- "6..*" Module
  Board "1" *-- "9" Square
  Module "6" --> "1..*" Student : is taking
```

- **Roles and multiplicity**: label each end (Advisor *advises* / Student *advisee*); each Student takes 6 Modules, each Module has 1..* Students.
- **Navigability**: an arrowhead says who can message whom. If A knows B, A cannot be reused without B, so add navigability only when needed.
- **Derived association**: `/teaches student` between Student and Lecturer follows from is taking + teaches; the `/` marks it derived.
- **Constraints** are class invariants in OCL: `{ self.noOfStudents > 50 implies (not (self.room = S205)) }`. 60 students in S205 violates it. `{xor}` between two associations means exactly one holds: a Copy is a copy of a Book or of a Journal, never both or neither.
- **Association class**: a mark belongs to the Student–Module pair, so attach a class `IsTaking (mark: int)` to the association with a dashed line; it must share the association's name.
- **Abstract class**: italic or `{abstract}`; at least one operation unimplemented; none implemented means it is effectively an interface.
- **Template**: `List<T>` bound explicitly (`StudentList` with `<<bind>>(Student)`) or implicitly (`List<Game>`); Java generics.
- **Syntax**: attribute `- balance : Money [1] = 0 {readOnly}`; operation `+ debit(amount : Integer) : Boolean {query}`; visibility `+` public, `-` private, `#` protected, `~` package.

### Qualified associations

A qualifier is a key in a small box at the source end: the UML form of a map. Board `[row, col]` → exactly 1 Square. Fowler: `Order [Product] → 0..1 OrderLine`, role `line item`, OrderLine has `amount: Number`. Given an Order and a Product there is at most one OrderLine.

```text
+-------+---------+               0..1 +----------------+
| Order | Product |------------------->|   Order Line   |
+-------+---------+        line item   | amount: Number |
                                       +----------------+
```

```java
class Order {
    private Map<Product, OrderLine> lineItems = new HashMap<>();

    public OrderLine getLineItem(Product aProduct) {
        return lineItems.get(aProduct);              // 0..1: may be null
    }

    public void addLineItem(Number amount, Product forProduct) {
        lineItems.put(forProduct, new OrderLine(amount, forProduct));
    }
}

class OrderLine {
    private Number amount;
    private Product product;
    OrderLine(Number amount, Product product) { this.amount = amount; this.product = product; }
}
```

### Sequence diagrams and interaction operators

Lifelines are vertical dashed lines, activations thin rectangles, and an arrow to a box partway down is object creation. *Add a new advert to a campaign* (22/23 Q4c):

```mermaid
sequenceDiagram
  actor CM as Campaign Manager
  participant Cl as :Client
  participant Ca as :Campaign
  participant Ad as :Advert
  CM->>Cl: getName()
  CM->>Cl: listCampaigns()
  loop For all client's campaigns
    Cl->>Ca: getCampaignDetails()
  end
  CM->>Ca: listAdverts()
  loop For all campaign's adverts
    Ca->>Ad: getAdvertDetails()
  end
  CM->>Ca: addNewAdvert()
  create participant N as newAd:Advert
  Ca->>N: Advert()
```

The whole diagram sits in a frame labelled `sd Name`. A **combined fragment** wraps messages in a frame labelled with an operator; guards go in square brackets (`[For all client's campaigns]`). A message to self (`getOverheads()`) is a reflexive message with a nested activation.

| Operator | Meaning |
| --- | --- |
| `loop` | repeat while the guard holds |
| `alt` | guarded alternatives separated by dashed lines; the true one runs (if/else) |
| `opt` | run only if the condition is true (alt with one operand) |
| `par` | operands run in parallel |
| `region` | critical region: one thread at a time |
| `neg` | an invalid interaction |
| `ref` | refers to an interaction drawn elsewhere |
| `sd` | names the sequence diagram (frame label) |

Variant *add advert if within budget*: `ref` boxes for "List client campaigns" and "Get campaign budget", then `alt [totalCost within budget]` creates an `Advert`, `[else]` creates a `Request`.

**Communication diagrams** carry the same messages laid out on links, ordered by nested numbers: `4: m1()`, `4.1: m2()`, `4.2: m3()` means m2 then m3 are sent while handling m1. Forms: `3.1.2: name := getName()`, `[balance > 0] 5: debit(amount)`, `*[For all ...] 3.1.1: getCampaignDetails()`, `3.1a, 3.1b / 4: playVideo()` (waits for both threads).

### Statecharts

A statechart captures all possible responses of **one object** to **all the use cases** it is involved in, i.e. its life cycle; a sequence diagram captures **all objects** in **one use case**. From Harel (1987). Transition string: `event(args) [guard] / action`. Initial state is a filled circle, final a bullseye.

| Trigger | Fires when | Notation |
| --- | --- | --- |
| Change | a condition becomes true | `when(balance < 0)` |
| Call | the object receives an operation call | `authorised(code)` |
| Signal | the object receives a signal | signature |
| Relative time | a period passes | `after(30 days)` |

A change trigger is watched continuously; a guard is checked only when its event fires. Transitions out of a state must be mutually exclusive: with paymentDue 500, payment 300 stays Completed (`> 0`), 500 goes to Paid (`= 0`), 600 goes to Paid with `/generateRefund` (`< 0`).

Small example for "a statechart other than Campaign" (26/27 Q7):

```mermaid
stateDiagram-v2
  [*] --> Pending : GradeRate()
  Pending --> Active : when(rateStartDate <= currentDate)
  Active --> Lapsed : when(rateFinishDate <= currentDate)
  Lapsed --> [*] : after(1 year)
```

**Composite and concurrent states**: Active contains two **concurrent regions** split by a dashed line, Monitoring (Survey ⇄ Evaluation) and Running (Advert Preparation → Scheduling → Running Adverts → back). **Shallow history** `(H)` in each region returns to the last active substate when Active is re-entered from Suspended; on paper `resumeCampaign` goes to a fork bar splitting into the two H circles. This is the full answer to 22/23 Q3c:

```mermaid
stateDiagram-v2
  [*] --> Commissioned : / assignManager() assignStaff()
  Commissioned --> Active : authorised(authorisationCode) [contract signed] / setCampaignActive()
  Commissioned --> Completed : campaignCancelled / calculateCosts() prepareFinalStatement()
  state Active {
    [*] --> Survey
    Survey --> Evaluation : surveyComplete
    Evaluation --> Survey : runSurvey
    --
    [*] --> AdvertPreparation
    AdvertPreparation --> Scheduling : advertsApproved / authorise
    Scheduling --> RunningAdverts : confirmSchedule
    RunningAdverts --> AdvertPreparation : extendCampaign / modifyBudget
  }
  Active --> Suspended : suspendCampaign() / stopAdverts
  Suspended --> Active : resumeCampaign (to H in each region)
  Active --> Completed : campaignCompleted / prepareFinalStatement()
  Completed --> Completed : paymentReceived(payment) [paymentDue - payment > 0]
  Completed --> Paid : paymentReceived(payment) [paymentDue - payment = 0]
  Completed --> Paid : paymentReceived(payment) [paymentDue - payment < 0] / generateRefund
  Paid --> [*] : archiveCampaign / unassignStaff() unassignManager()
```

Mermaid cannot draw history: add `(H)` by hand in each region.

Implementing the call trigger (24/25 Q6):

```java
enum CampaignState { COMMISSIONED, ACTIVE, SUSPENDED, COMPLETED, PAID }

class Campaign {
    private CampaignState state = CampaignState.COMMISSIONED;
    private boolean contractSigned;

    public void authorised(String authorisationCode) {
        if (state == CampaignState.COMMISSIONED && contractSigned) {  // guard, checked on the event
            setCampaignActive();                                    // action
            state = CampaignState.ACTIVE;                           // transition
        }                                                           // otherwise ignored
    }

    private void setCampaignActive() { /* start running and monitoring */ }
}
```

### Program to interfaces, not implementation

Interfaces document what a client may depend on; signatures are enforced by the compiler, semantics (pre/postconditions) must be written down. Fowler's Order: typing the field as `List` rather than `ArrayList` means no other part of Order depends on ArrayList; swapping in `LinkedList` changes only the `new` (which Factory Method, lecture E, removes).

```mermaid
classDiagram
  class List {
    <<interface>>
    get()
  }
  class Collection {
    <<interface>>
    add()
    equals()
  }
  Collection <|-- List
  Order ..> List : requires
  List <|.. ArrayList
```

**Separated Interface**: put the interface in the client's package (`Control` holds `Button` and `<<interface>> OnOff`), implementations in others (`Furnace::Heater`, `Lighting::Light`), so the client package depends on nothing outside it. Notation: UML 1.x lollipop on the provider with a dashed dependency from the client; UML 2 ball (provided) and socket (required).

### Design by Contract, behavioural subtyping and LSP

Meyer's rule for subclasses: **demand no more, promise no less**. An overriding method's **precondition may not be stronger** and its **postcondition may not be weaker**.

Worked example. `Account.withdraw(amount)`: pre `amount <= balance + 500`; post `balance' = balance - amount`. `StudentAccount` with pre `amount <= balance + 1000` is weaker: allowed. `JuniorAccount` with pre `amount <= balance` is stronger: a client withdrawing 300 from balance 0 breaks. A subclass that sometimes does not deduct weakens the post: not allowed.

**LSP**: a client must be able to treat a derived class as its base class. Violation: `MortgageAccount extends ChequeAccount` but must not allow `debit()`, so it hides or throws; a client holding a ChequeAccount breaks. Fix: common `Account` with only `credit()`; `ChequeAccount` adds `debit()`, `MortgageAccount` adds `interestRate` and `calculateInterest()`. Every subclass then uses all it inherits (maximal inheritance coupling).

```mermaid
classDiagram
  class Account {
    -accountName
    -accountBalance
    +credit()
  }
  class ChequeAccount {
    +debit()
  }
  class MortgageAccount {
    -interestRate
    +calculateInterest()
  }
  Account <|-- ChequeAccount
  Account <|-- MortgageAccount
```

Three related ideas, subtly different: the **DbC rule** is about pre/postconditions of overridden methods; **LSP** is about substitutability for clients; **behavioural subtyping** (Liskov and Wing) is the formal property: the contract rule plus preserving the supertype's invariants and history constraint. Example: `Square extends Rectangle`. `setWidth(w)` promises "height unchanged"; Square changes height too, a weaker postcondition. `r.setWidth(5); r.setHeight(4);` expects area 20 but a Square gives 16. Square is a Java subtype, not a behavioural subtype.

### UML critique and extensibility

Four criticisms (23/24 Q1b):
1. **Weak extensibility**: only stereotypes and profiles; they degrade the standard and lack tool support.
2. **Bloat**: too many diagrams and notations (three ways to draw a boundary class).
3. **Linguistic incoherence**: overlapping, inconsistent concepts.
4. **Poorly defined semantics**: diagrams read different ways, blocking code generation and verification.

Weak extensibility example (26/27 Q5): a team invents `<<persistent>>` for classes stored in a database. UML gives it no meaning, other tools ignore it and another team may define it differently, so the model is no longer portable. Dependencies (dashed arrows) can link any two model elements; show them explicitly.

### Check yourself

**Q1.** An OrderLine is for a Product, and an Order consists of OrderLines. Draw the qualified association and write `addLineItem()` and `getLineItem()` in Order. (Midterm 24/25 Q3, 26/27 Q6)

**Answer.** Draw `Order` with a qualifier box `Product` on its right edge, a navigable line to `OrderLine (amount: Number)`, multiplicity `0..1` and role `line item` at the OrderLine end. Code: `private Map<Product, OrderLine> lineItems = new HashMap<>();`, `public OrderLine getLineItem(Product aProduct) { return lineItems.get(aProduct); }`, `public void addLineItem(Number amount, Product forProduct) { lineItems.put(forProduct, new OrderLine(amount, forProduct)); }`. The qualifier is the map key; at most one line per product.

**Q2.** Modify the Campaign statechart so Active has concurrent Monitoring (Survey, Evaluation) and Running (Advert Preparation, Scheduling, Running Adverts) regions, with suspend/resume and shallow history. Then write `authorised(authorisationCode)`. (Final 22/23 Q3c, Midterm 24/25 Q6)

**Answer.** Draw Active as a composite state split by a dashed line. Monitoring: initial → Survey, `surveyComplete` → Evaluation, `runSurvey` → Survey. Running: initial → Advert Preparation, `advertApproved / authorise()` → Scheduling, `confirmSchedule` → Running Adverts, `extendCampaign / modifyBudget()` → Advert Preparation. Put an `(H)` in each region. Active → Suspended on `suspendCampaign / stopAdverts()`; Suspended → fork bar → both H circles on `resumeCampaign`. Code: `if (state == COMMISSIONED && contractSigned) { setCampaignActive(); state = ACTIVE; }`; otherwise the event is ignored.

**Q3.** Meyer discusses behavioural subtyping as "demand no more, promise no less". What is behavioural subtyping? Give an example. (Midterm 24/25 Q4)

**Answer.** A subtype whose objects can replace supertype objects without any client noticing: overriding methods have preconditions no stronger and postconditions no weaker, and the supertype's invariants and history constraints hold. Example: Square extends Rectangle; `setWidth(w)` on Rectangle promises the height is unchanged, but Square must change both, weakening the postcondition. A client that sets width 5 and height 4 expects area 20 and gets 16. The fix is to not make Square a subclass of Rectangle, as with Account/ChequeAccount/MortgageAccount for LSP.

## D1 · System design: MVC and Broker
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View) · 33 slides

**Likely in the exam:** MVC intent, structure, initialisation and runtime sequences and why the view owns its controller (in every final and both midterms), MVC in your project with a framework (22/23 Q1c), the definition of software architecture with a package diagram (22/23 Q1a, 26/27 Q8), and Broker as the base for Interceptor (M s.26 item 11).

### Analysis versus design; system versus detailed design

- **Analysis = WHAT** the system should do (domain facing). **Design = HOW** it will be implemented (implementation facing) (s.4–6).
- In OO the **same model** is refined from analysis into design (seamless); structured methods switch notation (DFDs to structure charts).
- **System design**: the overall **architecture** and **standards** (HCI, code). **Detailed design**: individual components that fit the architecture: objects, design patterns.
- Architecture is "programming in the large", detailed design "programming in the small". "All architecture is design, but not all design is architecture" (s.32).

### What is software architecture?

Bass, Clements and Kazman (s.8):

> "The software architecture of a program or computing system is the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them."

Name the four parts in an answer: structures (plural: module, runtime, deployment views), elements, externally visible properties (interfaces and quality attributes, not internals), relationships. Example: the project's 3-layer business tier.

```mermaid
flowchart TD
  UI["ui package: console menus"] -.->|"uses MembershipService"| BUS["business package: services and domain"]
  BUS -.->|"uses repositories"| DATA["data package: DTOs and repositories"]
```

Each package depends only on the one below, through interfaces (closed layering). Package diagram notation is covered in lecture M.

### Subsystems, layering and partitioning

(s.10–15) Subsystems give smaller units of development, component reuse, maintainability and portability; each needs a clear boundary and fully defined interfaces.

- **Client–server**: the server does not depend on the client. **Peer-to-peer**: each depends on the other. Client–server is better: less tightly coupled.
- **Layering**: subsystems at different **levels of abstraction**. **Partitioning**: subsystems side by side for different **areas of functionality** (Agate: Advert versus Campaign Costs subsystems on a shared Campaign Domain layer).
- **Closed** layering: a layer calls only the layer directly below (portable, replaceable layers, some performance cost). **Open**: any lower layer (faster, more coupling).
- **Three layers** (presentation, business logic, database) remove tight coupling between UI and data. **Four layers** split business logic into application logic and domain, useful when several applications share one domain.

### MVC: intent, forces and structure

POSA1 intent (s.20–23), the sentence to write: *MVC divides an interactive application into three components. The **model** contains the core functionality and data. **Views** display information to the user. **Controllers** handle user input. Views and controllers together make up the user interface. A **change-propagation mechanism** ensures consistency between the user interface and the model.*

Forces (s.22): the same information shown in different formats in different windows; changes in one view reflected **immediately** in all others; the UI easy to change; core functionality independent of the interface so several UI styles can co-exist. Benefits: maintenance and portability; tailored views per user (Agate campaign manager versus creative artist).

Structure applied to Agate (s.24). The model is the Observer **subject**; view and controller are **observers**:

```mermaid
classDiagram
  class CampaignModel {
    coreData
    setOfObservers
    attach(Observer)
    detach(Observer)
    notify()
    getAdvertData()
    modifyAdvert()
  }
  class AdvertView {
    viewData
    initialise()
    displayAdvert()
    update()
  }
  class AdvertController {
    initialise()
    changeAdvert()
    update()
  }
  AdvertView "*" --> "1" CampaignModel : "depends on"
  AdvertView "1" <--> "1" AdvertController : updates
  AdvertController "*" --> "1" CampaignModel : updates
```

### MVC initialisation sequence

(s.26) Asked in 23/24 Q4a and midterm 24/25 Q10.

```mermaid
sequenceDiagram
  participant P as main program
  participant M as Model
  participant V as View
  participant C as Controller
  P->>M: create
  P->>V: create
  P->>V: initialize(modelID)
  V->>M: attach(viewID)
  V->>V: makeController()
  V->>C: create
  V->>C: initialize(modelID, viewID)
  C->>M: attach(controllerID)
  P->>P: startEventProcessing()
```

Order: model first; view created and initialised with the model; view attaches; view makes its own controller; controller initialised with model and view and attaches; main starts the event loop.

### MVC runtime sequence

(s.27) Asked in 22/23 Q1b, 23/24 Q4b, midterm 26/27 Q9.

```mermaid
sequenceDiagram
  actor U as User
  participant C as Controller
  participant M as Model
  participant V as View
  U->>C: handleEvent()
  C->>M: service()
  M->>M: notify()
  M->>V: update()
  V->>V: display()
  V->>M: getData()
  M->>C: update()
  C->>M: getData()
```

Agate version (s.25): `changeAdvert()` → `modifyAdvert()` → `notify()` → `AdvertView.update()` → `displayAdvert()` → `getAdvertData()`, then `AdvertController.update()` → `getAdvertData()`.

**Scenario where the controller is updated** (23/24 Q4b): the controller observes the model because its input handling depends on model state. When a campaign becomes Completed, the controller's `update()` reads the state and disables the "change advert" button; later clicks are ignored.

### Why does the view own its controller?

Asked in four past papers.
1. **One-to-one and view-specific**: a controller interprets input in terms of its view's widgets, so it means nothing outside that view.
2. **The view creates it** in `makeController()`, so the view controls the pair's lifetime.
3. **Swappable behaviour**: a view subclass overrides `makeController()` (a **Factory Method**) to install a different controller; GoF call the View–Controller relationship a **Strategy** (e.g. a read-only controller for a disabled view).
4. Input (controller) stays separate from output (view) while the two remain paired as the UI half.

### MVC in Java and in a framework

```java
interface Observer { void update(); }

class CampaignModel {                                    // model = subject
    private final List<Observer> observers = new ArrayList<>();
    private String advert = "";
    void attach(Observer o) { observers.add(o); }
    void notifyObservers()  { for (Observer o : observers) o.update(); }
    String getAdvertData()  { return advert; }
    void modifyAdvert(String text) { advert = text; notifyObservers(); }
}

class AdvertView implements Observer {
    private final CampaignModel model;
    private final AdvertController controller;
    AdvertView(CampaignModel model) {
        this.model = model;
        model.attach(this);                              // view attaches
        controller = makeController();                   // view owns its controller
    }
    protected AdvertController makeController() { return new AdvertController(model); }
    public void update() { System.out.println("Advert: " + model.getAdvertData()); }
    AdvertController getController() { return controller; }
}

class AdvertController implements Observer {
    private final CampaignModel model;
    private boolean enabled = true;
    AdvertController(CampaignModel model) { this.model = model; model.attach(this); }
    void changeAdvert(String text) { if (enabled) model.modifyAdvert(text); }
    public void update() { enabled = !model.getAdvertData().equals("COMPLETED"); }
}

// main: AdvertView view = new AdvertView(new CampaignModel());
//       view.getController().changeAdvert("Summer sale");
```

**Spring Boot** (s.28–29, 22/23 Q1c "with reference to frameworks"): packages `domain`, `controllers` (`@RestController`), `services`, `repositories`. Critique: the Spring controller is a request handler and the view a template or JSON response; HTTP has no model-to-view observer link, so it is really layered (controller → service → repository) rather than Smalltalk MVC. The microservices version gives each service (customer, order) its own controller/service/repository stack and data.

### Broker

(s.30) POSA1 intent: structure **distributed** systems with **decoupled** components that interact by **remote service invocations**; the broker coordinates communication, forwarding requests and transmitting results and exceptions. Interceptor (lectures I and J) plugs services into a broker (an ORB).

```mermaid
sequenceDiagram
  participant C as :Client
  participant CP as :ClientSideProxy
  participant B as :Broker
  participant SP as :ServerSideProxy
  participant S as :Server
  C->>CP: sendRequest()
  CP->>CP: packData()
  CP->>B: sendRequest()
  B->>B: findServer()
  B->>SP: requestService()
  SP->>SP: unpackData()
  SP->>S: service()
  S-->>SP: result
  SP->>SP: packData()
  SP->>B: sendResponse()
  B->>CP: sendResponse()
  CP->>CP: unpackData()
  CP-->>C: result
```

Participants: **Client**; **Client-side proxy** (stub, makes the remote call look local, marshals); **Broker** (registers and locates servers, forwards requests and responses); **Server-side proxy** (skeleton, unmarshals and calls the server); **Server**; optional **Bridge** linking brokers on different networks. Pros: location transparency, changeability, interoperability, reuse. Cons: indirection costs performance, the broker is a single point of failure, harder testing and debugging. Examples: CORBA ORB, Java RMI, gRPC.

### Check yourself

**Q1.** Describe Smalltalk's MVC and state its intent. Illustrate with a structural diagram and a diagram modelling initialisation. Why does the view own its controller? (Final 23/24 Q4a, midterm 24/25 Q10)

**Answer.** Intent: divide an interactive application into a model (core data and functionality), views (output) and controllers (input), with a change-propagation mechanism keeping the UI consistent with the model. Structure: Model with attach/detach/notify and data accessors; View and Controller both observe it with `update()`; View 1–1 Controller. Initialisation: main creates the model, creates the view and initialises it with the model; the view attaches, calls `makeController()`; the controller is initialised with model and view and attaches; main starts event processing. The view owns its controller because the controller is specific to the view's widgets, is created by it and lives and dies with it, and can be swapped by overriding `makeController()` (Factory Method), giving a different input strategy without changing the view.

**Q2.** Draw a sequence diagram of general MVC runtime behaviour and describe a scenario where the controller is updated. (Final 23/24 Q4b, 22/23 Q1b, midterm 26/27 Q9)

**Answer.** User → Controller `handleEvent()`; Controller → Model `service()`; Model → self `notify()`; Model → View `update()`; View → self `display()` and View → Model `getData()`; Model → Controller `update()`; Controller → Model `getData()`. Scenario: the controller observes the model so it can enable or disable input. When a campaign is marked Completed, its `update()` reads the new state and disables "change advert"; further clicks are ignored.

**Q3.** What is software architecture? Illustrate with a package diagram of the business tier of your project. (Final 22/23 Q1a, midterm 26/27 Q8)

**Answer.** Bass et al.: "the structure or structures of the system, which comprise software elements, the externally visible properties of those elements, and the relationships among them." Example: a gym membership system in three closed layers. Elements: `ui`, `business` (services such as `MembershipService`, domain classes) and `data` (DTOs, repositories) packages. Externally visible properties: the service and repository interfaces. Relationships: ui depends on business, business on data, never upward. Draw stacked package tabs with dashed dependency arrows pointing down, and inside `business` sub-packages such as `membership` and `billing`, each depending on interfaces rather than implementations.

## D2 · Observer
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430593/View) · 25 slides

**Likely in the exam:** the Observer structure diagram, applicability, consequences and implementation issues such as aspects of interest and the Change Manager (midterm 24/25 Q8–Q9, 26/27 Q10).

### Intent and applicability

GoF intent: *Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.* Also known as Dependents, Publish-Subscribe. Observers depend on subjects, not the reverse; dependants are notified, then query the subject and synchronise (s.6). It is the change-propagation mechanism inside MVC.

Use Observer when (midterm 24/25 Q8):
1. An abstraction has **two aspects, one dependent on the other**; separate objects let you vary and reuse them independently (data and its charts).
2. A change to one object requires changing others and you **don't know how many**.
3. An object should notify others **without assumptions about who they are** (no tight coupling).

### Structure and collaborations

```mermaid
classDiagram
  class Subject {
    <<interface>>
    +addObserver(Observer)
    +removeObserver(Observer)
    +notifyObservers()
  }
  class Observer {
    <<interface>>
    +update(Subject)
  }
  class ConcreteSubject {
    -subjectState
    +getState()
    +setState()
  }
  class ConcreteObserver {
    -observerState
    +update(Subject)
  }
  Subject <|.. ConcreteSubject
  Observer <|.. ConcreteObserver
  Subject o-- "0..*" Observer : observers
  ConcreteObserver --> ConcreteSubject : subject
```

On paper add the GoF notes: `notify(): for all o in observers { o.update() }`; `getState(): return subjectState`; `update(): observerState = subject.getState()`. Participants: Subject (knows its observers, attach/detach), Observer (update interface), ConcreteSubject (state of interest, notifies on change), ConcreteObserver (reference to the subject, state kept consistent with it).

```mermaid
sequenceDiagram
  participant S as aConcreteSubject
  participant O1 as aConcreteObserver
  participant O2 as anotherConcreteObserver
  O1->>S: setState()
  S->>S: notify()
  S->>O1: update()
  O1->>S: getState()
  S->>O2: update()
  O2->>S: getState()
```

```java
interface Observer { void update(Subject s); }
interface Subject { void addObserver(Observer o); void removeObserver(Observer o); void notifyObservers(); }

class Scoreboard implements Subject {                      // ConcreteSubject
    private final List<Observer> observers = new ArrayList<>();
    private int runs;
    public void addObserver(Observer o) { if (!observers.contains(o)) observers.add(o); }
    public void removeObserver(Observer o) { observers.remove(o); }
    public void notifyObservers() { for (Observer o : observers) o.update(this); }
    int getRuns() { return runs; }
    void addRuns(int r) { runs += r; notifyObservers(); }   // subject-driven
}

class SportsFan implements Observer {                      // ConcreteObserver
    private final String name;
    SportsFan(String name) { this.name = name; }
    public void update(Subject s) {                        // pull model
        System.out.println(name + ": runs now " + ((Scoreboard) s).getRuns());
    }
}
```

### Consequences (s.9)

- **Abstract coupling**: the subject knows only a list of `Observer`s, never their concrete classes, so they can sit in different layers.
- **Broadcast communication**: notification goes to every subscriber; observers can be added and removed at any time.
- **Unexpected updates**: observers do not know about each other, so a small change can cascade; without a precise protocol they cannot tell what changed.

### Implementation issues (s.10–11)

1. **Mapping subjects to observers**: store references in each subject, or a shared hash table to save space.
2. **Observing more than one subject**: the subject passes itself, `update(Subject s)`.
3. **Who triggers the update**: subject-driven (setters call `notify()`, cannot be forgotten, but many updates) or client-driven (client calls `notify()` after a batch, efficient but may be forgotten).
4. **Dangling references**: a deleted subject notifies its observers so they drop the reference.
5. **Self-consistent subject before notifying**: a subclass calling an inherited notifying operation can fire early; use a template method with notify last.
6. **Avoiding observer-specific update protocols: push and pull**. Push sends detailed change data (subject assumes what observers need, less reusable); pull sends a minimal notification and observers query (more reusable, may be inefficient). Java's `update(Observable o, Object arg)` supports both.
7. **Specifying modifications of interest explicitly**: observers register for an **aspect**, `attach(Observer o, Aspect interest)`, and the subject calls `update(Subject s, Aspect a)` only for interested observers.
8. **Encapsulating complex update semantics**: the Change Manager (6–8 are the options in midterm 26/27 Q10).

### The Change Manager

(s.12–15) An object between subjects and observers that keeps the subject-to-observer **mapping**, avoids **n × n** links, defines the **update policy**, and receives attach, detach and notify delegated by subjects. Subclasses: **SimpleChangeManager** (update every observer of each changed subject) and **DAGChangeManager** (mark observers in a dependency DAG, then update each once, even if several of its subjects changed). It is an instance of **Mediator** and usually a **Singleton**. `Subject.attach(o)` calls `chman.register(this, o)`; `Subject.notify()` calls `chman.notify()`.

```mermaid
classDiagram
  class ChangeManager {
    -subjectObserverMapping
    +register(Subject s, Observer o)
    +unregister(Subject s, Observer o)
    +notify()
  }
  Subject --> ChangeManager : chman
  ChangeManager --> "0..*" Observer
  ChangeManager <|-- SimpleChangeManager
  ChangeManager <|-- DAGChangeManager
```

### Check yourself

**Q1.** Draw a structural diagram of the Observer pattern and list one consequence. (Midterm 24/25 Q9)

**Answer.** Subject (attach, detach, notify) aggregating 0..* Observer (`update()`); ConcreteSubject realises Subject with `subjectState`, `getState()`, `setState()`; ConcreteObserver realises Observer with `observerState` and a reference to its ConcreteSubject. Notes: notify loops over observers calling `update()`; update sets `observerState = subject.getState()`. Consequence: abstract coupling: the subject knows only the Observer interface, so subjects and observers vary and are reused independently (also broadcast communication, unexpected cascading updates).

**Q2.** Discuss the two points of applicability of the Observer pattern. (Midterm 24/25 Q8)

**Answer.** (a) An abstraction has two aspects, one dependent on the other, e.g. a data model and several charts of it; encapsulating them in separate objects lets each be varied and reused independently. (b) A change to one object requires changing others and you do not know how many, or which: the subject notifies whoever subscribed without making assumptions about who they are, so they are not tightly coupled.

**Q3.** Draw the Observer pattern and discuss one of: specifying modifications of interest explicitly; encapsulating complex update semantics; avoiding observer-specific update protocols. (Midterm 26/27 Q10)

**Answer.** Draw the structure from Q1. Modifications of interest: observers register for particular aspects, `attach(o, aspect)`, and the subject sends `update(s, aspect)` only to observers interested in the aspect that changed, cutting needless updates. Complex semantics: a ChangeManager (Mediator, usually Singleton) holds the subject-to-observer mapping, receives attach/detach/notify from subjects and applies a policy; a DAGChangeManager ensures an observer of several changed subjects is updated once. Update protocols: push sends change details with the notification (efficient, but the subject assumes what observers need); pull sends only the subject and observers query (more reusable, may need to work out what changed).

## D3 · Software factories (notes)
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430747/View) · 6 slides

**Likely in the exam:** weak packaging as a cause of monolithic construction (23/24 Q1f, 4 marks) and the four problems with their remedies.

### Monolithic construction and weak packaging

Greenfield and Short (2004, ch. 4): systems are built as one piece, not assembled from parts. Four causes:

- **Platform-specific protocols**: components cannot be combined across platforms.
- **Weak packaging**: a component ships with little more than operation signatures; its assumptions stay **implicit**. They concern the **component** (services it requires, who controls execution, how information is owned, persisted and cached), its **relationships** (interaction style: blackboard, message bus, event loop; communication: synchronous call, asynchronous message, shared data), the **architecture** it expects (layers, client–server, framework) and the **processes** it assumes (transaction or deployment lifecycle). Conflicting assumptions (both own the event loop; one pushes, one polls) mean components do not fit even when signatures match: **architectural mismatch**. So developers build monolithically. This is the missing semantic contract of lecture A.
- **Eager encapsulation**: NFRs (security, logging, transactions, distribution) woven into functional code early, so the component cannot be reused where different NFRs apply. Decorator and Interceptor add such concerns from outside instead.
- **Not Invented Here**: teams build rather than reuse; underneath, who funds the extra cost of reusability?

### The other problems and the remedies

```text
P1 Monolithic construction -> development by assembly, systematic reuse
P2 Excessive generality    -> DSLs, model-driven development and engineering
   (general-purpose languages, weak modelling, code generation, metadata integration)
P3 One-off development     -> software product lines (families)
P4 Process immaturity      -> process frameworks
   (excessive formalism versus excessive autonomy: managing complexity versus change)
```

### Check yourself

**Q1.** Describe the concept of weak packaging as a key contributor to monolithic construction. (Final 23/24 Q1f, 4 marks)

**Answer.** Components are packaged with little more than operation signatures, so the assumptions they make stay implicit: about the component (required services, control of execution, information management), its relationships (how it interacts and communicates), the architecture it expects and the processes it assumes. Components from different sources make conflicting assumptions and cannot be assembled even when signatures match (architectural mismatch), so systems are built as one monolith. Remedy: richer packaging stating provided and required interfaces, contracts and architectural assumptions, enabling development by assembly.

**Q2.** List Greenfield and Short's four problems and their remedies.

**Answer.** Monolithic construction (platform-specific protocols, weak packaging, eager encapsulation, not invented here) → systematic reuse and development by assembly. Excessive generality → DSLs and model-driven development. One-off development → software product lines. Process immaturity → process frameworks.

**Q3.** What is eager encapsulation and why is it a problem?

**Answer.** Weaving non-functional concerns such as security, transactions and logging into a component's functional code early. It fixes those choices inside the component, so it cannot be reused in a context with different NFRs. Add such concerns at assembly time from outside, as Decorator and Interceptor do.

## E · Factory Method
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430702/View) · 41 slides

**Likely in the exam:** refactoring the maze game to Factory Method, the dependency firewall and how it supports change, and creation versus factory methods with the Loan example (full question in 22/23 Q5 and 23/24 Q5).

### The problem and intent

A framework (or any class) knows **when** an object must be created but only knows abstract classes or interfaces, so it cannot know **which** concrete class (s.5–7). Factory Method puts `new` behind an overridable method: it defers instantiation to subclasses, hides concrete classes from clients, localises creation in one place, and cuts the cost of change on the client side (s.8). Use one wherever `new` names a class that may vary.

GoF intent: *Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.* Also known as **Virtual Constructor**.

Trace example (s.9–18): clients that write `Trace log = new SystemTrace();` must all be edited to switch to file logging. With `TraceFactory.getTrace()` returning a `Trace`, the switch to `new FileTrace()` (falling back to `SystemTrace` on `IOException`) is one line in one class. Strictly, a static `getTrace()` is a **creation method**, not a GoF factory method (see below).

### Structure, participants, consequences

```mermaid
classDiagram
  class Product {
    <<abstract>>
  }
  class Creator {
    <<abstract>>
    +factoryMethod() Product*
    +anOperation()
  }
  class ConcreteCreator {
    +factoryMethod() Product
  }
  Product <|-- ConcreteProduct
  Creator <|-- ConcreteCreator
  ConcreteCreator ..> ConcreteProduct : creates
```

`anOperation()` does `product = factoryMethod()`; `ConcreteCreator.factoryMethod()` does `return new ConcreteProduct()`.

- **Product**: interface of the objects created. **ConcreteProduct**: implements it.
- **Creator**: declares the factory method (abstract, or concrete with a default product) and calls it in its own operations.
- **ConcreteCreator**: overrides it to return a ConcreteProduct.
- **Collaboration**: the Creator relies on its subclasses to return the right product.
- **Consequences**: hooks for subclasses (an extended product can be swapped in); connects parallel class hierarchies.
- **Why use it** (s.25): weak coupling between the application and a family of classes; customisation hooks. The products must share a base class or interface.

**Parameterised factory method** (s.22–24): one method creates several products chosen by an identifier, e.g. `createProduct(ProductId id)` with a `switch`; a subclass can override it, handle new ids and call `super.createProduct(id)` for the rest.

**Abstract Factory** (s.21), in brief: an interface for creating **families** of related products (`WidgetFactory.createWindow()`, `createScrollBar()`, with Motif and PM factories). Factory Method creates one product by inheritance (a subclass overrides); Abstract Factory creates a family by composition (the client is given a factory object), and its `createX()` methods are usually factory methods.

### The maze game refactored to Factory Method

The exam supplies the C++ "before" code: `MazeGame::CreateMaze()` calls `new Maze`, `new Room(111)`, `new Door(r1, r2)` and `new Wall` directly, so a new kind of maze means rewriting it. The refactoring changes only `MazeGame` and adds subclasses; `MapSite`, `Room`, `Wall`, `Door` and `Maze` are untouched (s.34–38).

```cpp
class MazeGame {                                      // Creator
public:
    Maze* CreateMaze();                               // anOperation()
    virtual Maze* MakeMaze() const              { return new Maze; }
    virtual Room* MakeRoom(int n) const         { return new Room(n); }
    virtual Wall* MakeWall() const              { return new Wall; }
    virtual Door* MakeDoor(Room* r1, Room* r2) const { return new Door(r1, r2); }
};

Maze* MazeGame::CreateMaze() {
    Maze* aMaze = MakeMaze();
    Room* r1 = MakeRoom(111);
    Room* r2 = MakeRoom(222);
    Door* d  = MakeDoor(r1, r2);
    aMaze->AddRoom(r1);
    aMaze->AddRoom(r2);
    r1->SetSide(North, MakeWall());  r1->SetSide(South, MakeWall());
    r1->SetSide(East,  d);           r1->SetSide(West,  MakeWall());
    r2->SetSide(North, MakeWall());  r2->SetSide(South, MakeWall());
    r2->SetSide(East,  MakeWall());  r2->SetSide(West,  d);
    return aMaze;
}

class BombedWall : public Wall { /* Enter() prints "Boom" */ };
class RoomWithABomb : public Room { public: RoomWithABomb(int n) : Room(n) {} };

class BombedMazeGame : public MazeGame {              // ConcreteCreator
public:
    virtual Wall* MakeWall() const      { return new BombedWall; }
    virtual Room* MakeRoom(int n) const { return new RoomWithABomb(n); }
};

int main() {
    MazeGame* game = new BombedMazeGame;              // the only line that changes
    game->Run();                                      // CreateMaze() untouched
}
```

(The slide declares every factory method as returning `Maze*`; each should return its own product.) In Java the same shape: `Wall makeWall() { return new Wall(); }` in `MazeGame`, overridden with `@Override Wall makeWall() { return new BombedWall(); }`. Participants: Creator `MazeGame`, ConcreteCreator `BombedMazeGame`, Products `MapSite`/`Room`/`Wall`/`Door`/`Maze`, ConcreteProducts `BombedWall`, `RoomWithABomb`.

```mermaid
classDiagram
  class MazeGame {
    +createMaze() Maze
    +makeMaze() Maze
    +makeRoom(int) Room
    +makeWall() Wall
    +makeDoor(Room, Room) Door
  }
  class BombedMazeGame {
    +makeRoom(int) Room
    +makeWall() Wall
  }
  MazeGame <|-- BombedMazeGame
  Wall <|-- BombedWall
  Room <|-- RoomWithABomb
  BombedMazeGame ..> BombedWall : creates
  BombedMazeGame ..> RoomWithABomb : creates
```

### Dependency firewall and supporting change

(s.39) `CreateMaze()` and the code that plays the game depend only on `MapSite`, `Room`, `Wall`, `Door`, never on `BombedWall`. New concrete classes are added behind the factory methods and the change does not cross into the code that uses them: a **dependency firewall**. `MazeGame` is closed for modification and open for extension (**OCP**).

Scenario (23/24 Q5b, 22/23 Q5c): a mined maze is required. Add `MinedRoom extends Room`, `BoobyTrappedDoor extends Door` and `MinedMazeGame` overriding `makeRoom` and `makeDoor`. Nothing existing is edited. The client still names the concrete game (`new BombedMazeGame`), so add a **GameFactory** with a parameterised factory method:

```java
class GameFactory {
    static MazeGame createGame(GameType type) {
        switch (type) {
            case BOMBED: return new BombedMazeGame();
            case MINED:  return new MinedMazeGame();
            default:     return new MazeGame();
        }
    }
}
MazeGame game = GameFactory.createGame(GameType.valueOf(config.get("game")));
```

Now the dependency on new concrete classes stops at the factory and the choice can come from configuration.

### Creation methods versus factory methods (Kerievsky)

Asked in both finals (22/23 Q5a, 23/24 Q5c), from *Refactoring to Patterns*:

- A **creation method** is any method, static or not, that creates and returns an object: `Loan.createTermLoan()`, `TraceFactory.getTrace()`.
- A **factory method** is a non-static creation method returning an abstract type and overridden in a hierarchy, so creation is polymorphic: `MazeGame.makeWall()`.
- So **all factory methods are creation methods, but not all creation methods are factory methods**: a static method cannot be overridden.

**Replace Constructors with Creation Methods.** The creational problem in `Loan`: five overloaded constructors whose parameter lists do not say which kind of loan you get (term loan, revolver, RCTL), and a constructor that picks the `CapitalStrategy` with `if (expiry == null) ... else if (maturity == null) ...`. Fix: one private full constructor and intention-revealing static methods, each passing its strategy explicitly; when they crowd `Loan`, move them to a simple **`LoanFactory`**.

```java
public class Loan {
    private Loan(CapitalStrategy s, double commitment, double outstanding,
                 int riskRating, Date maturity, Date expiry) { /* ... */ }
    public static Loan createTermLoan(double commitment, int riskRating, Date maturity) {
        return new Loan(new CapitalStrategyTermLoan(), commitment, 0.00, riskRating, maturity, null);
    }
    public static Loan createRevolver(double commitment, double outstanding, int riskRating, Date expiry) {
        return new Loan(new CapitalStrategyRevolver(), commitment, outstanding, riskRating, null, expiry);
    }
}
```

```mermaid
classDiagram
  class Loan {
    -Loan(CapitalStrategy, double, double, int, Date, Date)
  }
  class LoanFactory {
    +createTermLoan() Loan$
    +createRevolver() Loan$
    +createRCTL() Loan$
  }
  class CapitalStrategy {
    <<abstract>>
  }
  LoanFactory ..> Loan : creates
  Loan --> CapitalStrategy
  CapitalStrategy <|-- CapitalStrategyTermLoan
  CapitalStrategy <|-- CapitalStrategyRevolver
  CapitalStrategy <|-- CapitalStrategyRCTL
```

### Check yourself

**Q1.** Refactor the maze game's `CreateMaze()` to use Factory Method, reproducing only the modified and new classes. (22/23 Q5b, 23/24 Q5a)

**Answer.** Only `MazeGame` changes. Add virtual factory methods with defaults: `MakeMaze()`, `MakeRoom(int n)`, `MakeWall()`, `MakeDoor(Room*, Room*)`, each returning `new` of its product. Rewrite `CreateMaze()` to call them instead of `new`. Add `BombedMazeGame : public MazeGame` overriding `MakeWall()` to return `new BombedWall` and `MakeRoom(n)` to return `new RoomWithABomb(n)`, plus those two product subclasses. In `main`, `MazeGame* game = new BombedMazeGame;` is the only change.

**Q2.** Using part (a), describe a scenario with any extra code that shows Factory Method acting as a dependency firewall. (23/24 Q5b)

**Answer.** A mined maze is needed. Add `MinedRoom`, `BoobyTrappedDoor` and `MinedMazeGame` overriding `MakeRoom` and `MakeDoor`. `CreateMaze()`, `Run()`, `Maze` and every client of `MazeGame` compile and run unchanged, because they depend only on the abstract products and the factory methods. To stop the client naming `MinedMazeGame`, add `GameFactory.createGame(type)`, a parameterised factory method; the dependency on new concrete classes stops there. This is OCP: closed for modification, open for extension.

**Q3.** "All factory methods are creation methods, but not all creation methods are factory methods." Explain, and show Replace Constructors with Creation Methods on `Loan`. (22/23 Q5a, 23/24 Q5c)

**Answer.** A creation method is any method that creates and returns an instance; a factory method is a non-static one declared to return an abstract type and overridden by subclasses, so the class created is chosen polymorphically. `MazeGame.makeWall()` is both; static `Loan.createTermLoan()` is only a creation method because it cannot be overridden. `Loan`'s overloaded constructors hide which loan is built and select the `CapitalStrategy` with conditionals. Make one private constructor and add `createTermLoan`, `createRevolver`, `createRCTL`, each passing its strategy; draw a `LoanFactory` with those three methods creating `Loan`, which uses abstract `CapitalStrategy` with three subclasses.

## F · Decorator and design principles
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437004/View) · 30 slides

**Likely in the exam:** the Decorator structure and pizza and sales ticket code, and the four design principles embodied in patterns with a pattern for each (22/23 Q2a, 23/24 Q1d, midterm 24/25 Q7).

### Intent and the problem it solves

GoF intent: *Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.* Also known as **Wrapper**. Responsibilities can be added and removed at run time without affecting other objects of the same class (s.3).

**Combinatorial explosion** (s.4–5): a pizza shop with 3 sizes and 4 toppings, each on or off, needs 3 × 2^4 = 48 subclasses, and double cheese needs more. With decorators: 3 sizes + 1 abstract decorator + 4 toppings = 8 classes, and any combination (including double cheese) is built at run time.

### Structure and collaborations

```mermaid
classDiagram
  class Component {
    <<abstract>>
    +operation()*
  }
  class Decorator {
    <<abstract>>
    -component : Component
    +operation()
  }
  class ConcreteDecoratorA {
    -addedState
    +operation()
  }
  class ConcreteDecoratorB {
    +operation()
    +addedBehavior()
  }
  Component <|-- ConcreteComponent
  Component <|-- Decorator
  Decorator o-- "1" Component : component
  Decorator <|-- ConcreteDecoratorA
  Decorator <|-- ConcreteDecoratorB
```

A Decorator **IS-A** Component (inheritance, for type matching, so it can stand in for one and be wrapped itself) and **HAS-A** Component (aggregation, so it can wrap one). `Decorator.operation()` forwards to `component.operation()`; a concrete decorator adds behaviour before and/or after forwarding. The chain always ends at a ConcreteComponent (s.10).

```mermaid
sequenceDiagram
  participant Client
  participant D1 as :WithCheese
  participant D2 as :WithOlive
  participant P as :LargePizza
  Client->>D1: cost()
  D1->>D2: cost()
  D2->>P: cost()
  P-->>D2: 12
  D2-->>D1: 12 + 2
  D1-->>Client: 14 + 3 = 17
```

Java I/O is the classic example (s.9): `InputStream` is the component, `FileInputStream` a concrete component, and `BufferedInputStream` and `DataInputStream` are decorators via `FilterInputStream`: `new DataInputStream(new BufferedInputStream(new FileInputStream("data.bin")))`.

### Pizza and sales ticket code

Pizza (s.6–8): each decorator forwards, then adds its price on the way back. Sales ticket (s.15–19): a factory builds the chain, and the order of output depends on whether a decorator acts before or after calling its trailer.

```java
abstract class Pizza { abstract int cost(); }
class SmallPizza extends Pizza { int cost() { return 8; } }
class LargePizza extends Pizza { int cost() { return 12; } }
class PizzaDecorator extends Pizza {            // IS-A Pizza
    Pizza p;                                    // HAS-A Pizza
    PizzaDecorator(Pizza p) { this.p = p; }
    int cost() { return p.cost(); }             // forward
}
class WithOlive extends PizzaDecorator {
    WithOlive(Pizza p) { super(p); }
    int cost() { return super.cost() + 2; }
}
class WithCheese extends PizzaDecorator {
    WithCheese(Pizza p) { super(p); }
    int cost() { return super.cost() + 3; }
}
// new WithCheese(new WithOlive(new LargePizza())).cost()  == 12 + 2 + 3 = 17
// new WithCheese(new WithCheese(new SmallPizza())).cost() == 8 + 3 + 3 = 14

abstract class Component { abstract void prtTicket(); }
class SalesTicket extends Component { void prtTicket() { System.out.println("SALES TICKET"); } }
abstract class TicketDecorator extends Component {
    private final Component myTrailer;
    TicketDecorator(Component c) { myTrailer = c; }
    void callTrailer() { if (myTrailer != null) myTrailer.prtTicket(); }
}
class Header1 extends TicketDecorator {
    Header1(Component c) { super(c); }
    void prtTicket() { System.out.println("HEADER 1"); callTrailer(); }   // own output FIRST
}
class Footer1 extends TicketDecorator {
    Footer1(Component c) { super(c); }
    void prtTicket() { callTrailer(); System.out.println("FOOTER 1"); }   // own output LAST
}
class Factory {                                 // builds the chain, separate from the parts
    Component getComponent() { return new Header1(new Footer1(new SalesTicket())); }
}
```

Output of `new Factory().getComponent().prtTicket()`: HEADER 1 / SALES TICKET / FOOTER 1. With `Header2` and `Footer2` written the same way, `new Header1(new Header2(new Footer1(new SalesTicket())))` prints HEADER 1 / HEADER 2 / SALES TICKET / FOOTER 1, and `new Footer2(new Header1(new Footer1(new SalesTicket())))` prints HEADER 1 / SALES TICKET / FOOTER 1 / FOOTER 2 (outer footers print last).

**Why not a control method or Strategy** (s.12–14): one optional header and footer can be handled by a control method in `SalesTicket.prtTicket()` ("if header wanted, print it"). Choosing one of several headers is Strategy. Several headers and footers in varying order needs Decorator: it chains the behaviour in the required order and separates building the chain (the factory) from the chain's components.

### Consequences and uses

- **More flexible than static inheritance**: add, remove and repeat responsibilities at run time (s.11).
- **Avoids feature-laden classes** high in the hierarchy; pay only for features used.
- **A decorator is not identical to its component**: `==` and `instanceof LargePizza` fail on a wrapped object.
- **Lots of little objects** that look alike: harder to learn and debug.
- Uses (s.21): checking pre- and postconditions (a decorator checks the contract, then forwards), I/O streams, encryption and decoding, compression, filtering.

### Four design principles embodied in patterns

(s.29; also H s.32) The answer to 22/23 Q2a and 23/24 Q1d. These are augmented by Martin's SOLID principles (lecture L).

| Principle | Typified by | How the pattern embodies it |
| --- | --- | --- |
| **Program to interfaces, not implementation** | all; typically **Observer** | the Subject knows observers only through the `Observer` interface (`update()`); concrete observer classes are never named |
| **Favour delegation (composition, aggregation, consultation) over inheritance** | **Decorator** | features are added by wrapping and forwarding to a held Component, not by a subclass per combination |
| **Open Closed Principle** | all; e.g. **Factory Method** | `MazeGame` is never edited; new mazes come from subclasses overriding factory methods |
| **Find what varies and encapsulate it** | **Factory Method**, **Decorator** | Factory Method encapsulates which class is created; Decorator encapsulates which extra features an object has |

Worked example (midterm 24/25 Q7): in the sales ticket what varies is the set and order of headers and footers, so each is its own decorator and the ordering lives in `Factory.getComponent()`; `SalesTicket` and the client never change. Project example (23/24 Q1d): the UI holds `MembershipService service = ServiceFactory.membershipService();` and never names the implementation, so the monolith service can be swapped for a REST client to the microservice without touching the UI.

### Check yourself

**Q1.** List four design principles embodied in design patterns. For each, name a pattern that demonstrates it and explain how. (22/23 Q2a)

**Answer.** (1) Program to interfaces, not implementation: Observer; the subject holds a list of `Observer` and calls `update()`, never naming concrete observers. (2) Favour composition over inheritance: Decorator; a decorator holds a Component and forwards to it, adding behaviour, instead of a subclass per feature combination. (3) Open Closed: Factory Method; `MazeGame.createMaze()` is closed for modification, and new mazes extend it by overriding `makeWall()`/`makeRoom()`. (4) Find what varies and encapsulate it: Factory Method encapsulates which class is instantiated; Decorator encapsulates optional added features.

**Q2.** Draw the Decorator structure and explain why the decorator both inherits from and aggregates Component.

**Answer.** Abstract Component with `operation()`; ConcreteComponent and abstract Decorator inherit from it; Decorator aggregates one Component and its `operation()` calls `component.operation()`; ConcreteDecoratorA (addedState) and ConcreteDecoratorB (addedBehavior()) extend Decorator. Inheriting makes the decorator type-compatible, so it can be used wherever a Component is expected and can itself be wrapped. Aggregating lets it wrap any Component at run time and add behaviour before or after forwarding. The chain ends at a ConcreteComponent.

**Q3.** What does `new Header1(new Header2(new Footer1(new SalesTicket())))` print, and why? What would subclassing need for the pizza shop instead?

**Answer.** HEADER 1, HEADER 2, SALES TICKET, FOOTER 1. Each header prints and then calls its trailer; each footer calls its trailer first and then prints. So headers appear in chain order at the top and footers in reverse chain order at the bottom. For the pizza shop, subclassing needs a class per size and topping combination: 3 × 2^4 = 48 classes before double toppings, against 8 with decorators.

## G · Command
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437005/View) · 18 slides · Code: [Brightspace](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437007/View) · [PDF](pdf/sd/CS6451-G-Command-CODE.pdf) · 13 pages

**Likely in the exam:** the remote control with undo (diagram plus code for Command, a receiver, a concrete command, the invoker and main), the CD player with a reusable Button, and Replace Conditional Dispatcher with Command (22/23 Q2b–c and Q3a, 23/24 Q3).

### Intent, problem and participants (s.4–8)

GoF intent (s.7): "Encapsulates a request as an object, thereby letting you parameterise clients with different requests, queue or log requests, and support undoable operations."

The problem (s.4): build a remote control framework **before** the vendor classes and their method signatures are known (`Light.switchOn()`, `GarageDoor.open()`, `TV.on()`). Calling them directly would need an `if` per vendor and a rebuild per device. Command puts an object with one uniform method, `execute()`, between the button and the device. The command is given everything it needs (the receiver) when it is created.

| Participant | Remote example | Responsibility (s.6) |
| --- | --- | --- |
| Command | `Command` | declares `execute()` (and `undo()`) |
| ConcreteCommand | `LightOnCommand` | binds a receiver to an action; `execute()` calls the action |
| Invoker | `RemoteControl` | asks the command to carry out the request when a button is pressed |
| Client | test class with `main` | creates receivers and concrete commands, registers them with the invoker |
| Receiver | `Light`, `TV` | performs the real operation |

```mermaid
sequenceDiagram
  participant C as Client
  participant K as aCommand
  participant I as anInvoker
  participant R as aReceiver
  C->>K: new LightOnCommand(light)
  C->>I: setCommand(slot, on, off)
  I->>K: execute()
  K->>R: switchOn()
```

Applicability (s.12–13): parameterise objects with an action (the OO version of a callback); queue and execute requests at different times (even across processes); support undo with a history list walked backwards (undo) and forwards (redo); log commands with `store()`/`load()` and re-execute them after a crash; build transactions.

### The remote with two columns of on/off and undo (code p.4–8)

The past-paper remote: rows LIGHT and TV, each with ON and OFF, spare rows filled with `NoCommand`, and one UNDO button.

```mermaid
classDiagram
  class RemoteControl {
    onCommands[]
    offCommands[]
    undoCommand
    setCommand(slot, on, off)
    onButtonPushed(slot)
    offButtonPushed(slot)
    undoButtonPushed()
  }
  class Command {
    <<interface>>
    execute()
    undo()
  }
  class Light {
    switchOn()
    switchOff()
  }
  RemoteControl o-- "*" Command
  Command <|.. LightOnCommand
  Command <|.. LightOffCommand
  Command <|.. TVOnCommand
  Command <|.. TVOffCommand
  Command <|.. NoCommand
  LightOnCommand --> Light
  LightOffCommand --> Light
  TVOnCommand --> TV
  TVOffCommand --> TV
  RemoteControlTest ..> RemoteControl : creates
```

```java
interface Command { void execute(); void undo(); }

class Light {                                        // receiver (vendor class)
    private final String name;
    Light(String name) { this.name = name; }
    void switchOn()  { System.out.println(name + " light is on"); }
    void switchOff() { System.out.println(name + " light is off"); } }

class LightOnCommand implements Command {            // concrete command
    private final Light light;
    LightOnCommand(Light light) { this.light = light; }
    public void execute() { light.switchOn(); }
    public void undo()    { light.switchOff(); }     // the inverse action
}

class NoCommand implements Command {                 // null object: no null checks
    public void execute() { } public void undo() { } }

class RemoteControl {                                // invoker: never names Light or TV
    private final Command[] onCommands = new Command[2], offCommands = new Command[2];
    private Command undoCommand = new NoCommand();
    RemoteControl() { for (int i = 0; i < 2; i++) onCommands[i] = offCommands[i] = undoCommand; }
    void setCommand(int slot, Command on, Command off) { onCommands[slot] = on; offCommands[slot] = off; }
    void onButtonPushed(int slot)  { onCommands[slot].execute();  undoCommand = onCommands[slot]; }
    void offButtonPushed(int slot) { offCommands[slot].execute(); undoCommand = offCommands[slot]; }
    void undoButtonPushed() { undoCommand.undo(); }
}

public class RemoteControlTest {                     // client
    public static void main(String[] args) {
        RemoteControl remote = new RemoteControl();
        Light light = new Light("Living Room");
        remote.setCommand(0, new LightOnCommand(light), new LightOffCommand(light));
        remote.setCommand(1, new TVOnCommand(new TV()), new TVOffCommand(new TV()));
        remote.onButtonPushed(0);    // Living Room light is on
        remote.offButtonPushed(0);   // Living Room light is off
        remote.undoButtonPushed();   // Living Room light is on
    }
}
```

`LightOffCommand`, `TVOnCommand` and `TVOffCommand` follow the same shape. This stores one `undoCommand`, so one level of undo; a stack of executed commands gives multi-level undo.

**Undo that needs state** (code p.6): `CeilingFanOffCommand.execute()` saves `prevSpeed = fan.getSpeed()` before `fan.off()`, and `undo()` restores HIGH, MEDIUM or LOW from it. The general solution is **Memento**: an opaque snapshot of the receiver's state kept by the command. **Macro commands** (code p.9–13): `MacroCommand implements Command` holds a `Command[]`; `execute()` runs them in order and `undo()` runs their `undo()` in reverse. A command made of commands is Composite (lecture H).

### The CD player: a reusable Button (s.17)

A `Button` that knows only `Command` can be reused for any device; the same idea builds a UI toolkit (menu items and toolbar buttons share one `PasteCommand`).

```java
interface Command { void execute(); }   class CDPlayer { void play() { } void stop() { } }
class PlayCommand implements Command {
    private final CDPlayer player;
    PlayCommand(CDPlayer player) { this.player = player; }
    public void execute() { player.play(); } }
class StopCommand implements Command {               // same shape, calls player.stop()
    private final CDPlayer player;
    StopCommand(CDPlayer player) { this.player = player; }
    public void execute() { player.stop(); } }
class Button {                                       // no reference to CDPlayer
    private final Command command;
    Button(Command command) { this.command = command; }
    void press() { command.execute(); }
}
// client: CDPlayer p = new CDPlayer();
// new Button(new PlayCommand(p)).press(); new Button(new StopCommand(p)).press();
```

### Consequences and implementation issues (s.15–16)

(1) **Decoupling**: the invoker is decoupled from the object that performs the operation. (2) **Commands are first-class objects**: stored, passed, queued, logged. (3) **Composite commands**: macros. (4) **Easy to add commands**: a new class, no existing class changes (open-closed).

Issues: how intelligent a command should be (dumb: delegates fully to the receiver; smart: does work itself, duplicating domain logic); avoid error accumulation in repeated undo/redo; correct undo may need receiver state stored in the command (Memento).

### Replace Conditional Dispatcher with Command (Kerievsky)

The smell (23/24 Q3c, `CatalogApp.executeActionAndGetResponse`): a long `if (actionName.equals(NEW_WORKSHOP)) ... else if (actionName.equals(ALL_WORKSHOPS)) ...` chain, each branch a block of logic. Critique: violates OCP (every new action edits the method), the method is long, mixes many responsibilities and is hard to test. Refactoring: move each branch into a handler class with a common abstract `execute()`, register handlers in a map keyed by action name, and replace the chain with a lookup.

```mermaid
classDiagram
  class CatalogApp {
    handlers
    executeActionAndGetResponse(actionName, parameters)
  }
  class Handler {
    <<abstract>>
    execute(Map) HandlerResponse
  }
  CatalogApp o-- "*" Handler : handlers
  Handler <|-- NewWorkshopHandler
  Handler <|-- AllWorkshopsHandler
  Handler --> CatalogApp : catalogApp
```

```java
public abstract class Handler {                      // the abstract handler
    protected final CatalogApp catalogApp;
    public Handler(CatalogApp catalogApp) { this.catalogApp = catalogApp; }
    public abstract HandlerResponse execute(Map parameters) throws Exception;
}
// CatalogApp constructor: handlers.put(NEW_WORKSHOP, new NewWorkshopHandler(this)); ...
// dispatch: return handlers.get(actionName).execute(parameters);
```

### Check yourself

**Q1.** Design a remote with two columns of on/off buttons for a Light and a TV, plus an undo button, using Command. Draw the structure and write a receiver, the invoker, the Command, one concrete command and `main`. (Final 23/24 Q3a; 22/23 Q2b–c)

**Answer.** Diagram: `RemoteControl` (invoker) aggregates `Command`s in `onCommands[]`, `offCommands[]` and one `undoCommand`; `Command` interface with `execute()` and `undo()`; `LightOnCommand`, `LightOffCommand`, `TVOnCommand`, `TVOffCommand` and `NoCommand` realise it; light commands are associated with `Light`, TV commands with `TV`; the test class creates them all. Code as in the listing above: `onButtonPushed(i)` executes and remembers the command in `undoCommand`, `undoButtonPushed()` calls `undoCommand.undo()`, empty slots hold `NoCommand`. The remote never names `Light` or `TV`.

**Q2.** A CD player has a Play and a Stop button. Show how Command maximises the reuse of the Button class. (Final 22/23 Q3a; 23/24 Q3b)

**Answer.** `Button` holds a `Command` and its `press()` calls `command.execute()`; it never references `CDPlayer`. `PlayCommand` and `StopCommand` implement `Command`, each holding the `CDPlayer` receiver and calling `play()` or `stop()`. The client builds `new Button(new PlayCommand(player))` and `new Button(new StopCommand(player))`. The same Button class works for any device by giving it a different command.

**Q3.** Critique a method with a long `if/else if` chain on an action name, draw the result of Replace Conditional Dispatcher with Command, and write the abstract handler. (Final 23/24 Q3c)

**Answer.** The method breaks OCP (each new action edits it), is long and hard to read and test, and mixes the logic of every action. After refactoring, `CatalogApp` holds a `Map<String, Handler>`; abstract `Handler` declares `execute(Map parameters)`; `NewWorkshopHandler` and `AllWorkshopsHandler` extend it, each holding one old branch. Dispatch becomes `handlers.get(actionName).execute(parameters)`. Abstract handler: `public abstract class Handler { protected final CatalogApp catalogApp; public Handler(CatalogApp app) { catalogApp = app; } public abstract HandlerResponse execute(Map parameters) throws Exception; }`. A new action is a new class plus one `put`.

## H · Singleton, Composite, State, Strategy
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442059/View) · 34 slides

**Likely in the exam:** Composite with the AdSequence/MediaClip example and safety versus transparency (23/24 Q2), State or Strategy for Fowler's movie rental (22/23 Q3b), Singleton code, and the GoF purpose/scope classification.

### Singleton (s.7–9)

Intent: ensure a class has **only one instance** and give global access to it. Agate example (s.8): company details must be held in one place and reachable by all objects. A global variable holding the `Company` reference would violate encapsulation, so use a **class-scope (static)** attribute and operation: `Company.getCompanyInstance()`.

```mermaid
classDiagram
  class Singleton {
    -uniqueInstance$
    -Singleton()
    +getInstance()$ Singleton
  }
```

```java
public class Company {
    private static Company companyInstance;          // class-scope attribute
    private String companyName, companyAddress;
    private Company() { }                             // nobody else can call new
    public static synchronized Company getCompanyInstance() {
        if (companyInstance == null) companyInstance = new Company();   // lazy creation
        return companyInstance;
    }
    public String getCompanyDetails() { return companyName + ", " + companyAddress; }
}
// any client: Company.getCompanyInstance().getCompanyDetails();
```

Advantages (s.9): **controlled access** to the sole instance; **no global variables** polluting the name space; the class **can be subclassed** (`getInstance()` can return a configured subclass). `synchronized` stops two threads creating two instances.

### Composite (s.10–14)

Intent (GoF): compose objects into **tree structures** to represent **part-whole hierarchies**; let clients treat individual objects and compositions **uniformly**.

**Motivation**: many things are trees of leaves and groups (a graphics package with shapes and groups, folders and files, an Agate ad sequence of clips). Without a common interface, client code fills with type tests. **Applicability**: you want part-whole hierarchies, and clients should ignore the difference between single objects and compositions. **Solution** (s.14): combine the inheritance and aggregation hierarchies: Composite is both a subclass of Component and an aggregation of Components. Agate (23/24 Q2): two **orthogonal hierarchies**, inheritance (`MediaClip` → `VideoClip`, `SoundClip`) and aggregation (`AdSequence` made of clips). Composite makes `AdSequence` a `MediaClip` that also aggregates `MediaClip`s, so a sequence can contain sequences and `play()` works on anything. General form: Component / Leaf / Composite with `anOperation()`.

```mermaid
classDiagram
  class MediaClip {
    <<abstract>>
    play()
    addClip(MediaClip)
    removeClip(MediaClip)
    getChild(int)
  }
  class VideoClip {
    play()
  }
  class SoundClip {
    play()
  }
  class AdSequence {
    clips
    play()
    addClip(MediaClip)
    removeClip(MediaClip)
    getChild(int)
  }
  Client --> MediaClip
  MediaClip <|-- VideoClip
  MediaClip <|-- SoundClip
  MediaClip <|-- AdSequence
  AdSequence o-- "*" MediaClip : clips
```

`AdSequence.play()`: for all m in clips, `m.play()`, recursively covering the subtree. The transparent version (child operations in the base class):

```java
public abstract class MediaClip {
    public abstract void play();
    public void addClip(MediaClip clip)    { }      // null op for leaves
    public void removeClip(MediaClip clip) { }
    public MediaClip getChild(int i)       { return null; }
}
public class VideoClip extends MediaClip {
    private final String name;
    public VideoClip(String name) { this.name = name; }
    public void play() { System.out.println("video " + name); }
}
public class SoundClip extends MediaClip { /* same shape, prints "sound " + name */ }
public class AdSequence extends MediaClip {
    private final List<MediaClip> clips = new ArrayList<>();
    public void addClip(MediaClip clip)    { clips.add(clip); }
    public void removeClip(MediaClip clip) { clips.remove(clip); }
    public MediaClip getChild(int i)       { return clips.get(i); }
    public void play() { for (MediaClip clip : clips) clip.play(); }
}
// client: advert = AdSequence(intro video, jingle sound); campaign = AdSequence(advert, outro video)
campaign.play();                           // video intro, sound jingle, video outro
```

### Composite: transparency versus safety (s.15–19)

| | Transparency | Safety |
| --- | --- | --- |
| Child ops (`add`, `remove`, `getChild`) | in the base `Component` | only in `Composite` |
| Benefit | all components treated uniformly | adding to a leaf is a compile-time error |
| Cost | a client can call `add()` on a leaf, which makes no sense | leaf and composite interfaces differ, so the client must find out the type and cast |
| Fix | leaves get **null-op** defaults | `Component` declares `getComposite()`: returns null in a leaf, `this` in a composite |

Safe client: `Composite c = component.getComposite(); if (c != null) c.add(new Leaf());`. RTTI (`if (x instanceof Composite) ((Composite) x).add(...)`) also works; it is normally a bad smell (a switch on type) but acceptable here (s.19). In an answer, pick one and justify it: transparency when uniform treatment and generic sequence building matter; safety when the compiler should stop anyone adding a child to a `SoundClip`.

### State (s.20–22)

Problem: an object's behaviour changes with its internal state, so it seems to change class at run time. `Campaign.calcCosts()` is a conditional: `IF COMMISSIONED {a;b;c} IF ACTIVE {d;e;f} IF COMPLETED {g;h;i} IF PAID {j;k;l}`, and every new state edits it and every other method switching on state. Solution: move each branch into a subclass of an abstract state; the context delegates to its current state object and swaps it on transitions.

```mermaid
classDiagram
  class Campaign {
    ref
    calcCosts()
    changeState(CampaignState)
  }
  class CampaignState {
    <<abstract>>
    calcCosts()
  }
  Campaign --> CampaignState : ref
  CampaignState <|-- Commissioned
  CampaignState <|-- Active
  CampaignState <|-- Completed
  CampaignState <|-- Paid
```

The same refactoring ("replace type code with State/Strategy", 22/23 Q3b) fixes Fowler's movie rental, whose `Customer.statement()` switches on `Movie.priceCode`. `Movie` holds a `Price`; each category overrides the charge and points, so a new category is a new subclass and `statement()`/`htmlStatement()` never change.

```java
public class Movie {
    public static final int CHILDRENS = 2, NEW_RELEASE = 1, REGULAR = 0;
    private final String title;
    private Price price;                                        // state object
    public Movie(String title, int priceCode) { this.title = title; setPriceCode(priceCode); }
    public void setPriceCode(int priceCode) {                   // the one remaining switch
        switch (priceCode) {
            case REGULAR:     price = new RegularPrice();    break;
            case CHILDRENS:   price = new ChildrensPrice();   break;
            case NEW_RELEASE: price = new NewReleasePrice(); break;
            default: throw new IllegalArgumentException("Incorrect price code");
        }
    }
    public double getCharge(int daysRented) { return price.getCharge(daysRented); }
    public int getFrequentRenterPoints(int daysRented) { return price.getFrequentRenterPoints(daysRented); }
}
abstract class Price {
    abstract double getCharge(int daysRented);
    int getFrequentRenterPoints(int daysRented) { return 1; }
}
class RegularPrice extends Price { double getCharge(int d) { return d > 2 ? 2 + (d - 2) * 1.5 : 2; } }
class ChildrensPrice extends Price { double getCharge(int d) { return d > 3 ? 1.5 + (d - 3) * 1.5 : 1.5; } }
class NewReleasePrice extends Price {
    double getCharge(int d) { return d * 3; }
    int getFrequentRenterPoints(int d) { return d > 1 ? 2 : 1; } }
```

### Strategy (s.23–24)

Same structure as State, different intent: a **family of interchangeable algorithms**, chosen by the client. Slide example: `Context.learn()` calls `ref.evolve()` on an abstract `EvolutionaryComputation` with subclasses GeneticAlgorithms, GeneticProgramming, GrammaticalEvolution, EvolutionaryStrategies.

| | State | Strategy |
| --- | --- | --- |
| Varies | behaviour by internal state | the algorithm |
| Who swaps the object | the context itself, on transitions | usually the client, by configuration |
| Example | `Campaign.calcCosts()` | `Context.learn()` calls `evolve()` |

### GoF classification (s.29–31)

**Purpose**: creational (creating objects), structural (composing groups of objects), behavioural (how objects communicate). **Scope**: class patterns use inheritance, fixed at compile time; object patterns use delegation, so relationships can change at run time (more flexible).

| Scope \ Purpose | Creational | Structural | Behavioural |
| --- | --- | --- | --- |
| Class | Factory Method | Adapter (class) | Interpreter, Template Method |
| Object | Abstract Factory, Builder, Prototype, Singleton | Adapter (object), Bridge, Composite, Decorator, Facade, Flyweight, Proxy | Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Visitor |

### Check yourself

**Q1.** Describe the pattern that "composes objects into tree structures to represent part-whole hierarchies" under Motivation, Applicability and Structure. (Final 23/24 Q2a)

**Answer.** Composite. Motivation: many structures are trees of primitives and groups (shapes and groups, files and folders, ad sequences of clips); clients should not need type tests to tell one object from a group. Applicability: represent part-whole hierarchies, and let clients treat individual and composite objects uniformly. Structure: abstract `Component` declares the operation (and, for transparency, `add/remove/getChild`); `Leaf` implements the operation; `Composite` inherits from `Component`, aggregates `0..*` Components and implements the operation by forwarding it to each child; `Client` depends only on `Component`.

**Q2.** Draw how Composite integrates the MediaClip and AdSequence hierarchies, justify safety or transparency, and implement it. (Final 23/24 Q2b–c)

**Answer.** `MediaClip` (abstract, `play()`) with subclasses `VideoClip`, `SoundClip` and `AdSequence`; `AdSequence` also aggregates `*` `MediaClip`s and its `play()` loops over them. Transparency: `addClip/removeClip/getChild` in `MediaClip` with null-op defaults, so clients build and play any sequence uniformly, at the cost that adding to a leaf silently does nothing. Safety: child ops only in `AdSequence`, so misuse is a compile error but clients must cast or use `getComposite()`. Code as in the listing above.

**Q3.** Refactor the movie rental so new categories and `htmlStatement()` can be added: name the pattern, draw it and write `Movie`. (Final 22/23 Q3b)

**Answer.** State (or Strategy). Diagram: `Customer` 1 → `*` `Rental` → 1 `Movie`; `Movie` → 1 abstract `Price` with `getCharge(daysRented)` and `getFrequentRenterPoints(daysRented)`; `RegularPrice`, `ChildrensPrice` and `NewReleasePrice` extend `Price`. `Movie` keeps the price code constants, sets the right `Price` in `setPriceCode()` and delegates `getCharge()` and `getFrequentRenterPoints()` to it. `statement()` and `htmlStatement()` just call `movie.getCharge(days)`, so a new category is one new `Price` subclass and no switch in `Customer`.

## I · Interceptor part 1
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442061/View) · 23 slides

**Likely in the exam:** the Interceptor intent, forces, structure and sequence diagrams, participants and consequences; one question is likely on Interceptor (M s.25), and it has never been on a past paper, so expect it in place of an older question.

### The motivating scenario: an ORB (s.5–6)

A software house is building an **Object Request Broker (ORB)**: middleware based on the **Broker** architecture (lecture D1) (s.5).

What the ORB already does (its "kernel", the core services) (s.5–6):

- **marshalling and unmarshalling** service requests (turning a method call and its arguments into bytes for the network, and back again),
- **connection management**,
- **security**.

What applications using the ORB may also need (s.5): **transaction support, load balancing, a trader** (a service that finds servers by the properties of the service they offer), **logging**, and so on. These are called **out-of-band services**: they are not part of the request's normal ("in-band") path, they sit beside it.

How middleware frameworks work (s.6):

- An **Interface Definition Language (IDL)** describes the remote interface. A compiler generates **stubs** (client-side proxies) and **skeletons** (server-side proxies), as long as a language binding exists.
- The client makes what looks like a **local** call on the stub. Proxies, ORBs and the broker do the heavy lifting.
- The ORB is a **kernel with core services**.
- Question: **how can additional, out-of-band services be supported?**

```mermaid
flowchart LR
  CC["Client code"] --> ST["Stub (client-side proxy)"]
  ST --> CO["ORB on client machine"]
  CO -- network --> SO["ORB on server machine"]
  SO --> SK["Skeleton (server-side proxy)"]
  SK --> RM["(Remote) method"]
```

The slide's picture (s.5): a CLIENT ORB and a SERVER ORB joined by the network, each with two "plug" points. On each side a **Security Service** and a **Logging Service** are plugged into those points (logging drawn dashed, as an optional add-on).

```text
  Client                                         Remote Object
     |                                                 ^
 +--------------+        network           +--------------+
 |  CLIENT ORB  | <======================> |  SERVER ORB  |
 | [#]      [#] |                          | [#]      [#] |
 +--^--------^--+                          +--^--------^--+
    :        :                                :        :
 Security  Logging                         Logging  Security
 Service   Service                         Service  Service
  [#] = interception point where a service plugs in
```

### It need not be middleware (s.7)

Interceptor is not only for ORBs. You release or sell an application. A customer needs a bespoke **logging** service. Instead of you writing it, build the Interceptor pattern into the application so the customer can implement the logging as an out-of-band service and plug it in (s.7). The picture shows "Application without logging service" plus a separate "Logging Service" that plugs in.

For the module project, you proved your interceptor works by implementing logging as an out-of-band service (J s.5).

### Three options for extending a framework (s.8)

| Option | Idea | Problem |
| --- | --- | --- |
| 1 | Framework developers build in every possible service | Infeasible: you cannot anticipate and integrate all services at design time; the framework also becomes bloated |
| 2 | Client developers add the extra services inside their own applications, using the framework's public API | The slide leaves this as "???". The answer: the public API hides the framework's internal events (e.g. the moment just before a request is marshalled), so the service cannot hook in where it needs to; every application re-implements the same service, so there is duplication and no reuse; and the service code is tangled with the application's functional code |
| 3 | Make the framework a **kernel** of core services that also supports **transparent extension** by integrating services from third parties | This is the Interceptor solution |

"Transparent" means the framework and existing applications do not change and do not need to know the new service exists.

### Context, problem and forces (s.9)

**Context:** developing frameworks that can be extended transparently.

**Problem** (the forces):

- A framework should allow additional services to be integrated **without restructuring the system architecture**.
- Integration should **not affect existing services or applications** that use the framework.
- Applications using a framework may need to **monitor and control** the framework's behaviour. Example: an application may use the **Reflection** pattern to monitor fault-tolerance strategies and the **Strategy** pattern to change them.

### Solution (s.12–13)

1. Out-of-band services **register with the framework through predefined interfaces**.
2. The framework **triggers** those services when certain events fire.
3. The framework's implementation is **opened** so out-of-band services can access and control certain aspects of its behaviour.

In detail:

- For a specified set of events that the framework processes, **define and expose an interceptor callback interface**. Applications derive **concrete interceptors** from it to implement out-of-band services that process those events (s.12).
- Provide a **dispatcher** that lets applications register their concrete interceptors with the framework (s.12).
- When an event occurs, the framework notifies the appropriate dispatcher, which invokes the callback of each registered concrete interceptor (s.13).
- The **Command** design pattern is the OO pattern for callbacks (s.13): each interceptor is effectively a command object the framework holds and executes later without knowing its class.
- Define **context objects** that let a concrete interceptor **introspect and control** certain aspects of the framework (s.13). Context objects provide methods to **access and modify** the framework's internal state. They can be passed to concrete interceptors when the framework dispatches them.

### Structure (s.14)

The POSA2 class diagram, as drawn on the slide:

```mermaid
classDiagram
  class Context {
    set_value()
    get_value()
    consume_service()
  }
  class ConcreteFramework {
    service()
    event()
    access_internals()
  }
  class Dispatcher {
    list of interceptors
    dispatch()
    register()
    remove()
    iterate_list()
  }
  class Application {
    do_work()
  }
  class ConcreteInterceptor {
    event1_callback()
    event2_callback()
  }
  class Interceptor {
    <<interface>>
    event1_callback()*
    event2_callback()*
  }
  ConcreteFramework ..> Context : creates
  ConcreteFramework *-- "*" Dispatcher
  Application *-- "*" ConcreteInterceptor
  Application --> Dispatcher : register and remove
  ConcreteInterceptor --> Context : uses
  Interceptor ..> Context
  Interceptor <|.. ConcreteInterceptor
  Dispatcher --> "1..*" Interceptor
```

How to read it, relationship by relationship:

- **ConcreteFramework composes `*` Dispatchers** (filled diamond on the framework). The framework owns its dispatchers; there can be one per interception group.
- **ConcreteFramework depends on Context** (dashed arrow): it creates context objects when events fire and implements the operations the context exposes (`access_internals()`).
- **Dispatcher associates with `1..*` Interceptor**: it keeps a list of registered interceptors, typed by the abstract interface, never by concrete class.
- **ConcreteInterceptor realises Interceptor** (dashed line, hollow triangle).
- **ConcreteInterceptor `<<uses>>` Context**: inside a callback it reads and changes framework state through the context.
- **Interceptor depends on Context**: the callback signatures take a context parameter.
- **Application composes `*` ConcreteInterceptors** and **`<<register>>` / `<<remove>>`s** them with the Dispatcher.

A simpler sketch for drawing by hand:

```text
              <<register>>/<<remove>>
 Application -------------------------------> Dispatcher <>---- ConcreteFramework
     |<>                                       | list      (1)   *   | service()
     | *                                       | 1..*                | event()
 ConcreteInterceptor - - - - -|> <<interface>> Interceptor           | access_internals()
     | event1_callback()             event1_callback()               |
     | event2_callback()             event2_callback()               | creates
     |                                                               v
     +------------------- <<uses>> ---------------------------> Context
                                                                set_value()
                                                                get_value()
                                                                consume_service()
```

### Participants as CRC cards (s.15–17)

Each participant is given as a Class-Responsibility-Collaborator card.

| Class | Responsibility | Collaborator |
| --- | --- | --- |
| **Concrete Framework** | Defines application services. Integrates dispatchers that let applications intercept events. Delegates events to its associated dispatchers. | Dispatcher |
| **Interceptor** | Defines an interface for out-of-band services. | (none) |
| **Concrete Interceptor** | Implements a specific out-of-band service. Uses the context object to control the concrete framework. | Context Object |
| **Dispatcher** | Lets applications register and remove concrete interceptors. Dispatches registered concrete interceptor callbacks when events occur. | Interceptor, Application |
| **Context Object** | Lets services obtain state information from the concrete framework. Lets services control certain behaviours of the concrete framework. | Concrete Framework |
| **Application** | Runs on top of the concrete framework. Instantiates concrete interceptors and registers them with dispatchers. | Dispatcher, Concrete Interceptor |

(s.15–17)

A CRC card drawn in the exam:

```text
+-----------------------------------------------+
| Class: Dispatcher                             |
+--------------------------------+--------------+
| Responsibility                 | Collaborator |
| - allow applications to        | Interceptor  |
|   register and remove concrete | Application  |
|   interceptors                 |              |
| - dispatch registered concrete |              |
|   interceptor callbacks when   |              |
|   events occur                 |              |
+--------------------------------+--------------+
```

### Dynamics (s.10–11)

The POSA2 sequence diagram (s.10), redrawn:

```mermaid
sequenceDiagram
  participant A as Application
  participant CI as ConcreteInterceptor
  participant CO as ContextObject
  participant D as Dispatcher
  participant F as ConcreteFramework
  F->>D: create
  A->>CI: create
  A->>D: attach(concreteInterceptor)
  D-->>A: return
  Note right of F: event() arrives from outside
  F->>CO: create
  F->>D: callback(contextObject)
  D->>D: iterate_list()
  loop each registered interceptor
    D->>CI: event_callback(contextObject)
    CI->>CO: get_value()
    CO->>F: access_internals()
    F-->>CO: value
    CO-->>CI: value
    CI->>CO: consume_service()
    CO->>F: access_internals()
    F-->>CO: done
    CO-->>CI: done
    CI-->>D: return
  end
  D-->>F: return, framework carries on
```

The steps in words, with the slide's design questions answered (s.11):

1. **The framework creates its dispatcher(s).** *One or many?* One dispatcher per interception group is typical (e.g. one for outgoing requests, one for incoming replies), so each has a small, focused interface. A single dispatcher is simpler but its interface grows with every event.
2. **The application creates concrete interceptors (the out-of-band services) and registers them with the dispatcher** (`attach()` / `register()`). *What is the interceptor interface?* One callback hook method per interception point, each taking a context object. *Who implements the interceptor?* The application developer (a third party), not the framework developer. The framework only defines the interface. The dispatcher also implements it (J s.27).
3. **An event occurs. The framework creates a context object**: a handle that lets the out-of-band service query and control the framework. *What is the context object's API?* Getters for the state relevant to that event and, for writer interception points, setters and service methods (J s.19–22).
4. **The framework calls back the dispatcher**, passing a reference to the context object. *How is the callback implemented?* With the Observer pattern: the dispatcher is registered with the framework and the framework calls its hook method (J s.28). Command is the underlying callback idea (s.13).
5. **The dispatcher calls back each registered concrete interceptor** in turn (`iterate_list()`), passing the context object.
6. **The concrete interceptor queries the framework and invokes framework services via the context object** (`get_value()`, `consume_service()`), which internally calls `access_internals()` on the framework.
7. Further callbacks follow for other interceptors; then control returns to the framework, which carries on with its normal processing.

The two "calls back" are the heart of the pattern: framework to dispatcher, dispatcher to interceptors. The framework never knows which concrete interceptors exist.

### How Interceptor relates to patterns you already know

| Pattern | Where it appears in Interceptor |
| --- | --- |
| Observer (D2) | Interceptor = observer, hook method = `update()`, dispatcher = subject with attach/detach (J s.24, s.28) |
| Command (G) | The callback mechanism: an object the framework holds and invokes without knowing its class (s.13) |
| Strategy (H) | The dispatcher's order of calling interceptors (FIFO, LIFO, priority) can be a strategy (J s.28); applications can swap framework strategies (s.9) |
| Singleton (H) | The dispatcher is often reached via `theInstance()` (J s.30); a preallocated singleton context (J s.28) |
| Proxy | The dispatcher acts like a dynamic proxy between framework and interceptors (J s.32) |
| Broker (D1) | The framework being extended in the running example |

### Consequences (s.18–20)

**Benefits** (s.18, repeated on s.20):

1. **Extensibility and flexibility.** Interceptors let an application evolve without breaking existing APIs and components. New services are new classes registered at run time.
2. **Separation of concerns.** Interceptors decouple the **"functional" path** (what the application is for, e.g. sending a request) from the **"meta" path** (services about the processing, e.g. logging it, timing it, securing it).
3. **Support for monitoring and control of frameworks.** For example, generic logging can unobtrusively track application behaviour.
4. **Layer symmetry.** Interceptors can perform a transformation on the client side whose **inverse** is performed on the server side. Example: a client interceptor encrypts or compresses the request parameters; the matching server interceptor decrypts or decompresses them.
5. **Reusability.** Interceptors can be reused for various general-purpose behaviours (the same logging interceptor in many applications).

**Liabilities** (s.19):

1. **Complex design issues.** Choosing the interceptor APIs and their semantics is non-trivial: which events to expose, what each context may read or change.
2. **Malicious or erroneous interceptors.** The framework calls third-party code in its own control flow. A buggy interceptor can corrupt framework state, block or crash the framework; a malicious one can read or alter sensitive data.
3. **Potential interception cascades.** If an interceptor's action triggers another intercepted event, which triggers another interceptor, and so on, interceptors can cause **infinite recursion**. Example: a logging interceptor that sends its log record through the same ORB triggers the outgoing-request interceptor again.

### Known uses (s.21)

- All middleware platforms.
- GlassFish (`javax.interceptor`).
- Apache Tomcat (cluster interceptors).
- Document Interceptor for SharePoint.
- Microsoft Internet Explorer, to register plug-ins for specific media types.

### The seven implementation steps (s.22)

Lecture J works through these in detail. Memorise the list in order:

1. Model the internal behaviour of the framework.
2. Identify and model interception points.
3. Specify the context objects.
4. Specify the interceptors.
5. Specify the dispatchers.
6. Implement the callback mechanisms in the concrete framework.
7. Implement the concrete interceptors.

A way to remember the order: **M**odel, **P**oints, **C**ontext, **I**nterceptor, **D**ispatcher, **C**allbacks, **C**oncrete ("My Points Can Interest Dull Coders Considerably"). You need the framework's behaviour before you can find points; you need the points before you can define what their context offers; you need contexts before you can write hook signatures; and so on.

### Check yourself

**Q1.** Describe the Interceptor architectural pattern: context, problem, solution. Name the six participants and give each one's responsibilities.

**Answer.** Context: developing frameworks that can be extended transparently. Problem: a framework must let new services be integrated without restructuring its architecture and without affecting existing services or applications, and applications may need to monitor and control the framework. Solution: for a set of framework events, define an interceptor callback interface; applications implement concrete interceptors (out-of-band services) and register them with dispatchers; when an event fires, the framework creates a context object and calls the dispatcher, which calls each registered interceptor; the interceptor uses the context object to read and change framework state. Participants: Concrete Framework (defines services, integrates dispatchers, delegates events to them); Interceptor (interface for out-of-band services); Concrete Interceptor (implements one service, uses the context to control the framework); Dispatcher (register/remove interceptors, dispatch callbacks on events); Context Object (lets services obtain framework state and control framework behaviour); Application (runs on the framework, creates and registers concrete interceptors).

**Q2.** Draw the structural (class) diagram of Interceptor.

**Answer.** Six classes. `ConcreteFramework` (`service()`, `event()`, `access_internals()`) composes `*` `Dispatcher`s and has a dependency to `Context` (it creates contexts). `Dispatcher` (list of interceptors; `dispatch()`, `register()`, `remove()`, `iterate_list()`) has an association to `1..*` `Interceptor`. `Interceptor` is an interface with abstract `event1_callback()`, `event2_callback()`, depending on `Context`. `ConcreteInterceptor` realises `Interceptor` and has a `<<uses>>` association to `Context` (`set_value()`, `get_value()`, `consume_service()`). `Application` (`do_work()`) composes `*` `ConcreteInterceptor`s and has `<<register>>`/`<<remove>>` associations to `Dispatcher`.

**Q3.** Give the benefits and liabilities of Interceptor, with an example of layer symmetry and of an interception cascade.

**Answer.** Benefits: extensibility and flexibility (evolve without breaking APIs); separation of the functional path from the meta path; monitoring and control of the framework (unobtrusive logging); layer symmetry; reusability of general-purpose interceptors. Liabilities: designing the interceptor APIs and their semantics is hard; malicious or erroneous interceptors run inside the framework; interception cascades can cause infinite recursion. Layer symmetry: a client-side interceptor encrypts parameters at PreMarshalOutRequest and the server-side interceptor decrypts them at PostMarshalInRequest. Cascade: a logging interceptor that sends each log entry as a remote call through the same ORB re-triggers the outgoing-request interception point, which logs again, without end.

## J · Interceptor part 2
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445786/View) · 37 slides

**Likely in the exam:** the seven implementation steps applied to the ORB with Java code for the context, interceptor interface, dispatcher and a concrete interceptor, plus the class and sequence diagrams; the Interceptor question is likely (M s.25).

### Step 1: model the internal behaviour of the framework (s.12)

Create a **composite state machine** that captures the aspects of the framework that are subject to interception (s.12). The example is the state machine of the client-side ORB:

```mermaid
stateDiagram-v2
  [*] --> Initialising
  Initialising --> Idle
  Idle --> [*] : shutdown()
  Idle --> Binding
  state Binding {
    [*] --> CreationOfProxy
    CreationOfProxy --> Connecting
    Connecting --> [*]
  }
  Binding --> Idle
  Binding --> BindError
  BindError --> Idle
  Idle --> SendingAndReceiving
  state SendingAndReceiving {
    [*] --> Marshalling
    Marshalling --> Transporting
    Transporting --> ReceivingResult
    ReceivingResult --> Demarshalling
    Demarshalling --> [*]
  }
  SendingAndReceiving --> Idle
  SendingAndReceiving --> TransportError
  TransportError --> Idle
```

Read it: the ORB initialises, then idles. To talk to a remote object it first **binds** (creates a proxy, then connects); a bind error returns it to idle. To make a call it enters **Sending and Receiving**: marshal the request, transport it, receive the result, demarshal it, back to idle. A transport error also returns to idle. `shutdown()` ends it.

Why a state machine: interception points are **transitions** of the framework. You cannot choose where to open the framework until you have modelled its behaviour.

### Step 2: identify and model interception points (s.13–18)

Four sub-steps, (a) to (d).

**(a) Identify the transitions that may be invisible to applications but should be interceptable** (s.13). Example: a client may want to intercept an outgoing request to add functionality such as logging, or to change parameters dynamically, such as Quality of Service arguments. These transitions are the **interception points**.

**(b) Partition the interception points into Reader and Writer sets** (s.14). A **reader** point only lets interceptors look at framework state. A **writer** point also lets them change it. Client side only:

| Interception point | Description | Set |
| --- | --- | --- |
| Binding | The client binds to a remote object. The framework creates a proxy and sets up communication. A monitoring service might intercept this to visualise load. | Reader |
| PreMarshalOutRequest | Interceptors might change the target object to support load balancing, validate preconditions, or encrypt parameters. | Reader + Writer |
| PostMarshalOutRequest | A client might start a timer to measure latency. | Reader |
| PreMarshalInReply | The reply has just arrived. A client may want to stop the latency timer. | Reader |
| PostMarshalInReply | Evaluate postconditions, decrypt, validate the result, etc. | Reader + Writer |

(s.14). Why the split matters: reader points need only getters in their context and are safe. Writer points open the framework and so carry the "erroneous interceptor" risk; you open as few as you need.

**(c) Integrate the interception points into the state machine by introducing intermediary states** (s.15). If a transition is subject to interception, put a new state between its source and sink, so the original transition becomes two transitions with the interception in the middle:

```mermaid
stateDiagram-v2
  direction LR
  [*] --> PreMarshalOutRequest : call arrives
  PreMarshalOutRequest --> Marshalling : interceptors done
  Marshalling --> PostMarshalOutRequest
  PostMarshalOutRequest --> Transporting : interceptors done
  Transporting --> [*]
```

Originally the call went straight into Marshalling, and Marshalling straight to Transporting; each intercepted transition now passes through an intermediary state where the dispatcher runs. This is an illustration of the rule, built on the s.12 machine; the slides state the rule without drawing the result.

**(d) Partition the points into disjoint interception groups**, by analysing the state machine for points in the same area (s.15). The broker picture shows four groups, two per side (s.16–17):

```text
          CLIENT SIDE                                SERVER SIDE
 Client code -> Stub -> ORB  ===== request =====>  ORB -> Skeleton -> (Remote) method
               OutRequest group                     InRequest group
               PreMarshalOutRequest                 PreMarshalInRequest
               PostMarshalOutRequest                PostMarshalInRequest   (s.16)

 Client code <- Stub <- ORB  <===== reply ======  ORB <- Skeleton <- (Remote) method
               InReply group                        OutReply group
               PreMarshalInReply                    PreMarshalOutReply
               PostMarshalInReply                   PostMarshalOutReply    (s.17)
```

The disjoint groups (s.18):

- **OutRequest** group: PreMarshalOutRequest, PostMarshalOutRequest.
- **InReply** group: PreMarshalInReply, PostMarshalInReply.
- **InRequest** and **OutReply** groups are on the server side.

Each group will get **one interceptor interface** (step 4) and usually **one dispatcher** (step 5).

### Step 3: specify the context objects (s.19–23)

**3.1 Determine the context object semantics** (s.19).

- For a point in the **reader** set, decide what information the context should provide.
- For **writers**, decide how to open the framework, for example methods that can modify a parameter.
- Balance **"open extensibility"** against **"error-prone interception code"** that introduces vulnerabilities. The more you open, the more an interceptor can break.

Example: what interceptors of outgoing requests need (s.20):

- read and change the **target object**, to support load balancing;
- read and modify **parameters**, to support encryption, validation, or reflective change of behaviour;
- **add new data** to the request, such as **security tokens** or **transaction contexts**, as out-of-band information;
- integrate **custom marshalling and unmarshalling** components.

**3.2 Determine the number of context objects** (s.19).

| Choice | Pro | Con |
| --- | --- | --- |
| Multiple interfaces (different context types for different points) | Fine-grained control: each point exposes exactly what it should | More work for client developers: more types to learn |
| Single interface | One type to learn | May become a **bloated** context interface that is hard to understand |

For the OutRequest group the activities split by point, so **two context types** are introduced (s.21): `UnmarshaledRequest` (for PreMarshalOutRequest: the request still has its typed fields) and `MarshaledRequest` (for PostMarshalOutRequest: the request is now a byte stream).

The slide's context interface (s.22), with its typos fixed (the slide has `long setPort(...)` and a second `getMethod(String)` that should be a setter):

```java
public interface UnmarshaledRequest {
    String getHost();
    void setHost(String host);            // writer: redirect for load balancing
    long getPort();
    void setPort(long newPort);
    String getObjName();
    void setObjName(String newName);
    String getMethod();
    void setMethod(String name);
    void addInfo(Object info);            // out-of-band data: security token, tx context
    // ...
}
```

The slides do not list `MarshaledRequest`'s methods. A reasonable version for the exam, consistent with the reader set (PostMarshalOutRequest is a reader point):

```java
public interface MarshaledRequest {
    String getHost();
    long getPort();
    String getMethod();
    byte[] getBytes();                    // the marshalled request, read only
}
```

**3.3 Determine how to pass context objects** (s.23).

| Strategy | How | Cost |
| --- | --- | --- |
| Per registration | The context object is passed **once** to the concrete interceptor when it registers; the interceptor keeps it | Cheap; the context must then stay valid and reflect the current event |
| Per event | A context object is passed on **every** callback | Higher overhead from repeated creation and deletion of context objects |

Which you choose is usually determined by the number of context interfaces (s.23): with many specific context types, per-event passing is natural (each event has its own context type); with one general context, per-registration works.

### Step 4: specify the interceptors (s.24)

- An interceptor defines a **generic interface** that the concrete framework uses, via dispatchers, to invoke concrete interceptors when interception points are triggered.
- **One interceptor is defined for each interception group.**
- **One designated callback hook method** (a signature) is specified for **each interception point** in the group.
- The interceptor corresponds to the **observer** participant of the **Observer** pattern. The hook method plays the role of `update()`.

Interface for the OutRequest group (s.24):

```java
public interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);   // PreMarshalOutRequest
    void onPostMarshalRequest(MarshaledRequest context);    // PostMarshalOutRequest
}
```

The slide spells the second hook `onPostMarshaledRequest` on s.24 and `onPostMarshalRequest` on s.30. Use one name consistently; these notes use `onPostMarshalRequest`.

The matching interface for the InReply group, built the same way (not on the slides):

```java
public interface ClientReplyInterceptor {
    void onPreMarshalReply(MarshaledReply context);      // PreMarshalInReply: reader
    void onPostMarshalReply(UnmarshaledReply context);   // PostMarshalInReply: reader + writer
}
```

Observer mapping, side by side:

| Observer (lecture D2) | Interceptor |
| --- | --- |
| Subject | Dispatcher (and the framework behind it) |
| `attach(o)` / `detach(o)` | `register(i)` / `remove(i)` |
| `notify()` | dispatch method called by the framework |
| Observer | Interceptor |
| `update()` | the hook, e.g. `onPreMarshalRequest(context)` |
| state pulled with `getState()` | state pulled and changed through the context object |

### Step 5: specify the dispatchers (s.25–27)

**5.1 Specify the interceptor registration interface** (s.25).

- To implement different callback policies, applications can pass a **priority token** when registering concrete interceptors. It determines the **invocation order** when several interceptors are registered with the same dispatcher.
- A **helper class** can automate the registration process.

The slide's dispatcher (s.26), fixed (`synchonized` is misspelt on the slide; generics added):

```java
public class ClientRequestDispatcher {
    Vector<ClientRequestInterceptor> interceptors_ = new Vector<>();

    public synchronized void registerClientRequestInterceptor(ClientRequestInterceptor i) {
        interceptors_.addElement(i);
    }

    public synchronized void removeClientRequestInterceptor(ClientRequestInterceptor i) {
        interceptors_.removeElement(i);
    }
}
```

`synchronized` matters: the application may register interceptors from one thread while the ORB dispatches on another.

**5.2 Specify the dispatcher callback interface** (s.27).

- When an interception event occurs, the framework calls back to the dispatcher.
- The dispatcher then calls the designated hook method of each registered concrete interceptor.
- A dispatcher often offers the framework **the same interface** that its interceptors offer to the dispatcher:

```java
public class ClientRequestDispatcher implements ClientRequestInterceptor {
    // ...
}
```

Benefits (s.27):

- **Streamlines performance through delegation**: the framework calls `dispatcher.onPreMarshalRequest(context)`, and the dispatcher just forwards to each interceptor. The framework treats the dispatcher as if it were one interceptor (this is also the Composite idea: a group behind the same interface).
- **Localises the modifications** needed when the dispatcher interface changes. Example: adding a new interception point means adding one method to the interceptor interface; the compiler then shows every place (dispatcher and concrete interceptors) that must implement it.

### Step 6: implement the callback mechanisms in the concrete framework (s.28–29)

- Use the **Observer** pattern: dispatchers register with the concrete framework; when an interception event occurs, the framework calls back the designated method in the dispatcher (s.28).
- The context can be **passed as a parameter**, or the framework can use a **preallocated singleton** context (s.28).
- The dispatcher can use **Strategy** to let applications choose different callback strategies: **FIFO, LIFO, priority, Chain of Responsibility** (s.28). With Chain of Responsibility each interceptor decides whether to pass the event on to the next.

The slide's dispatch method (s.29), fixed. On the slide the local variable `interceptors` shadows the field and clones itself; it should clone the field `interceptors_`:

```java
public class ClientRequestDispatcher {
    // ...
    public void dispatchClientRequestInterceptorPreMarshal(UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> interceptors;
        synchronized (this) {
            interceptors = (Vector<ClientRequestInterceptor>) interceptors_.clone();
        }
        for (int i = 0; i < interceptors.size(); i++) {
            ClientRequestInterceptor ic = interceptors.elementAt(i);
            ic.onPreMarshalRequest(context);
        }
    }
    // ...
}
```

Why copy the list inside `synchronized` and iterate outside it:

- **Consistency:** the iteration works on a stable snapshot. If an interceptor registers or removes an interceptor during its callback, the loop is not disturbed (no `ConcurrentModificationException`, no skipped element).
- **No deadlock and less blocking:** the lock is held only for the copy. Interceptors run third-party code that may take long or call back into the dispatcher; holding the lock during callbacks could block registrations or deadlock.

### Step 7: implement the concrete interceptors (s.30)

The application developer writes the concrete interceptor and registers it. The slide uses an anonymous inner class and reaches the dispatcher as a **Singleton** with `theInstance()`. Fixed (`main` must be `public static void main(String[] args)`, `getObj()` should be `getObjName()`, `UnMarshaledRequest` should be `UnmarshaledRequest`):

```java
public class Client {
    public static void main(String[] args) {
        ClientRequestInterceptor myInterceptor = new ClientRequestInterceptor() {
            public void onPreMarshalRequest(UnmarshaledRequest context) {
                System.out.println(context.getObjName() + " called");
                // ...
            }
            public void onPostMarshalRequest(MarshaledRequest context) {
                // ...
            }
        };
        ClientRequestDispatcher.theInstance().registerClientRequestInterceptor(myInterceptor);
        // do work: remote calls now pass through myInterceptor
    }
}
```

### The full worked ORB example in Java

All seven steps assembled into one program you could write in an exam. It is a toy client-side ORB with one interception group (OutRequest), a priority token, a writer interceptor (load balancer), a reader interceptor (logging) and a reader pair for latency timing. Network transport is faked by a print.

```java
import java.util.ArrayList;
import java.util.List;

// Step 3: context objects (one per interception point; passed per event)
public interface UnmarshaledRequest {
    String getHost();       void setHost(String host);
    long getPort();         void setPort(long port);
    String getObjName();    void setObjName(String name);
    String getMethod();     void setMethod(String name);
    void addInfo(Object info);
}

public interface MarshaledRequest {
    String getHost();
    String getMethod();
    byte[] getBytes();
}

// Step 4: one interceptor per group, one hook per point
public interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

// Step 5: dispatcher with registration (priority token) and same interface as interceptors
public class ClientRequestDispatcher implements ClientRequestInterceptor {
    private static final ClientRequestDispatcher instance = new ClientRequestDispatcher();
    private final List<Registration> registrations = new ArrayList<>();

    private record Registration(ClientRequestInterceptor interceptor, int priority) { }

    private ClientRequestDispatcher() { }
    public static ClientRequestDispatcher theInstance() { return instance; }   // Singleton

    public synchronized void register(ClientRequestInterceptor interceptor, int priority) {
        registrations.add(new Registration(interceptor, priority));
        registrations.sort((a, b) -> b.priority() - a.priority());   // higher priority first
    }
    public synchronized void remove(ClientRequestInterceptor interceptor) {
        registrations.removeIf(r -> r.interceptor() == interceptor);
    }

    private synchronized List<Registration> snapshot() { return new ArrayList<>(registrations); }

    // Step 6: framework calls these; dispatcher calls back each interceptor
    public void onPreMarshalRequest(UnmarshaledRequest context) {
        for (Registration r : snapshot()) r.interceptor().onPreMarshalRequest(context);
    }
    public void onPostMarshalRequest(MarshaledRequest context) {
        for (Registration r : snapshot()) r.interceptor().onPostMarshalRequest(context);
    }
}

// Concrete framework: the client-side ORB
public class ClientOrb {
    private final ClientRequestInterceptor dispatcher = ClientRequestDispatcher.theInstance();

    public String invoke(String host, long port, String objName, String method) {
        Request request = new Request(host, port, objName, method);
        dispatcher.onPreMarshalRequest(request);           // PreMarshalOutRequest (R+W)
        request.bytes = marshal(request);                  // in-band work
        dispatcher.onPostMarshalRequest(request);          // PostMarshalOutRequest (R)
        System.out.println("ORB sends " + request.bytes.length + " bytes to "
            + request.host + ":" + request.port);
        return "ok";
    }

    private byte[] marshal(Request request) {
        String wire = request.objName + "." + request.method + "@" + request.host
            + " info=" + request.info;
        return wire.getBytes();
    }

    // The ORB's internal request implements both context interfaces
    private static class Request implements UnmarshaledRequest, MarshaledRequest {
        String host; long port; String objName; String method;
        final List<Object> info = new ArrayList<>();
        byte[] bytes;
        Request(String host, long port, String objName, String method) {
            this.host = host; this.port = port; this.objName = objName; this.method = method;
        }
        public String getHost() { return host; }        public void setHost(String host) { this.host = host; }
        public long getPort() { return port; }          public void setPort(long port) { this.port = port; }
        public String getObjName() { return objName; }  public void setObjName(String name) { objName = name; }
        public String getMethod() { return method; }    public void setMethod(String name) { method = name; }
        public void addInfo(Object item) { info.add(item); }
        public byte[] getBytes() { return bytes; }
    }
}

// Step 7: concrete interceptors written by the application developer
public class LoadBalancingInterceptor implements ClientRequestInterceptor {
    private final String[] replicas = { "server-a", "server-b" };
    private int next = 0;
    public void onPreMarshalRequest(UnmarshaledRequest context) {    // writer
        context.setHost(replicas[next]);
        next = (next + 1) % replicas.length;
    }
    public void onPostMarshalRequest(MarshaledRequest context) { }
}

public class SecurityTokenInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest context) {    // writer: out-of-band data
        context.addInfo("token=abc123");
    }
    public void onPostMarshalRequest(MarshaledRequest context) { }
}

public class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest context) {    // reader
        System.out.println("LOG " + context.getObjName() + "." + context.getMethod()
            + " -> " + context.getHost());
    }
    public void onPostMarshalRequest(MarshaledRequest context) {     // reader: start timer here
        System.out.println("LOG marshalled " + context.getBytes().length + " bytes");
    }
}

// Application
public class Application {
    public static void main(String[] args) {
        ClientRequestDispatcher dispatcher = ClientRequestDispatcher.theInstance();
        dispatcher.register(new LoadBalancingInterceptor(), 3);   // runs first
        dispatcher.register(new SecurityTokenInterceptor(), 2);
        dispatcher.register(new LoggingInterceptor(), 1);         // sees the final host

        ClientOrb orb = new ClientOrb();
        orb.invoke("server", 9000, "Account", "debit");
        orb.invoke("server", 9000, "Account", "credit");
    }
}
```

Trace of the first call:

| Step | Who | What happens |
| --- | --- | --- |
| 1 | `ClientOrb.invoke` | creates `Request(host=server, objName=Account, method=debit)` |
| 2 | ORB to dispatcher | `onPreMarshalRequest(request)` |
| 3 | dispatcher | iterates snapshot in priority order 3, 2, 1 |
| 4 | LoadBalancing | `setHost("server-a")` |
| 5 | SecurityToken | `addInfo("token=abc123")` |
| 6 | Logging | prints `LOG Account.debit -> server-a` |
| 7 | ORB | marshals to bytes `Account.debit@server-a info=[token=abc123]` |
| 8 | ORB to dispatcher | `onPostMarshalRequest(request)`; Logging prints `LOG marshalled N bytes` |
| 9 | ORB | prints `ORB sends N bytes to server-a:9000` |

The second call goes to `server-b`. The ORB's code never changed to get load balancing, security tokens or logging. Removing any interceptor (`dispatcher.remove(...)`) removes that service at run time.

### Class diagram of the worked example

```mermaid
classDiagram
  class ClientRequestInterceptor {
    <<interface>>
    onPreMarshalRequest(UnmarshaledRequest)
    onPostMarshalRequest(MarshaledRequest)
  }
  class ClientRequestDispatcher {
    -registrations
    +theInstance()$ ClientRequestDispatcher
    +register(ClientRequestInterceptor, int)
    +remove(ClientRequestInterceptor)
    +onPreMarshalRequest(UnmarshaledRequest)
    +onPostMarshalRequest(MarshaledRequest)
  }
  class UnmarshaledRequest {
    <<interface>>
    getHost()
    setHost(String)
    getMethod()
    addInfo(Object)
  }
  class MarshaledRequest {
    <<interface>>
    getHost()
    getBytes()
  }
  class ClientOrb {
    +invoke(host, port, objName, method)
  }
  class Request
  class Application {
    +main()
  }
  ClientRequestInterceptor <|.. ClientRequestDispatcher
  ClientRequestInterceptor <|.. LoadBalancingInterceptor
  ClientRequestInterceptor <|.. SecurityTokenInterceptor
  ClientRequestInterceptor <|.. LoggingInterceptor
  ClientRequestDispatcher o-- "0..*" ClientRequestInterceptor : registrations
  ClientOrb --> ClientRequestDispatcher : calls back
  ClientOrb ..> Request : creates per event
  UnmarshaledRequest <|.. Request
  MarshaledRequest <|.. Request
  ClientRequestInterceptor ..> UnmarshaledRequest
  ClientRequestInterceptor ..> MarshaledRequest
  Application ..> LoggingInterceptor : creates
  Application ..> ClientRequestDispatcher : registers
```

Mapping to the generic participants: `ClientOrb` = Concrete Framework; `ClientRequestInterceptor` = Interceptor; `LoggingInterceptor` and friends = Concrete Interceptors; `ClientRequestDispatcher` = Dispatcher; `UnmarshaledRequest`/`MarshaledRequest` (implemented by `Request`) = Context Objects; `Application` = Application.

### Sequence diagram of the worked example

```mermaid
sequenceDiagram
  participant App as Application
  participant LB as LoadBalancingInterceptor
  participant Log as LoggingInterceptor
  participant D as ClientRequestDispatcher
  participant O as ClientOrb
  participant R as Request context
  App->>LB: new
  App->>D: register(lb, 3)
  App->>Log: new
  App->>D: register(log, 1)
  App->>O: invoke(server, 9000, Account, debit)
  O->>R: new Request(...)
  O->>D: onPreMarshalRequest(request)
  D->>D: snapshot() in priority order
  D->>LB: onPreMarshalRequest(request)
  LB->>R: setHost(server-a)
  D->>Log: onPreMarshalRequest(request)
  Log->>R: getObjName(), getMethod(), getHost()
  D-->>O: return
  O->>O: marshal(request)
  O->>D: onPostMarshalRequest(request)
  D->>LB: onPostMarshalRequest(request)
  D->>Log: onPostMarshalRequest(request)
  Log->>R: getBytes()
  D-->>O: return
  O-->>App: ok
```

### The full request path with all four groups

Client and server each run their own interceptors. This is where **layer symmetry** shows: what the client does at PreMarshalOutRequest, the server undoes at PostMarshalInRequest.

```mermaid
sequenceDiagram
  participant C as Client
  participant CO as Client ORB
  participant CI as Client interceptors
  participant SO as Server ORB
  participant SI as Server interceptors
  participant S as Servant
  C->>CO: account.debit(100)
  CO->>CI: PreMarshalOutRequest (encrypt args)
  CO->>CO: marshal
  CO->>CI: PostMarshalOutRequest (start timer)
  CO->>SO: request bytes
  SO->>SI: PreMarshalInRequest
  SO->>SO: unmarshal
  SO->>SI: PostMarshalInRequest (decrypt args)
  SO->>S: debit(100)
  S-->>SO: result
  SO->>SI: PreMarshalOutReply
  SO->>SO: marshal reply
  SO->>SI: PostMarshalOutReply
  SO-->>CO: reply bytes
  CO->>CI: PreMarshalInReply (stop timer)
  CO->>CO: unmarshal reply
  CO->>CI: PostMarshalInReply (check postconditions)
  CO-->>C: result
```

### Interceptor and other patterns (s.32–34)

**The dispatcher as dynamic proxy / Abstract Client** (s.32):

- The dispatcher appears to play the role of a **dynamic proxy**: it adds another level of indirection that decouples callers from callees linked through callbacks.
- This indirection is the **Abstract Client** pattern, which supports callbacks: the caller holds a reference typed by an abstract interface, and any object implementing that interface can be called back.
- GoF patterns that use Abstract Client: **Bridge, Chain of Responsibility, Observer, Strategy**. So do the **Reactor** pattern [Schmidt], the **Completion Callback** pattern [Lea] and the **Conduits+** framework [Huni].
- It is central to OO programming and the easiest callback pattern to apply. Java's `interface` is the facility for writing Abstract Client interfaces. In C the equivalent is pointers to functions.
- Further reading: Paul Jakubik (1997), *Callback Implementations in C++*.
- Abstract Client is generalised further by the **Adapter** pattern (lecture K).

The same Abstract Client idea appears in lecture L: `DocumentProcessor` uses the `ISaver` interface instead of the concrete savers (L s.38).

**Meta-programming** (s.33):

- Interception is commonly used to handle **security and transactions** transparently.
- It also enables performance strategies: **just-in-time activation, object pooling, load balancing, caching**.
- Interceptors are a **"meta-programming mechanism"**, along with **smart proxies, pluggable protocols, gateways/bridges** and **interface repositories**. Meta-programming means programs that observe or change the behaviour of other programs (here, of the framework) at run time.
- These provide building blocks to handle extensions, often **unanticipated** ones.

**Variants** (s.34):

- **Interceptor Proxy** (also called **Delegator**). Often used on the **server side** of a distributed system to intercept remote operations: a proxy stands in front of the servant, runs interceptors, then forwards the call.
- Interceptor supports service extensions to frameworks and is used with **Acceptor-Connector, Component Configurator, Active Object, Monitor Object, Wrapper Facade** and other patterns (Schmidt et al., POSA2).

### How to answer an Interceptor exam question

A full-marks answer to "describe and apply Interceptor to X" usually has:

1. Context and problem in two sentences (transparent extension, out-of-band services, no restructuring).
2. The class diagram with six participants and the right relationships.
3. The sequence diagram: create dispatcher, create and register interceptor, event, create context, framework to dispatcher callback, dispatcher to interceptor callback, interceptor to context to framework.
4. The seven steps applied to X: name X's states (step 1), list its interception points with reader/writer (step 2), name the contexts and their methods (step 3).
5. Java: the interceptor interface, the context interface, the dispatcher (register, remove, dispatch over a copied list), one concrete interceptor, and the application registering it.
6. Two or three benefits and liabilities, each with a one-line example.

### Check yourself

**Q1.** List the seven steps to implement Interceptor and apply steps 1 and 2 to the client side of an ORB.

**Answer.** (1) Model the framework's internal behaviour; (2) identify and model interception points; (3) specify context objects; (4) specify interceptors; (5) specify dispatchers; (6) implement the callback mechanisms in the framework; (7) implement concrete interceptors. Step 1: a composite state machine: Initialising, Idle, Binding (Creation of Proxy, Connecting), Bind Error, Sending and Receiving (Marshalling, Transporting, Receiving Result, Demarshalling), Transport Error, shutdown. Step 2: (a) find transitions to intercept: Binding, PreMarshalOutRequest, PostMarshalOutRequest, PreMarshalInReply, PostMarshalInReply; (b) readers: Binding (visualise load), PostMarshalOutRequest (start latency timer), PreMarshalInReply (stop timer); reader+writers: PreMarshalOutRequest (load balancing, preconditions, encryption) and PostMarshalInReply (postconditions, decryption, validation); (c) add intermediary states for each intercepted transition; (d) group them: OutRequest (Pre/PostMarshalOutRequest) and InReply (Pre/PostMarshalInReply); InRequest and OutReply on the server.

**Q2.** Write the Java interceptor interface for the OutRequest group, the dispatcher with registration and a thread-safe dispatch method, and a concrete logging interceptor registered by the application.

**Answer.** `public interface ClientRequestInterceptor { void onPreMarshalRequest(UnmarshaledRequest context); void onPostMarshalRequest(MarshaledRequest context); }`. Dispatcher: `public class ClientRequestDispatcher implements ClientRequestInterceptor { private static final ClientRequestDispatcher instance = new ClientRequestDispatcher(); private final Vector<ClientRequestInterceptor> interceptors = new Vector<>(); public static ClientRequestDispatcher theInstance() { return instance; } public synchronized void register(ClientRequestInterceptor i) { interceptors.add(i); } public synchronized void remove(ClientRequestInterceptor i) { interceptors.remove(i); } public void onPreMarshalRequest(UnmarshaledRequest context) { Vector<ClientRequestInterceptor> copy; synchronized (this) { copy = new Vector<>(interceptors); } for (ClientRequestInterceptor i : copy) i.onPreMarshalRequest(context); } }` plus the same for `onPostMarshalRequest`. Concrete: `class LoggingInterceptor implements ClientRequestInterceptor { public void onPreMarshalRequest(UnmarshaledRequest c) { System.out.println(c.getObjName() + "." + c.getMethod() + " called"); } public void onPostMarshalRequest(MarshaledRequest c) { } }`. Application: `ClientRequestDispatcher.theInstance().register(new LoggingInterceptor());` then make remote calls. The copy is made under the lock so registration during a callback cannot corrupt the iteration, and callbacks run outside the lock to avoid blocking and deadlock.

**Q3.** Explain how the Observer, Strategy and Singleton patterns are used inside Interceptor, and why the dispatcher implements the interceptor interface.

**Answer.** Observer: interceptors are observers, registration is attach, the hook method is `update()`, and dispatchers themselves register with the framework so it can call them back (s.24, s.28). Strategy: the dispatcher's invocation order (FIFO, LIFO, priority, chain of responsibility) is a pluggable strategy (s.28). Singleton: applications reach the dispatcher through `theInstance()`, and a preallocated singleton context can be used instead of passing one per event (s.28, s.30). The dispatcher implements the interceptor interface so the framework can call it exactly as if it were a single interceptor; it delegates to the registered ones, which streamlines the call path and localises changes when the interface changes, e.g. when an interception point is added (s.27).

## K · Adapter
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445572/View) · 51 slides

**Likely in the exam:** class versus object adapter with diagrams, code and consequences, the five roles, and pluggable and two-way adapters; Adapter is on the module summary pattern list (M s.27).

### The problem and the five roles (s.4, s.8)

A class has the **functionality required but not the interface expected** (s.4). Editing it risks breaking its other clients, and for a third-party library you have no source. Adapter wraps it so it looks like the expected interface (a travel plug adapter: same electricity, different shape). Example: clients use `Shape.getArea()`; `Square` and `Triangle` implement it; an existing `Circle` has `getRadius()` but does not implement `Shape`.

| Role | Meaning | Example |
| --- | --- | --- |
| ITarget | the interface the client wants | `Shape` |
| Adaptee | the existing implementation to adapt | `Circle` |
| Adapter | implements ITarget in terms of the Adaptee | `CircleShape` |
| Request | the signature the client calls | `getArea()` |
| SpecificRequest | the adaptee method actually invoked | `getRadius()` |

### Class adapter and object adapter (s.5–12)

- **Class adapter** (inheritance, class scope): `CircleShape extends Circle implements Shape`; `getArea()` calls its own inherited `getRadius()`.
- **Object adapter** (delegation, object scope): `CircleShape2 implements Shape` and holds a `Circle`; `getArea()` forwards to `circle.getRadius()`.

```mermaid
classDiagram
  class Shape {
    <<interface>>
    getArea()
  }
  class Circle {
    getRadius()
  }
  class CircleShape {
    getArea()
  }
  class CircleShape2 {
    -circle
    getArea()
  }
  Shape <|.. Square
  Shape <|.. CircleShape
  Circle <|-- CircleShape
  Shape <|.. CircleShape2
  CircleShape2 --> Circle : circle
```

```java
public interface Shape { float getArea(); }                     // ITarget

public class Circle {                                           // Adaptee
    private final float radius;
    public Circle(float r) { radius = r; }
    public float getRadius() { return radius; }
}

public class CircleShape extends Circle implements Shape {     // class adapter
    public CircleShape(float radius) { super(radius); }
    public float getArea() { return getRadius() * getRadius() * 3.14f; }
}

public class CircleShape2 implements Shape {                    // object adapter
    private final Circle circle;                                // pass in any Circle or subclass
    public CircleShape2(Circle circle) { this.circle = circle; }
    public float getArea() { return circle.getRadius() * circle.getRadius() * 3.14f; }
}

public class Driver {                                           // client
    public static void main(String[] args) {
        Shape a = new CircleShape(10);
        Shape b = new CircleShape2(new Circle(2));
        System.out.println(a.getArea());   // 314.0
        System.out.println(b.getArea());   // 12.56
    }
}
```

The slide's own `CircleShape2` stores a copy of `radius` and computes from that; the commented-out line that calls `_circle.getRadius()` is the real object adapter.

### Consequences and issues (s.13–14)

| Class adapter | Object adapter |
| --- | --- |
| commits to one concrete adaptee class, so it **does not work with the adaptee's subclasses** | one adapter works with the adaptee **and all its subclasses** |
| **can override** adaptee behaviour (it is a subclass) | **harder to override** adaptee behaviour: subclass the adaptee and refer to that |
| introduces **only one object**, no extra indirection | functionality added in the adapter applies to **all adaptees at once** |

Issues (s.14): how much adaptation (a rename up to a completely different operation set); where a new operation such as `getPerimeter()` goes (the adapter can compute 2 × pi × r without touching `Circle`); pluggable adapters; two-way adapters.

### Pluggable adapters (s.17–40)

A class is more reusable when other classes make **minimal assumptions** about it. A pluggable adapter has interface adaptation built in. GoF example: a `TreeDisplay` widget should display any hierarchy (a directory browser's `getSubdirectory()`, an inheritance browser's `getSubclass()`, a Composite's `getComponent()`) without forcing them all to extend `Tree`.

1. **Define a narrow interface**: the smallest set of operations needed. For `TreeDisplay`: `GetChildren(Node)` and `CreateGraphicNode(Node)`.
2. Then either **abstract operations**: `TreeDisplay` declares the two as abstract and `DirectoryTreeDisplay` implements them over `FileSystemEntity` (`TreeDisplay` is client and target, `DirectoryTreeDisplay` the adapter); or **delegate objects**: `TreeDisplay` holds a `TreeAccessorDelegate` and forwards `GetChildren(this, n)` and `CreateGraphicNode(this, n)` to it. Swapping the delegate swaps the adaptation at run time (Strategy-like). `BuildTree(n)` gets the children, adds a graphic node per child and recurses.

**C# delegates** (s.26–32), used in Bishop's version: a delegate is a reference type defining a **method signature**; any method with that signature can be bound and invoked through it (an interface defines the layout of a class, a delegate the layout of a method). Four steps: declare (`public delegate void Sort(ref int a, ref int b);`), implement (`Ascending`), instantiate (`Sort up = new Sort(Ascending);`), invoke (`up(ref x, ref y)` or `MySort.DoSort(up, ref x, ref y)`). Java's nearest equivalent is a functional interface with a lambda.

**Bishop's pluggable adapter** (s.34–40): the client always calls `adapter.RequestDelegate(int)`, a `Func<int, string>`. The adapter has one **parameterised constructor per type it adapts**: `Adapter(IAdaptee)` binds the delegate to a lambda that calls `Precision(i, 3)`; `Adapter(ITarget t)` binds it to `t.Estimate`; `Adapter(Func<int, string> r)` accepts any matching method. The method name the client calls and the target signature can differ; small interfaces are what make it pluggable.

### Two-way adapters (s.42–48)

An adapted object no longer conforms to the **Adaptee** interface, so it cannot be used where an adaptee is expected. A **two-way adapter** conforms to both. GoF example: `ConstraintStateVariable` inherits from QOCA's `ConstraintVariable` and Unidraw's `StateVariable`, so each toolkit can use it. In C# or Java, implement both interfaces and forward:

```java
class TwoWayAdapter implements ITarget, IAdaptee {
    private final ITarget target;
    private final IAdaptee adaptee;
    TwoWayAdapter(ITarget target, IAdaptee adaptee) { this.target = target; this.adaptee = adaptee; }
    public String estimate(int i) { return target.estimate(i); }
    public double precision(double a, double b) { return adaptee.precision(a, b); }
}
// ITarget t = two; IAdaptee a = two;   the same object serves both kinds of client
```

### Check yourself

**Q1.** Distinguish class and object adapters with diagrams and code, and give the consequences of each.

**Answer.** Class adapter: `CircleShape extends Circle implements Shape`, `getArea()` returns `getRadius() * getRadius() * 3.14f`; diagram shows `CircleShape` inheriting `Circle` and realising `Shape`. Object adapter: `CircleShape2 implements Shape` and holds a `Circle`, `getArea()` returns `circle.getRadius() * circle.getRadius() * 3.14f`; diagram shows realisation of `Shape` and an association to `Circle`. Class adapter: tied to one adaptee class so it cannot adapt subclasses, can override adaptee behaviour, adds only one object. Object adapter: works with the adaptee and all its subclasses and adds behaviour to all at once, but overriding adaptee behaviour needs an adaptee subclass.

**Q2.** Name the five Adapter roles and map them to an example. Where does Adapter sit in the GoF classification?

**Answer.** ITarget, the interface the client wants (`Shape`); Adaptee, the existing class (`Circle`); Adapter, implementing ITarget using the Adaptee (`CircleShape`); Request, what the client calls (`getArea()`); SpecificRequest, the adaptee method invoked (`getRadius()`). Adapter is structural and the only GoF pattern with both class scope (class adapter, inheritance) and object scope (object adapter, delegation).

**Q3.** What are pluggable and two-way adapters? Illustrate each.

**Answer.** Pluggable: a class with adaptation built in so different adaptees can be plugged in. Define a narrow interface (for `TreeDisplay`: `GetChildren(Node)`, `CreateGraphicNode(Node)`), then implement it either through abstract operations in a subclass (`DirectoryTreeDisplay` over `FileSystemEntity`) or through a delegate object that `TreeDisplay` forwards to and can swap at run time. Bishop's C# version binds a `Func<int, string>` delegate in one constructor per adapted type. Two-way: an adapter that implements both the target and the adaptee interfaces, so it can be used by clients of either, e.g. `ConstraintStateVariable` extending both `ConstraintVariable` (QOCA) and `StateVariable` (Unidraw), or `TwoWayAdapter implements ITarget, IAdaptee` forwarding `estimate` and `precision`.

## L · SOLID and Martin metrics
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1448964/View) · 57 slides

**Likely in the exam:** SOLID and DIP with a diagram and benefits (23/24 Q1c), OCP with the shapes switch, LSP with Square/Rectangle, and the Martin metrics I, A and D calculated on a package graph with ADP, SDP and SAP (M s.27 "main sequence").

### Dependency management and SOLID

As interdependencies increase, reusability and maintainability decrease; OO is largely a toolkit for **dependency management** (s.4). Martin's design smells (s.5): **rigidity** (one change cascades), **fragility** (breaks in unrelated places), **immobility** (cannot be reused apart from its dependencies), **viscosity** (the hack is easier than the right change), **needless complexity**, **opacity** (plus needless repetition).

| Letter | Principle | One line |
| --- | --- | --- |
| S | Single Responsibility | a class has one, and only one, reason to change (one stakeholder group) |
| O | Open/Closed | add functionality by adding code, not editing old code |
| L | Liskov Substitution | derived classes usable through the base interface without the client knowing |
| I | Interface Segregation | many client-specific interfaces beat one general-purpose one |
| D | Dependency Inversion | details depend on abstractions; abstractions do not depend on details |

SRP example: `Employee` with `calculatePay()` (accounting), `reportHours()` (HR) and `save()` (DBAs) has three reasons to change; split it.

### OCP: Open/Closed Principle

(s.9–16, Meyer) Modules are open for extension, closed for modification; **abstraction is the key**: an abstract server closes its clients against changes of implementation. An abstraction layer in front of a third-party component means replacing it changes one place.

Not closed (s.12–14):

```c
void DrawAllShapes(ShapePtr list[], int n) {
    for (int i = 0; i < n; i++) {
        ShapePtr s = list[i];
        switch (s->itsType) {                     // type switch
            case square: DrawSquare((struct Square*)s); break;
            case circle: DrawCircle((struct Circle*)s); break;
        }
    }
}
```

Problems: a new shape means a new case here and in every other switch on the type (area, move, save); real switches are rarely this tidy; changing the enum rebuilds everything. Same smell as Fowler's movie rental switch on price code.

Closed (s.15): abstract `Shape` with virtual `Draw()`; `DrawAllShapes` just calls `list[i]->Draw()`. A Triangle is a new class only.

**Strategic closure** (s.16): no program is 100% closed. The polymorphic version is closed against new shapes, not against "draw circles first". Choose which **categories** of change to close against (schema, sensor hardware, data store). The unavoidable opening is object creation: confine it behind **factories as a dependency firewall**.

### LSP in brief

Derived classes must be substitutable for their base classes (s.17). The contract rule "demand no more, promise no less" and behavioural subtyping are in lecture C. Martin's test (s.19):

```java
void unitTest(Rectangle r) {
    r.setHeight(5);
    r.setWidth(10);
    assert r.getHeight() == 5;   // a Square sets height to 10: fails
}
```

`Rectangle.setWidth` promises height unchanged; Square weakens that postcondition. Patching clients with `typeid` checks violates OCP: **violating LSP is tantamount to violating OCP** (s.22).

### DIP: Dependency Inversion Principle

(s.24–30) If OCP is the **goal** of architecture, DIP is the **mechanism**. The copy story: `copy()` reads the keyboard and writes the printer; then a global `tapeReader` flag is added, then a `tapePunch` flag, each a new conditional. The high-level policy (copy characters) depends on low-level devices: rigid and fragile. The fix (C's `getchar`/`putchar` over the `FILE` abstraction is the same idea):

```java
interface Reader { int read(); }
interface Writer { void write(char c); }

public class Copy {
    private final Reader itsReader;
    private final Writer itsWriter;
    Copy(Reader r, Writer w) { itsReader = r; itsWriter = w; }
    public void copy() {
        int c;
        while ((c = itsReader.read()) != EOF) itsWriter.write((char) c);
    }
}
```

```mermaid
classDiagram
  class Copy {
    -itsReader
    -itsWriter
    copy()
  }
  class Reader {
    <<interface>>
    read() int
  }
  class Writer {
    <<interface>>
    write(char)
  }
  Copy --> Reader
  Copy --> Writer
  Reader <|.. KeyboardReader
  Reader <|.. TapeReader
  Writer <|.. PrinterWriter
  Writer <|.. PunchWriter
```

Both `Copy` and the devices depend upward on the abstractions: the "inversion". Implications (s.30): do not derive from, associate with, aggregate or depend on concrete classes. Legitimate exceptions: **object creation** (localise in factories) and **non-volatile** classes (`String`, `Vector`).

**Benefits** (23/24 Q1c): the policy is reusable with any device and closed to new ones; details are added or replaced without touching it; testing with stubs; no flag-driven conditionals; dependencies point toward stable abstractions, satisfying SDP and SAP.

### ISP: Interface Segregation Principle

(s.31–33) A `Server` with `C1Function()`, `C2Function()`, `C3Function()` used by three clients pollutes each client with methods it does not use: a change for client 3 forces client 1 to recompile and redeploy. Segregate: `Server` implements `Client1Interface`, `Client2Interface`, `Client3Interface`, and each client depends only on its own.

### Package principles: ADP and the volatility split

- **ADP** (s.35–36): module dependencies form a **DAG**. A cycle A → B → C → A means none can be reused alone (immobility). Detect with JDepend; break a cycle with DIP (put an interface in the depending package and implement it on the other side).
- **Saver example** (s.37–39): `DocumentProcessor` with `if (config.saveInFile) FileSystemSaver... else DatabaseSaver...` depends on both. Better: a `Saver` module holding `ISaver`; `DocumentProcessor` uses it, both savers implement it (**Abstract Client**). Volatile savers and the processor change for different reasons and are now separated by a stable module.
- **CCP** (s.40): code with different volatility goes in different modules; never depend on a module more volatile than you. (Also: Release Reuse Equivalency, Common Reuse.)

### Stability, SDP and instability I

A module's **stability** is how hard it is to change (s.41). X, which many modules depend on, is stable; Y, which nobody depends on and which depends on many, is instable (s.42–43). Put volatile code in Y-like modules. **X must never depend on Y**: just naming a Y class gives Y an incoming dependency and traps its volatile code in a now-stable module (s.44–45).

**SDP** (s.46): depend only in the direction of stability.

```text
Ca  afferent coupling: modules that depend on THIS module (fan-in)
Ce  efferent coupling: modules THIS module depends on    (fan-out)
I = Ce / (Ca + Ce)      0 = maximally stable, 1 = maximally instable
```

**Fix for "stable X needs a class in volatile Y"** (s.48–50): stable is not inflexible, because an abstract module can be extended without change (OCP). Create module I with an interface AC; X uses AC, Y implements AC. Both depend on the more stable, abstract I (DIP).

### SAP, abstractness, the main sequence and D

**SAP** (s.51): the more stable a module, the more abstract it should be.

```text
A = Na / Nc             Na abstract classes/interfaces, Nc all classes; 0 concrete, 1 abstract
D = | A + I - 1 |       distance from the main sequence A + I = 1; 0 on it, 1 furthest
```

Plot (I, A): ideal modules lie on the line from (0, 1) (stable, abstract) to (1, 0) (instable, concrete). Near (0, 0) is the zone of pain (stable and concrete); near (1, 1) the zone of uselessness (abstract, nobody depends on it).

Worked calculation on a package graph: `ui → service`, `ui → model`, `service → model`, `persistence → service` (persistence implements an interface in service), `service` has 2 abstract of 4 classes, `model` 0 of 5.

| Module | Ca | Ce | I | A | D |
| --- | --- | --- | --- | --- | --- |
| ui | 0 | 2 | 2/2 = 1 | 0 | abs(0 + 1 − 1) = 0 |
| service | 2 | 1 | 1/3 = 0.33 | 2/4 = 0.5 | abs(0.5 + 0.33 − 1) = 0.17 |
| model | 2 | 0 | 0 | 0/5 = 0 | abs(0 + 0 − 1) = 1 (zone of pain) |
| persistence | 0 | 1 | 1 | 0 | 0 |

Reading: `model` is stable and concrete, so changes to it ripple; extract interfaces or accept it if it is non-volatile (like `String`). Every arrow points to lower or equal I (SDP holds). Saver example check: `Saver` Ca 3, Ce 0, I 0, A 1, D 0; the others I 1, A 0, D 0.

Interpretation (s.54): good designs cluster near the main sequence, but these are **crude indicators, never laws**; informed interpretation is essential.

**The three rules** (s.55–56): **ADP** no cycles; **SDP** every dependency ends on a module with I ≤ the depender's; **SAP** every dependency ends on a module with A ≥ the depender's. Modules with D near 0 satisfy SDP and SAP closely, giving independently deployable, reusable, testable modules.

### Check yourself

**Q1.** What does SOLID stand for? What is the Dependency Inversion Principle, what are its benefits? Illustrate with a diagram. (Final 23/24 Q1c)

**Answer.** Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion. DIP: details should depend on abstractions; abstractions should not depend on details, so high-level policy and low-level detail both depend on interfaces. Benefits: the policy is reusable and closed to new devices; details are added or replaced without touching it; components can be tested with stubs; no flag-driven conditionals; dependencies point toward stable abstractions (SDP, SAP). Diagram: `Copy` associated with interfaces `Reader` (`read()`) and `Writer` (`write(c)`), realised by `KeyboardReader`, `TapeReader`, `PrinterWriter`, `PunchWriter`; contrast with the flag version where `copy()` calls `ReadTape()`/`ReadKeyboard()` and `WritePunch()`/`WritePrinter()` directly.

**Q2.** Define Ca, Ce, I, A and D. A module has 4 incoming and 4 outgoing dependencies and 2 of its 8 classes are abstract. Compute I, A and D and comment.

**Answer.** Ca: modules depending on it; Ce: modules it depends on; I = Ce/(Ca+Ce); A = Na/Nc; D = |A + I − 1|. Here I = 4/8 = 0.5, A = 2/8 = 0.25, D = |0.25 + 0.5 − 1| = 0.25. It is below the main sequence: too concrete for its stability. Moving it toward the line means extracting abstractions (A to 0.5) or reducing dependants. D is a crude indicator needing informed interpretation.

**Q3.** What is wrong with `DrawAllShapes` switching on `itsType`, and what is strategic closure? Relate it to ADP, SDP and SAP.

**Answer.** It is not closed for modification: each new shape adds a case here and in every other type switch, and changing the enum rebuilds everything. Fix: abstract `Shape` with virtual `Draw()`; the loop calls `list[i]->Draw()`. Strategic closure: no program is fully closed; the polymorphic version is closed against new shapes but not against an ordering rule, so you choose likely categories of change and confine the remaining openings, such as creation, behind factories. At package level the same thinking gives ADP (no cycles), SDP (depend toward lower I) and SAP (depend toward higher A), with the abstract `Shape` package stable and the concrete shapes instable.

## M · Coupling, components, deployment
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1460165/View) · 31 slides

**Likely in the exam:** coupling and cohesion kinds, package `<<import>>` versus `<<access>>`, component and deployment diagrams (M s.26 item 6; package diagram in 22/23 Q1a), and the module summary checklist (M s.26–27).

### Coupling and cohesion

Yourdon and Constantine (1979): **coupling** is the degree of interconnection between modules (aim low); **cohesion** is "a measure of the degree to which an element contributes to a single purpose" (aim high).

Poor cohesion, weakest first:

| Kind | Grouped because | Example |
| --- | --- | --- |
| Coincidental | no real reason | `Utils` with `formatDate()` and `sendEmail()` |
| Logical | same kind of task, chosen by a flag | one `print(type)` for every output |
| Temporal | happen at the same time | `initialise()` opens files, resets counters, shows a splash |
| Sequential | output of one feeds the next | read, validate, format a record in one module |

Functional cohesion (everything serves one task) is the goal.

Coad and Yourdon (1991), OO criteria:

- **Interaction coupling**: number of messages an object sends and parameters per message; minimise it. Order sending 4 messages of 3 parameters each to Customer is 12 parameter-passes; passing one `Address` object instead of street, town and postcode cuts each to 1.
- **Inheritance coupling**: how far a subclass needs what it inherits; high is good. `LandVehicle extends Vehicle` inheriting `maximumAltitude`, `takeOffSpeed`, `takeOff()` is low; move those to an `AirVehicle` subclass.
- **Operation cohesion**: an operation serves one functional requirement (`calculateRoomSpace()`).
- **Class cohesion**: a class serves one requirement. `Lecturer` holding `roomLength`, `roomWidth` and `calculateRoomSpace()` has good operation but poor class cohesion; extract `Room` and associate it.
- **Specialisation cohesion**: the hierarchy is semantically "is a kind of". `Person` and `Company` extending `Address` use every inherited feature (high inheritance coupling) but a person is not an address (low specialisation cohesion). Replace with associations: Person *lives at* Address, Company *is based at* Address.

Applying LSP (lecture C) normally gives maximal inheritance coupling.

### Package diagrams: namespaces, import and access

A package is a collection of model elements and gives **namespace control**: names are unique inside it, fully qualified with `::`. Uses: hide detail, divide work between teams, specify a component. An ordinary package is not a classifier, so it cannot take part in an interaction.

```text
+-- P ----------------------------+          +-- Q --------------------+
|  +-- R -------+    +---------+  |   +---+  |  +-- S ---+   +-----+  |
|  |  +-----+   |    | A       |  |   | D |  |  |        |   |  E  |  |
|  |  |  C  |   |    | foo: ?? |  |   +---+  |  +--------+   +-----+  |
|  |  +-----+   |    +---------+  |          +-------------------------+
|  +------------+    +---------+  |
|                    |    B    |  |
|                    +---------+  |
+---------------------------------+
```

A is `P::A`, C is `P::R::C`. An element can name elements in its own and surrounding packages: `foo : B` and `foo : D` are legal, `foo : C` is not (nested package R), and E needs a dependency from P to Q:

| Stereotype | Effect | foo's type |
| --- | --- | --- |
| `<<import>>` | Q's elements usable unqualified | `E` |
| `<<access>>` | the package name must be given | `Q::E` |

**Removing dependencies with interfaces**: a `database gateway` interface package realised by `Oracle gateway`, `SQL Server gateway` and `Test Stub gateway` lets `leasing presentation` swap databases or use a stub (DIP at package level).

```mermaid
flowchart TD
  LP["leasing presentation"] --> DG["database gateway (interface)"]
  OG["Oracle gateway"] -.-> DG
  TG["Test Stub gateway"] -.-> DG
  SG["SQL Server gateway"] -.-> DG
```

### Component and deployment diagrams

| | Component diagram | Deployment diagram |
| --- | --- | --- |
| Shows | component **types** and their dependencies | **nodes** and the component **instances** (artefacts) on them |
| View | development (code) view, for designers and maintainers | physical and process views |
| Lines | provided interface (lollipop), required interface (socket), ports | physical connections (`<<LAN>>`, bandwidth), dashed run-time dependencies |

Components should realise interfaces and depend on other components' **interfaces, not internals**. Example: many `Till`s use the `sales message` interface of one `Message Queue`, delivered through a port to the `Sales Server`, whose `Transaction Processor` requires an interface of the `Accounting Driver`, which uses the `Receivables` interface of the external `Accounting System`.

A node is a **device** or an **execution environment**; nodes have types; instances are written `name : Type` and underlined. Noughts and crosses example:

```text
+--- oldcrescent : Workstation ------+            +------ csis : PC ----------+
| <<artifact>> OXO : GameEngine      |<- - - - - -| <<artifact>>              |
|      ^                             |  <<LAN>>   | P2 : PlayerInterface      |
|      : (run-time dependency)       |------------|                           |
| <<artifact>> P1 : PlayerInterface  |            +---------------------------+
+------------------------------------+
```

A local and a remote player interface both depend at run time on one game engine on the workstation; the solid `<<LAN>>` line is the physical link.

### Module summary checklist

The lecturer's list of what was covered (s.26–27):

- Good software qualities; OO paradigm and lifecycles; interfaces with pre/postconditions (A, B).
- UML: use case, communication, sequence, state, package, component and deployment diagrams; UML benefits and critique; requirements and NFRs; use case realisation (B, C, M).
- SOLID and Martin's main-sequence metric (L).
- Architecture: open versus closed layering; MVC, Broker, Interceptor, Microservices (D1, I, J).
- Design patterns: Observer, Decorator, Factory Method, Singleton, Composite, State, Strategy, Command, Adapter.
- Four principles: program to interfaces; open-closed; find what varies and encapsulate it; favour composition over inheritance (F).
- Refactorings: Replace Conditional Dispatcher with Commands (G); Replace Constructors with Creation Methods (E); Replace switch with polymorphism (A, H, L).

### Check yourself

**Q1.** Define cohesion and name four kinds of poor cohesion. Explain interaction coupling and inheritance coupling with an example of each.

**Answer.** Cohesion is the degree to which an element contributes to a single purpose. Poor kinds: coincidental (no relation), logical (same kind of task chosen by a flag), temporal (same time), sequential (one's output feeds the next). Interaction coupling is the number of messages an object sends and parameters per message; minimise it, e.g. pass an `Address` object rather than separate fields. Inheritance coupling is how far a subclass needs what it inherits; `LandVehicle` inheriting `maximumAltitude` and `takeOff()` from `Vehicle` is poor.

**Q2.** Draw a package diagram showing how attribute `foo` of class `P::A` can be given type `E` from package Q, and distinguish `<<import>>` from `<<access>>`.

**Answer.** Draw P (containing A, B and nested R with C) and Q (containing E), with a dashed dependency arrow from P to Q. Without it, `foo` may be B (same package) or D (surrounding namespace) but not C (inside nested R) or E. With `<<import>>`, Q's names are usable unqualified, `foo : E`; with `<<access>>`, they must be qualified, `foo : Q::E`.

**Q3.** Compare component and deployment diagrams and draw a small deployment diagram.

**Answer.** Component diagrams show component types and their dependencies through provided (lollipop) and required (socket) interfaces, in the development view. Deployment diagrams show typed nodes (devices or execution environments), physical connections between them and the artefact instances on each node with run-time dependencies, in the physical and process views. Example: `oldcrescent : Workstation` holding `OXO : GameEngine` and `P1 : PlayerInterface`, linked by a solid `<<LAN>>` line to `csis : PC` holding `P2 : PlayerInterface`; dashed arrows from both player interfaces to the game engine.
