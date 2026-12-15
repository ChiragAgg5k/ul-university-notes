## A · Good software and OO recap
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1401873/View) · 65 slides

This lecture sets the vocabulary for the whole module. It asks what makes software "good" and answers mostly in terms of structure: how a system is split into parts and how those parts depend on each other. That matters because most of a system's cost comes after it ships, when people have to read and change it. The sections cover: what good software and good modules are; why we draw designs in UML at all; interfaces as contracts; Design by Contract and component reuse; and polymorphism as the OO tool that makes change cheap.

### Good software and modules

Before talking about patterns, you need a target. This section gives the qualities of good software and the structural ideas (modules, dependencies, cohesion, encapsulation) used to judge a design for the rest of the module.

> Good systems should be **usable, reliable (bug free), affordable, flexible, and available** (s.23).

**Why design matters.** Maintenance is **50–70%** of the lifecycle budget, and **50%** of maintenance is **comprehension**: just working out what the code does. A design that is easy to understand saves money on every later change.

**Modules (Parnas, early 1970s).** A **module** is any unit you can treat as one piece: a file, class, package, library or subsystem. Parnas said each module should hide one design decision that is likely to change, so when it changes, only that module is touched. "The connections between modules are the **assumptions** which the modules make about each other" (s.29). For example, if module A assumes B returns a sorted list, that assumption is a hidden connection; if B stops sorting, A breaks. So write those assumptions into the interface and check them, ideally automatically.

**Measuring modularisation.** Two words first. **Cohesion** is how strongly the things *inside* one module belong together. **Coupling** is how strongly *separate* modules depend on each other. Good designs have high cohesion and low coupling. **MQ (Modularisation Quality)** (Mancoridis et al.) turns this into a score: a decomposition scores high when links inside modules (cohesion) are many and links between modules (coupling) are few. Supporting measures:
- **fan-in / fan-out**: how many modules call this one / how many this one calls;
- **McCabe cyclomatic complexity**: the number of independent paths through code (more branches, higher number);
- **duplicated code**.

**Definitions** (s.25, s.36). Learn these word for word:
- **A depends on B** if a change to B could require a change to A (A is the client, B the server). Avoid **circular** dependencies: neither module can then change or be reused without the other.
- **High cohesion**: the module's interface provides an abstraction of some intuitively understood concept.
- **Abstraction**: a client **does not need** to know more than is in the interface.
- **Encapsulation**: a client **is not allowed** to know more than is in the interface.
- **Information hiding** = encapsulation + abstraction.

The difference between abstraction and encapsulation is "need not" versus "may not". A car's pedals are an abstraction (you do not need to know about the engine); a sealed bonnet is encapsulation (you are not allowed to touch the engine).

Stevens and Pooley (s.37) pull it together. This is the model answer:

> A good system consists of **encapsulated modules** with **high cohesion** and **managed dependencies** that are at the **correct level of abstraction**. The services provided by the system are clearly specified through **interfaces**.

### Benefits and liabilities of a design notation (UML)

The module models designs in **UML** (Unified Modelling Language), the standard set of diagrams for OO systems. Drawing a design before coding costs time, so it is worth knowing what you get for it and what it costs.

| Benefits (s.19) | Liabilities (s.20) |
| --- | --- |
| reason about the problem, explore the solution space | cost of learning the notation |
| a picture conveys a thousand words; communication in distributed teams | cost of producing designs |
| manage product complexity | cost of maintaining them (they go stale) |
| stress-test the design before construction; bugs cheaper to fix at design time | managers rewarded for code, not design |
| move from artisan to factory-level production | agile approaches tend to dislike UML |

Takeaway: a design notation pays off when the system is big or the team is spread out; it costs most when diagrams are not kept up to date with the code.

The four-point UML critique (weak extensibility, bloat, linguistic incoherence, poor semantics) is in lecture C.

### Interfaces as contracts

The Stevens and Pooley definition ends with "specified through interfaces". This section explains what an interface promises and, importantly, what a compiler can and cannot check about that promise.

An interface is a **contract**: the methods the provider must provide and the client may use (s.26). One class can offer several interfaces, one per kind of client. In a car-sharing system, `Person` implements both `IEnquirer` (for someone just asking about trips) and `ICarSharer` (for someone sharing a car). A client typed by an interface can only call what that interface promises, so it cannot accidentally depend on the rest of `Person`.

The services a module **requires** from others are its **context dependencies**. Its provided interfaces plus its context dependencies form its full contract (s.31).

**Syntax versus semantics** (s.30). **Syntax** is whether a call has the right form (right number and types of arguments). **Semantics** is whether it means the right thing. Take the server operation `+ debit(amount: integer, accountNo: integer): integer`, where Jim has 100 in account 176588932.

| Client call | Syntactically correct | Semantically correct |
| --- | --- | --- |
| `debit(100, 176588932)` | yes | yes |
| `debit(100.00, 176588932)` | no (not an integer) | yes |
| `debit(176588932, 100)` | yes | no (arguments swapped) |

The third row is the dangerous one: it compiles, then debits 176 million from account 100. **Compilers enforce syntax, not semantics**, so a contract needs more than method signatures. The next section adds that "more".

### Design by Contract and CBD

**Design by Contract** (Meyer) writes the meaning of an operation down as conditions, so that both sides know who is responsible for what. A **precondition** is what must be true *before* the call (the client's job). A **postcondition** is what will be true *after* it (the provider's job). They are the contract's fine print (s.33). For `debit(amount)` on `Account`:

```text
Pre:  balance - amount > overdraftLimit
Post: balance decremented by amount; transaction persisted; transaction logged
```

Worked example, balance 100, limit -50: `debit(120)` gives -20 > -50, so it must succeed; `debit(200)` gives -100, precondition fails, the server has no obligation.

The rules (s.34):
- precondition false → the provider has **no obligation** (it may do anything);
- precondition true → the provider **guarantees** the postcondition;
- the **client** ensures the precondition.

Why bother: without this split, both sides check everything "just in case", which is called **defensive programming** and clutters code with duplicated checks. With a contract, each check lives in exactly one place. Meyer's "Design by Contract" (1992) led to the **Eiffel** language, which checks contracts at run time. The rules for subclasses ("demand no more, promise no less") are in lecture C.

**Component-Based Development (CBD)** is the idea of building systems by plugging together ready-made parts, like hardware boards (s.38). A highly cohesive, loosely coupled module with several interfaces can be **reused or replaced** as a pluggable **component**, provided it fits the architecture it was built for (**architecture-centric CBD**).

What has to change to make CBD real (midterm 26/27 Q3):
- components must ship with **complete contracts**: provided and required interfaces, pre/postconditions and **invariants** (conditions that must always hold for the object, e.g. "balance is never below the overdraft limit"), not just signatures, because syntax cannot stop semantic misuse;
- clients must stop relying on undocumented assumptions (Parnas);
- contracts should be checked automatically.

Weak packaging (lecture D3) is the same problem seen from the other side: components ship without these contracts, so they cannot be assembled.

### Polymorphism with and without

Contracts make a component safe to use. Polymorphism makes the client safe from change: it lets you add new kinds of object without editing the code that uses them. That is why it keeps coming back in exam questions about "supporting evolution".

> Polymorphism: **"one interface, multiple methods"** (s.56). Compile time: overloading. Run time: overriding, i.e. **dynamic (late) binding**, choosing the code to run by the object's type at run time.

**Overloading** is several methods with the same name but different parameters, chosen by the compiler. **Overriding** is a subclass replacing a superclass method; which version runs is decided only when the program runs, by looking at the real object. That run-time choice is dynamic binding.

With polymorphism (an interface or abstract superclass):

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        List<IDraw> shapes = List.of(new Circle(), new Square());
        for (IDraw s : shapes) s.draw(); // dynamic binding picks the method
    }
}

interface IDraw {
    void draw();
}

class Circle implements IDraw {
    public void draw() {
        System.out.println("circle");
    }
}

class Square implements IDraw {
    public void draw() {
        System.out.println("square");
    }
}
```

Without polymorphism, the client must test types itself (s.51–53):

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        List<IDraw> list = List.of(new Circle(), new Square());
        for (Object o : list) {
            if (o instanceof Circle)
                ((Circle) o).draw();
            else if (o instanceof Square)
                ((Square) o).draw();
        } // o.draw() will not compile: Object has no draw()
    }
}

interface IDraw {
    void draw();
}

class Circle implements IDraw {
    public void draw() {
        System.out.println("circle");
    }
}

class Square implements IDraw {
    public void draw() {
        System.out.println("square");
    }
}
```

**What goes wrong without it.**
- Adding `Triangle` forces a change to the client's **core business logic**.
- Each `if` raises **McCabe cyclomatic complexity**, V(G) = decisions + 1. Here `for`, `if`, `else if` are three decisions, so V(G) = 4; Triangle makes it 5. The polymorphic loop has one decision, so it stays at 2.
- The other non-polymorphic option, one list and one loop per type, **duplicates business logic** (up to 30% of codebases are duplicates).

**Benefits** (s.57): with a supertype, a server-side change (a new subclass) has minimal client impact, so polymorphism supports **extensibility and evolution**.

Language detail: a method that can be overridden with dynamic binding is called **virtual**. In C++ the base method must be declared `virtual`; otherwise `Shape* s = new Circle(); s->draw();` runs `Shape::draw()`. In Java non-static, non-final, non-private methods are virtual by default.

Pay example (s.59): `:PaySlip` sends `calculatePay()` to hourly, weekly and monthly paid employees; same message, three methods. Fowler's movie rental (midterm 26/27 Q1) is worked in lecture H: the `priceCode` switch becomes a `Price` hierarchy, so a new category is a new subclass and `statement()` never changes.

### Check yourself

**Q1.** What are the key characteristics of good quality software? How might one measure modularisation? (Final 23/24 Q1a, Midterm 26/27 Q2)

**Answer.**

- Usable, reliable, affordable, flexible and available.
- Structurally (Stevens and Pooley): encapsulated modules with high cohesion and managed dependencies, at the correct level of abstraction, with services specified through interfaces.
- It matters because maintenance is 50–70% of cost, half of it comprehension.
- Measure modularisation with MQ, which rewards many intra-module and few inter-module connections; also fan-in/fan-out, cyclomatic complexity and duplication.

**Q2.** What changes would need to happen in software practice to realise Component-Based Development? Refer to Meyer's Design by Contract. (Midterm 26/27 Q3)

**Answer.**

- Components need contracts, not only signatures, because compilers check syntax but not semantics (`debit(176588932, 100)` compiles).
- Each operation states pre- and postconditions: the client guarantees the precondition, the provider then guarantees the postcondition, e.g. `pre: balance - amount > overdraftLimit; post: balance decremented, transaction persisted and logged`.
- Components must also declare required interfaces (context dependencies) and architectural assumptions, clients must rely only on the documented contract (Parnas), and contracts should be checked automatically.
- Then a cohesive, loosely coupled component can be replaced or reused as a pluggable part.

**Q3.** Polymorphism supports evolution. Explain with code. (Midterm 26/27 Q1)

**Answer.**

- Without polymorphism the client tests types: `if (o instanceof Circle) Circle.draw(); else if (o instanceof Square) Square.draw();`.
- A new Triangle means editing the client's business logic and V(G) rises from 4 to 5.
- With `interface IDraw { void draw(); }` and `for (IDraw s : list) s.draw();`, dynamic binding picks the right method, so adding Triangle is one new class and the client is unchanged.
- Fowler's movie rental is the same move: the `priceCode` switch in `statement()` becomes polymorphic `Price.getCharge(days)`, so new categories and `htmlStatement()` need no edits to existing pricing code.

## B · Requirements and analysis
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1409976/View) · 58 slides

Before you can design classes you need to know what the system must do. This lecture covers how requirements are captured as **use cases** (stories of someone using the system) and how those use cases are turned, step by step, into a first **class diagram**. It solves the gap between "what the customer said" and "what classes we write". The sections go: lifecycles and kinds of requirement; use case basics with a library example; the `<<include>>` and `<<extend>>` relationships; and the seven steps from use cases to an analysis class diagram.

### Lifecycles and requirements in brief

Requirements work happens inside some development process, so this section first names the two processes the module contrasts, then the kinds of requirement and what a requirements model contains.

- **RUP** (Rational Unified Process): use case driven, architecture centric, iterative and incremental; phases Inception, Elaboration, Construction, Transition; strong up-front design.
- **Agile Manifesto**: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan. XP adds TDD, refactoring, pair programming. Large agile projects still sketch UML in architecture workshops.
- **Functional** requirements: what the system does (credit, debit). **NFRs** (non-functional requirements): how well it does it, e.g. availability, reliability, performance, extensibility. Gorton splits NFRs into quality attributes ("ilities"), business constraints (Sarbanes-Oxley, a US financial-reporting law) and technical constraints (must use Java).
- **Requirements model** = use case diagram + use case descriptions + NFRs + prototypes.

### Use cases: rules and the library example

A use case diagram is the one-page picture of who uses the system and for what. It is deliberately simple so customers can read it.

- A **use case** is a coherent unit of functionality done with the system's support; name it with a verb ("Borrow copy of book").
- An **actor** is a **role** played by anything external (person, system, device). One person can play several roles. **Primary** actors get value from the use case; **secondary** actors take part without benefit.
- A **scenario** is one instance of a use case (one particular run through it); each use case has a textual description.
- How to find them: find the actors; for each, ask what they need; estimate risk and time; prioritise by risk into iterations; walk the use cases to validate them (they also give you system tests).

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

Notice the actors are roles (BookBorrower, JournalBorrower), not job titles: a staff member plays both. On paper: stick-figure actors outside a system box, ovals inside, plain lines.

### `<<include>>`, `<<extend>>` and generalisation

Once you have several use cases you notice overlap (two use cases do the same check) and variation (sometimes a use case goes a different way). UML has two relationships for these, and mixing them up is a classic exam mistake.

**`<<include>>`** factors out **common, mandatory** behaviour, like a function that two use cases both call. The arrow goes **from the base to the included** use case, and the included part always runs (s.29).

```mermaid
flowchart LR
  BB(["BookBorrower"]) --- B(["Borrow copy of book"])
  BB --- E(["Extend loan"])
  B -. "include" .-> C(["Check for reservation"])
  E -. "include" .-> C
```

**`<<extend>>`** adds an **optional variant** to a main use case, like a detour that is taken only under some condition. The arrow goes **from the extension to the base** (s.30–31). The description states the **condition** and the **extension point**. An extension point is a named place in the base flow where the condition is tested and, if true, behaviour diverges. The base stays unaware of, and complete without, the extension.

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

Takeaway: the arrow points at whoever "doesn't know" about the other. The included use case doesn't know who includes it; the base doesn't know who extends it.

**Generalisation** (s.32) works as in class inheritance, for both actors and use cases (hollow triangle at the general end). Agate (the advertising agency case study used throughout): Campaign Manager specialises Staff Contact; abstract *Assign staff to work on a campaign* is specialised by Assign individual staff and Assign team of staff.

### The seven steps to the analysis class diagram

Use cases say what users do; now you need the classes that make it happen. **Analysis = WHAT** the system must represent, **design = HOW** it is built; this section stays at "what". The preferred method is **use case realisation**: work through each use case and find the objects needed to carry it out (s.42–53).

**Step 1. Candidate classes.** Two ways to find them:
- **Data-driven design (DDD)**: noun identification. Underline the nouns in the requirements text; each is a possible class.
- **Responsibility-driven design (RDD)**: find the responsibilities (things the system must know or do) and assign them to classes, e.g. with CRC cards (below).

Keep candidates that have **state, behaviour and identity** (data, operations, and are distinguishable from each other). Discard nouns that are vague, redundant, events, meta-language (words about the requirements themselves), attributes, operations or associations. Library: discard library (out of scope), short term loan (event), member of the library (redundant), week (measure), item (vague), system and rules (meta-language); keep book, journal, copy, library member, member of staff.

```mermaid
classDiagram
  Book "1" -- "1..*" Copy : is a copy of
  LibraryMember "1" -- "0..*" Copy : borrows/returns
  MemberOfStaff "1" -- "0..*" Journal : borrows/returns
  LibraryMember <|-- MemberOfStaff
```

**Step 2. Realise each use case.** A **collaboration** is the set of objects that work together to carry out one use case; draw it as a dashed oval linked to the use case by `<<realize>>`. Then draw a **communication diagram** (objects as boxes, numbered messages along the links) using three kinds of object:
- **boundary**: talks to the actor (a screen, form or API);
- **control**: runs the steps of the use case;
- **entity**: holds lasting business data (Client, Campaign).

The links in this diagram tell you which associations the classes need. Check the result with **CRC cards** (Class, Responsibilities, Collaborators): too many collaborators on a card means high coupling, too many responsibilities means poor cohesion. Agate, *Add a new advert to a campaign*:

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

**Step 3. Use case class diagram.** Turn the objects in the realisation into classes, with the operations they received as messages.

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

There are no associations between boundary, control and entity classes. Why: those links exist only while one use case runs, whereas an association records a lasting domain relationship, which only entities have.

**Step 4.** Repeat steps 2–3 for every use case.

**Step 5.** Merge them into a first-cut class diagram.

**Step 6.** Sanity-check associations. A is associated with B if A **sends B a message**, **creates** B, has an **attribute** of type B (or a collection of B), or **receives B as an argument**.

**Step 7.** Second cut: add **generalisations** (top-down "is a kind of", or bottom-up from shared attributes and messages), **aggregation/composition**, and allocate classes to **packages**.

Where these go later: boundary maps to MVC view/controller, entity to model, control to service classes. Stereotypes and profiles as UML's extension mechanism are critiqued in lecture C.

### Check yourself

**Q1.** What is the difference between `<<include>>` and `<<extend>>`? Illustrate with a diagram. (Midterm 24/25 Q1)

**Answer.**

- Include factors out behaviour common to several use cases; the base always runs it; arrow from base to included (Borrow copy of book and Extend loan both include Check for reservation).
- Extend adds optional variant behaviour under a condition; arrow from extension to base; the base is complete without it (Refuse loan extends Borrow copy of book when there are too many books on loan).
- Both are dashed arrows labelled with the stereotype.

**Q2.** What is the purpose of an extension point in a use case diagram? Illustrate. (Midterm 26/27 Q4)

**Answer.**

- It names the place in the base use case's flow where the extension's condition is tested and, if true, behaviour diverges into the extending use case, so the base documents where variation happens without knowing the variant.
- Draw Borrow copy of book with a compartment "extension points: status validation: after confirming identity".
- Draw Refuse loan with a dashed `<<extend>>` arrow to it, noted with the condition "too many books on loan".

**Q3.** List the steps to create the use case class diagram. (Midterm 24/25 Q2)

**Answer.**

1. Find candidate classes by noun identification (DDD) or responsibilities (RDD); discard vague, redundant, events, meta-language, attributes, operations and associations, keeping things with state, behaviour and identity
2. For a use case, identify its collaboration and draw a communication diagram with boundary, control and entity objects; check with CRC cards
3. Derive the use case class diagram.
4. Repeat per use case
5. Merge into a first-cut class diagram
6. Check associations (sends a message, creates, holds as attribute, receives as argument)
7. Add generalisation, aggregation/composition and packages for the second cut

## C · Analysis diagrams and LSP
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1414384/View) · 66 slides

Lecture B produced a first class diagram. This lecture gives you the rest of the UML vocabulary needed to describe a system precisely: richer class diagram notation, sequence diagrams (who calls whom, in what order) and statecharts (how one object's state changes over time). It then returns to contracts, asking when a subclass can safely stand in for its parent (the Liskov Substitution Principle). The sections run: class notation; qualified associations; sequence and communication diagrams; statecharts; programming to interfaces; contracts, behavioural subtyping and LSP; and a critique of UML.

### Class diagram notation for analysis

A class diagram can say much more than "A is linked to B". This section lists the extra notation: how strongly parts belong to wholes, how many objects take part, who can see whom, and rules the objects must obey.

**Aggregation** (open diamond at the whole) is a loose part-whole link: the part can belong to other wholes too (a Module is part of several Honours Courses). **Composition** (filled diamond) is strong ownership: a part has exactly one whole, and if you delete or copy the whole its parts go with it. So the multiplicity at the whole end is 1 or 0..1 (each Square is part of one Board). In C++, aggregation holds a pointer, composition holds by value. Analogy: a playlist aggregates songs (delete the playlist, the songs remain); a book is composed of pages.

```mermaid
classDiagram
  HonoursCourse "1..*" o-- "6..*" Module
  Board "1" *-- "9" Square
  Module "6" --> "1..*" Student : is taking
```

- **Roles and multiplicity**: label each end with the part the object plays (Advisor *advises* / Student *advisee*) and how many take part. Here each Student takes 6 Modules and each Module has 1..* Students.
- **Navigability**: an arrowhead says who can send messages to whom. If A knows B, A cannot be reused without B, so add navigability only when it is needed.
- **Derived association**: `/teaches student` between Student and Lecturer can be worked out from *is taking* + *teaches*; the `/` marks it as derived (not stored separately).
- **Constraints** are rules in braces. A **class invariant** is a condition that must be true of every object of the class at all times. UML writes them in **OCL** (Object Constraint Language): `{ self.noOfStudents > 50 implies (not (self.room = S205)) }`. 60 students in S205 violates it. `{xor}` between two associations means exactly one of them holds: a Copy is a copy of a Book or of a Journal, never both or neither.
- **Association class**: some data belongs to the link, not to either end. A mark belongs to the Student–Module pair, so attach a class `IsTaking (mark: int)` to the association with a dashed line; it must share the association's name.
- **Abstract class**: italic name or `{abstract}`; at least one operation unimplemented; if none are implemented it is effectively an interface.
- **Template**: a class with a type parameter, `List<T>`, bound explicitly (`StudentList` with `<<bind>>(Student)`) or implicitly (`List<Game>`). Java generics are the same idea.
- **Syntax**: attribute `- balance : Money [1] = 0 {readOnly}`; operation `+ debit(amount : Integer) : Boolean {query}`; visibility `+` public, `-` private, `#` protected, `~` package.

### Qualified associations

Sometimes one object holds many others but looks each one up by a key, like a dictionary. A qualified association is UML's way of drawing that, and it maps directly to a `Map` in code.

A **qualifier** is the key, drawn in a small box at the source end. Board `[row, col]` → exactly 1 Square: give a board a row and column and you get one square. Fowler: `Order [Product] → 0..1 OrderLine`, role `line item`, OrderLine has `amount: Number`. Given an Order and a Product there is at most one OrderLine.

```text
+-------+---------+               0..1 +----------------+
| Order | Product |------------------->|   Order Line   |
+-------+---------+        line item   | amount: Number |
                                       +----------------+
```

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Order order = new Order();
        Product book = new Product();
        order.addLineItem(2, book);
        System.out.println("Quantity = " + order.getLineItem(book).amount);
    }
}

class Order {
    private Map<Product, OrderLine> lineItems = new HashMap<>();

    public OrderLine getLineItem(Product aProduct) {
        return lineItems.get(aProduct); // 0..1: may be null
    }

    public void addLineItem(Number amount, Product forProduct) {
        lineItems.put(forProduct, new OrderLine(amount, forProduct));
    }
}

class OrderLine {
    final Number amount;
    private Product product;

    OrderLine(Number amount, Product product) {
        this.amount = amount;
        this.product = product;
    }
}

class Product {}
```

Takeaway: qualifier = map key; the multiplicity after the qualifier (0..1) is how many objects one key can return.

### Sequence diagrams and interaction operators

Class diagrams show structure but not behaviour. A **sequence diagram** shows one scenario as messages between objects in time order, top to bottom. It is the diagram you draw to show "what happens when the user does X".

Notation: each object has a **lifeline** (vertical dashed line); an **activation** (thin rectangle on the lifeline) shows when it is busy; an arrow ending at a box partway down means the object is created at that point. *Add a new advert to a campaign* (22/23 Q4c):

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

The whole diagram sits in a frame labelled `sd Name`. To show loops and branches, a **combined fragment** wraps some messages in a frame labelled with an operator. A **guard** is a condition in square brackets that must be true for that part to run (`[For all client's campaigns]`). A message an object sends to itself (`getOverheads()`) is a reflexive message, drawn with a nested activation.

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

Takeaway: the operators are just programming constructs in picture form: `loop` is a loop, `alt` is if/else, `opt` is if, `ref` is a function call to another diagram.

Variant *add advert if within budget*: `ref` boxes for "List client campaigns" and "Get campaign budget", then `alt [totalCost within budget]` creates an `Advert`, `[else]` creates a `Request`.

**Communication diagrams** carry the same messages but lay the objects out freely and write the messages along the links. Order is given by nested numbers instead of vertical position: `4: m1()`, `4.1: m2()`, `4.2: m3()` means m2 then m3 are sent while handling m1. Other forms:
- `3.1.2: name := getName()`: the result is stored;
- `[balance > 0] 5: debit(amount)`: sent only if the guard holds;
- `*[For all ...] 3.1.1: getCampaignDetails()`: `*` means repeated;
- `3.1a, 3.1b / 4: playVideo()`: waits for both threads a and b before sending 4.

### Statecharts

A sequence diagram follows many objects through one scenario. A statechart does the opposite: it follows **one object** through **all** the scenarios (use cases) it takes part in, i.e. its whole life cycle. Use one when an object behaves differently depending on what state it is in, e.g. a campaign cannot take payments until it is completed. They come from Harel (1987).

Each arrow is a transition labelled `event(args) [guard] / action`: when the event happens and the guard is true, do the action and move to the new state. The initial state is a filled circle, the final state a bullseye.

| Trigger | Fires when | Notation |
| --- | --- | --- |
| Change | a condition becomes true | `when(balance < 0)` |
| Call | the object receives an operation call | `authorised(code)` |
| Signal | the object receives a signal | signature |
| Relative time | a period passes | `after(30 days)` |

A change trigger is watched continuously; a guard is checked only when its event fires. Transitions out of a state must be mutually exclusive, otherwise the object would not know which to take. With paymentDue 500: a payment of 300 stays Completed (`> 0`), 500 goes to Paid (`= 0`), 600 goes to Paid with `/generateRefund` (`< 0`).

Small example for "a statechart other than Campaign" (26/27 Q7):

```mermaid
stateDiagram-v2
  [*] --> Pending : GradeRate()
  Pending --> Active : when(rateStartDate <= currentDate)
  Active --> Lapsed : when(rateFinishDate <= currentDate)
  Lapsed --> [*] : after(1 year)
```

**Composite and concurrent states.** A **composite state** contains its own little statechart inside. **Concurrent regions** are parts of it, split by a dashed line, that are all active at the same time. In the Campaign below, Active has two regions: Monitoring (Survey ⇄ Evaluation) and Running (Advert Preparation → Scheduling → Running Adverts → back). **Shallow history** `(H)` remembers the last active substate in a region, so when Active is re-entered from Suspended each region resumes where it left off instead of starting over. On paper `resumeCampaign` goes to a fork bar splitting into the two H circles. This is the full answer to 22/23 Q3c:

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

**Implementing a call trigger** (24/25 Q6). A call trigger becomes a method. Inside it, check the current state and the guard, do the action, then change state; if the check fails, the event is ignored.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Campaign campaign = new Campaign();
        campaign.authorised("ABC");
        System.out.println(campaign.state);
    }
}

enum CampaignState { COMMISSIONED, ACTIVE, SUSPENDED, COMPLETED, PAID }

class Campaign {
    CampaignState state = CampaignState.COMMISSIONED;
    boolean contractSigned = true;

    public void authorised(String authorisationCode) {
        if (state == CampaignState.COMMISSIONED
            && contractSigned) { // guard, checked on the event
            setCampaignActive(); // action
            state = CampaignState.ACTIVE; // transition
        } // otherwise ignored
    }

    private void setCampaignActive() { /* start running and monitoring */
    }
}
```

### Program to interfaces, not implementation

This is the first of the design principles that recur in every pattern lecture. The idea: let clients depend on an interface, so the class behind it can change without the client noticing. It links back to lecture A: interfaces document what a client may depend on. Signatures are enforced by the compiler; semantics (pre/postconditions) must be written down.

Fowler's Order: typing the field as `List` rather than `ArrayList` means no other part of Order depends on ArrayList. Swapping in `LinkedList` changes only the one `new` (and Factory Method, lecture E, removes even that).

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

**Separated Interface** goes one step further: put the interface in the *client's* package and the implementations in other packages. Example: package `Control` holds `Button` and `<<interface>> OnOff`; `Furnace::Heater` and `Lighting::Light` implement OnOff. Now the client package depends on nothing outside itself; the dependency arrows point inwards. Notation: UML 1.x draws a lollipop on the provider with a dashed dependency from the client; UML 2 draws a ball (provided interface) and socket (required interface).

### Design by Contract, behavioural subtyping and LSP

Polymorphism lets a client use a subclass wherever the parent is expected. That is only safe if the subclass keeps the parent's contract. This section gives the rule for that, and the name for breaking it.

Meyer's rule for subclasses: **demand no more, promise no less**. An overriding method's **precondition may not be stronger** (it must accept at least what the parent accepted) and its **postcondition may not be weaker** (it must deliver at least what the parent delivered). Why: the client wrote its code against the parent's contract and does not know a subclass is there.

Worked example. `Account.withdraw(amount)`: pre `amount <= balance + 500`; post `balance' = balance - amount` (`balance'` means the balance after the call).
- `StudentAccount` with pre `amount <= balance + 1000` accepts more: weaker, allowed.
- `JuniorAccount` with pre `amount <= balance` accepts less: stronger, not allowed. A client withdrawing 300 from balance 0 is fine for an Account but breaks on a JuniorAccount.
- A subclass that sometimes does not deduct weakens the postcondition: not allowed.

**LSP (Liskov Substitution Principle)**: a client must be able to treat a derived class as its base class without noticing. Violation: `MortgageAccount extends ChequeAccount`, but a mortgage must not allow `debit()`, so it hides or throws; a client holding a ChequeAccount calls `debit()` and breaks. Fix: a common `Account` with only `credit()`; `ChequeAccount` adds `debit()`, `MortgageAccount` adds `interestRate` and `calculateInterest()`. Every subclass then uses all it inherits (maximal inheritance coupling).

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

Three related ideas, subtly different:

| Idea | What it is about |
| --- | --- |
| **DbC rule** | pre/postconditions of overridden methods |
| **LSP** | substitutability for clients |
| **Behavioural subtyping** (Liskov and Wing) | the formal property: the contract rule, plus preserving the supertype's invariants and **history constraint** (rules about how the object's state may change over time) |

Example: `Square extends Rectangle`. `setWidth(w)` promises "height unchanged"; Square changes height too, a weaker postcondition. `r.setWidth(5); r.setHeight(4);` expects area 20 but a Square gives 16. Square is a Java subtype (it compiles) but not a behavioural subtype (it breaks clients).

### UML critique and extensibility

Having used a lot of UML, the lecture ends by asking where it falls short. These four criticisms are a standard short-answer question (23/24 Q1b):

1. **Weak extensibility.** A **stereotype** is one label, such as `«persistent»`. A **profile** groups related stereotypes and their rules. For example, a team’s **Persistence** profile could define both `«persistent»` and `«transient»`.
2. **Bloat**: too many diagrams and notations (three ways to draw a boundary class).
3. **Linguistic incoherence**: overlapping, inconsistent concepts.
4. **Poorly defined semantics**: diagrams can be read different ways, which blocks code generation and verification.

**Example · Persistence profile**

| Class in the diagram | Meaning in this profile |
| --- | --- |
| `«persistent» Order` | Save each order to the database so it survives a restart. |
| `«transient» SearchPreview` | Keep this temporary result in memory and discard it after use. |

**Why is extensibility weak?** Another tool may display the label without understanding the storage rules. Teams need the same profile to interpret the model consistently.

**Exam tip.** `«extend»` looks similar, but it labels a built-in UML use-case relationship. For example, Refuse loan extends Borrow copy when another reader has reserved the book. [See the use-case diagram](lecture-b.html#include-extend-and-generalisation).

Dependencies (dashed arrows) can link any two model elements. Show them explicitly.

### Check yourself

**Q1.** An OrderLine is for a Product, and an Order consists of OrderLines. Draw the qualified association and write `addLineItem()` and `getLineItem()` in Order. (Midterm 24/25 Q3, 26/27 Q6)

**Answer.**

- Draw `Order` with a qualifier box `Product` on its right edge, a navigable line to `OrderLine (amount: Number)`, multiplicity `0..1` and role `line item` at the OrderLine end.

**Java implementation**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Order order = new Order();
        Product book = new Product();
        order.addLineItem(2, book);
        System.out.println("Quantity = " + order.getLineItem(book).amount());
    }
}

class Order {
    private Map<Product, OrderLine> lineItems = new HashMap<>();

    public OrderLine getLineItem(Product product) {
        return lineItems.get(product);
    }

    public void addLineItem(Number amount, Product product) {
        lineItems.put(product, new OrderLine(amount, product));
    }
}

class Product {}

record OrderLine(Number amount, Product product) {}
```

- The qualifier is the map key; at most one line per product.

**Q2.** Modify the Campaign statechart so Active has concurrent Monitoring (Survey, Evaluation) and Running (Advert Preparation, Scheduling, Running Adverts) regions, with suspend/resume and shallow history. Then write `authorised(authorisationCode)`. (Final 22/23 Q3c, Midterm 24/25 Q6)

**Answer.**

- Draw Active as a composite state split by a dashed line.
- **Monitoring.** initial → Survey, `surveyComplete` → Evaluation, `runSurvey` → Survey.
- **Running.** initial → Advert Preparation, `advertApproved / authorise()` → Scheduling, `confirmSchedule` → Running Adverts, `extendCampaign / modifyBudget()` → Advert Preparation.
- Put an `(H)` in each region.
- Active → Suspended on `suspendCampaign / stopAdverts()`; Suspended → fork bar → both H circles on `resumeCampaign`.
- **Code.** `if (state == COMMISSIONED && contractSigned) { setCampaignActive(); state = ACTIVE; }`; otherwise the event is ignored.

**Q3.** Meyer discusses behavioural subtyping as "demand no more, promise no less". What is behavioural subtyping? Give an example. (Midterm 24/25 Q4)

**Answer.**

- A subtype whose objects can replace supertype objects without any client noticing: overriding methods have preconditions no stronger and postconditions no weaker, and the supertype's invariants and history constraints hold.
- **Example.** Square extends Rectangle; `setWidth(w)` on Rectangle promises the height is unchanged, but Square must change both, weakening the postcondition.
- A client that sets width 5 and height 4 expects area 20 and gets 16.
- The fix is to not make Square a subclass of Rectangle, as with Account/ChequeAccount/MortgageAccount for LSP.

## D1 · System design: MVC and Broker
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View) · 33 slides

Analysis (lectures B and C) said what the system must do. Design decides how, and starts at the largest scale: the **architecture**, meaning the big parts of the system and how they connect. Getting this right first matters because big structural decisions are the most expensive to change later. The sections cover: analysis versus design; what architecture is; splitting a system into subsystems and layers; then two **architectural patterns** (reusable whole-system structures): MVC for interactive applications, in detail, and Broker for distributed systems.

### Analysis versus design; system versus detailed design

This section separates two pairs of terms that exam answers often blur: analysis versus design, and the two levels of design.

- **Analysis = WHAT** the system should do (faces the problem domain). **Design = HOW** it will be implemented (faces the technology) (s.4–6).
- In OO the **same model** is refined from analysis into design, so the move is seamless. Older structured methods switch notation between the two (data flow diagrams to structure charts).
- **System design**: the overall **architecture** and **standards** (HCI, code). **Detailed design**: individual components that fit the architecture: objects, design patterns.
- Architecture is "programming in the large", detailed design "programming in the small". "All architecture is design, but not all design is architecture" (s.32).

### What is software architecture?

"Architecture" gets used loosely, so the exam wants the standard definition and the ability to apply it to your own project.

Bass, Clements and Kazman (s.8):

> "The software architecture of a program or computing system is the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them."

Name the four parts in an answer:
- **structures**, plural, because one system can be viewed several ways: modules, run-time processes, deployment onto machines;
- **elements**: the parts;
- **externally visible properties**: interfaces and quality attributes, not internals;
- **relationships**: who depends on whom.

Sketch the layers in your module project (e.g., the gym membership project uses the three layers below).

```mermaid
flowchart TD
  UI["ui package: console menus"] -.->|"uses MembershipService"| BUS["business package: services and domain"]
  BUS -.->|"uses repositories"| DATA["data package: DTOs and repositories"]
```

Each package depends only on the one below, through interfaces (closed layering, explained next). Package diagram notation is covered in lecture M.

### Subsystems, layering and partitioning

A large system is split into **subsystems** so that each can be built, reused, maintained and ported on its own; each needs a clear boundary and fully defined interfaces (s.10–15). This section is about the two directions you can split in, and how strictly layers may talk to each other.

- **Client–server**: the server does not depend on the client. **Peer-to-peer**: each depends on the other. Client–server is better because it is less tightly coupled.
- **Layering** stacks subsystems at different **levels of abstraction** (UI on top of business logic on top of data). **Partitioning** puts subsystems side by side for different **areas of functionality** (Agate: Advert and Campaign Costs subsystems both sitting on a shared Campaign Domain layer). Think floors of a building (layers) versus rooms on one floor (partitions).
- **Closed** layering: a layer calls only the layer directly below. Layers are portable and replaceable, at some performance cost. **Open** layering: a layer may call any lower layer. Faster, but more coupling.
- **Three layers** (presentation, business logic, database) remove tight coupling between UI and data. **Four layers** split business logic into application logic and domain, useful when several applications share one domain.

### MVC: intent, forces and structure

**The problem.** An interactive application shows the same data in several places (a table, a chart, a summary), and every one of them must update the moment the data changes. If the screen code also holds the data and the business rules, every new screen means copying logic, and changing the UI risks breaking the core. **Analogy:** a football match (model) shown on the stadium screen, TV and a phone app (views), while the referee's decisions (controller input) change the match; every screen follows the match, not each other.

POSA1 intent (s.20–23), the sentence to write: *MVC divides an interactive application into three components. The **model** contains the core functionality and data. **Views** display information to the user. **Controllers** handle user input. Views and controllers together make up the user interface. A **change-propagation mechanism** ensures consistency between the user interface and the model.*

**Forces** are the pressures a pattern must balance (s.22): the same information shown in different formats in different windows; changes in one view reflected **immediately** in all others; the UI easy to change; core functionality independent of the interface so several UI styles can co-exist. Benefits: maintenance and portability; tailored views per user (Agate campaign manager versus creative artist).

**Structure** applied to Agate (s.24). The change-propagation mechanism is the Observer pattern (lecture D2): the model is the **subject** that announces changes, and view and controller are **observers** that react to them.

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

Takeaway: arrows point towards the model, never away from it. The model knows nothing about screens, so you can add views without touching it.

### MVC initialisation sequence

Before MVC can run, the three objects must be created and wired together in the right order: the model must exist before anyone can observe it. This sequence is asked in 23/24 Q4a and midterm 24/25 Q10 (s.26).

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

Once wired, this is what happens on every user action: input goes in through the controller, the model changes, and the change flows back out to every observer. Asked in 22/23 Q1b, 23/24 Q4b and midterm 26/27 Q9 (s.27).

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

Note the model never sends data in `update()`; it only says "I changed", and each observer then asks for what it needs with `getData()` (the "pull" style, explained in D2).

Agate version (s.25): `changeAdvert()` → `modifyAdvert()` → `notify()` → `AdvertView.update()` → `displayAdvert()` → `getAdvertData()`, then `AdvertController.update()` → `getAdvertData()`.

**Scenario where the controller is updated** (23/24 Q4b): the controller observes the model because how it handles input depends on model state. When a campaign becomes Completed, the controller's `update()` reads the state and disables the "change advert" button; later clicks are ignored.

### Why does the view own its controller?

In the initialisation sequence the view, not the main program, creates the controller. This looks odd at first, and it is asked in four past papers.

1. **One-to-one and view-specific**: a controller interprets input in terms of its view's widgets ("click at x,y" means "the Save button" only in that view), so it means nothing outside that view.
2. **The view creates it** in `makeController()`, so the view controls the pair's lifetime.
3. **Swappable behaviour**: a view subclass overrides `makeController()` (a **Factory Method**, lecture E) to install a different controller. GoF call the View–Controller relationship a **Strategy** (an interchangeable algorithm object), e.g. a read-only controller for a disabled view.
4. Input (controller) stays separate from output (view) while the two remain paired as the UI half.

### MVC in Java and in a framework

The code below is the whole structure in miniature: model as subject, view and controller as observers, view creating its controller. Read the comments against the diagrams above.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        AdvertView view = new AdvertView(new CampaignModel());
        view.getController().changeAdvert("New campaign");
    }
}

interface Observer {
    void update();
}

class CampaignModel { // model = subject
    private final List<Observer> observers = new ArrayList<>();
    private String advert = "";

    void attach(Observer o) {
        observers.add(o);
    }

    void notifyObservers() {
        for (Observer o : observers) o.update();
    }

    String getAdvertData() {
        return advert;
    }

    void modifyAdvert(String text) {
        advert = text;
        notifyObservers();
    }
}

class AdvertView implements Observer {
    private final CampaignModel model;
    private final AdvertController controller;

    AdvertView(CampaignModel model) {
        this.model = model;
        model.attach(this); // view attaches
        controller = makeController(); // view owns its controller
    }

    protected AdvertController makeController() {
        return new AdvertController(model);
    }

    public void update() {
        System.out.println("Advert: " + model.getAdvertData());
    }

    AdvertController getController() {
        return controller;
    }
}

class AdvertController implements Observer {
    private final CampaignModel model;
    private boolean enabled = true;

    AdvertController(CampaignModel model) {
        this.model = model;
        model.attach(this);
    }

    void changeAdvert(String text) {
        if (enabled)
            model.modifyAdvert(text);
    }

    public void update() {
        enabled = !model.getAdvertData().equals("COMPLETED");
    }
}

// main: AdvertView view = new AdvertView(new CampaignModel());
//       view.getController().changeAdvert("Summer sale");
```

**Spring Boot and Smalltalk MVC** · Slides 28–29 · 2022/23 Q1(c)

Imagine you open your order page. It says **Preparing**. A minute later, the shop marks your order **Shipped**. How does your screen find out?

- **Smalltalk MVC.** The view has registered with the model. When the order changes, the model notifies the view. The view reads the new status and redraws itself.
- **Spring Boot with a basic HTTP request.** Your browser still shows **Preparing**. The first request has finished. When you refresh, the browser asks again and gets **Shipped**.

**What happens when you refresh?**

1. The **controller** (`@RestController`) receives `GET /orders/42`.
2. The **service** applies the business rules, such as checking that you can see this order.
3. The **repository** loads the order from the database. The `Order` object belongs to the **domain model**.
4. The controller returns JSON such as `{"status":"Shipped"}`. The browser displays it. A server-rendered page can use a template to produce HTML instead.

**Exam takeaway.** This Spring Boot example uses layers: controller → service → repository. Smalltalk MVC uses Observer to keep the view up to date. In the HTTP example, automatic updates need an extra mechanism, such as the browser asking for the status every few seconds.

**With microservices**, Customer and Order each have their own controller, service, repository and data.

### Broker

**The problem.** In a distributed system the client and the server run on different machines. If the client has to know where the server is, how to send bytes over the network and how to decode replies, that networking code is tangled into every client, and moving a server breaks them all. **Analogy:** a post office. You hand a letter to the counter (client-side proxy), the postal service finds the address and carries it (broker), and a local sorting office delivers it (server-side proxy). You never need to know the route.

POSA1 intent (s.30): structure **distributed** systems with **decoupled** components that interact by **remote service invocations** (calls to methods on other machines); the broker coordinates communication, forwarding requests and transmitting results and exceptions. Interceptor (lectures I and J) plugs extra services into a broker (an ORB).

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

`packData()` is **marshalling**: turning a method call and its arguments into bytes for the network. `unpackData()` reverses it.

Participants:
- **Client**;
- **Client-side proxy** (stub): makes the remote call look local and marshals it;
- **Broker**: registers and locates servers, forwards requests and responses;
- **Server-side proxy** (skeleton): unmarshals and calls the server;
- **Server**;
- optional **Bridge**: links brokers on different networks.

| Pros | Cons |
| --- | --- |
| location transparency (client doesn't know where the server is) | indirection costs performance |
| changeability | the broker is a single point of failure |
| interoperability | harder testing and debugging |
| reuse | |

Examples: CORBA ORB (Object Request Broker), Java RMI, gRPC.

### Check yourself

**Q1.** Describe Smalltalk's MVC and state its intent. Illustrate with a structural diagram and a diagram modelling initialisation. Why does the view own its controller? (Final 23/24 Q4a, midterm 24/25 Q10)

**Answer.**

- **Intent.** divide an interactive application into a model (core data and functionality), views (output) and controllers (input), with a change-propagation mechanism keeping the UI consistent with the model.
- **Structure.** Model with attach/detach/notify and data accessors; View and Controller both observe it with `update()`; View 1–1 Controller.
- **Initialisation.** main creates the model, creates the view and initialises it with the model; the view attaches, calls `makeController()`; the controller is initialised with model and view and attaches; main starts event processing.
- The view owns its controller because the controller is specific to the view's widgets, is created by it and lives and dies with it, and can be swapped by overriding `makeController()` (Factory Method), giving a different input strategy without changing the view.

**Q2.** Draw a sequence diagram of general MVC runtime behaviour and describe a scenario where the controller is updated. (Final 23/24 Q4b, 22/23 Q1b, midterm 26/27 Q9)

**Answer.**

1. User → Controller `handleEvent()`.
2. Controller → Model `service()`.
3. Model → self `notify()`.
4. Model → View `update()`.
5. View → self `display()` and View → Model `getData()`.
6. Model → Controller `update()`.
7. Controller → Model `getData()`.

**Example.** the controller observes the model so it can enable or disable input. When a campaign is marked Completed, its `update()` reads the new state and disables "change advert"; further clicks are ignored.

**Q3.** What is software architecture? Illustrate with a package diagram of the business tier of your module project (e.g., the gym membership project). (Final 22/23 Q1a, midterm 26/27 Q8)

**Answer.**

- Bass et al.: "the structure or structures of the system, which comprise software elements, the externally visible properties of those elements, and the relationships among them.".
- **Example (gym membership project).** The system has three closed layers.
- **Elements.** `ui`, `business` (services such as `MembershipService`, domain classes) and `data` (DTOs, repositories) packages.
- **Externally visible properties.** the service and repository interfaces.
- **Relationships.** ui depends on business, business on data, never upward.
- Draw stacked package tabs with dashed dependency arrows pointing down, and inside `business` sub-packages such as `membership` and `billing`, each depending on interfaces rather than implementations.

## D2 · Observer
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430593/View) · 25 slides

This is the first full **design pattern** in the module. A design pattern is a named, reusable solution to a problem that keeps coming up in OO design, catalogued by the "Gang of Four" (GoF: Gamma, Helm, Johnson, Vlissides). Observer solves the problem of keeping many objects in step with one object that changes, without tying them tightly together. It is the change-propagation mechanism inside MVC from D1. The sections cover: intent and when to use it; structure and code; consequences; the implementation choices; and the Change Manager for complex cases.

### Intent and applicability

**The problem.** One object holds data that several others display or depend on. When the data changes they must all update. If the data object calls each of them by name, it has to be edited every time a new dependant is added, and it can't be reused without them. **Analogy:** a newsletter. Readers subscribe; when a new issue comes out it is sent to everyone on the list. The publisher doesn't know or care who the readers are, and readers can subscribe or unsubscribe at any time.

GoF intent: *Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.* Also known as Dependents, Publish-Subscribe. The changing object is the **subject**; the dependants are **observers**. Observers depend on subjects, not the reverse. Dependants are notified, then query the subject and synchronise (s.6).

Use Observer when (midterm 24/25 Q8):
1. An abstraction has **two aspects, one dependent on the other**; putting them in separate objects lets you vary and reuse them independently (data and its charts).
2. A change to one object requires changing others and you **don't know how many**.
3. An object should notify others **without assumptions about who they are** (no tight coupling).

### Structure and collaborations

The structure is four boxes and three arrows. The key line is the one from Subject to Observer: the subject holds a list typed by the `Observer` *type*, so it never names a concrete observer class.

```mermaid
classDiagram
  class Subject {
    +registerObserver(observer: Observer)
    +removeObserver(observer: Observer)
    +notifyObservers()
  }
  class ConcreteSubject {
    -state: int
    +getState() int
    +setState(state: int)
  }
  class Observer {
    +update(state: int)
  }
  class ConcreteObserver {
    +update(state: int)
  }
  Subject <|-- ConcreteSubject
  Observer <|-- ConcreteObserver
  Subject "1" --> "many" Observer
```

**How to draw it.** Two pairs, each a general type above its concrete class: Subject over ConcreteSubject, Observer over ConcreteObserver. Then one arrow across the top, Subject to Observer, 1 to many.

On paper add one note beside `notifyObservers()`: `for each o in observers { o.update(state) }`.

Participants:
- **Subject**: knows its observers; offers register, remove and notify;
- **Observer**: defines the `update` interface;
- **ConcreteSubject**: holds the state of interest; notifies observers when it changes;
- **ConcreteObserver**: implements `update` and reacts to the state it is handed.

This is the **push** form: the subject sends the new state inside `update(state)`. The slides also show the GoF **pull** form, where `update()` carries no state and the observer calls `subject.getState()`. If a question asks for that form, add one arrow from ConcreteObserver back to ConcreteSubject. [Push and pull compared](#implementation-issues-s1011).

The collaboration: someone changes the subject, and the subject hands the new state to every observer.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as aConcreteSubject
  participant O1 as aConcreteObserver
  participant O2 as anotherConcreteObserver
  C->>S: setState(state)
  S->>S: notifyObservers()
  S->>O1: update(state)
  S->>O2: update(state)
```

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scoreboard board = new Scoreboard();
        board.registerObserver(new SportsFan("Alex"));
        board.setState(4);
    }
}

interface Observer {
    void update(int state);
}
interface Subject {
    void registerObserver(Observer observer);
    void removeObserver(Observer observer);
    void notifyObservers();
}

class Scoreboard implements Subject { // ConcreteSubject
    private final List<Observer> observers = new ArrayList<>();
    private int state;

    public void registerObserver(Observer observer) {
        if (!observers.contains(observer))
            observers.add(observer);
    }

    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }

    public void notifyObservers() {
        for (Observer observer : observers) observer.update(state); // push
    }

    int getState() {
        return state;
    }

    void setState(int state) {
        this.state = state;
        notifyObservers();
    } // subject-driven
}

class SportsFan implements Observer { // ConcreteObserver
    private final String name;

    SportsFan(String name) {
        this.name = name;
    }

    public void update(int state) {
        System.out.println(name + ": runs now " + state);
    }
}
```

### Consequences (s.9)

Every pattern has trade-offs, which GoF call consequences. Observer buys loose coupling at the cost of less control over when and how much updating happens.

- **Abstract coupling**: the subject knows only a list of `Observer`s, never their concrete classes, so the two can sit in different layers (e.g. a business-layer subject with UI-layer observers).
- **Broadcast communication**: a notification goes to every subscriber; observers can be added and removed at any time.
- **Unexpected updates**: observers do not know about each other, so a small change can cascade into many updates; without a precise protocol they cannot tell what changed.

### Implementation issues (s.10–11)

The structure leaves several decisions open. These are the eight GoF list; each is a choice you must make when writing a real Observer.

1. **Mapping subjects to observers**: store references in each subject (simple), or keep a shared hash table from subject to observers (saves space when many subjects have no observers).
2. **Observing more than one subject**: the observer needs to know which one changed, so the subject passes itself, `update(Subject s)`.
3. **Who triggers the update**:
   - subject-driven: setters call `notify()`. It cannot be forgotten, but a batch of changes causes many updates;
   - client-driven: the client calls `notify()` after a batch. Efficient, but it may be forgotten.
4. **Dangling references**: when a subject is deleted, observers would still point at it. So a deleted subject notifies its observers so they drop the reference.
5. **Self-consistent subject before notifying**: a subclass operation that calls an inherited operation which notifies can fire before the subclass has finished changing state, so observers read half-updated data. Fix: a template method (a base method that runs fixed steps in order) with notify as the last step.
6. **Avoiding observer-specific update protocols: push and pull**.
   - **Push**: the subject sends detailed change data with the notification. The subject has to assume what observers need, so it is less reusable.
   - **Pull**: the subject sends a minimal notification and observers ask for what they need. More reusable, but may be inefficient (observers may have to work out what changed).
   - Java's `update(Observable o, Object arg)` supports both.
7. **Specifying modifications of interest explicitly**: observers register for an **aspect** (one part of the subject's state), `attach(Observer o, Aspect interest)`, and the subject calls `update(Subject s, Aspect a)` only for observers interested in that aspect.
8. **Encapsulating complex update semantics**: the Change Manager (next section).

Items 6–8 are the options in midterm 26/27 Q10.

### The Change Manager

When many subjects and observers depend on each other, simple notification breaks down: an observer of three subjects that all change gets three updates, and every subject needs links to every observer. The Change Manager moves all that bookkeeping into one object (s.12–15).

It sits between subjects and observers and:
- keeps the subject-to-observer **mapping**, so subjects and observers don't need **n × n** direct links;
- defines the **update policy** (when and in what order observers are updated);
- receives attach, detach and notify, which subjects delegate to it.

Two subclasses:
- **SimpleChangeManager**: update every observer of each changed subject;
- **DAGChangeManager**: treat the dependencies as a DAG (directed acyclic graph: arrows, no cycles), mark the affected observers, then update each once, even if several of its subjects changed.

It is an instance of the **Mediator** pattern (one object that coordinates many others so they don't talk directly) and is usually a **Singleton** (only one instance exists). `Subject.attach(o)` calls `chman.register(this, o)`; `Subject.notify()` calls `chman.notify()`.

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

**Answer.**

- Subject (`registerObserver`, `removeObserver`, `notifyObservers`) with an association to many Observer (`update(state)`).
- ConcreteSubject inherits from Subject and adds `state`, `getState()`, `setState()`.
- ConcreteObserver inherits from Observer and implements `update(state)`.
- **Note.** `notifyObservers()` loops over the observers calling `update(state)`.
- **Consequence.** abstract coupling: the subject knows only the Observer interface, so subjects and observers vary and are reused independently (also broadcast communication, unexpected cascading updates).

**Q2.** Discuss the two points of applicability of the Observer pattern. (Midterm 24/25 Q8)

**Answer.**

- An abstraction has two aspects, one dependent on the other, e.g. a data model and several charts of it; encapsulating them in separate objects lets each be varied and reused independently.
- A change to one object requires changing others and you do not know how many, or which: the subject notifies whoever subscribed without making assumptions about who they are, so they are not tightly coupled.

**Q3.** Draw the Observer pattern and discuss one of: specifying modifications of interest explicitly; encapsulating complex update semantics; avoiding observer-specific update protocols. (Midterm 26/27 Q10)

**Answer.**

- Draw the structure from Q1.
- **Modifications of interest.** observers register for particular aspects, `attach(o, aspect)`, and the subject sends `update(s, aspect)` only to observers interested in the aspect that changed, cutting needless updates.
- **Complex semantics.** a ChangeManager (Mediator, usually Singleton) holds the subject-to-observer mapping, receives attach/detach/notify from subjects and applies a policy.
- A DAGChangeManager ensures an observer of several changed subjects is updated once.
- **Push updates.** The subject sends change details with the notification. This is efficient when it knows what observers need.
- **Pull updates.** Observers receive a reference to the subject and query it. The subject is easier to reuse, but observers may have to work out what changed.

## D3 · Software factories (notes)
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430747/View) · 6 slides

Other industries build products by assembling standard parts; software is still mostly built by hand, one system at a time. These short notes, from Greenfield and Short's *Software Factories*, explain why, and what would have to change for software to be assembled from components like cars are. It ties back to lecture A: the missing piece is the same semantic contract that Design by Contract asks for. The sections cover the causes of monolithic construction (especially weak packaging), then the four problems with their remedies.

### Monolithic construction and weak packaging

**Monolithic construction** means building a system as one piece rather than assembling it from existing parts (Greenfield and Short, 2004, ch. 4). They give four causes:

- **Platform-specific protocols**: components built for one platform cannot be combined with components from another.
- **Weak packaging**: a component ships with little more than its operation signatures, so the assumptions it makes stay **implicit** (unwritten). Those assumptions concern:
  - the **component** itself: what services it requires, who controls execution, how information is owned, persisted and cached;
  - its **relationships**: interaction style (blackboard, message bus, event loop) and communication (synchronous call, asynchronous message, shared data);
  - the **architecture** it expects (layers, client–server, framework);
  - the **processes** it assumes (transaction or deployment lifecycle).

  When two components make conflicting assumptions (both expect to own the event loop; one pushes data while the other polls for it), they do not fit together even when their signatures match. This is **architectural mismatch**. Analogy: two plugs with the same shape but different voltages. Because parts don't fit, developers build monolithically. This is the missing semantic contract of lecture A.
- **Eager encapsulation**: non-functional concerns (security, logging, transactions, distribution) are woven into the functional code early, so the component cannot be reused where different NFRs apply. Decorator (lecture F) and Interceptor add such concerns from outside instead.
- **Not Invented Here**: teams build rather than reuse. Underneath this is a funding question: who pays the extra cost of making something reusable?

### The other problems and the remedies

Monolithic construction is one of four problems. Each has a remedy that moves software towards factory-style production:

```text
P1 Monolithic construction -> development by assembly, systematic reuse
P2 Excessive generality    -> DSLs, model-driven development and engineering
   (general-purpose languages, weak modelling, code generation, metadata integration)
P3 One-off development     -> software product lines (families)
P4 Process immaturity      -> process frameworks
   (excessive formalism versus excessive autonomy: managing complexity versus change)
```

Terms: a **DSL** (domain-specific language) is a small language made for one kind of problem, as opposed to a general-purpose language like Java. A **software product line** is a family of related products built from shared parts, instead of each built from scratch.

### Check yourself

**Q1.** Describe the concept of weak packaging as a key contributor to monolithic construction. (Final 23/24 Q1f, 4 marks)

**Answer.**

- Components are packaged with little more than operation signatures, so the assumptions they make stay implicit: about the component (required services, control of execution, information management), its relationships (how it interacts and communicates), the architecture it expects and the processes it assumes.
- Components from different sources make conflicting assumptions and cannot be assembled even when signatures match (architectural mismatch), so systems are built as one monolith.
- **Remedy.** richer packaging stating provided and required interfaces, contracts and architectural assumptions, enabling development by assembly.

**Q2.** List Greenfield and Short's four problems and their remedies.

**Answer.**

- Monolithic construction (platform-specific protocols, weak packaging, eager encapsulation, not invented here) → systematic reuse and development by assembly.
- Excessive generality → DSLs and model-driven development.
- One-off development → software product lines.
- Process immaturity → process frameworks.

**Q3.** What is eager encapsulation and why is it a problem?

**Answer.**

- Weaving non-functional concerns such as security, transactions and logging into a component's functional code early.
- It fixes those choices inside the component, so it cannot be reused in a context with different NFRs.
- Add such concerns at assembly time from outside, as Decorator and Interceptor do.

## E · Factory Method
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430702/View) · 41 slides

Every `new SomeClass()` in your code is a hard-wired dependency on that exact class. Factory Method is a **creational** pattern (a pattern about how objects get made) that removes that dependency, so the class being created can change without editing the code that uses it. The sections cover: the problem and intent; the structure; the exam's maze game example; how the pattern acts as a "dependency firewall"; and Kerievsky's distinction between creation methods and factory methods.

### The problem and intent

**The problem.** A framework (or any class) knows **when** an object must be created, but it only knows abstract classes or interfaces, which cannot be instantiated. So it cannot know **which** concrete class to create (s.5–7). And code that writes `new ConcreteClass()` everywhere must be edited everywhere when that class changes. **Analogy:** a restaurant menu says "soup of the day". The menu (framework) knows a soup will be served; each night's chef (subclass) decides which soup.

Factory Method puts `new` behind a method that subclasses can override. That:
- defers instantiation to subclasses;
- hides concrete classes from clients;
- localises creation in one place;
- cuts the cost of change on the client side (s.8).

Use one wherever `new` names a class that may vary.

GoF intent: *Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.* Also known as **Virtual Constructor** (a constructor can't be overridden, but a factory method can).

**Trace example** (s.9–18). `Trace` is an interface for logging, with two implementations: `SystemTrace` (prints to the console) and `FileTrace` (writes to a file). Clients that write `Trace log = new SystemTrace();` must all be edited to switch to file logging. With `TraceFactory.getTrace()` returning a `Trace`, the switch to `new FileTrace()` (falling back to `SystemTrace` on `IOException`) is one line in one class. Strictly, a static `getTrace()` is a **creation method**, not a GoF factory method (see the last section).

### Structure, participants, consequences

The GoF structure has two parallel hierarchies: products (what gets made) and creators (who makes it). The Creator's own code calls `factoryMethod()` and works with whatever Product comes back; a subclass decides which product that is.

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
- **Consequences**: gives subclasses a hook (an extended product can be swapped in); connects parallel class hierarchies.
- **Why use it** (s.25): weak coupling between the application and a family of classes; customisation hooks. The catch: the products must share a base class or interface, otherwise the Creator can't use them.

**Parameterised factory method** (s.22–24): one method creates several kinds of product, chosen by an identifier, e.g. `createProduct(ProductId id)` with a `switch`. A subclass can override it, handle new ids and call `super.createProduct(id)` for the rest.

**Abstract Factory** (s.21), in brief: an interface for creating **families** of related products that must match (`WidgetFactory.createWindow()`, `createScrollBar()`, with Motif and PM factories, so all widgets share one look). The difference:

| | Factory Method | Abstract Factory |
| --- | --- | --- |
| Creates | one product | a family of products |
| Mechanism | inheritance: a subclass overrides | composition: the client is given a factory object |

Abstract Factory's `createX()` methods are usually factory methods.

### The maze game refactored to Factory Method

This is the exam's standard Factory Method question. The exam supplies the C++ "before" code: `MazeGame::CreateMaze()` calls `new Maze`, `new Room(111)`, `new Door(r1, r2)` and `new Wall` directly. So a new kind of maze (say, with bombs) means rewriting `CreateMaze()`. The refactoring changes only `MazeGame` and adds subclasses; `MapSite`, `Room`, `Wall`, `Door` and `Maze` are untouched (s.34–38). `MapSite` is the common base class of everything that can be part of a maze.

The move: replace each `new` in `CreateMaze()` with a call to a virtual `Make...()` method that returns the default product. A subclass then overrides only the ones it wants to change.

```cpp
#include <iostream>
#include <memory>
#include <vector>
#include <unordered_set>

enum Direction { North, South, East, West };

struct Site {
    virtual ~Site() = default;
};

struct Wall : Site {};

struct Room {
    int number;
    Site* sides[4]{};

    Room(int n) : number(n) {
    }

    virtual ~Room() = default;

    void SetSide(Direction side, Site* site) {
        sides[side] = site;
    }
};

struct Door : Site {
    Room *a, *b;

    Door(Room* first, Room* second) : a(first), b(second) {
    }
};

struct Maze {
    std::vector<std::unique_ptr<Room>> rooms;

    void AddRoom(Room* r) {
        rooms.emplace_back(r);
    }

    ~Maze() {
        // Rooms share a door. Release each distinct site only once.
        std::unordered_set<Site*> sites;
        for (auto& room : rooms) {
            for (auto site : room->sides) {
                sites.insert(site);
            }
        }
        for (auto site : sites) {
            delete site;
        }
    }
};

class MazeGame {  // Creator
   public:
    Maze* CreateMaze();  // anOperation()

    virtual Maze* MakeMaze() const {
        return new Maze;
    }

    virtual Room* MakeRoom(int n) const {
        return new Room(n);
    }

    virtual Wall* MakeWall() const {
        return new Wall;
    }

    virtual Door* MakeDoor(Room* r1, Room* r2) const {
        return new Door(r1, r2);
    }
};

Maze* MazeGame::CreateMaze() {
    Maze* aMaze = MakeMaze();
    Room* r1 = MakeRoom(111);
    Room* r2 = MakeRoom(222);
    Door* d = MakeDoor(r1, r2);
    aMaze->AddRoom(r1);
    aMaze->AddRoom(r2);
    r1->SetSide(North, MakeWall());
    r1->SetSide(South, MakeWall());
    r1->SetSide(East, d);
    r1->SetSide(West, MakeWall());
    r2->SetSide(North, MakeWall());
    r2->SetSide(South, MakeWall());
    r2->SetSide(East, MakeWall());
    r2->SetSide(West, d);
    return aMaze;
}

class BombedWall : public Wall { /* Enter() prints "Boom" */
};

class RoomWithABomb : public Room {
   public:
    RoomWithABomb(int n) : Room(n) {
    }
};

class BombedMazeGame : public MazeGame {  // ConcreteCreator
   public:
    virtual Wall* MakeWall() const {
        return new BombedWall;
    }

    virtual Room* MakeRoom(int n) const {
        return new RoomWithABomb(n);
    }
};

int main() {
    BombedMazeGame game;
    std::unique_ptr<Maze> maze(game.CreateMaze());
    for (auto& room : maze->rooms)
        std::cout << room->number
                  << (dynamic_cast<BombedWall*>(room->sides[North])
                          ? " has a bombed wall"
                          : " has a plain wall")
                  << std::endl;
}
```

(The slide declares every factory method as returning `Maze*`; each should return its own product.) In Java the same shape: `Wall makeWall() { return new Wall(); }` in `MazeGame`, overridden with `@Override Wall makeWall() { return new BombedWall(); }`.

Mapping to the participants: Creator `MazeGame`, ConcreteCreator `BombedMazeGame`, Products `MapSite`/`Room`/`Wall`/`Door`/`Maze`, ConcreteProducts `BombedWall`, `RoomWithABomb`.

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

**How a factory method changes which class is created.** `createMaze()` never says `new`. It calls `makeRoom(111)` on itself, and the language runs the version of `makeRoom` that belongs to the object's actual class.

```mermaid
flowchart TD
  A["createMaze(), written once in MazeGame,<br/>calls makeRoom(111)"] --> B{"Which class is<br/>the game object?"}
  B -->|"new MazeGame()"| C["MazeGame.makeRoom runs:<br/>return new Room(111)"]
  B -->|"new BombedMazeGame()"| D["BombedMazeGame.makeRoom runs:<br/>return new RoomWithABomb(111)"]
  C --> E["createMaze() receives a Room<br/>and carries on, unaware which kind"]
  D --> E
```

1. The client chooses the creator once: `new MazeGame()` or `new BombedMazeGame()`.
2. `createMaze()` is inherited unchanged, so the same code runs for both.
3. Its call to `makeRoom(111)` is polymorphic: the object's class decides which version runs, and that version contains the `new`.
4. Either way the result comes back typed as `Room`, so `createMaze()` works with it without knowing the concrete class.

The creator's class is the switch. Change the one line that creates the game, and every product it makes changes with it.

### Dependency firewall and supporting change

The refactoring above pays off when requirements change again. This section shows why: the factory methods form a wall that dependencies on new classes cannot cross. A **firewall** in a building stops fire spreading from one section to the next; here it stops a change spreading into existing code.

`CreateMaze()` and the code that plays the game depend only on `MapSite`, `Room`, `Wall`, `Door`, never on `BombedWall` (s.39). New concrete classes are added behind the factory methods, and the change does not cross into the code that uses them: a **dependency firewall**. `MazeGame` is closed for modification and open for extension. That is the **Open Closed Principle (OCP)**: you extend behaviour by adding new code, not by editing working code.

Scenario (23/24 Q5b, 22/23 Q5c): a mined maze is required. Add `MinedRoom extends Room`, `BoobyTrappedDoor extends Door` and `MinedMazeGame` overriding `makeRoom` and `makeDoor`. Nothing existing is edited.

One gap remains: the client still names the concrete game (`new BombedMazeGame`). Close it with a **GameFactory** holding a parameterised factory method:

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        var config = Map.of("game", "BOMBED");
        MazeGame game = GameFactory.createGame(GameType.valueOf(config.get("game")));

        System.out.println(game.getClass().getSimpleName());
    }
}

class GameFactory {
    static MazeGame createGame(GameType type) {
        switch (type) {
            case BOMBED:
                return new BombedMazeGame();
            case MINED:
                return new MinedMazeGame();
            default:
                return new MazeGame();
        }
    }
}

enum GameType { BOMBED, MINED, PLAIN }

class MazeGame {}

class BombedMazeGame extends MazeGame {}

class MinedMazeGame extends MazeGame {}
```

Now the dependency on new concrete classes stops at the factory, and the choice can come from configuration.

### Creation methods versus factory methods (Kerievsky)

People call many things "factory methods". Kerievsky's *Refactoring to Patterns* draws a precise line, and both finals ask about it (22/23 Q5a, 23/24 Q5c).

| | Creation method | Factory method |
| --- | --- | --- |
| What it is | any method, static or not, that creates and returns an object | a non-static creation method returning an abstract type, overridden in a hierarchy |
| Can a subclass change what it creates? | not if static | yes: creation is polymorphic |
| Example | `Loan.createTermLoan()`, `TraceFactory.getTrace()` | `MazeGame.makeWall()` |

So **all factory methods are creation methods, but not all creation methods are factory methods**: a static method cannot be overridden.

**Replace Constructors with Creation Methods.** This refactoring fixes a different creational problem. `Loan` has five overloaded constructors whose parameter lists do not say which kind of loan you get (term loan, revolver, RCTL). One constructor picks the `CapitalStrategy` (the object that calculates capital for that loan type) with `if (expiry == null) ... else if (maturity == null) ...`. A reader can't tell from `new Loan(...)` what they will get. Fix: one private full constructor plus intention-revealing static methods, each passing its strategy explicitly. When they crowd `Loan`, move them to a simple **`LoanFactory`**.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Loan.createTermLoan(1000, 1, new Date());
        Loan.createRevolver(500, 200, 2, new Date());
    }
}

class Loan {
    private Loan(CapitalStrategy s, double commitment, double outstanding,
        int riskRating, Date maturity, Date expiry) {
        System.out.println(s.getClass().getSimpleName());
    }

    public static Loan createTermLoan(
        double commitment, int riskRating, Date maturity) {
        return new Loan(new CapitalStrategyTermLoan(), commitment, 0.00, riskRating,
            maturity, null);
    }

    public static Loan createRevolver(
        double commitment, double outstanding, int riskRating, Date expiry) {
        return new Loan(new CapitalStrategyRevolver(), commitment, outstanding,
            riskRating, null, expiry);
    }
}

interface CapitalStrategy {}

class CapitalStrategyTermLoan implements CapitalStrategy {}

class CapitalStrategyRevolver implements CapitalStrategy {}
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

Takeaway: `$` marks static methods; these are creation methods, not factory methods, because nothing overrides them.

### Check yourself

**Q1.** Refactor the maze game's `CreateMaze()` to use Factory Method, reproducing only the modified and new classes. (22/23 Q5b, 23/24 Q5a)

**Answer.**

- Only `MazeGame` changes. Add virtual factory methods with defaults: `MakeMaze()`, `MakeRoom(int n)`, `MakeWall()`, `MakeDoor(Room*, Room*)`, each returning `new` of its product.
- Rewrite `CreateMaze()` to call them instead of `new`.
- Add `BombedMazeGame : public MazeGame` overriding `MakeWall()` to return `new BombedWall` and `MakeRoom(n)` to return `new RoomWithABomb(n)`, plus those two product subclasses.
- In `main`, `MazeGame* game = new BombedMazeGame;` is the only change.

**Q2.** Using part (a), describe a scenario with any extra code that shows Factory Method acting as a dependency firewall. (23/24 Q5b)

**Answer.**

A **dependency firewall** limits how far a change spreads. Imagine adding a mined maze while keeping the layout identical.

- **Before.** `new Room(111)` fixes the room type inside `CreateMaze()`. Adding a variant forces us to revisit the assembly code.
- **After.** `MakeRoom(111)` promises a `Room`. On a `MinedMazeGame`, the override returns a `MinedRoom`. The algorithm connects it to the next room exactly as before.
- **What to add.** Create `MinedRoom` and `BoobyTrappedDoor`. In `MinedMazeGame`, override `MakeRoom` and `MakeDoor` to construct them.
- **What stays unchanged.** `CreateMaze()` and `Run()` can use the existing `Room` and `Door` interfaces. Only the overrides need to name the new products. This illustrates the **Open/Closed Principle**.
- **Game selection.** Startup code still has to choose the game. A separate `GameFactory.createGame(type)` can centralise that decision for all clients.

**Q3.** "All factory methods are creation methods, but not all creation methods are factory methods." Explain, and show Replace Constructors with Creation Methods on `Loan`. (22/23 Q5a, 23/24 Q5c)

**Answer.**

- A creation method is any method that creates and returns an instance; a factory method is a non-static one declared to return an abstract type and overridden by subclasses, so the class created is chosen polymorphically.
- `MazeGame.makeWall()` is both; static `Loan.createTermLoan()` is only a creation method because it cannot be overridden.
- `Loan`'s overloaded constructors hide which loan is built and select the `CapitalStrategy` with conditionals.
- Make one private constructor and add `createTermLoan`, `createRevolver`, `createRCTL`, each passing its strategy; draw a `LoanFactory` with those three methods creating `Loan`, which uses abstract `CapitalStrategy` with three subclasses.

## F · Decorator and design principles
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437004/View) · 30 slides

Inheritance is the obvious way to add features to a class, but it fixes the features at compile time and multiplies classes when features combine. Decorator is a **structural** pattern (about how objects are put together) that adds features at run time by wrapping one object inside another. The lecture then steps back and names four design principles that the patterns so far (Observer, Factory Method, Decorator) have in common. The sections cover: the problem and intent; structure; the pizza and sales-ticket code; consequences; and the four principles.

### Intent and the problem it solves

**The problem.** You want optional extras on an object, in any combination. Making one subclass per combination explodes in number, and you cannot change the extras once the object exists. **Analogy:** a coffee order. You don't have a separate menu item for "latte with oat milk, extra shot and caramel"; the barista starts with a coffee and adds each extra on top, and the price is the base plus each extra.

GoF intent: *Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.* Also known as **Wrapper**. Responsibilities can be added and removed at run time without affecting other objects of the same class (s.3).

**Combinatorial explosion** (s.4–5). A pizza shop has 3 sizes and 4 toppings, each on or off. Subclassing needs 3 × 2^4 = 48 subclasses, and double cheese needs more. With decorators: 3 sizes + 1 abstract decorator + 4 toppings = 8 classes, and any combination (including double cheese) is built at run time.

Takeaway: subclassing grows by multiplication, decorators by addition.

### Structure and collaborations

The trick is that a decorator is two things at once: it *is* a component (so it can be used anywhere a component can) and it *has* a component (the one it wraps). That lets decorators wrap decorators, like layers of an onion.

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

A Decorator **IS-A** Component (inheritance, for type matching, so it can stand in for one and be wrapped itself) and **HAS-A** Component (aggregation, so it can wrap one). `Decorator.operation()` forwards to `component.operation()`; a concrete decorator adds behaviour before and/or after forwarding. The chain always ends at a ConcreteComponent, the real object at the centre (s.10).

The call travels inwards through each wrapper to the core, and each wrapper adds its part on the way back out:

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

Java I/O is the classic real example (s.9). `InputStream` is the component, `FileInputStream` a concrete component, and `BufferedInputStream` and `DataInputStream` are decorators via `FilterInputStream`: `new DataInputStream(new BufferedInputStream(new FileInputStream("data.bin")))` reads a file, adds buffering, then adds reading of typed values.

### Pizza and sales ticket code

Two code examples. The pizza shows decorators adding to a result on the way back. The sales ticket shows that *where* a decorator does its work (before or after forwarding) decides the order of the output.

Pizza (s.6–8): each decorator forwards, then adds its price on the way back. Sales ticket (s.15–19): a factory builds the chain; a header prints and then calls the next object in the chain (its "trailer"), a footer calls its trailer first and then prints.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println(new WithCheese(new WithOlive(new LargePizza())).cost());
        System.out.println(new WithCheese(new WithCheese(new SmallPizza())).cost());
        new Factory().getComponent().prtTicket();
    }
}

abstract class Pizza {
    abstract int cost();
}

class SmallPizza extends Pizza {
    int cost() {
        return 8;
    }
}

class LargePizza extends Pizza {
    int cost() {
        return 12;
    }
}

class PizzaDecorator extends Pizza { // IS-A Pizza
    Pizza p; // HAS-A Pizza

    PizzaDecorator(Pizza p) {
        this.p = p;
    }

    int cost() {
        return p.cost();
    } // forward
}

class WithOlive extends PizzaDecorator {
    WithOlive(Pizza p) {
        super(p);
    }

    int cost() {
        return super.cost() + 2;
    }
}

class WithCheese extends PizzaDecorator {
    WithCheese(Pizza p) {
        super(p);
    }

    int cost() {
        return super.cost() + 3;
    }
}

// new WithCheese(new WithOlive(new LargePizza())).cost()  == 12 + 2 + 3 = 17
// new WithCheese(new WithCheese(new SmallPizza())).cost() == 8 + 3 + 3 = 14

abstract class Component {
    abstract void prtTicket();
}

class SalesTicket extends Component {
    void prtTicket() {
        System.out.println("SALES TICKET");
    }
}

abstract class TicketDecorator extends Component {
    private final Component myTrailer;

    TicketDecorator(Component c) {
        myTrailer = c;
    }

    void callTrailer() {
        if (myTrailer != null)
            myTrailer.prtTicket();
    }
}

class Header1 extends TicketDecorator {
    Header1(Component c) {
        super(c);
    }

    void prtTicket() {
        System.out.println("HEADER 1");
        callTrailer();
    } // own output FIRST
}

class Footer1 extends TicketDecorator {
    Footer1(Component c) {
        super(c);
    }

    void prtTicket() {
        callTrailer();
        System.out.println("FOOTER 1");
    } // own output LAST
}

class Factory { // builds the chain, separate from the parts

    Component getComponent() {
        return new Header1(new Footer1(new SalesTicket()));
    }
}
```

Output of `new Factory().getComponent().prtTicket()`: HEADER 1 / SALES TICKET / FOOTER 1.

With `Header2` and `Footer2` written the same way:

| Chain | Prints |
| --- | --- |
| `new Header1(new Header2(new Footer1(new SalesTicket())))` | HEADER 1 / HEADER 2 / SALES TICKET / FOOTER 1 |
| `new Footer2(new Header1(new Footer1(new SalesTicket())))` | HEADER 1 / SALES TICKET / FOOTER 1 / FOOTER 2 |

Takeaway: headers print in chain order at the top; footers print in reverse chain order at the bottom (the outermost footer prints last).

**Why not a control method or Strategy** (s.12–14). The pattern should match the amount of variation:
- one optional header and footer: a control method in `SalesTicket.prtTicket()` is enough ("if header wanted, print it");
- choosing one of several headers: Strategy;
- several headers and footers in varying order: Decorator. It chains the behaviour in the required order and separates building the chain (the factory) from the chain's components.

### Consequences and uses

Decorator's flexibility comes with costs, mostly around object identity and the number of small objects.

- **More flexible than static inheritance**: add, remove and repeat responsibilities at run time (s.11).
- **Avoids feature-laden classes** high in the hierarchy; you pay only for features you use.
- **A decorator is not identical to its component**: `==` and `instanceof LargePizza` fail on a wrapped object, because the outer object is a `WithCheese`, not the pizza.
- **Lots of little objects** that look alike: harder to learn and debug.
- Uses (s.21): checking pre- and postconditions (a decorator checks the contract, then forwards), I/O streams, encryption and decoding, compression, filtering.

### Four design principles embodied in patterns

Observer, Factory Method and Decorator look different, but they rest on the same few principles. Knowing the principles lets you explain *why* a pattern works, which is what the exam asks (22/23 Q2a, 23/24 Q1d). They are later augmented by Martin's SOLID principles (lecture L). (s.29; also H s.32)

**Memory aid · COPE** helps you recall the four principles embodied in design patterns.

| Principle | Typified by | How the pattern embodies it |
| --- | --- | --- |
| **C** — Composition over inheritance | **Decorator** | features are added by wrapping and forwarding to a held Component, not by a subclass per combination |
| **O** — Open/Closed | all; e.g. **Factory Method** | `MazeGame` is never edited; new mazes come from subclasses overriding factory methods |
| **P** — Program to interfaces | all; typically **Observer** | the Subject knows observers only through the `Observer` interface (`update()`); concrete observer classes are never named |
| **E** — Encapsulate what varies | **Factory Method**, **Decorator** | Factory Method encapsulates which class is created; Decorator encapsulates which extra features an object has |

Takeaway: each principle is a way of keeping change local. Interfaces hide which class; delegation avoids class explosions; OCP means adding, not editing; encapsulating what varies puts each likely change in one place.

Worked example (midterm 24/25 Q7): in the sales ticket what varies is the set and order of headers and footers, so each is its own decorator and the ordering lives in `Factory.getComponent()`; `SalesTicket` and the client never change. For 23/24 Q1d, use an example from your module project (e.g., the gym membership project). Its UI holds `MembershipService service = ServiceFactory.membershipService();` and never names the implementation, so the monolith service can be swapped for a REST client to the microservice without touching the UI.

### Check yourself

**Q1.** List four design principles embodied in design patterns. For each, name a pattern that demonstrates it and explain how. (22/23 Q2a)

**Answer.**

Remember **COPE**.

- **C — Composition over inheritance.** Decorator holds a Component and forwards calls, adding behaviour without a subclass for every combination.
- **O — Open/Closed.** Factory Method lets subclasses override `makeWall()` or `makeRoom()` while `MazeGame.createMaze()` stays unchanged.
- **P — Program to interfaces.** The subject calls `update()` on each `Observer` without naming any concrete observer.
- **E — Encapsulate what varies.** Strategy puts each algorithm in its own object. Factory Method also encapsulates the choice of product class.

**Q2.** Draw the Decorator structure and explain why the decorator both inherits from and aggregates Component.

**Answer.**

- Abstract Component with `operation()`; ConcreteComponent and abstract Decorator inherit from it; Decorator aggregates one Component and its `operation()` calls `component.operation()`.
- ConcreteDecoratorA (addedState) and ConcreteDecoratorB (addedBehavior()) extend Decorator.
- Inheriting makes the decorator type-compatible, so it can be used wherever a Component is expected and can itself be wrapped.
- Aggregating lets it wrap any Component at run time and add behaviour before or after forwarding. The chain ends at a ConcreteComponent.

**Q3.** What does `new Header1(new Header2(new Footer1(new SalesTicket())))` print, and why? What would subclassing need for the pizza shop instead?

**Answer.**

- HEADER 1, HEADER 2, SALES TICKET, FOOTER 1.
- Each header prints and then calls its trailer; each footer calls its trailer first and then prints.
- So headers appear in chain order at the top and footers in reverse chain order at the bottom.
- For the pizza shop, subclassing needs a class per size and topping combination: 3 × 2^4 = 48 classes before double toppings, against 8 with decorators.


## G · Command
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437005/View) · 18 slides · Code: [Brightspace](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437007/View) · [PDF](pdf/sd/CS6451-G-Command-CODE.pdf) · 13 pages

Command is a design pattern that turns "a request to do something" into an object you can hold, pass around and run later. It exists because the code that *triggers* an action (a button) often should not know *who* does the action or *how* (a light, a TV, a garage door). Once a request is an object, you also get undo, queues, logs and macros almost for free. Below: the pattern's intent and roles, the remote-control code with undo, a reusable CD-player button, the pattern's trade-offs, and a refactoring (Replace Conditional Dispatcher with Command) that uses the same idea to remove a long `if/else` chain.

### Intent, problem and participants (s.4–8)

**The problem in plain words.** You are building a universal remote control before you know which devices it will drive. Each vendor's class has its own method names: `Light.switchOn()`, `GarageDoor.open()`, `TV.on()`. If the remote called them directly, it would need an `if` per vendor and a rebuild for every new device.

**Analogy: an order slip in a restaurant.** The waiter takes your order on a slip and hangs it on the kitchen rail. The waiter does not cook and does not need to know which chef makes the dish. The slip carries everything needed ("table 4, pasta, no cheese"). Slips can be queued, cancelled or kept as a record. In Command, the slip is the command object, the waiter is the invoker, the chef is the receiver.

GoF intent (s.7): "Encapsulates a request as an object, thereby letting you parameterise clients with different requests, queue or log requests, and support undoable operations."

"Parameterise clients with different requests" means you can hand the same button a different command object and it does something else, without changing the button's code.

**The fix.** Command puts an object with one uniform method, `execute()`, between the button and the device (s.4). The command is given everything it needs (the receiver, i.e. the device object that really does the work) when it is created (s.8). The button only ever calls `execute()`.

The five roles:

| Participant | Remote example | Responsibility (s.6) |
| --- | --- | --- |
| Command | `Command` | declares `execute()` (and `undo()`) |
| ConcreteCommand | `LightOnCommand` | binds a receiver to an action; `execute()` calls the action |
| Invoker | `RemoteControl` | asks the command to carry out the request when a button is pressed |
| Client | `Main.main()` | creates receivers and concrete commands, registers them with the invoker |
| Receiver | `Light`, `TV` | performs the real operation |

The sequence below shows the order of events: the client builds the command and gives it to the invoker once; later, every button press goes invoker → command → receiver.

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

Takeaway: the invoker talks only to the `Command` interface, so it never needs to know the receiver's class or method names.

**When to use it** (s.12–13). Because a request is now an object, you can:

- **parameterise objects with an action.** In procedural languages this is done with a *callback* (passing a function to be called later). Command is the OO version of a callback.
- **queue and execute requests at different times**, even in another process, since the command lives on after the original request.
- **support undo**: keep a history list of executed commands; walk it backwards to undo and forwards to redo.
- **log commands** with `store()`/`load()` and re-execute them after a crash.
- **build transactions** (a group of commands that succeed or fail together).

### The remote with two columns of on/off and undo (code p.4–8)

This is the past-paper version of the remote, and the code you should be able to write. The remote has rows LIGHT and TV, each with an ON and an OFF button, spare rows filled with `NoCommand`, and one UNDO button.

`NoCommand` is a **null object**: a command whose `execute()` does nothing. Putting it in empty slots means the remote never has to check for `null` before pressing a button.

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
```

**Read the diagram.** `RemoteControl` holds commands. Each concrete command implements `Command` and knows which device to call.

**The client is `main()`.** It creates the remote, light and TV, assigns the light to slot 0 and the TV to slot 1, then presses the buttons. Undo reverses the most recent command.

```java
public class Main {
    public static void main(String[] args) {
        RemoteControl remote = new RemoteControl();
        Light light = new Light("Living Room");
        TV tv = new TV();

        remote.setCommand(0, new LightOnCommand(light), new LightOffCommand(light));
        remote.setCommand(1, new TVOnCommand(tv), new TVOffCommand(tv));

        remote.onButtonPushed(0);  // Light on
        remote.offButtonPushed(0); // Light off
        remote.undoButtonPushed(); // Light on

        remote.onButtonPushed(1);  // TV on
        remote.undoButtonPushed(); // TV off
    }
}

interface Command {
    void execute();
    void undo();
}

class Light { // receiver (vendor class)
    private final String name;

    Light(String name) {
        this.name = name;
    }

    void switchOn() {
        System.out.println(name + " light is on");
    }

    void switchOff() {
        System.out.println(name + " light is off");
    }
}

class LightOnCommand implements Command { // concrete command
    private final Light light;

    LightOnCommand(Light light) {
        this.light = light;
    }

    public void execute() {
        light.switchOn();
    }

    public void undo() {
        light.switchOff();
    } // the inverse action
}

class NoCommand implements Command { // null object: no null checks

    public void execute() {
    }

    public void undo() {
    }
}

class RemoteControl { // invoker: never names Light or TV
    private final Command[] onCommands = new Command[2], offCommands = new Command[2];
    private Command undoCommand = new NoCommand();

    RemoteControl() {
        for (int i = 0; i < 2; i++) onCommands[i] = offCommands[i] = undoCommand;
    }

    void setCommand(int slot, Command on, Command off) {
        onCommands[slot] = on;
        offCommands[slot] = off;
    }

    void onButtonPushed(int slot) {
        onCommands[slot].execute();
        undoCommand = onCommands[slot];
    }

    void offButtonPushed(int slot) {
        offCommands[slot].execute();
        undoCommand = offCommands[slot];
    }

    void undoButtonPushed() {
        undoCommand.undo();
    }
}

class LightOffCommand implements Command { // concrete command
    private final Light light;

    LightOffCommand(Light light) {
        this.light = light;
    }

    public void execute() {
        light.switchOff();
    }

    public void undo() {
        light.switchOn();
    } // the inverse action
}

class TV {
    void switchOn() {
        System.out.println("TV on");
    }

    void switchOff() {
        System.out.println("TV off");
    }
}

class TVOnCommand implements Command { // concrete command
    private final TV tv;

    TVOnCommand(TV tv) {
        this.tv = tv;
    }

    public void execute() {
        tv.switchOn();
    }

    public void undo() {
        tv.switchOff();
    } // the inverse action
}

class TVOffCommand implements Command { // concrete command
    private final TV tv;

    TVOffCommand(TV tv) {
        this.tv = tv;
    }

    public void execute() {
        tv.switchOff();
    }

    public void undo() {
        tv.switchOn();
    } // the inverse action
}
```

`LightOffCommand`, `TVOnCommand` and `TVOffCommand` follow the same shape. **How undo works:** each button press remembers the command it just ran in `undoCommand`; UNDO calls that command's `undo()`, which does the opposite action. This stores one `undoCommand`, so one level of undo; a stack of executed commands gives multi-level undo.

**Undo that needs state** (code p.6). Sometimes "the opposite" depends on what things were like before. A ceiling fan has speeds HIGH, MEDIUM and LOW; undoing "off" must restore the *previous* speed. So `CeilingFanOffCommand.execute()` saves `prevSpeed = fan.getSpeed()` before `fan.off()`, and `undo()` restores HIGH, MEDIUM or LOW from it. The general solution is **Memento**: an opaque snapshot of the receiver's state kept by the command ("opaque" means the command stores it but does not look inside).

**Macro commands** (code p.9–13). A macro is one button that runs several commands ("party mode": lights down, TV on). `MacroCommand implements Command` holds a `Command[]`; `execute()` runs them in order and `undo()` runs their `undo()` in reverse. A command made of commands is Composite (lecture H).

### The CD player: a reusable Button (s.17)

The remote showed Command for one device family. This section shows the payoff for **reuse**: a `Button` class that knows only the `Command` interface can be reused for any device, because what it does is decided by the command it is given. The same idea builds a UI toolkit: a menu item and a toolbar button can share one `PasteCommand`, so "paste" is written once.

```mermaid
classDiagram
  class Button {
    -Command command
    press()
  }
  class Command {
    <<interface>>
    +execute()
  }
  class PlayCommand {
    -CDPlayer player
    +execute()
  }
  class StopCommand {
    -CDPlayer player
    +execute()
  }
  class CDPlayer {
    play()
    stop()
  }
  Button o-- "1" Command
  Command <|.. PlayCommand
  Command <|.. StopCommand
  PlayCommand --> "1" CDPlayer
  StopCommand --> "1" CDPlayer
```

**Read the diagram.** Each `Button` holds one `Command`. The dashed arrows show that `PlayCommand` and `StopCommand` implement that interface. Both refer to the same `CDPlayer` in this example. The button never needs to know which device it controls.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        CDPlayer player = new CDPlayer();
        Button play = new Button(new PlayCommand(player));
        Button stop = new Button(new StopCommand(player));

        play.press();
        stop.press();
    }
}

interface Command {
    void execute();
}

class CDPlayer {
    void play() {
        System.out.println("Playing");
    }

    void stop() {
        System.out.println("Stopped");
    }
}

class PlayCommand implements Command {
    private final CDPlayer player;

    PlayCommand(CDPlayer player) {
        this.player = player;
    }

    public void execute() {
        player.play();
    }
}

class StopCommand implements Command { // same shape, calls player.stop()
    private final CDPlayer player;

    StopCommand(CDPlayer player) {
        this.player = player;
    }

    public void execute() {
        player.stop();
    }
}

class Button { // no reference to CDPlayer
    private final Command command;

    Button(Command command) {
        this.command = command;
    }

    void press() {
        command.execute();
    }
}
```

Takeaway: one `Button` class, two behaviours. Without Command you would need `PlayButton` and `StopButton` subclasses, each tied to `CDPlayer`.

### Consequences and implementation issues (s.15–16)

Every pattern trades something. Here is what Command gives you and what you must decide when you build it.

**Consequences:**

1. **Decoupling**: the invoker is decoupled from the object that performs the operation. The remote can be shipped before the devices exist.
2. **Commands are first-class objects**: they can be stored, passed, queued and logged like any other object.
3. **Composite commands**: commands can be grouped into macros.
4. **Easy to add commands**: a new command is a new class; no existing class changes (open-closed).

**Implementation issues:**

- **How intelligent should a command be?** A *dumb* command delegates fully to the receiver. A *smart* one does work itself, which risks duplicating domain logic that belongs in the receiver.
- **Error accumulation in undo/redo.** Undoing and redoing many times can drift away from the true state if each step is slightly lossy. Undo must give back exactly the original state.
- **Undo may need the receiver's earlier state** stored in the command (the fan example). Use Memento for this.

### Replace Conditional Dispatcher with Command (Kerievsky)

A **conditional dispatcher** is a method that decides what to do by checking a name in a long `if/else` chain. This refactoring (from Kerievsky's *Refactoring to Patterns*) replaces the chain with command objects. It is the same idea as the remote: the caller looks up an object and calls `execute()` instead of knowing every case.

**Before · one method knows every action**

Follow `NEW_WORKSHOP` through this simplified version of 23/24 Q3c. A list stands in for the repository, and strings stand in for XML responses. The extra actions show how the chain grows.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CatalogApp app = new CatalogApp();
        for (String action : List.of("NEW_WORKSHOP", "ALL_WORKSHOPS", "FIND_WORKSHOP",
                 "COUNT_WORKSHOPS", "DELETE_WORKSHOP", "UNKNOWN")) {
            System.out.println(action + " -> "
                + app.executeActionAndGetResponse(action, Map.of("name", "Design")));
        }
    }
}

class CatalogApp {
    final List<String> catalog = new ArrayList<>();

    String executeActionAndGetResponse(
        String actionName, Map<String, String> parameters) {
        String name = parameters.get("name");
        if ("NEW_WORKSHOP".equals(actionName)) {
            catalog.add(name);
            return catalog.toString();
        } else if ("ALL_WORKSHOPS".equals(actionName)) {
            return catalog.toString();
        } else if ("FIND_WORKSHOP".equals(actionName)) {
            return catalog.contains(name) ? name : "Missing";
        } else if ("DELETE_WORKSHOP".equals(actionName)) {
            catalog.remove(name);
            return catalog.toString();
        } else if ("COUNT_WORKSHOPS".equals(actionName)) {
            return "Total: " + catalog.size();
        }
        return "Unknown action";
    }
}
```

**Why this hurts.** Adding `RENAME_WORKSHOP` means editing the dispatcher again. Even a change to how we display the list touches the same method that deletes workshops.

**After · one command per action**

1. Move each branch into its own handler’s `execute()`.
2. Register each name once in the constructor.
3. Look up the handler and run it. An unknown name still returns “Unknown action”.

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
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CatalogApp app = new CatalogApp();
        for (String action : List.of("NEW_WORKSHOP", "ALL_WORKSHOPS", "FIND_WORKSHOP",
                 "COUNT_WORKSHOPS", "DELETE_WORKSHOP", "UNKNOWN")) {
            System.out.println(action + " -> "
                + app.executeActionAndGetResponse(action, Map.of("name", "Design")));
        }
    }
}

class CatalogApp {
    final List<String> catalog = new ArrayList<>();
    private final Map<String, Handler> handlers = new HashMap<>();

    CatalogApp() {
        handlers.put("NEW_WORKSHOP", new NewWorkshopHandler(this));
        handlers.put("ALL_WORKSHOPS", new AllWorkshopsHandler(this));
        handlers.put("FIND_WORKSHOP", new FindWorkshopHandler(this));
        handlers.put("DELETE_WORKSHOP", new DeleteWorkshopHandler(this));
        handlers.put("COUNT_WORKSHOPS", new CountWorkshopsHandler(this));
    }

    String executeActionAndGetResponse(
        String actionName, Map<String, String> parameters) {
        Handler handler = handlers.get(actionName);
        if (handler == null) {
            return "Unknown action";
        }
        return handler.execute(parameters);
    }
}

abstract class Handler {
    protected final CatalogApp app;

    Handler(CatalogApp app) {
        this.app = app;
    }

    abstract String execute(Map<String, String> parameters);
}

class NewWorkshopHandler extends Handler {
    NewWorkshopHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        String name = parameters.get("name");
        app.catalog.add(name);
        return app.catalog.toString();
    }
}

class AllWorkshopsHandler extends Handler {
    AllWorkshopsHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        return app.catalog.toString();
    }
}

class FindWorkshopHandler extends Handler {
    FindWorkshopHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        String name = parameters.get("name");
        return app.catalog.contains(name) ? name : "Missing";
    }
}

class DeleteWorkshopHandler extends Handler {
    DeleteWorkshopHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        String name = parameters.get("name");
        app.catalog.remove(name);
        return app.catalog.toString();
    }
}

class CountWorkshopsHandler extends Handler {
    CountWorkshopsHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        return "Total: " + app.catalog.size();
    }
}
```

**Compare the output.** Both programs add Design, list it, find it, count one workshop, delete it and reject the unknown action. Only the routing changed.

**Exam shortcut.** Trace `NEW_WORKSHOP → handlers.get(actionName) → NewWorkshopHandler.execute(parameters)`. Adding Rename now needs a handler and a registration. The dispatch method stays unchanged. The exam uses `HandlerResponse` in place of the simplified string result.

### Check yourself

**Q1.** Design a remote with two columns of on/off buttons for a Light and a TV, plus an undo button, using Command. Draw the structure and write a receiver, the invoker, the Command, one concrete command and `main`. (Final 23/24 Q3a; 22/23 Q2b–c)

**Answer.**

- **Diagram.** `RemoteControl` (invoker) aggregates `Command`s in `onCommands[]`, `offCommands[]` and one `undoCommand`.
- `Command` interface with `execute()` and `undo()`.
- `LightOnCommand`, `LightOffCommand`, `TVOnCommand`, `TVOffCommand` and `NoCommand` realise it; light commands are associated with `Light`, TV commands with `TV`; `main()` creates the devices and binds each command pair to a slot.
- **Code as in the listing above.** `onButtonPushed(i)` executes and remembers the command in `undoCommand`, `undoButtonPushed()` calls `undoCommand.undo()`, empty slots hold `NoCommand`.
- The remote never names `Light` or `TV`.

**Q2.** A CD player has a Play and a Stop button. Show how Command maximises the reuse of the Button class. (Final 22/23 Q3a; 23/24 Q3b)

**Answer.**

- `Button` holds a `Command` and its `press()` calls `command.execute()`; it never references `CDPlayer`.
- `PlayCommand` and `StopCommand` implement `Command`, each holding the `CDPlayer` receiver and calling `play()` or `stop()`.
- The client builds `new Button(new PlayCommand(player))` and `new Button(new StopCommand(player))`.
- The same Button class works for any device by giving it a different command.

**Q3.** Critique a method with a long `if/else if` chain on an action name, draw the result of Replace Conditional Dispatcher with Command, and write the abstract handler. (Final 23/24 Q3c)

**Answer.**

- The method breaks OCP (each new action edits it), is long and hard to read and test, and mixes the logic of every action.
- After refactoring, `CatalogApp` holds a `Map<String, Handler>`; abstract `Handler` declares `execute(Map parameters)`; `NewWorkshopHandler` and `AllWorkshopsHandler` extend it, each holding one old branch.
- Dispatch becomes `handlers.get(actionName).execute(parameters)`.

**Abstract handler**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CatalogApp app = new CatalogApp();
        Handler handler = new NewWorkshopHandler(app);
        System.out.println(handler.execute(Map.of("name", "Design")));
    }
}

abstract class Handler {
    protected final CatalogApp catalogApp;

    public Handler(CatalogApp app) {
        catalogApp = app;
    }

    public abstract HandlerResponse execute(Map<String, String> parameters)
        throws Exception;
}

record HandlerResponse(String title) {}

class CatalogApp {
    List<String> workshops = new ArrayList<>();
}

class NewWorkshopHandler extends Handler {
    NewWorkshopHandler(CatalogApp app) {
        super(app);
    }

    public HandlerResponse execute(Map<String, String> parameters) {
        String name = parameters.get("name");
        catalogApp.workshops.add(name);
        return new HandlerResponse(name);
    }
}
```

A new action is a new class plus one `put`.

## H · Singleton, Composite, State, Strategy
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442059/View) · 34 slides

This lecture covers four more GoF ("Gang of Four", the authors of the original *Design Patterns* book) patterns, each fixing a different everyday design problem. Singleton guarantees there is exactly one of something. Composite lets you treat a group of objects the same way as one object. State and Strategy both replace a big `if/switch` with objects you can swap, but for different reasons. The lecture ends with the GoF table that sorts every pattern by purpose and scope. Order below: Singleton, Composite (and its transparency vs safety choice), State, Strategy, the classification.

### Singleton (s.7–9)

**The problem in plain words.** Some things must exist exactly once in a program, and everyone must be able to reach that one copy. If two copies existed, they could disagree.

**Analogy: a country's president.** There is one at a time, and everyone reaches "the president" through the office, not by creating their own.

Intent: ensure a class has **only one instance** and give global access to it.

Agate example (s.8): company details must be held in one place and reachable by all objects. The obvious fix, a global variable holding the `Company` reference, would violate encapsulation (anyone could overwrite it). So use a **class-scope (static)** attribute and operation instead: `Company.getCompanyInstance()`. "Class scope" means the attribute belongs to the class itself, not to any one object, so there is only one of it.

```mermaid
classDiagram
  class Singleton {
    -uniqueInstance$
    -Singleton()
    +getInstance()$ Singleton
  }
```

In the diagram `$` marks static members and `-` marks private ones. The private constructor is the key: nobody outside can call `new`.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println(
            Company.getCompanyInstance() == Company.getCompanyInstance());
    }
}

class Company {
    private static Company companyInstance; // class-scope attribute
    private String companyName, companyAddress;

    private Company() {
    } // nobody else can call new

    public static synchronized Company getCompanyInstance() {
        if (companyInstance == null)
            companyInstance = new Company(); // lazy creation
        return companyInstance;
    }

    public String getCompanyDetails() {
        return companyName + ", " + companyAddress;
    }
}

// any client: Company.getCompanyInstance().getCompanyDetails();
```

"Lazy creation" means the object is built only the first time someone asks for it.

Advantages (s.9):

- **Controlled access** to the sole instance: all access goes through one method.
- **No global variables** polluting the name space.
- The class **can be subclassed**: `getInstance()` can return a configured subclass.

`synchronized` stops two threads from both seeing `null` at the same moment and creating two instances.

### Composite (s.10–14)

#### Motivation

A general wants to give one order, `march()`, whether addressing a single soldier, a squad or the entire army. The general should not have to know how many soldiers there are or walk down the chain of command.

**Try it.** Choose **Army**, **Alpha squad** and **Soldier A1** in turn. Each choice starts a fresh demonstration.

| Who receives the order? | Who marches? |
| --- | --- |
| Army | All four soldiers |
| Alpha squad | Only A1 and A2 |
| Soldier A1 | Only A1 |

#### Applicability

Use **Composite** for a **part-whole hierarchy** when the client should treat individual objects and groups **uniformly**. Each squad is part of the army and a whole made up of soldiers.

#### Structure

| Role | Parade example | What happens |
| --- | --- | --- |
| Client | General | Calls `unit.march()` once. |
| Component | `Unit` | Declares the shared `march()` operation. |
| Composite | Army or squad | Loops over its children and calls `child.march()` on each. |
| Leaf | Soldier | Starts marching. The recursion stops here. |

**Where does the loop live?** Inside each composite. Army calls Alpha first. Alpha calls A1 and A2, then returns. Army continues with Bravo. This is **depth-first traversal**.

#### How to draw it

Both `Formation` and `Soldier` implement `Unit`. Draw the dashed arrows with hollow triangles pointing to `Unit`. Then add a second relationship from `Formation` to `Unit` with a hollow diamond at the formation end.

```mermaid
classDiagram
  direction TB
  class General {
    <<Client>>
    +orderMarch(Unit unit)
  }
  class Unit {
    <<interface>>
    +march()
  }
  class Formation {
    <<Composite>>
    -List~Unit~ children
    +march()
  }
  class Soldier {
    <<Leaf>>
    -String name
    +march()
  }
  General ..> Unit : orders
  Unit <|.. Formation
  Unit <|.. Soldier
  Formation o-- "0..*" Unit : children
```

**Why two arrows?** A formation **is a unit** and **holds units**. The army and both squads are instances of the same class, `Formation`. That is how one squad can sit inside a larger formation.

#### Trace it in Java

The general calls `orderMarch(army)`. Each formation loops over its children. Only the soldiers print a line.

**Try changing the argument.** In Full snippet, replace `army` with `alpha` for two lines or `a1` for one. The general’s method stays the same.

```java
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Soldier a1 = new Soldier("A1");
        Soldier a2 = new Soldier("A2");
        Soldier b1 = new Soldier("B1");
        Soldier b2 = new Soldier("B2");

        Formation alpha = new Formation(List.of(a1, a2));
        Formation bravo = new Formation(List.of(b1, b2));
        Formation army = new Formation(List.of(alpha, bravo));

        General general = new General();
        general.orderMarch(army); // Try alpha or a1 instead.
    }
}

interface Unit {
    void march();
}

class General {
    void orderMarch(Unit unit) {
        unit.march();
    }
}

class Formation implements Unit {
    private final List<Unit> children;

    Formation(List<Unit> children) {
        this.children = List.copyOf(children);
    }

    public void march() {
        for (Unit child : children) {
            child.march();
        }
    }
}

class Soldier implements Unit {
    private final String name;

    Soldier(String name) {
        this.name = name;
    }

    public void march() {
        System.out.println(name + " starts marching");
    }
}
```

### Composite: transparency versus safety (s.15–19)

**Can you add a soldier to another soldier?** You can put A1 and A2 in a squad, but A1 cannot contain A2.

In the Java example, both `Soldier` and `Formation` can `march()`. Only `Formation` accepts a list of units. Java accepts `new Formation(List.of(a1, a2))` and rejects `new Soldier(List.of(a1, a2))` because a soldier’s constructor expects a name. This compile-time check is what **safety** means here.

#### What if we wanted to add soldiers later?

The example sets up each squad when it is created. If we added an `add(Unit child)` method, we would have two choices.

| | Safety | Transparency |
| --- | --- | --- |
| Where does `add()` belong? | Only on `Formation` | On `Unit`, so every unit has it |
| `alpha.add(a2)` | Adds A2 to the squad | Adds A2 to the squad |
| `a1.add(a2)` | Java rejects the call at compile time | The call compiles. A soldier must ignore it or report an error. |
| Trade-off | The caller must know it has a formation to add a child. | The caller can use one interface, even for operations that make no sense on a leaf. |

**Exam tip.** Both designs let the general call `unit.march()`. The difference is **who can manage children** with `add()`, `remove()` or `getChild()`.

If the caller only has a `Unit`, it can check `unit instanceof Formation` before adding a child. Another option from slide 19 is `getComposite()`, which returns the formation itself for a group and `null` for a leaf.

### State (s.20–22)

**The problem in plain words.** An object behaves differently depending on what "mode" it is in, so it seems to change class at run time. The naive code checks the mode in every method with a big conditional. Every new mode means editing every one of those conditionals.

**Analogy: a vending machine.** Pressing "dispense" does nothing with no coin inserted, gives a snack with a coin, and refunds when sold out. Same button, different behaviour, depending on the machine's state.

Agate example: `Campaign.calcCosts()` is a conditional:

```text
IF COMMISSIONED {a;b;c} IF ACTIVE {d;e;f} IF COMPLETED {g;h;i} IF PAID {j;k;l}
```

Every new state edits this method and every other method that switches on state.

**Solution:** move each branch into a subclass of an abstract state. The context (`Campaign`) holds a reference to its current state object and delegates to it. On a transition it swaps in a different state object.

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

Takeaway: `Campaign.calcCosts()` becomes `ref.calcCosts()`. A new state is a new subclass; no existing `if` to edit.

The same refactoring ("replace type code with State/Strategy", 22/23 Q3b) fixes Fowler's movie rental. There, `Customer.statement()` switches on `Movie.priceCode` (regular, children's, new release) to work out charges. After the refactoring, `Movie` holds a `Price` object, and each category's subclass overrides the charge and the frequent-renter points. A new category is a new subclass, and `statement()`/`htmlStatement()` never change.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Movie movie = new Movie("Example", Movie.REGULAR);
        System.out.println(movie.getCharge(3));
        movie.setPriceCode(Movie.NEW_RELEASE);
        System.out.println(movie.getCharge(3));
    }
}

class Movie {
    public static final int CHILDRENS = 2, NEW_RELEASE = 1, REGULAR = 0;
    private final String title;
    private Price price; // state object

    public Movie(String title, int priceCode) {
        this.title = title;
        setPriceCode(priceCode);
    }

    public void setPriceCode(int priceCode) { // the one remaining switch
        switch (priceCode) {
            case REGULAR:
                price = new RegularPrice();
                break;
            case CHILDRENS:
                price = new ChildrensPrice();
                break;
            case NEW_RELEASE:
                price = new NewReleasePrice();
                break;
            default:
                throw new IllegalArgumentException("Incorrect price code");
        }
    }

    public double getCharge(int daysRented) {
        return price.getCharge(daysRented);
    }

    public int getFrequentRenterPoints(int daysRented) {
        return price.getFrequentRenterPoints(daysRented);
    }
}

abstract class Price {
    abstract double getCharge(int daysRented);

    int getFrequentRenterPoints(int daysRented) {
        return 1;
    }
}

class RegularPrice extends Price {
    double getCharge(int d) {
        return d > 2 ? 2 + (d - 2) * 1.5 : 2;
    }
}

class ChildrensPrice extends Price {
    double getCharge(int d) {
        return d > 3 ? 1.5 + (d - 3) * 1.5 : 1.5;
    }
}

class NewReleasePrice extends Price {
    double getCharge(int d) {
        return d * 3;
    }

    int getFrequentRenterPoints(int d) {
        return d > 1 ? 2 : 1;
    }
}
```

One switch remains, in `setPriceCode()`, because something has to turn the code into an object. It is now in one place instead of in every method.

### Strategy (s.23–24)

**The problem in plain words.** You have several ways (algorithms) to do the same job and want to pick one at run time without `if`s everywhere.

**Analogy: getting to the airport.** Car, bus or train all achieve "get to the airport". You choose one based on cost or time; the trip itself does not care which.

Strategy has the **same structure as State** (a context holding a reference to an abstract class with swappable subclasses) but a **different intent**: a **family of interchangeable algorithms**, chosen by the client.

Slide example: `Context.learn()` calls `ref.evolve()` on an abstract `EvolutionaryComputation` with subclasses GeneticAlgorithms, GeneticProgramming, GrammaticalEvolution, EvolutionaryStrategies.

| | State | Strategy |
| --- | --- | --- |
| Varies | behaviour by internal state | the algorithm |
| Who swaps the object | the context itself, on transitions | usually the client, by configuration |
| Example | `Campaign.calcCosts()` | `Context.learn()` calls `evolve()` |

Takeaway: if you are asked to tell them apart, the class diagrams look identical. The difference is **why** the object changes and **who** changes it.

### GoF classification (s.29–31)

The GoF sort every pattern on two axes, so you can say where a pattern sits in one line.

- **Purpose** (what it is for): **creational** (creating objects), **structural** (composing groups of objects), **behavioural** (how objects communicate).
- **Scope** (how it is built): **class** patterns use inheritance, fixed at compile time; **object** patterns use delegation (one object forwarding work to another it holds), so relationships can change at run time and are more flexible.

| Scope \ Purpose | Creational | Structural | Behavioural |
| --- | --- | --- | --- |
| Class | Factory Method | Adapter (class) | Interpreter, Template Method |
| Object | Abstract Factory, Builder, Prototype, Singleton | Adapter (object), Bridge, Composite, Decorator, Facade, Flyweight, Proxy | Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Visitor |

Takeaway: most patterns are object patterns. Adapter is the only one in both rows (lecture K).

### Check yourself

**Q1.** Describe the pattern that "composes objects into tree structures to represent part-whole hierarchies" under Motivation, Applicability and Structure. (Final 23/24 Q2a)

**Answer.**

- Composite. Motivation: many structures are trees of individuals and groups (soldiers, squads and the army); clients should not need type tests to tell one object from a group.
- **Applicability.** represent part-whole hierarchies, and let clients treat individual and composite objects uniformly.
- **Structure.** abstract `Component` declares the operation (and, for transparency, `add/remove/getChild`).
- `Leaf` implements the operation.
- `Composite` inherits from `Component`, aggregates `0..*` Components and implements the operation by forwarding it to each child.
- `Client` depends only on `Component`.

**Q2.** How would you draw and implement the army hierarchy? Justify safety or transparency.

**Answer.**

- **Structure.** Both `Formation` and `Soldier` implement `Unit`. A formation holds zero or more units. The general only needs the `Unit` interface.
- **Behaviour.** A formation calls `march()` on each child. A soldier performs the action directly.
- **Safety.** Only formations can hold children. The compiler prevents treating a soldier as a container.
- [Apply the same structure to the original 23/24 Q2b–c](past-papers.html#final-23-24-q2b).

**Q3.** Refactor the movie rental so new categories and `htmlStatement()` can be added: name the pattern, draw it and write `Movie`. (Final 22/23 Q3b)

**Answer.**

- State (or Strategy).
- **Diagram.** `Customer` 1 → `*` `Rental` → 1 `Movie`; `Movie` → 1 abstract `Price` with `getCharge(daysRented)` and `getFrequentRenterPoints(daysRented)`; `RegularPrice`, `ChildrensPrice` and `NewReleasePrice` extend `Price`.
- `Movie` keeps the price code constants, sets the right `Price` in `setPriceCode()` and delegates `getCharge()` and `getFrequentRenterPoints()` to it.
- `statement()` and `htmlStatement()` just call `movie.getCharge(days)`, so a new category is one new `Price` subclass and no switch in `Customer`.

## I · Interceptor part 1
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442061/View) · 23 slides

Interceptor is an **architectural pattern** (a pattern for the shape of a whole system or framework, bigger than a GoF class-level pattern) from the POSA2 book (Schmidt et al., *Pattern-Oriented Software Architecture* vol. 2). It answers one question: how do you let *other people* add new services to your framework after you have shipped it, without changing the framework's code? The answer is to open up "hooks" at chosen moments in the framework's processing and let outsiders plug code into them. This part covers the why and the what: the motivating ORB example, the options for extending a framework, the pattern's problem and solution, its six participants (as a class diagram and CRC cards), how they interact at run time, its links to patterns you know, its consequences, and the list of seven implementation steps that lecture J works through.

#### The four ideas you need first

Read this before anything else in I or J. Every later section uses these words.

**Framework.** A piece of reusable software that runs *your* code inside *its* flow. You do not call a framework the way you call a library; it calls you. Example: an ORB (below) takes your method call, turns it into bytes, sends it over the network and hands back the result. The order of those steps belongs to the framework, not to you.

**Interception point.** A specific moment in the framework's processing where outside code is allowed to run. "Just before the request is turned into bytes" is one. "Just after the reply arrives" is another. The framework designer chooses these moments in advance and promises to stop at each one and say "anyone want to do something here?".

**Context object.** When the framework stops at an interception point, it hands the outside code a small object describing *what is happening right now*: which host the request is going to, which method, its parameters. Through this object the outside code can **read** that state and, at some points, **change** it (for example, redirect the request to a different host). The outside code never touches the framework's internals directly; it only sees what the context object exposes.

**Dispatcher.** The object at each interception point that keeps a **list of who signed up** to run there, and calls each of them in turn when the moment comes. The framework does not know the list; it only tells the dispatcher "we are at this point, here is the context", and the dispatcher does the rest.

**The outside code itself** is called an **interceptor** (its interface) or **concrete interceptor** (a real implementation such as a logger). The service it provides is called an **out-of-band service**: extra work done *beside* the main job (logging, security, timing), not *as* the main job.

**Analogy: a parcel conveyor in a sorting office.** The conveyor is the framework: parcels move along a fixed route. At certain spots the office has built inspection stations: those are the interception points. Outside companies (customs, a tracking firm, a fraud checker) can sign up to work at a station: they are the concrete interceptors. Each station has a supervisor with a clipboard of who signed up; when a parcel arrives, the supervisor calls each signed-up inspector in turn: that is the dispatcher. Each inspector is handed a window onto the parcel's label. At some stations the window is read only (look, note it down); at others they may rewrite the address (send it to a different depot): that window is the context object. The conveyor itself never changes when a new inspector signs up.

```text
 framework's normal flow:  [call] --> (point A) --> [marshal] --> (point B) --> [send]
                                         |                           |
                                     dispatcher A                dispatcher B
                                     calls each                  calls each
                                     registered                  registered
                                     interceptor,                interceptor,
                                     passing a context           passing a context
```

### The motivating scenario: an ORB (s.5–6)

The lecture's running example is an ORB, so first what that is. An **Object Request Broker (ORB)** is middleware (software that sits between a client and a server) that lets a program call a method on an object living on another machine as if it were local. It follows the **Broker** architecture from lecture D1. A software house is building one (s.5).

What the ORB already does (its "kernel", the core services) (s.5–6):

- **marshalling and unmarshalling** service requests (turning a method call and its arguments into bytes for the network, and back again),
- **connection management**,
- **security**.

What applications using the ORB may also need (s.5): **transaction support, load balancing, a trader** (a service that finds servers by the properties of the service they offer), **logging**, and so on. These are called **out-of-band services**: they are not part of the request's normal ("in-band") path, they sit beside it.

How middleware frameworks work (s.6):

- An **Interface Definition Language (IDL)** describes the remote interface. A compiler generates **stubs** (client-side proxies) and **skeletons** (server-side proxies), as long as a language binding exists (a mapping from the IDL to your programming language).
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

Takeaway: a call passes through several framework steps on each side. Each step is a possible place to plug in an extra service.

The slide's picture (s.5) shows a CLIENT ORB and a SERVER ORB joined by the network, each with two "plug" points. On each side a **Security Service** and a **Logging Service** are plugged into those points (logging drawn dashed, as an optional add-on).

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

The ORB is only the textbook example. The same need shows up in any product you ship to customers. Say you release or sell an application, and one customer needs a bespoke **logging** service. Instead of writing it for them, build the Interceptor pattern into the application so the customer can write the logging as an out-of-band service and plug it in (s.7). The slide shows "Application without logging service" plus a separate "Logging Service" that plugs in.

Explain how you demonstrated Interceptor in your module project (e.g., the gym membership project used logging as an out-of-band service). See J s.5.

### Three options for extending a framework (s.8)

So a framework needs new services it did not ship with. Who adds them, and where? The lecture compares three answers. The first two fail, which is why the pattern exists.

| Option | Idea | Problem |
| --- | --- | --- |
| 1 | Framework developers build in every possible service | Infeasible: you cannot anticipate and integrate all services at design time; the framework also becomes bloated |
| 2 | Client developers add the extra services inside their own applications, using the framework's public API | The slide leaves this as "???". The answer: the public API hides the framework's internal events (e.g. the moment just before a request is marshalled), so the service cannot hook in where it needs to; every application re-implements the same service, so there is duplication and no reuse; and the service code is tangled with the application's functional code |
| 3 | Make the framework a **kernel** of core services that also supports **transparent extension** by integrating services from third parties | This is the Interceptor solution |

"Transparent" means the framework and existing applications do not change and do not need to know the new service exists.

Takeaway: option 3 is a middle path. The framework does not contain every service (option 1) and does not leave applications helpless (option 2); it provides the plug points.

### Context, problem and forces (s.9)

Patterns are written in a fixed form: the **context** (the situation you are in), the **problem**, and the **forces** (the competing requirements any good solution must balance). Here they are for Interceptor.

**Context:** developing frameworks that can be extended transparently.

**Problem** (the forces):

- A framework should allow additional services to be integrated **without restructuring the system architecture**.
- Integration should **not affect existing services or applications** that use the framework.
- Applications using a framework may need to **monitor and control** the framework's behaviour. Example: an application may use the **Reflection** pattern to monitor fault-tolerance strategies and the **Strategy** pattern to change them. (Reflection: a program inspecting its own structure or behaviour while running.)

### Solution (s.12–13)

The solution in one sentence: **the framework announces chosen events, outsiders register to hear them, and when an event happens the framework calls them back with a context object they can use to look at and steer the framework.** The slide gives it in three headline points, then in detail.

1. Out-of-band services **register with the framework through predefined interfaces**.
2. The framework **triggers** those services when certain events fire.
3. The framework's implementation is **opened** so out-of-band services can access and control certain aspects of its behaviour.

In detail:

- For a specified set of events that the framework processes, **define and expose an interceptor callback interface**. Applications derive **concrete interceptors** from it to implement out-of-band services that process those events (s.12). A **callback** is a method you hand to someone else so that *they* call it later, when something happens.
- Provide a **dispatcher** that lets applications register their concrete interceptors with the framework (s.12).
- When an event occurs, the framework notifies the appropriate dispatcher, which invokes the callback of each registered concrete interceptor (s.13).
- The **Command** design pattern is the OO pattern for callbacks (s.13): each interceptor is effectively a command object the framework holds and executes later without knowing its class.
- Define **context objects** that let a concrete interceptor **introspect and control** certain aspects of the framework (s.13). Context objects provide methods to **access and modify** the framework's internal state. They can be passed to concrete interceptors when the framework dispatches them. (*Introspect* = look inside and read the current state.)

### Structure (s.14)

The class diagram shows the six participants and how they connect. You should be able to draw it from memory. Before reading it, recall the four ideas above: the **framework** owns **dispatchers**, the **application** creates **interceptors** and registers them with a dispatcher, and interceptors talk to the framework only through a **context**.

The diagram to learn. It uses the same names as the Java later in this lecture (`eventCallback`, `dispatch`) and matches the [revision sheet](revision.html#interceptor):

```mermaid
classDiagram
  class Interceptor {
    <<interface>>
    +eventCallback(ContextObject)
  }
  class Dispatcher {
    +register(Interceptor)
    +remove(Interceptor)
    +dispatch(ContextObject)
  }
  ConcreteFramework "1" *-- "*" Dispatcher : owns
  Dispatcher o-- "0..*" Interceptor : callbacks
  Interceptor <|.. ConcreteInterceptor
  ConcreteInterceptor ..> ContextObject : uses
  ConcreteFramework ..> ContextObject : creates
  ContextObject --> ConcreteFramework : query and control
  Application ..> ConcreteInterceptor : creates
  Application ..> Dispatcher : registers
```

How to read it, relationship by relationship:

- **ConcreteFramework owns `*` Dispatchers** (composition: filled diamond on the framework). There can be one dispatcher per interception group (a set of related interception points, defined in J step 2).
- **Dispatcher holds `0..*` Interceptors** (aggregation: hollow diamond on the dispatcher). The list is typed by the interface, never by a concrete class.
- **ConcreteInterceptor realises Interceptor** (dashed line, hollow triangle).
- **ConcreteInterceptor uses ContextObject** (dashed arrow): inside a callback it reads and changes framework state through the context.
- **ConcreteFramework creates ContextObject** (dashed arrow) when an event fires.
- **ContextObject points back at ConcreteFramework** (solid arrow, "query and control"): it reads and steers the framework on the interceptor's behalf.
- **Application creates ConcreteInterceptor and registers it with the Dispatcher** (two dashed arrows).

Takeaway: there is **no arrow from the framework to any concrete interceptor**. The framework knows only dispatchers and contexts. That missing arrow is the whole point: new services never change the framework.

**Drawing it by hand.** Draw it as one column, as above: Application, ConcreteInterceptor, ContextObject, ConcreteFramework, Dispatcher, Interceptor. ContextObject and ConcreteFramework sit in the middle with two arrows between them, forming a loop: the framework creates the context, and the context reaches back into the framework. Two long arrows run down the sides: Application registers with the Dispatcher, and ConcreteInterceptor implements Interceptor. Three mistakes to avoid:

1. The aggregation diamond sits on the **Dispatcher** and the line ends at the **Interceptor interface**, not at ConcreteInterceptor.
2. Framework to Dispatcher is **composition** (filled diamond), not a dashed arrow.
3. ConcreteInterceptor to Interceptor is a **dashed** line; a solid line would mean extending a class.

**What the slide has that you can leave out** (s.14). The POSA2 diagram on the slide writes the callbacks as `event1_callback()` and `event2_callback()`, one per interception point. It also lists `set_value()`, `get_value()` and `consume_service()` on the context, `service()`, `event()` and `access_internals()` on the framework, and `iterate_list()` on the dispatcher. It draws Application as composing its concrete interceptors. If a question asks for the POSA2 method names, use those.

### Participants as CRC cards (s.15–17)

The slides give each participant as a **CRC card** (Class-Responsibility-Collaborator): a small card naming the class, what it is responsible for, and which other classes it works with. It is the "who does what" view of the same six classes you just saw in the diagram.

| Class | Responsibility | Collaborator |
| --- | --- | --- |
| **Concrete Framework** | Defines application services. Integrates dispatchers that let applications intercept events. Delegates events to its associated dispatchers. | Dispatcher |
| **Interceptor** | Defines an interface for out-of-band services. | (none) |
| **Concrete Interceptor** | Implements a specific out-of-band service. Uses the context object to control the concrete framework. | Context Object |
| **Dispatcher** | Lets applications register and remove concrete interceptors. Dispatches registered concrete interceptor callbacks when events occur. | Interceptor, Application |
| **Context Object** | Lets services obtain state information from the concrete framework. Lets services control certain behaviours of the concrete framework. | Concrete Framework |
| **Application** | Runs on top of the concrete framework. Instantiates concrete interceptors and registers them with dispatchers. | Dispatcher, Concrete Interceptor |

(s.15–17)

In the sorting-office analogy: the conveyor is the Concrete Framework, the job description for inspectors is the Interceptor, the customs company is a Concrete Interceptor, the station supervisor is the Dispatcher, the label window is the Context Object, and the business that hires customs and signs them up is the Application.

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

"Dynamics" means how the participants behave over time: who calls whom, in what order. There are two phases. **Set-up**: dispatchers are created and interceptors are registered, once. **Each event**: the framework creates a context and the call goes framework → dispatcher → each interceptor → context → framework, then the framework carries on.

The POSA2 sequence diagram (s.10), cut down to the eight messages worth drawing in the exam:

```mermaid
sequenceDiagram
  participant A as Application
  participant CI as ConcreteInterceptor
  participant CO as ContextObject
  participant D as Dispatcher
  participant F as ConcreteFramework
  F->>D: 1 create
  A->>CI: 2 create
  A->>D: 3 attach(interceptor)
  Note right of F: event() arrives
  F->>CO: 4 create
  F->>D: 5 callback(context)
  loop each registered interceptor
    D->>CI: 6 event_callback(context)
    CI->>CO: 7 get_value()
    CO->>F: 8 access_internals()
  end
```

**How to remember it.** The senders go **F, A, A**, then **F, F, D, I, C**.

- **Set-up (1–3):** the framework creates its dispatcher; the application creates an interceptor and attaches it.
- **Event (4–5):** the framework creates a context and hands it to the dispatcher.
- **Loop (6–8):** the dispatcher calls each interceptor, the interceptor asks the context, and the context reaches into the framework.

**What the slide has that you can leave out.** The dashed return arrows (optional in UML), `iterate_list()` (the loop box says it), and a second pass where the interceptor calls `consume_service()` on the context to *change* the framework. Cover that last one with a sentence under the diagram: "the interceptor can also call `consume_service()` on the context to change the framework's behaviour."

Two details markers check: the **framework** creates both the dispatcher and the context object, and the interceptor **never calls the framework directly**; it always goes through the context.

The steps in words, with the slide's design questions answered (s.11):

1. **The framework creates its dispatcher(s).** *One or many?* One dispatcher per interception group is typical (e.g. one for outgoing requests, one for incoming replies), so each has a small, focused interface. A single dispatcher is simpler but its interface grows with every event.
2. **The application creates concrete interceptors (the out-of-band services) and registers them with the dispatcher** (`attach()` / `register()`). *What is the interceptor interface?* One callback hook method per interception point, each taking a context object. (A **hook method** is a method the framework promises to call at a set moment, left for others to fill in.) *Who implements the interceptor?* The application developer (a third party), not the framework developer. The framework only defines the interface. The dispatcher also implements it (J s.27).
3. **An event occurs. The framework creates a context object**: a handle that lets the out-of-band service query and control the framework. *What is the context object's API?* Getters for the state relevant to that event and, for writer interception points (points where changes are allowed), setters and service methods (J s.19–22).
4. **The framework calls back the dispatcher**, passing a reference to the context object. *How is the callback implemented?* With the Observer pattern: the dispatcher is registered with the framework and the framework calls its hook method (J s.28). Command is the underlying callback idea (s.13).
5. **The dispatcher calls back each registered concrete interceptor** in turn (`iterate_list()`), passing the context object.
6. **The concrete interceptor queries the framework and invokes framework services via the context object** (`get_value()`, `consume_service()`), which internally calls `access_internals()` on the framework.
7. Further callbacks follow for other interceptors; then control returns to the framework, which carries on with its normal processing.

The two "calls back" are the heart of the pattern: framework to dispatcher, dispatcher to interceptors. The framework never knows which concrete interceptors exist.

### How Interceptor relates to patterns you already know

Interceptor is built out of smaller patterns from earlier lectures. Spotting them makes the design easier to remember and gives you extra marks in a "relate it to other patterns" question.

| Pattern | Where it appears in Interceptor |
| --- | --- |
| Observer (D2) | Interceptor = observer, hook method = `update()`, dispatcher = subject with attach/detach (J s.24, s.28) |
| Command (G) | The callback mechanism: an object the framework holds and invokes without knowing its class (s.13) |
| Strategy (H) | The dispatcher's order of calling interceptors (FIFO, LIFO, priority) can be a strategy (J s.28); applications can swap framework strategies (s.9) |
| Singleton (H) | The dispatcher is often reached via `theInstance()` (J s.30); a preallocated singleton context (J s.28) |
| Proxy | The dispatcher acts like a dynamic proxy between framework and interceptors (J s.32) |
| Broker (D1) | The framework being extended in the running example |

Takeaway: the closest relative is Observer. A dispatcher is a subject; interceptors are observers that also get a context object to act on.

### Consequences (s.18–20)

What you gain and what it costs. Each benefit follows from the plug-point design; each liability comes from letting outside code run inside the framework.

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

Real systems that use the pattern, useful as one-line evidence in an answer:

- All middleware platforms.
- GlassFish (`javax.interceptor`).
- Apache Tomcat (cluster interceptors).
- Document Interceptor for SharePoint.
- Microsoft Internet Explorer, to register plug-ins for specific media types.

### The seven implementation steps (s.22)

Knowing the participants is not enough; you also need a recipe for building the pattern into a real framework. POSA2 gives seven steps. Lecture J works through each in detail. Memorise the list in order:

1. Model the internal behaviour of the framework.
2. Identify and model interception points.
3. Specify the context objects.
4. Specify the interceptors.
5. Specify the dispatchers.
6. Implement the callback mechanisms in the concrete framework.
7. Implement the concrete interceptors.

A way to remember the order: **M**odel, **P**oints, **C**ontext, **I**nterceptor, **D**ispatcher, **C**allbacks, **C**oncrete ("My Points Can Interest Dull Coders Considerably").

**Why this order.** Each step needs the one before it. You need the framework's behaviour before you can find points in it; you need the points before you can say what each point's context offers; you need the contexts before you can write the hook signatures that take them; you need the hooks before the dispatcher can call them; and only then can the framework call the dispatchers and the application write real interceptors.

### The pattern in Java: interceptor and dispatcher

Lecture I has no code on its slides, but an exam answer needs some. This is the smallest program that has all six participants, using the names from the structure diagram. Lecture J builds the same thing with the ORB's names ([step 4](lecture-j.html#step-4-specify-the-interceptors-s24) and [step 5](lecture-j.html#step-5-specify-the-dispatchers-s2527)). The comment numbers match the eight messages in the sequence diagram above.

**How to write it from memory.** Work through the participants in dependency order:

1. **Interceptor**: an interface with one hook method per event, taking the context object.
2. **Context object**: holds a reference to the framework and forwards each getter or setter to it.
3. **Dispatcher**: a list, `register` adds, `remove` removes, `dispatch` loops over the list calling the hook.
4. **Concrete framework**: owns a dispatcher; when an event occurs it creates a context and calls `dispatch`.
5. **Concrete interceptor**: implements the hook and uses only the context.
6. **Application** (`main`): creates the interceptor and registers it.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ConcreteFramework framework = new ConcreteFramework();
        Interceptor logger = new LoggingInterceptor(); // 2 create
        framework.dispatcher.register(logger); // 3 attach
        framework.event("credit(100)");
    }
}

interface Interceptor {
    void eventCallback(ContextObject context);
}

class ContextObject {
    private final ConcreteFramework framework;

    ContextObject(ConcreteFramework framework) {
        this.framework = framework;
    }

    String getValue() {
        return framework.accessInternals(); // 8 access_internals
    }
}

class Dispatcher {
    private final List<Interceptor> interceptors = new ArrayList<>();

    public synchronized void register(Interceptor i) {
        interceptors.add(i);
    }

    public synchronized void remove(Interceptor i) {
        interceptors.remove(i);
    }

    public void dispatch(ContextObject context) {
        List<Interceptor> copy;
        synchronized (this) {
            copy = new ArrayList<>(interceptors);
        }
        for (Interceptor i : copy) i.eventCallback(context); // 6 event_callback
    }
}

class ConcreteFramework {
    final Dispatcher dispatcher = new Dispatcher(); // 1 create
    private String request;

    void event(String request) {
        this.request = request;
        ContextObject context = new ContextObject(this); // 4 create
        dispatcher.dispatch(context); // 5 callback
        System.out.println("framework carries on with " + request);
    }

    String accessInternals() {
        return request;
    }
}

class LoggingInterceptor implements Interceptor {
    public void eventCallback(ContextObject context) {
        System.out.println("log: " + context.getValue()); // 7 get_value
    }
}
```

**Why `dispatch` loops over a copy.** `register` and `remove` are `synchronized` because the application may call them on one thread while the framework dispatches on another. `dispatch` takes the lock only long enough to copy the list, then calls the interceptors outside the lock, for two reasons:

- **The list can change during the loop.** An interceptor may remove itself, or another thread may register one. Looping over the live list would then throw `ConcurrentModificationException` or skip an entry. The copy is a fixed snapshot.
- **The lock is not held while third-party code runs.** A slow or blocked interceptor would otherwise stop everyone else from registering or removing.

The slides use `Vector`, `addElement` and `removeElement` (J s.26); `ArrayList` is the modern equivalent and either is accepted.

### Check yourself

**Q1.** Describe the Interceptor architectural pattern: context, problem, solution. Name the six participants and give each one's responsibilities.

**Answer.**

**Context.** Applications need to extend a framework while it is running.

**Problem.** A new service, such as auditing, needs to observe or influence the framework. Existing applications must keep working, and adding the service should require no restructuring.

**Solution.**

1. The framework defines a callback interface for selected events.
2. The application implements a service and registers it with the dispatcher.
3. When an event occurs, the framework creates a context object and calls the dispatcher.
4. The dispatcher calls each registered interceptor. Each uses the context to read or change the state the framework exposes.

**Six participants and their responsibilities**

- **Concrete Framework** provides the core services, detects events and hands them to its dispatcher.
- **Interceptor** defines the callback interface for an out-of-band service.
- **Concrete Interceptor** implements one such service and uses the context to inspect or influence the framework.
- **Dispatcher** registers and removes interceptors, then invokes the registered callbacks when an event occurs.
- **Context Object** exposes the state and operations a callback can use for this event.
- **Application** runs on the framework, creates concrete interceptors and registers them.

**Q2.** Draw the structural (class) diagram of Interceptor.

**Answer.**

- Six classes. `ConcreteFramework` owns `*` `Dispatcher`s (composition) and creates `ContextObject`s (dashed arrow).
- `Dispatcher` (`register(Interceptor)`, `remove(Interceptor)`, `dispatch(ContextObject)`) holds `0..*` `Interceptor`s (aggregation), typed by the interface.
- `Interceptor` is an interface with `eventCallback(ContextObject)`.
- `ConcreteInterceptor` realises `Interceptor` (dashed line, hollow triangle) and uses `ContextObject`.
- `ContextObject` points back at `ConcreteFramework` to query and control it.
- `Application` creates `ConcreteInterceptor`s and registers them with the `Dispatcher`.
- The slide's POSA2 names (`event1_callback()`, `get_value()`, `consume_service()`, `access_internals()`) are also acceptable.

**Q3.** Give the benefits and liabilities of Interceptor, with an example of layer symmetry and of an interception cascade.

**Answer.**

- **Benefits.** extensibility and flexibility (evolve without breaking APIs); separation of the functional path from the meta path; monitoring and control of the framework (unobtrusive logging); layer symmetry; reusability of general-purpose interceptors.
- **Liabilities.** designing the interceptor APIs and their semantics is hard; malicious or erroneous interceptors run inside the framework; interception cascades can cause infinite recursion.
- **Layer symmetry.** a client-side interceptor encrypts parameters at PreMarshalOutRequest and the server-side interceptor decrypts them at PostMarshalInRequest.
- **Cascade.** a logging interceptor that sends each log entry as a remote call through the same ORB re-triggers the outgoing-request interception point, which logs again, without end.

## J · Interceptor part 2
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445786/View) · 37 slides

Part 1 said *what* Interceptor is: a framework that stops at chosen moments (interception points), hands a context object to a dispatcher, and the dispatcher calls every registered interceptor. This part says *how to build it*, using POSA2's seven steps on the client side of an ORB. Each step answers one design question in order: what does the framework do (1), where may outsiders hook in (2), what may they see and change there (3), what methods do they implement (4), who keeps the list and calls them (5), how does the framework call that list (6), and what does a real interceptor look like (7). After the steps come a complete Java example with its class and sequence diagrams, the full client-plus-server request path, links to other patterns, and a checklist for exam answers.

### Step 1: model the internal behaviour of the framework (s.12)

You cannot decide where to let outsiders in until you know what the framework does, step by step. So step 1 draws the framework's behaviour as a **state machine**: the states it can be in and the transitions between them. A **composite state machine** is one where some states contain their own smaller state machine inside (here, Binding and Sending and Receiving each have sub-steps).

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

Takeaway: every arrow in this diagram is a candidate interception point. Step 2 chooses which ones to open.

### Step 2: identify and model interception points (s.13–18)

With the framework's behaviour drawn, step 2 picks the moments where outsiders may hook in. An **interception point** is a transition in the state machine (a move from one state to another) at which the framework will pause and call registered interceptors. This step finds those transitions, decides which are look-only and which allow changes, adds them to the state machine, and groups related ones together.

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

An **interception group** is a set of interception points that belong to the same activity (here, sending one request). Grouping keeps each interface small. Each group will get **one interceptor interface** (step 4) and usually **one dispatcher** (step 5).

### Step 3: specify the context objects (s.19–23)

Step 2 decided *where* interceptors run. Step 3 decides *what they can see and do* when they get there. Recall that a **context object** is the window an interceptor gets onto the framework at an interception point: getters to read the current state, and (at writer points only) setters or service methods to change it. Three questions: what goes in each context (3.1), how many context types to have (3.2), and how to hand them over (3.3).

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
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        UnmarshaledRequest request = new Request("server", 80, "Account", "credit");
        request.setHost("backup");
        System.out.println(request.getHost());
    }
}

interface UnmarshaledRequest {
    String getHost();
    void setHost(String host); // writer: redirect for load balancing
    long getPort();
    void setPort(long newPort);
    String getObjName();
    void setObjName(String newName);
    String getMethod();
    void setMethod(String name);
    void addInfo(Object info); // out-of-band data: security token, tx context
    // ...
}

class Request implements UnmarshaledRequest {
    String host;
    long port;
    String objName;
    String method;
    final List<Object> info = new ArrayList<>();
    byte[] bytes;

    Request(String host, long port, String objName, String method) {
        this.host = host;
        this.port = port;
        this.objName = objName;
        this.method = method;
    }

    public String getHost() {
        return host;
    }

    public void setHost(String host) {
        this.host = host;
    }

    public long getPort() {
        return port;
    }

    public void setPort(long port) {
        this.port = port;
    }

    public String getObjName() {
        return objName;
    }

    public void setObjName(String name) {
        objName = name;
    }

    public String getMethod() {
        return method;
    }

    public void setMethod(String name) {
        method = name;
    }

    public void addInfo(Object item) {
        info.add(item);
    }
}
```

The slides do not list `MarshaledRequest`'s methods. A reasonable version for the exam, consistent with the reader set (PostMarshalOutRequest is a reader point):

```java
public class Main {
    public static void main(String[] args) throws Exception {
        MarshaledRequest request = new Packet();
        System.out.println(request.getMethod() + " at " + request.getHost() + ":"
            + request.getPort());
    }
}

interface MarshaledRequest {
    String getHost();
    long getPort();
    String getMethod();
    byte[] getBytes(); // the marshalled request, read only
}

class Packet implements MarshaledRequest {
    public String getHost() {
        return "server";
    }

    public long getPort() {
        return 80;
    }

    public String getMethod() {
        return "credit";
    }

    public byte[] getBytes() {
        return getMethod().getBytes();
    }
}
```

**3.3 Determine how to pass context objects** (s.23).

| Strategy | How | Cost |
| --- | --- | --- |
| Per registration | The context object is passed **once** to the concrete interceptor when it registers; the interceptor keeps it | Cheap; the context must then stay valid and reflect the current event |
| Per event | A context object is passed on **every** callback | Higher overhead from repeated creation and deletion of context objects |

Which you choose is usually determined by the number of context interfaces (s.23): with many specific context types, per-event passing is natural (each event has its own context type); with one general context, per-registration works.

Takeaway for step 3: open as little as each point needs. Every setter you add is something a buggy interceptor can break.

### Step 4: specify the interceptors (s.24)

Now that the contexts exist, you can write the **interceptor interface**: the methods every out-of-band service must implement so the framework can call it. Each method is a **hook** for one interception point and takes that point's context object as its parameter. Application developers will implement this interface; the framework developer only defines it.

- An interceptor defines a **generic interface** that the concrete framework uses, via dispatchers, to invoke concrete interceptors when interception points are triggered.
- **One interceptor is defined for each interception group.**
- **One designated callback hook method** (a signature) is specified for **each interception point** in the group.
- The interceptor corresponds to the **observer** participant of the **Observer** pattern. The hook method plays the role of `update()`.

Interface for the OutRequest group (s.24):

```java
public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestInterceptor logger = new LoggingInterceptor();
        logger.onPreMarshalRequest(new UnmarshaledRequest());
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context); // PreMarshalOutRequest
    void onPostMarshalRequest(MarshaledRequest context); // PostMarshalOutRequest
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

The slide spells the second hook `onPostMarshaledRequest` on s.24 and `onPostMarshalRequest` on s.30. Use one name consistently; these notes use `onPostMarshalRequest`.

The matching interface for the InReply group, built the same way (not on the slides):

```java
public class Main {
    public static void main(String[] args) throws Exception {
        ClientReplyInterceptor logger = new Logger();
        logger.onPreMarshalReply(new MarshaledReply());
        logger.onPostMarshalReply(new UnmarshaledReply());
    }
}

interface ClientReplyInterceptor {
    void onPreMarshalReply(MarshaledReply context); // PreMarshalInReply: reader
    void onPostMarshalReply(
        UnmarshaledReply context); // PostMarshalInReply: reader + writer
}

class MarshaledReply {}

class UnmarshaledReply {}

class Logger implements ClientReplyInterceptor {
    public void onPreMarshalReply(MarshaledReply c) {
        System.out.println("Received bytes");
    }

    public void onPostMarshalReply(UnmarshaledReply c) {
        System.out.println("Decoded reply");
    }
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

Interceptors need somewhere to sign up, and something must call them all when the moment comes. That is the **dispatcher**: one per interception group, holding the list of registered interceptors. Step 5 designs its two faces: the side applications use to **register and remove** interceptors (5.1), and the side the framework uses to **trigger** them (5.2).

**5.1 Specify the interceptor registration interface** (s.25).

- To implement different callback policies, applications can pass a **priority token** when registering concrete interceptors. It determines the **invocation order** when several interceptors are registered with the same dispatcher.
- A **helper class** can automate the registration process.

The slide's dispatcher (s.26), fixed (`synchonized` is misspelt on the slide; generics added):

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher d = new ClientRequestDispatcher();
        LoggingInterceptor logger = new LoggingInterceptor();
        d.registerClientRequestInterceptor(logger);
        d.dispatchClientRequestInterceptorPreMarshal(new UnmarshaledRequest());
        d.removeClientRequestInterceptor(logger);
    }
}

class ClientRequestDispatcher {
    Vector<ClientRequestInterceptor> interceptors_ = new Vector<>();

    public synchronized void registerClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.addElement(i);
    }

    public synchronized void removeClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.removeElement(i);
    }

    public void dispatchClientRequestInterceptorPreMarshal(
        UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> interceptors;
        synchronized (this) {
            interceptors = new Vector<>(interceptors_);
        }
        for (int i = 0; i < interceptors.size(); i++) {
            ClientRequestInterceptor ic = interceptors.elementAt(i);
            ic.onPreMarshalRequest(context);
        }
    }

    // ...
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}
```

`synchronized` matters: the application may register interceptors from one thread while the ORB dispatches on another.

**5.2 Specify the dispatcher callback interface** (s.27).

- When an interception event occurs, the framework calls back to the dispatcher.
- The dispatcher then calls the designated hook method of each registered concrete interceptor.
- A dispatcher often offers the framework **the same interface** that its interceptors offer to the dispatcher:

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher.theInstance().register(new LoggingInterceptor());
        ClientRequestDispatcher.theInstance().onPreMarshalRequest(
            new UnmarshaledRequest());
    }
}

class ClientRequestDispatcher implements ClientRequestInterceptor {
    private static final ClientRequestDispatcher instance =
        new ClientRequestDispatcher();
    private final Vector<ClientRequestInterceptor> interceptors = new Vector<>();

    public static ClientRequestDispatcher theInstance() {
        return instance;
    }

    public synchronized void register(ClientRequestInterceptor i) {
        interceptors.add(i);
    }

    public synchronized void remove(ClientRequestInterceptor i) {
        interceptors.remove(i);
    }

    public void onPreMarshalRequest(UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPreMarshalRequest(context);
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPostMarshalRequest(context);
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

Benefits (s.27):

- **Streamlines performance through delegation**: the framework calls `dispatcher.onPreMarshalRequest(context)`, and the dispatcher just forwards to each interceptor. The framework treats the dispatcher as if it were one interceptor (this is also the Composite idea: a group behind the same interface).
- **Localises the modifications** needed when the dispatcher interface changes. Example: adding a new interception point means adding one method to the interceptor interface; the compiler then shows every place (dispatcher and concrete interceptors) that must implement it.

### Step 6: implement the callback mechanisms in the concrete framework (s.28–29)

Steps 3 to 5 were interfaces. Step 6 wires them into the real framework: at each interception point, the framework's code must call its dispatcher, passing a context, and the dispatcher must loop over its interceptors. This is where thread safety matters, because interceptors can be registered on one thread while the framework is dispatching on another.

- Use the **Observer** pattern: dispatchers register with the concrete framework; when an interception event occurs, the framework calls back the designated method in the dispatcher (s.28).
- The context can be **passed as a parameter**, or the framework can use a **preallocated singleton** context (s.28).
- The dispatcher can use **Strategy** to let applications choose different callback strategies: **FIFO, LIFO, priority, Chain of Responsibility** (s.28). FIFO (first in, first out) calls interceptors in the order they registered; LIFO (last in, first out) calls the newest first; priority uses the token from step 5. With Chain of Responsibility each interceptor decides whether to pass the event on to the next.

The slide's dispatch method (s.29), fixed. On the slide the local variable `interceptors` shadows the field and clones itself; it should clone the field `interceptors_`:

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher d = new ClientRequestDispatcher();
        LoggingInterceptor logger = new LoggingInterceptor();
        d.registerClientRequestInterceptor(logger);
        d.dispatchClientRequestInterceptorPreMarshal(new UnmarshaledRequest());
        d.removeClientRequestInterceptor(logger);
    }
}

class ClientRequestDispatcher {
    Vector<ClientRequestInterceptor> interceptors_ = new Vector<>();

    public synchronized void registerClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.addElement(i);
    }

    public synchronized void removeClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.removeElement(i);
    }

    public void dispatchClientRequestInterceptorPreMarshal(
        UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> interceptors;
        synchronized (this) {
            interceptors = new Vector<>(interceptors_);
        }
        for (int i = 0; i < interceptors.size(); i++) {
            ClientRequestInterceptor ic = interceptors.elementAt(i);
            ic.onPreMarshalRequest(context);
        }
    }

    // ...
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}
```

Why copy the list inside `synchronized` and iterate outside it:

- **Consistency:** the iteration works on a stable snapshot. If an interceptor registers or removes an interceptor during its callback, the loop is not disturbed (no `ConcurrentModificationException`, no skipped element).
- **No deadlock and less blocking:** the lock is held only for the copy. Interceptors run third-party code that may take long or call back into the dispatcher; holding the lock during callbacks could block registrations or deadlock.

### Step 7: implement the concrete interceptors (s.30)

The last step is done by the **application developer**, not the framework developer: write a class that implements the interceptor interface (the actual out-of-band service, such as logging) and register it with the dispatcher. From then on the framework calls it at every matching event without knowing it exists.

The application developer writes the concrete interceptor and registers it. The slide uses an anonymous inner class and reaches the dispatcher as a **Singleton** with `theInstance()`. Fixed (`main` must be `public static void main(String[] args)`, `getObj()` should be `getObjName()`, `UnMarshaledRequest` should be `UnmarshaledRequest`):

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Client.main(args);
        ClientRequestDispatcher.theInstance()
            .dispatchClientRequestInterceptorPreMarshal(new UnmarshaledRequest());
    }
}

class Client {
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
        ClientRequestDispatcher.theInstance().registerClientRequestInterceptor(
            myInterceptor);
        // do work: remote calls now pass through myInterceptor
    }
}

class ClientRequestDispatcher {
    private static final ClientRequestDispatcher instance =
        new ClientRequestDispatcher();

    static ClientRequestDispatcher theInstance() {
        return instance;
    }

    Vector<ClientRequestInterceptor> interceptors_ = new Vector<>();

    public synchronized void registerClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.addElement(i);
    }

    public synchronized void removeClientRequestInterceptor(
        ClientRequestInterceptor i) {
        interceptors_.removeElement(i);
    }

    public void dispatchClientRequestInterceptorPreMarshal(
        UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> interceptors;
        synchronized (this) {
            interceptors = new Vector<>(interceptors_);
        }
        for (int i = 0; i < interceptors.size(); i++) {
            ClientRequestInterceptor ic = interceptors.elementAt(i);
            ic.onPreMarshalRequest(context);
        }
    }

    // ...
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

### The full worked ORB example in Java

The slides show each step as a fragment. This section puts all seven together into one small program, so you can see every participant in place and practise writing a complete answer. Read the comments: each block is labelled with the step it comes from.

All seven steps assembled into one program you could write in an exam. It is a toy client-side ORB with one interception group (OutRequest), a priority token, a writer interceptor (load balancer), a reader interceptor (logging) and a reader pair for latency timing. Network transport is faked by a print.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Application.main(args);
    }
}

// Step 3: context objects (one per interception point; passed per event)
interface UnmarshaledRequest {
    String getHost();
    void setHost(String host);
    long getPort();
    void setPort(long port);
    String getObjName();
    void setObjName(String name);
    String getMethod();
    void setMethod(String name);
    void addInfo(Object info);
}

interface MarshaledRequest {
    String getHost();
    String getMethod();
    byte[] getBytes();
}

// Step 4: one interceptor per group, one hook per point
interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

// Step 5: dispatcher with registration (priority token) and same interface as interceptors
class ClientRequestDispatcher implements ClientRequestInterceptor {
    private static final ClientRequestDispatcher instance =
        new ClientRequestDispatcher();
    private final List<Registration> registrations = new ArrayList<>();

    private record Registration(ClientRequestInterceptor interceptor, int priority) {}

    private ClientRequestDispatcher() {
    }

    public static ClientRequestDispatcher theInstance() {
        return instance;
    } // Singleton

    public synchronized void register(
        ClientRequestInterceptor interceptor, int priority) {
        registrations.add(new Registration(interceptor, priority));
        registrations.sort(
            (a, b) -> b.priority() - a.priority()); // higher priority first
    }

    public synchronized void remove(ClientRequestInterceptor interceptor) {
        registrations.removeIf(r -> r.interceptor() == interceptor);
    }

    private synchronized List<Registration> snapshot() {
        return new ArrayList<>(registrations);
    }

    // Step 6: framework calls these; dispatcher calls back each interceptor
    public void onPreMarshalRequest(UnmarshaledRequest context) {
        for (Registration r : snapshot())
            r.interceptor().onPreMarshalRequest(context);
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
        for (Registration r : snapshot())
            r.interceptor().onPostMarshalRequest(context);
    }
}

// Concrete framework: the client-side ORB
class ClientOrb {
    private final ClientRequestInterceptor dispatcher =
        ClientRequestDispatcher.theInstance();

    public String invoke(String host, long port, String objName, String method) {
        Request request = new Request(host, port, objName, method);
        dispatcher.onPreMarshalRequest(request); // PreMarshalOutRequest (R+W)
        request.bytes = marshal(request); // in-band work
        dispatcher.onPostMarshalRequest(request); // PostMarshalOutRequest (R)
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
        String host;
        long port;
        String objName;
        String method;
        final List<Object> info = new ArrayList<>();
        byte[] bytes;

        Request(String host, long port, String objName, String method) {
            this.host = host;
            this.port = port;
            this.objName = objName;
            this.method = method;
        }

        public String getHost() {
            return host;
        }

        public void setHost(String host) {
            this.host = host;
        }

        public long getPort() {
            return port;
        }

        public void setPort(long port) {
            this.port = port;
        }

        public String getObjName() {
            return objName;
        }

        public void setObjName(String name) {
            objName = name;
        }

        public String getMethod() {
            return method;
        }

        public void setMethod(String name) {
            method = name;
        }

        public void addInfo(Object item) {
            info.add(item);
        }

        public byte[] getBytes() {
            return bytes;
        }
    }
}

// Step 7: concrete interceptors written by the application developer
class LoadBalancingInterceptor implements ClientRequestInterceptor {
    private final String[] replicas = {"server-a", "server-b"};
    private int next = 0;

    public void onPreMarshalRequest(UnmarshaledRequest context) { // writer
        context.setHost(replicas[next]);
        next = (next + 1) % replicas.length;
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
    }
}

class SecurityTokenInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(
        UnmarshaledRequest context) { // writer: out-of-band data
        context.addInfo("token=abc123");
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
    }
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest context) { // reader
        System.out.println("LOG " + context.getObjName() + "." + context.getMethod()
            + " -> " + context.getHost());
    }

    public void onPostMarshalRequest(
        MarshaledRequest context) { // reader: start timer here
        System.out.println("LOG marshalled " + context.getBytes().length + " bytes");
    }
}

// Application
class Application {
    public static void main(String[] args) {
        ClientRequestDispatcher dispatcher = ClientRequestDispatcher.theInstance();
        dispatcher.register(new LoadBalancingInterceptor(), 3); // runs first
        dispatcher.register(new SecurityTokenInterceptor(), 2);
        dispatcher.register(new LoggingInterceptor(), 1); // sees the final host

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

The same program as a class diagram. Compare it with the generic diagram in lecture I: every generic participant has one concrete class here (the mapping is listed under the diagram).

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

The same first call as a sequence diagram, showing the two phases from lecture I: set-up (create and register interceptors), then one event (ORB → dispatcher → each interceptor → context). Only two interceptors are drawn to keep it readable.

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

The worked example covered only the client's outgoing request. A real remote call passes through all four interception groups: client OutRequest, server InRequest, server OutReply, client InReply. The diagram follows one call end to end.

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

The last slides place Interceptor among other patterns and ideas: the dispatcher's role as a level of indirection (Abstract Client), interception as a form of meta-programming, and named variants.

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

Interceptor is the most likely long question on this module. This is a checklist that pulls lectures I and J together into the parts a marker looks for.

A full-marks answer to "describe and apply Interceptor to X" usually has:

1. Context and problem in two sentences (transparent extension, out-of-band services, no restructuring).
2. The class diagram with six participants and the right relationships.
3. The sequence diagram: create dispatcher, create and register interceptor, event, create context, framework to dispatcher callback, dispatcher to interceptor callback, interceptor to context to framework.
4. The seven steps applied to X: name X's states (step 1), list its interception points with reader/writer (step 2), name the contexts and their methods (step 3).
5. Java: the interceptor interface, the context interface, the dispatcher (register, remove, dispatch over a copied list), one concrete interceptor, and the application registering it.
6. Two or three benefits and liabilities, each with a one-line example.

### Check yourself

**Q1.** List the seven steps to implement Interceptor and apply steps 1 and 2 to the client side of an ORB.

**Answer.**

**Seven implementation steps**

1. Model the framework’s internal behaviour.
2. Identify and model the interception points.
3. Specify the context objects.
4. Specify the interceptor interfaces.
5. Specify the dispatchers.
6. Implement callbacks in the framework.
7. Implement concrete interceptors.

**Step 1 applied to the client ORB**

- Model initialisation, idle, binding and shutdown. Binding includes proxy creation and connection, with a bind-error path.
- Model sending and receiving: marshal, transport, receive the result and demarshal. Include the transport-error path.

**Step 2 applied to the client ORB**

- Identify the binding transition and the transitions before and after marshalling the outgoing request and incoming reply.
- **Readers:** Binding visualises load. PostMarshalOutRequest starts the latency timer. PreMarshalInReply stops it.
- **Readers and writers:** PreMarshalOutRequest supports load balancing, preconditions and encryption. PostMarshalInReply supports postconditions, decryption and validation.
- Insert an intermediate state at each intercepted transition. Group the client hooks into OutRequest and InReply. The corresponding server groups are InRequest and OutReply.

**Q2.** Write the Java interceptor interface for the OutRequest group, the dispatcher with registration and a thread-safe dispatch method, and a concrete logging interceptor registered by the application.

**Answer.**

**Callback interface**

```java
public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestInterceptor logger = new LoggingInterceptor();
        logger.onPreMarshalRequest(new UnmarshaledRequest());
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

**Dispatcher**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher.theInstance().register(new LoggingInterceptor());
        ClientRequestDispatcher.theInstance().onPreMarshalRequest(
            new UnmarshaledRequest());
    }
}

class ClientRequestDispatcher implements ClientRequestInterceptor {
    private static final ClientRequestDispatcher instance =
        new ClientRequestDispatcher();
    private final Vector<ClientRequestInterceptor> interceptors = new Vector<>();

    public static ClientRequestDispatcher theInstance() {
        return instance;
    }

    public synchronized void register(ClientRequestInterceptor i) {
        interceptors.add(i);
    }

    public synchronized void remove(ClientRequestInterceptor i) {
        interceptors.remove(i);
    }

    public void onPreMarshalRequest(UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPreMarshalRequest(context);
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPostMarshalRequest(context);
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

**Logging interceptor**

```java
public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestInterceptor logger = new LoggingInterceptor();
        logger.onPreMarshalRequest(new UnmarshaledRequest());
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

**Application registration**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher.theInstance().register(new LoggingInterceptor());
        ClientRequestDispatcher.theInstance().onPreMarshalRequest(
            new UnmarshaledRequest());
    }
}

class ClientRequestDispatcher implements ClientRequestInterceptor {
    private static final ClientRequestDispatcher instance =
        new ClientRequestDispatcher();
    private final Vector<ClientRequestInterceptor> interceptors = new Vector<>();

    public static ClientRequestDispatcher theInstance() {
        return instance;
    }

    public synchronized void register(ClientRequestInterceptor i) {
        interceptors.add(i);
    }

    public synchronized void remove(ClientRequestInterceptor i) {
        interceptors.remove(i);
    }

    public void onPreMarshalRequest(UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPreMarshalRequest(context);
    }

    public void onPostMarshalRequest(MarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        }
        for (ClientRequestInterceptor i : copy) i.onPostMarshalRequest(context);
    }
}

interface ClientRequestInterceptor {
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class LoggingInterceptor implements ClientRequestInterceptor {
    public void onPreMarshalRequest(UnmarshaledRequest c) {
        System.out.println(c.getObjName() + "." + c.getMethod() + " called");
    }

    public void onPostMarshalRequest(MarshaledRequest c) {
    }
}

class UnmarshaledRequest {
    String getObjName() {
        return "Account";
    }

    String getMethod() {
        return "credit";
    }
}

class MarshaledRequest {}
```

Register the interceptor before making remote calls. Copy the list under the lock so registration cannot disturb iteration. Run callbacks outside the lock to avoid blocking and deadlock.

**Q3.** Explain how the Observer, Strategy and Singleton patterns are used inside Interceptor, and why the dispatcher implements the interceptor interface.

**Answer.**

- **Observer.** interceptors are observers, registration is attach, the hook method is `update()`, and dispatchers themselves register with the framework so it can call them back (s.24, s.28).
- **Strategy.** the dispatcher's invocation order (FIFO, LIFO, priority, chain of responsibility) is a pluggable strategy (s.28).
- **Singleton.** applications reach the dispatcher through `theInstance()`, and a preallocated singleton context can be used instead of passing one per event (s.28, s.30).
- The dispatcher implements the interceptor interface so the framework can call it exactly as if it were a single interceptor; it delegates to the registered ones, which streamlines the call path and localises changes when the interface changes, e.g. when an interception point is added (s.27).

## K · Adapter
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445572/View) · 51 slides

Adapter is a structural GoF pattern that makes an existing class usable where a different interface is expected, without changing that class. You need it whenever two pieces of code were written separately and do not fit: a library you cannot edit, an old class with the right logic but the wrong method names. A real case from the slides (s.15): when Apple moved Macs from PowerPC to Intel chips in 2006, code written for the PowerPC's AltiVec vector instructions had to run on Intel's SSE instructions, and Apple's Accelerate framework adapted one to the other. Below: the problem and the five roles, the two ways to build an adapter (class and object), their trade-offs, then two advanced forms: pluggable adapters and two-way adapters.

### The problem and the five roles (s.4, s.8)

**The problem in plain words.** A class has the **functionality required but not the interface expected** (s.4). It can do the job, but its method names or types are not the ones your code calls. Editing it risks breaking its other clients, and for a third-party library you have no source.

**Analogy: a travel plug adapter.** Your Irish laptop plug does not fit an Italian socket. The electricity is the same; only the shape differs. You do not rewire the laptop or the wall; you put a small adapter between them. Adapter does the same for classes: it wraps the existing class so it looks like the expected interface.

Example: clients use `Shape.getArea()`; `Square` and `Triangle` implement it; an existing `Circle` has `getRadius()` but does not implement `Shape`. We want clients to use a circle as a `Shape` without touching `Circle`.

The pattern has five named roles. Learn the names: exam answers are expected to use them.

| Role | Meaning | Example |
| --- | --- | --- |
| ITarget | the interface the client wants | `Shape` |
| Adaptee | the existing implementation to adapt | `Circle` |
| Adapter | implements ITarget in terms of the Adaptee | `CircleShape` |
| Request | the signature the client calls | `getArea()` |
| SpecificRequest | the adaptee method actually invoked | `getRadius()` |

Takeaway: the adapter turns a **Request** the client knows into a **SpecificRequest** the adaptee knows.

### Class adapter and object adapter (s.5–12)

There are two ways to make `Circle` look like a `Shape`. You can **inherit** from `Circle` (class adapter) or **hold** a `Circle` and forward to it (object adapter). This is the same class-scope versus object-scope split from the GoF table in lecture H; Adapter is the only pattern that appears in both rows.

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
public class Main {
    public static void main(String[] args) throws Exception {
        Driver.main(args);
    }
}

interface Shape {
    float getArea();
} // ITarget

class Circle { // Adaptee
    private final float radius;

    public Circle(float r) {
        radius = r;
    }

    public float getRadius() {
        return radius;
    }
}

class CircleShape extends Circle implements Shape { // class adapter

    public CircleShape(float radius) {
        super(radius);
    }

    public float getArea() {
        return getRadius() * getRadius() * 3.14f;
    }
}

class CircleShape2 implements Shape { // object adapter
    private final Circle circle; // pass in any Circle or subclass

    public CircleShape2(Circle circle) {
        this.circle = circle;
    }

    public float getArea() {
        return circle.getRadius() * circle.getRadius() * 3.14f;
    }
}

class Driver { // client

    public static void main(String[] args) {
        Shape a = new CircleShape(10);
        Shape b = new CircleShape2(new Circle(2));
        System.out.println(a.getArea()); // 314.0
        System.out.println(b.getArea()); // 12.56
    }
}
```

Takeaway: both give the client a `Shape`. The class adapter **is** a `Circle`; the object adapter **has** a `Circle`.

The slide's own `CircleShape2` stores a copy of `radius` and computes from that; the commented-out line that calls `_circle.getRadius()` is the real object adapter.

### Consequences and issues (s.13–14)

Which of the two adapters should you pick? Each one's strengths follow from how it is built: inheritance ties you to one class but lets you override it; holding an object lets you adapt any subclass but makes overriding harder.

| Class adapter | Object adapter |
| --- | --- |
| commits to one concrete adaptee class, so it **does not work with the adaptee's subclasses** | one adapter works with the adaptee **and all its subclasses** |
| **can override** adaptee behaviour (it is a subclass) | **harder to override** adaptee behaviour: subclass the adaptee and refer to that |
| introduces **only one object**, no extra indirection | functionality added in the adapter applies to **all adaptees at once** |

Takeaway: object adapters are more flexible and are the usual default; class adapters are simpler when you need to override and only ever adapt one class.

Issues (s.14): how much adaptation (a rename up to a completely different operation set); where a new operation such as `getPerimeter()` goes (the adapter can compute 2 × pi × r without touching `Circle`); pluggable adapters; two-way adapters.

### Pluggable adapters (s.17–40)

A normal adapter is written for one adaptee. A **pluggable adapter** is written so that *many different* adaptees can be plugged into the same class later, even ones you have not seen yet. The trick is to ask as little as possible of the adaptee.

A class is more reusable when other classes make **minimal assumptions** about it. A pluggable adapter has interface adaptation **built in**: it lets you incorporate a class into existing systems that expected different interfaces (s.17). GoF example: a `TreeDisplay` widget should display any hierarchy (a directory browser's `getSubdirectory()`, an inheritance browser's `getSubclass()`, a Composite's `getComponent()`) without forcing them all to extend `Tree`.

1. **Define a narrow interface**: the smallest set of operations needed. For `TreeDisplay`: `GetChildren(Node)` and `CreateGraphicNode(Node)`.
2. Then either **abstract operations**: `TreeDisplay` declares the two as abstract and `DirectoryTreeDisplay` implements them over `FileSystemEntity` (`TreeDisplay` is client and target, `DirectoryTreeDisplay` the adapter); or **delegate objects**: `TreeDisplay` holds a `TreeAccessorDelegate` and forwards `GetChildren(this, n)` and `CreateGraphicNode(this, n)` to it. Swapping the delegate swaps the adaptation at run time (Strategy-like). `BuildTree(n)` gets the children, adds a graphic node per child and recurses.

**C# delegates** (s.26–32) are the language feature behind Bishop's version (from Judith Bishop's *C# 3.0 Design Patterns*, which the slides follow), so first what they are. A delegate is a reference type defining a **method signature**; any method with that signature can be bound and invoked through it (an interface defines the layout of a class, a delegate the layout of a method). Four steps: declare (`public delegate void Sort(ref int a, ref int b);`), implement (`Ascending`), instantiate (`Sort up = new Sort(Ascending);`), invoke (`up(ref x, ref y)` or `MySort.DoSort(up, ref x, ref y)`). Java's nearest equivalent is a functional interface with a lambda.

**Bishop's pluggable adapter** (s.34–40): the client always calls `adapter.RequestDelegate(int)`, a `Func<int, string>`. The adapter has one **parameterised constructor per type it adapts**: `Adapter(IAdaptee)` binds the delegate to a lambda that calls `Precision(i, 3)`; `Adapter(ITarget t)` binds it to `t.Estimate`; `Adapter(Func<int, string> r)` accepts any matching method. The method name the client calls and the target signature can differ; small interfaces are what make it pluggable.

### Two-way adapters (s.42–48)

An ordinary adapter works in one direction: target-side clients can use the adaptee. A **two-way adapter** works in both: the same object can be used by clients expecting the target interface and by clients expecting the adaptee interface.

Why you need it: an adapted object no longer conforms to the **Adaptee** interface, so it cannot be used where an adaptee is expected. A **two-way adapter** conforms to both. GoF example: `ConstraintStateVariable` inherits from QOCA's `ConstraintVariable` and Unidraw's `StateVariable`, so each toolkit can use it. In C# or Java, implement both interfaces and forward:

```java
public class Main {
    public static void main(String[] args) throws Exception {
        TwoWayAdapter adapter = new TwoWayAdapter(i -> "About " + i, (a, b) -> a + b);
        System.out.println(adapter.estimate(5));
        System.out.println(adapter.precision(2.2, 2.9));
    }
}

class TwoWayAdapter implements ITarget, IAdaptee {
    private final ITarget target;
    private final IAdaptee adaptee;

    TwoWayAdapter(ITarget target, IAdaptee adaptee) {
        this.target = target;
        this.adaptee = adaptee;
    }

    public String estimate(int i) {
        return target.estimate(i);
    }

    public double precision(double a, double b) {
        return adaptee.precision(a, b);
    }
}

// ITarget t = two; IAdaptee a = two;   the same object serves both kinds of client
interface ITarget {
    String estimate(int i);
}
interface IAdaptee {
    double precision(double a, double b);
}
```

### Check yourself

**Q1.** Distinguish class and object adapters with diagrams and code, and give the consequences of each.

**Answer.**

- **Class adapter.** `CircleShape extends Circle implements Shape`, `getArea()` returns `getRadius() * getRadius() * 3.14f`; diagram shows `CircleShape` inheriting `Circle` and realising `Shape`.
- **Object adapter.** `CircleShape2 implements Shape` and holds a `Circle`, `getArea()` returns `circle.getRadius() * circle.getRadius() * 3.14f`; diagram shows realisation of `Shape` and an association to `Circle`.
- **Class adapter.** tied to one adaptee class so it cannot adapt subclasses, can override adaptee behaviour, adds only one object.
- **Object adapter.** works with the adaptee and all its subclasses and adds behaviour to all at once, but overriding adaptee behaviour needs an adaptee subclass.

**Q2.** Name the five Adapter roles and map them to an example. Where does Adapter sit in the GoF classification?

**Answer.**

- ITarget, the interface the client wants (`Shape`).
- Adaptee, the existing class (`Circle`).
- Adapter, implementing ITarget using the Adaptee (`CircleShape`).
- Request, what the client calls (`getArea()`).
- SpecificRequest, the adaptee method invoked (`getRadius()`).
- Adapter is structural and the only GoF pattern with both class scope (class adapter, inheritance) and object scope (object adapter, delegation).

**Q3.** What are pluggable and two-way adapters? Illustrate each.

**Answer.**

- **Pluggable.** a class with adaptation built in so different adaptees can be plugged in.
- Define a narrow interface (for `TreeDisplay`: `GetChildren(Node)`, `CreateGraphicNode(Node)`), then implement it either through abstract operations in a subclass (`DirectoryTreeDisplay` over `FileSystemEntity`) or through a delegate object that `TreeDisplay` forwards to and can swap at run time.
- Bishop's C# version binds a `Func<int, string>` delegate in one constructor per adapted type.
- **Two-way.** an adapter that implements both the target and the adaptee interfaces, so it can be used by clients of either, e.g. `ConstraintStateVariable` extending both `ConstraintVariable` (QOCA) and `StateVariable` (Unidraw), or `TwoWayAdapter implements ITarget, IAdaptee` forwarding `estimate` and `precision`.

## L · SOLID and Martin metrics
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1448964/View) · 57 slides

This lecture is about **dependencies**: one piece of code needing another (it calls, extends or names it). Every dependency is a path along which a change can break something. Robert C. Martin ("Uncle Bob") collected five class-level principles, SOLID, for keeping those paths safe, then three package-level principles and a set of numbers that measure how well a package follows them. Order below: why dependencies matter and SOLID in one table; OCP, LSP, DIP and ISP one by one; then the package principles (ADP, CCP), stability and the instability metric I, and finally abstractness A and the distance D from the "main sequence", with a worked calculation.

### Dependency management and SOLID

Why bother with principles? Because as code gains more dependencies, each change spreads further. Martin names the symptoms of a badly managed design ("design smells") and offers SOLID as the cure.

As interdependencies increase, reusability and maintainability decrease; OO is largely a toolkit for **dependency management** (s.4).

Martin's design smells (s.5):

- **rigidity**: one change cascades into many others;
- **fragility**: a change breaks things in unrelated places;
- **immobility**: a part cannot be reused apart from its dependencies;
- **viscosity**: the hack is easier than the right change;
- **needless complexity**;
- **opacity** (hard to understand);
- plus **needless repetition**.

| Letter | Principle | One line |
| --- | --- | --- |
| S | Single Responsibility | a class has one, and only one, reason to change (one stakeholder group) |
| O | Open/Closed | add functionality by adding code, not editing old code |
| L | Liskov Substitution | derived classes usable through the base interface without the client knowing |
| I | Interface Segregation | many client-specific interfaces beat one general-purpose one |
| D | Dependency Inversion | details depend on abstractions; abstractions do not depend on details |

Takeaway: each letter removes one cause of the smells above.

SRP (s.7–8): requested changes to a class should come from a single person or one tightly coupled group serving one business function. Example: `Employee` with `calculatePay()` (accounting), `reportHours()` (HR) and `save()` (DBAs) has three reasons to change; split it.

### OCP: Open/Closed Principle

OCP says you should be able to add new behaviour by **adding** code, without **editing** code that already works. Editing working code risks breaking it and forces retesting; adding a new class does not.

(s.9–16, Meyer) Modules are open for extension, closed for modification; **abstraction is the key**: an abstract server (an interface or abstract class the client calls) closes its clients against changes of implementation. An abstraction layer in front of a third-party component means replacing it changes one place.

Not closed (s.12–14):

```c
#include <stdio.h>

typedef struct Shape {
    enum Kind { square, circle } itsType;
}* ShapePtr;

struct Square {
    struct Shape base;
};

struct Circle {
    struct Shape base;
};

void DrawSquare(struct Square* s) {
    puts("Square");
}

void DrawCircle(struct Circle* c) {
    puts("Circle");
}

void DrawAllShapes(ShapePtr list[], int n) {
    for (int i = 0; i < n; i++) {
        ShapePtr s = list[i];
        switch (s->itsType) {  // type switch
            case square:
                DrawSquare((struct Square*)s);
                break;
            case circle:
                DrawCircle((struct Circle*)s);
                break;
        }
    }
}

int main(void) {
    struct Square s = {{square}};
    struct Circle c = {{circle}};
    ShapePtr shapes[] = {&s.base, &c.base};
    DrawAllShapes(shapes, 2);
    return 0;
}
```

**Why this is not closed.** Problems: a new shape means a new case here and in every other switch on the type (area, move, save); real switches are rarely this tidy; changing the enum rebuilds everything. Same smell as Fowler's movie rental switch on price code.

Closed (s.15): abstract `Shape` with virtual `Draw()`; `DrawAllShapes` just calls `list[i]->Draw()`. A Triangle is a new class only.

**Strategic closure** (s.16): no program is 100% closed, so you choose what to close against. The polymorphic version is closed against new shapes, not against "draw circles first". Choose which **categories** of change to close against (schema, sensor hardware, data store). The unavoidable opening is object creation: confine it behind **factories as a dependency firewall**.

### LSP in brief

LSP is the rule that makes inheritance safe: anywhere the code expects a base class, any subclass must work without surprises. If a subclass breaks the base class's promises, clients start checking types, and OCP is lost.

Derived classes must be substitutable for their base classes (s.17). "Substitutable" means a client written for the base class still works, unchanged, when given a subclass. The contract rule "demand no more, promise no less" and behavioural subtyping are in lecture C. Martin's test (s.19):

```java
public class Main {
    static void unitTest(Rectangle r) {
        r.setHeight(5);
        r.setWidth(10);
        if (r.getHeight() != 5) {
            throw new AssertionError();
        }
    }

    public static void main(String[] args) throws Exception {
        unitTest(new Rectangle());
        try {
            unitTest(new Square());
        } catch (AssertionError e) {
            System.out.println("Square breaks the height guarantee");
        }
    }
}

class Rectangle {
    int height, width;

    void setHeight(int h) {
        height = h;
    }

    void setWidth(int w) {
        width = w;
    }

    int getHeight() {
        return height;
    }
}

class Square extends Rectangle {
    void setWidth(int w) {
        width = height = w;
    }

    void setHeight(int h) {
        height = width = h;
    }
}
```

Why it fails: `Rectangle.setWidth` promises height unchanged (a **postcondition**: what a method guarantees after it runs); Square, which keeps width and height equal, weakens that postcondition. Patching clients with `typeid` checks violates OCP: **violating LSP is tantamount to violating OCP** (s.22).

### DIP: Dependency Inversion Principle

DIP says important high-level code (the "policy", what the program is for) should not depend on low-level details (which device, which database). Both should depend on an interface in between. It is called *inversion* because the usual arrow, policy → detail, is turned so that the detail points up to the interface.

**The principle in full** (Martin). Write both halves:

1. High-level modules should not depend on low-level modules. Both should depend on abstractions.
2. Abstractions should not depend on details. Details should depend on abstractions.

(s.24–30) If OCP is the **goal** of architecture, DIP is the **mechanism**.

**The copy story.** `copy()` reads the keyboard and writes the printer; then a global `tapeReader` flag is added, then a `tapePunch` flag, each a new conditional. The high-level policy (copy characters) depends on low-level devices: rigid and fragile. The fix (C's `getchar`/`putchar` over the `FILE` abstraction is the same idea):

```java
public class Main {
    public static void main(String[] args) throws Exception {
        var input = "hello".chars().iterator();
        Reader reader = () -> input.hasNext() ? input.nextInt() : -1;
        new Copy(reader, System.out::print).copy();
    }
}

interface Reader {
    int read();
}
interface Writer {
    void write(char c);
}

class Copy {
    private final Reader itsReader;
    private final Writer itsWriter;

    Copy(Reader r, Writer w) {
        itsReader = r;
        itsWriter = w;
    }

    public void copy() {
        int c;
        while ((c = itsReader.read()) != -1) itsWriter.write((char) c);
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

Takeaway: both `Copy` and the devices depend upward on the abstractions: the "inversion". A new device is a new class; `copy()` never changes. Implications (s.30): do not derive from, associate with, aggregate or depend on concrete classes. Legitimate exceptions: **object creation** (localise in factories) and **non-volatile** classes (`String`, `Vector`).

**Benefits** (23/24 Q1c): the policy is reusable with any device and closed to new ones; details are added or replaced without touching it; testing with stubs; no flag-driven conditionals; dependencies point toward stable abstractions, satisfying SDP and SAP.

### ISP: Interface Segregation Principle

ISP says a client should not depend on methods it does not use. A big shared interface couples every client to every other client's methods.

(s.31–33) **Example.** A `Server` with `C1Function()`, `C2Function()`, `C3Function()` used by three clients pollutes each client with methods it does not use: a change for client 3 forces client 1 to recompile and redeploy. Segregate: `Server` implements `Client1Interface`, `Client2Interface`, `Client3Interface`, and each client depends only on its own.

### Package principles: ADP and the volatility split

The SOLID ideas also apply one level up, to **modules** (packages or components: groups of classes released together). The question becomes: which modules may depend on which?

- **ADP**, Acyclic Dependencies Principle (s.35–36): module dependencies form a **DAG** (directed acyclic graph: arrows with no loops, so following them never brings you back where you started). A cycle A → B → C → A means none can be reused alone (immobility). Detect with JDepend; break a cycle with DIP (put an interface in the depending package and implement it on the other side).
- **Saver example** (s.37–39): `DocumentProcessor` with `if (config.saveInFile) FileSystemSaver... else DatabaseSaver...` depends on both. Better: a `Saver` module holding `ISaver`; `DocumentProcessor` uses it, both savers implement it (**Abstract Client**). Volatile savers and the processor change for different reasons and are now separated by a stable module.
- **CCP**, Common Closure Principle (s.40): code with different **volatility** (how often it is likely to change) goes in different modules; never depend on a module more volatile than you. (Also: Release Reuse Equivalency, Common Reuse.)

### Stability, SDP and instability I

Some modules are hard to change because many others depend on them; Martin calls these **stable**. This section defines stability, gives the rule about which direction dependencies should point (SDP), and a number, **I**, that measures it.

A module's **stability** is how hard it is to change (s.41). It is not about bugs: a module is hard to change when many others depend on it, because each change can ripple into all of them. X, which many modules depend on, is stable; Y, which nobody depends on and which depends on many, is instable (s.42–43). Put volatile code in Y-like modules. **X must never depend on Y**: just naming a Y class gives Y an incoming dependency and traps its volatile code in a now-stable module (s.44–45).

**SDP**, Stable Dependencies Principle (s.46): depend only in the direction of stability. To check it you need a number, so Martin counts dependencies:

```text
Ca  afferent coupling: modules that depend on THIS module (fan-in)
Ce  efferent coupling: modules THIS module depends on    (fan-out)
I = Ce / (Ca + Ce)      0 = maximally stable, 1 = maximally instable
```

Example: a module used by 3 others that uses 1 itself has Ca 3, Ce 1, so I = 1/4 = 0.25: fairly stable.

**Fix for "stable X needs a class in volatile Y"** (s.48–50): stable is not inflexible, because an abstract module can be extended without change (OCP). Create module I with an interface AC; X uses AC, Y implements AC. Both depend on the more stable, abstract I (DIP).

### SAP, abstractness, the main sequence and D

Stable modules are hard to change, which is a problem if they are full of concrete code. SAP says they should be abstract, so they can be extended without being changed. Two more numbers measure this: **A** (how abstract a module is) and **D** (how far it is from the ideal balance of A and I).

**SAP**, Stable Abstractions Principle (s.51): the more stable a module, the more abstract it should be. Why: a stable module is hard to change, so it must be extendable without changing (OCP), and only abstract code can be extended that way.

```text
A = Na / Nc             Na abstract classes/interfaces, Nc all classes; 0 concrete, 1 abstract
D = | A + I - 1 |       distance from the main sequence A + I = 1; 0 on it, 1 furthest
```

Plot (I, A): the **main sequence** is the line A + I = 1. Ideal modules lie on the line from (0, 1) (stable, abstract) to (1, 0) (instable, concrete). Near (0, 0) is the zone of pain (stable and concrete); near (1, 1) the zone of uselessness (abstract, nobody depends on it).

**Worked calculation** on a package graph: `ui → service`, `ui → model`, `service → model`, `persistence → service` (persistence implements an interface in service), `service` has 2 abstract of 4 classes, `model` 0 of 5.

| Module | Ca | Ce | I | A | D |
| --- | --- | --- | --- | --- | --- |
| ui | 0 | 2 | 2/2 = 1 | 0 | abs(0 + 1 − 1) = 0 |
| service | 2 | 1 | 1/3 = 0.33 | 2/4 = 0.5 | abs(0.5 + 0.33 − 1) = 0.17 |
| model | 2 | 0 | 0 | 0/5 = 0 | abs(0 + 0 − 1) = 1 (zone of pain) |
| persistence | 0 | 1 | 1 | 0 | 0 |

Reading the table: `model` is stable and concrete, so changes to it ripple; extract interfaces or accept it if it is non-volatile (like `String`). Every arrow points to lower or equal I (SDP holds). Saver example check: `Saver` Ca 3, Ce 0, I 0, A 1, D 0; the others I 1, A 0, D 0.

Interpretation (s.54): good designs cluster near the main sequence, but these are **crude indicators, never laws**; informed interpretation is essential.

**The three rules** (s.55–56): **ADP** no cycles; **SDP** every dependency ends on a module with I ≤ the depender's; **SAP** every dependency ends on a module with A ≥ the depender's. Modules with D near 0 satisfy SDP and SAP closely, giving independently deployable, reusable, testable modules.

### Check yourself

**Q1.** What does SOLID stand for? What is the Dependency Inversion Principle, what are its benefits? Illustrate with a diagram. (Final 23/24 Q1c)

**Answer.**

- Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.
- **DIP.** details should depend on abstractions; abstractions should not depend on details, so high-level policy and low-level detail both depend on interfaces.
- **Benefits.** the policy is reusable and closed to new devices; details are added or replaced without touching it; components can be tested with stubs; no flag-driven conditionals; dependencies point toward stable abstractions (SDP, SAP).
- **Diagram.** `Copy` associated with interfaces `Reader` (`read()`) and `Writer` (`write(c)`), realised by `KeyboardReader`, `TapeReader`, `PrinterWriter`, `PunchWriter`; contrast with the flag version where `copy()` calls `ReadTape()`/`ReadKeyboard()` and `WritePunch()`/`WritePrinter()` directly.

**Q2.** Define Ca, Ce, I, A and D. A module has 4 incoming and 4 outgoing dependencies and 2 of its 8 classes are abstract. Compute I, A and D and comment.

**Answer.**

- **Ca.** modules depending on it; Ce: modules it depends on; I = Ce/(Ca+Ce); A = Na/Nc; D = |A + I − 1|.
- Here I = 4/8 = 0.5, A = 2/8 = 0.25, D = |0.25 + 0.5 − 1| = 0.25.
- **It is below the main sequence.** too concrete for its stability.
- Moving it toward the line means extracting abstractions (A to 0.5) or reducing dependants.
- D is a crude indicator needing informed interpretation.

**Q3.** What is wrong with `DrawAllShapes` switching on `itsType`, and what is strategic closure? Relate it to ADP, SDP and SAP.

**Answer.**

- **It is not closed for modification.** each new shape adds a case here and in every other type switch, and changing the enum rebuilds everything.
- **Fix.** abstract `Shape` with virtual `Draw()`; the loop calls `list[i]->Draw()`.
- **Strategic closure.** no program is fully closed; the polymorphic version is closed against new shapes but not against an ordering rule, so you choose likely categories of change and confine the remaining openings, such as creation, behind factories.
- At package level the same thinking gives ADP (no cycles), SDP (depend toward lower I) and SAP (depend toward higher A), with the abstract `Shape` package stable and the concrete shapes instable.

## M · Coupling, components, deployment
[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1460165/View) · 31 slides

The final lecture zooms out from classes to whole systems. It starts with the two oldest measures of good modular design, coupling and cohesion, and their OO versions. Then it shows three UML diagrams for the big picture: package diagrams (how classes are grouped and named), component diagrams (how replaceable parts connect through interfaces) and deployment diagrams (which software runs on which machine). It ends with the lecturer's checklist of everything the module covered.

### Coupling and cohesion

Two questions about any module: how much does it lean on other modules (**coupling**), and how well do its own contents belong together (**cohesion**)? Low coupling means a change stays local; high cohesion means a module is easy to understand and name.

Definitions from Yourdon and Constantine (1979): **coupling** is the degree of interconnection between modules (aim low); **cohesion** is "a measure of the degree to which an element contributes to a single purpose" (aim high).

**Analogy:** a well-organised kitchen drawer holds only cutlery (high cohesion) and you can use it without opening other drawers (low coupling). A junk drawer is the opposite.

Kinds of poor cohesion, weakest first:

| Kind | Grouped because | Example |
| --- | --- | --- |
| Coincidental | no real reason | `Utils` with `formatDate()` and `sendEmail()` |
| Logical | same kind of task, chosen by a flag | one `print(type)` for every output |
| Temporal | happen at the same time | `initialise()` opens files, resets counters, shows a splash |
| Sequential | output of one feeds the next | read, validate, format a record in one module |

Takeaway: **functional cohesion** (everything serves one task) is the goal; each kind above groups things for a weaker reason.

Coad and Yourdon (1991) restated these ideas for objects, giving five OO criteria:

- **Interaction coupling**: number of messages an object sends and parameters per message; minimise it. Order sending 4 messages of 3 parameters each to Customer is 12 parameter-passes; passing one `Address` object instead of street, town and postcode cuts each to 1.
- **Inheritance coupling**: how far a subclass needs what it inherits; high is good. `LandVehicle extends Vehicle` inheriting `maximumAltitude`, `takeOffSpeed`, `takeOff()` is low; move those to an `AirVehicle` subclass.
- **Operation cohesion**: an operation serves one functional requirement (`calculateRoomSpace()`).
- **Class cohesion**: a class serves one requirement. `Lecturer` holding `roomLength`, `roomWidth` and `calculateRoomSpace()` has good operation but poor class cohesion; extract `Room` and associate it.
- **Specialisation cohesion**: the hierarchy is semantically "is a kind of". `Person` and `Company` extending `Address` use every inherited feature (high inheritance coupling) but a person is not an address (low specialisation cohesion). Replace with associations: Person *lives at* Address, Company *is based at* Address.

Applying LSP (lecture C) normally gives maximal inheritance coupling.

### Package diagrams: namespaces, import and access

A package diagram groups classes into packages, the way folders group files. The main exam point is naming: which classes can an element refer to, and how does a dependency between packages (`<<import>>` or `<<access>>`) change that.

A package is a collection of model elements and gives **namespace control** (a *namespace* is a space in which every name is unique, like a folder where two files cannot share a name): names are unique inside it, fully qualified with `::`. Uses: hide detail, divide work between teams, specify a component. An ordinary package is not a classifier, so it cannot take part in an interaction.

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

Read the figure: P holds A, B and a nested package R containing C; Q holds S and E; D sits outside both. A is `P::A`, C is `P::R::C`. An element can name elements in its own and surrounding packages: `foo : B` and `foo : D` are legal, `foo : C` is not (nested package R), and E needs a dependency from P to Q:

| Stereotype | Effect | foo's type |
| --- | --- | --- |
| `<<import>>` | Q's elements usable unqualified | `E` |
| `<<access>>` | the package name must be given | `Q::E` |

Takeaway: both let P use Q's elements; `<<import>>` adds Q's names to P's namespace, `<<access>>` does not.

**Removing dependencies with interfaces**: a `database gateway` interface package realised by `Oracle gateway`, `SQL Server gateway` and `Test Stub gateway` lets `leasing presentation` swap databases or use a stub (DIP at package level).

```mermaid
flowchart TD
  LP["leasing presentation"] --> DG["database gateway (interface)"]
  OG["Oracle gateway"] -.-> DG
  TG["Test Stub gateway"] -.-> DG
  SG["SQL Server gateway"] -.-> DG
```

### Component and deployment diagrams

Package diagrams group code for developers. Component and deployment diagrams show the running system: component diagrams show replaceable parts and the interfaces they offer and need; deployment diagrams show the physical machines and what runs on each. A **component** is a replaceable, self-contained part of a system that you use only through its interfaces.

| | Component diagram | Deployment diagram |
| --- | --- | --- |
| Shows | component **types** and their dependencies | **nodes** and the component **instances** (artefacts) on them |
| View | development (code) view, for designers and maintainers | physical and process views |
| Lines | provided interface (lollipop), required interface (socket), ports | physical connections (`<<LAN>>`, bandwidth), dashed run-time dependencies |

Takeaway: component diagram = what parts exist and how they plug together; deployment diagram = where they run.

Components should realise interfaces and depend on other components' **interfaces, not internals**. Example: many `Till`s use the `sales message` interface of one `Message Queue`, delivered through a port to the `Sales Server`, whose `Transaction Processor` requires an interface of the `Accounting Driver`, which uses the `Receivables` interface of the external `Accounting System`.

A **node** is a **device** (hardware, e.g. a PC) or an **execution environment** (software that hosts other software, e.g. a JVM); nodes have types; instances are written `name : Type` and underlined. Noughts and crosses example:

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

Use this as a revision map: every line points to the lecture letter where the topic is covered.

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

**Answer.**

- Cohesion is the degree to which an element contributes to a single purpose.
- **Poor kinds.** coincidental (no relation), logical (same kind of task chosen by a flag), temporal (same time), sequential (one's output feeds the next).
- Interaction coupling is the number of messages an object sends and parameters per message; minimise it, e.g. pass an `Address` object rather than separate fields.
- Inheritance coupling is how far a subclass needs what it inherits; `LandVehicle` inheriting `maximumAltitude` and `takeOff()` from `Vehicle` is poor.

**Q2.** Draw a package diagram showing how attribute `foo` of class `P::A` can be given type `E` from package Q, and distinguish `<<import>>` from `<<access>>`.

**Answer.**

- Draw P (containing A, B and nested R with C) and Q (containing E), with a dashed dependency arrow from P to Q.
- Without it, `foo` may be B (same package) or D (surrounding namespace) but not C (inside nested R) or E.
- With `<<import>>`, Q's names are usable unqualified, `foo : E`; with `<<access>>`, they must be qualified, `foo : Q::E`.

**Q3.** Compare component and deployment diagrams and draw a small deployment diagram.

**Answer.**

- Component diagrams show component types and their dependencies through provided (lollipop) and required (socket) interfaces, in the development view.
- Deployment diagrams show typed nodes (devices or execution environments), physical connections between them and the artefact instances on each node with run-time dependencies, in the physical and process views.
- **Example.** `oldcrescent : Workstation` holding `OXO : GameEngine` and `P1 : PlayerInterface`, linked by a solid `<<LAN>>` line to `csis : PC` holding `P2 : PlayerInterface`; dashed arrows from both player interfaces to the game engine.
