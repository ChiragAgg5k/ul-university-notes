# Software Design

Tue 15 Dec, 09:00, 2 h, pen and paper. Q1 (12) + any two of Q2–Q5 (14 each) = 40.
One question "likely" on Interceptor (M s.25). Project interview Fri 11 Dec 09:30, so Interceptor is Friday afternoon.

Past papers: [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) · [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) · [Midterm 24/25](pdf/sd/CS5721-Midterm-Sem1AY2425-HANDOUT.pdf) · [Midterm 26/27](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437144/View)

## Lecture plan

### A · Good software and OO recap

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1401873/View) · Mon 14 Dec

Maintenance eats 50–70% of the budget, half of it comprehension (s.23). Good modules, interfaces as contracts, polymorphism for evolution.

- Good = usable, reliable, affordable, flexible, available (s.23)
- Module concerns: coupling, cohesion, interface, encapsulation (s.25)
- Parnas: connections are the modules' assumptions (s.29)
- Abstraction: client *need not* know more (s.36)
- Encapsulation: client *not allowed* to know more (s.36)
- Measure modularisation: MQ (s.24)
- Notation benefits: reason, communicate, test design early (s.19)
- Notation liabilities: cost to learn, produce, maintain (s.20)
- Polymorphism = "one interface, multiple methods" (s.56)

```text
call                         syntax  semantics      (s.30)
debit(100, 176588932)         yes     yes
debit(100.00, 176588932)      no      yes
debit(176588932, 100)         yes     no   <- compiler can't see this
Pre : balance - amount > overdraftLimit              (s.33)
Post: balance decremented, persisted, logged
```

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        List<IDraw> list = List.of(new Circle(), new Square());
        // s.52 without polymorphism: client edits per new shape, McCabe up
        for (Object o : list)
            if (o instanceof Circle)
                ((Circle) o).draw();
            else if (o instanceof Square)
                ((Square) o).draw();
        // s.48 with polymorphism: add Triangle, client unchanged
        for (IDraw s : list) s.draw();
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

### B · Requirements and analysis

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1409976/View) · Sun 13 Dec

Lifecycles, requirements, then use case realisation: from use cases to an analysis class diagram. Analysis = WHAT, domain facing; design = HOW (s.41).

- RUP: use case driven, architecture centric, iterative (s.13)
- Agile manifesto: four "left over right" values (s.15)
- NFRs (Gorton): quality, business, technical (s.19)
- Noun identification, then discard poor candidates (s.25–27)
- Discard: vague, event, attribute, meta-language, redundant (s.44)
- `<<include>>`: shared behaviour, arrow base → included (s.29)
- `<<extend>>`: variant → base, condition + extension point (s.30–31)
- Associate if A sends, creates, holds, receives B (s.52)
- CRC: many collaborators = high coupling (s.50)

```text
[Member] --- (Borrow copy) - - <<include>> - -> (Check for reservation)
                  ^
                  | <<extend>>   condition: too many books on loan
             (Refuse loan)

Use case realisation (s.42-53)
1 candidate classes (DDD nouns vs RDD responsibilities)
2 per use case: communication diagram (boundary/control/entity) + CRC
3 use case class diagram
4 repeat for every use case
5 merge -> first-cut analysis class diagram
6 sanity-check associations
7 second cut: generalisation, aggregation/composition, packages
```

### C · Analysis diagrams and LSP

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1414384/View) · Sun 13 Dec

Analysis-level UML: richer associations, sequence frames, statecharts. Then "program to interfaces" and Liskov.

- Aggregation ◇ part shareable; composition ◆ whole owns (s.4–6)
- Composition: whole-end multiplicity 1 or 0..1 (s.6)
- Qualified association = map / dictionary (s.10–11)
- Derived association: `/name` (s.12)
- OCL invariant: `{self.noOfStudents > 50 implies …}` (s.13)
- Operators: loop, alt, opt, par, region, neg, ref, sd (s.26)
- Statechart: one object, all use cases (s.37)
- Sequence diagram: all objects, one use case (s.37)
- Triggers: change `when`, call, signal, time `after` (s.40)
- Guard checked only when its event fires (s.40)
- `List items = new ArrayList()`: program to interface (s.54)
- Demand no more, promise no less (s.59)
- LSP, DbC, behavioural subtyping: subtly different (s.62)
- UML critique: bloat, incoherence, weak extensibility, semantics (s.64)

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

class Order { // Order [Product] -> 0..1 OrderLine (s.11)
    private Map<Product, OrderLine> lineItems = new HashMap<>();

    public OrderLine getLineItem(Product aProduct) {
        return lineItems.get(aProduct);
    }

    public void addLineItem(Number amount, Product forProduct) {
        lineItems.put(forProduct, new OrderLine(amount, forProduct));
    }
}

class Product {}

record OrderLine(Number amount, Product product) {}
```

Campaign, final statechart (s.48):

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
  Active --> Completed : campaignCancelled / cancelSchedule() calculateCosts() prepareFinalStatement()
  Active --> Completed : campaignCompleted / prepareFinalStatement()
  Completed --> Completed : paymentReceived(payment) [paymentDue - payment > 0]
  Completed --> Paid : paymentReceived(payment) [paymentDue - payment = 0]
  Completed --> Paid : paymentReceived(payment) [paymentDue - payment < 0] / generateRefund
  Paid --> [*] : archiveCampaign / unassignStaff() unassignManager()
```

On paper: draw a shallow history (H) in each region so `resumeCampaign()` re-enters the last substate.

### D1 · System design: MVC and Broker

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430592/View) · Sun 13 Dec

System design = architecture and standards; detailed design = classes and patterns (s.6). "All architecture is design, but not all design is architecture" (s.32).

- Bass: structures, elements, visible properties, relationships (s.8)
- Subsystems: reuse, complexity, maintainability, portability (s.10)
- Client–server beats peer-to-peer: less coupled (s.10)
- Layering = abstraction levels; partitioning = functions (s.12)
- 3-layer; 4-layer splits application vs domain (s.13–15)
- Package: namespace control, not a classifier (s.16)
- MVC issues: many views, instant propagation (s.22)
- MVC: model separated, update propagation mechanism (s.23)
- Alternative to MVC: PAC (s.21)
- Broker and MVC diagrams are images (s.24–27, s.30)
- Concurrency: many-to-one vs many-to-many (s.31)

MVC initialisation (s.26):

```mermaid
sequenceDiagram
  participant P as Main
  participant M as Model
  participant V as View
  participant C as Controller
  P->>M: new Model()
  P->>V: new View(model)
  V->>M: attach(view)
  V->>C: makeController()
  C->>M: attach(controller)
  P->>C: start event loop
```

### D2 · Observer

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430593/View) · Sat 12 Dec

Publish and subscribe: one-to-many; dependants notified when the subject changes, then query it and resynchronise (s.6).

- Applicability: reuse aspects independently, unknown dependants (s.6)
- Consequences: abstract coupling, broadcast, unexpected updates (s.9)
- Push: subject sends detail; pull: observer queries (s.11)
- Change Manager: avoids n × n links (s.12)
- Change Manager = Mediator, usually Singleton (s.15)
- Issues: dangling references, who calls notify (s.10)
- `java.util.Observable` / `Observer` (s.23–24)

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
  Subject <|.. ConcreteSubject
  Observer <|.. SportsFan
  ConcreteSubject o-- "0..*" Observer : observers
```

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Subject subject = new Subject();
        subject.observers.add(s -> System.out.println("Update received"));
        subject.notifyObservers();
    }
}

interface Observer {
    void update(Subject s);
}

class Subject {
    List<Observer> observers = new ArrayList<>();

    public void notifyObservers() { // ConcreteSubject (s.17)
        for (Object o : observers) ((Observer) o).update(this);
    }
}
```

### D3 · Software factories (notes)

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430747/View) · Mon 14 Dec

Greenfield and Short, ch. 4: why software is still hand-built. Asked for 4 marks in 23/24 Q1(f).

```text
P1 Monolithic construction                                   (s.2-3)
   - platform-specific protocols
   - WEAK PACKAGING: a component ships with unstated assumptions about
       components    services needed, who controls execution, data
       relationships blackboard, bus, event loop; how they talk
       architecture, processes
     -> parts can't be assembled, so systems get built as one piece
   - eager encapsulation: NFR code woven in too early
   - not invented here: who funds reuse?
P2 Excessive generality: no DSLs, weak modelling and codegen   (s.4)
P3 One-off development -> product lines                        (s.5)
P4 Process immaturity: formalism vs autonomy                   (s.5)
Fix: systematic reuse, assembly, model-driven development      (s.6)
```

### E · Factory Method

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1430702/View) · Sat 12 Dec

A framework knows *when* to create, not *which* class. Put `new` behind an overridable method; subclasses choose the product.

- Use wherever `new` appears (s.8)
- `TraceFactory.getTrace()`: one place to change (s.14–17)
- Product, ConcreteProduct, Creator, ConcreteCreator (s.20)
- Consequences: subclass hooks, parallel hierarchies (s.20)
- Abstract Factory: families of related products (s.21)
- Parameterised: `CreateProduct(id)`; templates avoid subclassing (s.22–23)
- `createMaze()` hard-codes Wall, Room, Door (s.33)
- Dependency firewall; OCP (s.39)
- Client still names subclass: add GameFactory (s.39)
- Creation method: any method returning a new instance (Kerievsky, not in slides)
- Factory method: polymorphic creation method (Kerievsky, not in slides)

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        MazeGame game = new BombedMazeGame();
        System.out.println(game.createMaze().room.getClass().getSimpleName());
    }
}

class MazeGame { // Creator (s.34-35)

    Maze createMaze() {
        Room r1 = makeRoom(111);
        r1.setSide("North", makeWall());
        Maze maze = makeMaze();
        maze.room = r1;
        return maze;
    }

    Maze makeMaze() {
        return new Maze();
    }

    Room makeRoom(int n) {
        return new Room(n);
    }

    Wall makeWall() {
        return new Wall();
    }

    Door makeDoor(Room a, Room b) {
        return new Door(a, b);
    }
}

class BombedMazeGame extends MazeGame { // ConcreteCreator (s.37)

    Wall makeWall() {
        return new BombedWall();
    }

    Room makeRoom(int n) {
        return new RoomWithABomb(n);
    }
}

class Maze {
    Room room;
}

class Room {
    int id;
    Map<String, Wall> sides = new HashMap<>();

    Room(int n) {
        id = n;
    }

    void setSide(String direction, Wall w) {
        sides.put(direction, w);
    }
}

class Wall {}

class BombedWall extends Wall {}

class RoomWithABomb extends Room {
    RoomWithABomb(int n) {
        super(n);
    }
}

record Door(Room a, Room b) {}
```

C++ on paper: make each `Make…()` `virtual`.

### F · Decorator and design principles

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437004/View) · Sat 12 Dec

Attach responsibilities to an object dynamically. A flexible alternative to subclassing that avoids the combinatorial explosion of pizza subclasses (s.3–4).

- Decorator is-a and has-a Component (s.10)
- Chain ends on a concrete component (s.10, s.14)
- Pros: flexible, no feature-laden superclasses (s.11)
- Cons: decorator ≠ component, object explosion (s.11)
- Java I/O streams are decorators (s.9)
- Header prints before trailer, footer after (s.16–18)
- Uses: pre/postconditions, encrypt, compress, filter (s.21)
- Four principles mapped to patterns (s.29)

```java
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println(new WithCheese(new WithOlive(new LargePizza())).cost());
        System.out.println(new WithCheese(new WithCheese(new SmallPizza())).cost());
    }
}

abstract class Pizza {
    abstract int cost();
} // s.6-8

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

class PizzaDecorator extends Pizza {
    Pizza p;

    PizzaDecorator(Pizza p) {
        this.p = p;
    }

    int cost() {
        return p.cost();
    }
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
```

### G · Command

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437005/View) · Sat 12 Dec

"Encapsulates a request as an object … parameterise clients with different requests, queue or log requests, and support undoable operations" (s.7). The invoker never knows the receiver's class or method.

- Code: [Brightspace](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437007/View) · [PDF](pdf/sd/CS6451-G-Command-CODE.pdf)
- Command: declares `execute()` (s.6)
- ConcreteCommand: receiver–action pair (s.6)
- Invoker: remote calls `execute()` on events (s.6)
- Client: creates commands, sets receivers, registers (s.6)
- Receiver: Light, GarageDoor do the work (s.6)
- OO equivalent of procedural callbacks (s.12)
- Undo: history list; logged commands for crash recovery (s.13)
- Consequences: decoupled, first-class, macro, easy to add (s.15)
- Smart vs dumb commands; Memento for undo (s.16)
- `NoCommand` fills empty slots (code p.5)
- Refactoring named only: Replace Conditional Dispatcher (M s.27)

```mermaid
sequenceDiagram
  participant T as Client
  participant R as RemoteControl
  participant C as LightOnCommand
  participant L as Light
  T->>C: new LightOnCommand(light)
  T->>R: setCommand(0, on, off)
  R->>C: execute() on button press
  C->>L: switchOn()
  R->>C: undo() on undo press
  C->>L: switchOff()
```

```java
public class Main {
    public static void main(String[] args) throws Exception {
        RemoteControl remote = new RemoteControl();
        Light lamp = new Light("Desk");
        remote.setCommand(0, new LightOnCommand(lamp), new LightOffCommand(lamp));
        remote.onButtonPushed(0);
        remote.undoButtonPushed();
    }
}

interface Command {
    void execute();
    void undo();
}

class LightOnCommand implements Command {
    Light light;

    LightOnCommand(Light l) {
        light = l;
    }

    public void execute() {
        light.switchOn();
    }

    public void undo() {
        light.switchOff();
    }
}

class RemoteControl { // invoker; slots start as NoCommand
    Command[] on = new Command[4], off = new Command[4];
    Command undo = new NoCommand();

    void setCommand(int i, Command c1, Command c2) {
        on[i] = c1;
        off[i] = c2;
    }

    void onButtonPushed(int i) {
        on[i].execute();
        undo = on[i];
    }

    void undoButtonPushed() {
        undo.undo();
    }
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

class NoCommand implements Command {
    public void execute() {
    }

    public void undo() {
    }
}
```

### H · Singleton, Composite, State, Strategy

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442059/View) · Sat 12 Dec

Four GoF patterns from Bennett ch. 15, then the catalogue: purpose (creational, structural, behavioural) × scope (class = inheritance, object = delegation) (s.29–31).

- Singleton: one Company, `getCompanyInstance()` (s.8)
- Singleton: controlled access, no globals, subclassable (s.9)
- Composite: whole and part share an interface (s.14)
- Solution: inheritance plus aggregation (s.14)
- Transparency: child ops in Component, leaf no-ops (s.15)
- Safety: child ops in Composite, `GetComposite()` (s.15–17)
- RTTI is a smell, but OK here (s.19)
- State: Campaign `calcCosts()` varies by state (s.21)
- Strategy: same structure, choice of algorithms (s.23)
- Alexander: problem plus reusable core solution (s.26)

Two orthogonal hierarchies joined (s.13, 23/24 Q2). This answer chooses **safety** so that only AdSequence can manage children. Use **transparency** when a generic client needs the same child operations on every component and can handle unsupported operations on leaves.

```mermaid
classDiagram
  class MediaClip {
    <<abstract>>
    +play()*
  }
  class VideoClip {
    +play()
  }
  class SoundClip {
    +play()
  }
  class AdSequence {
    -List~MediaClip~ clips
    +play()
    +addClip(MediaClip clip)
    +removeClip(MediaClip clip)
    +getChild(int i) MediaClip
  }
  Client ..> MediaClip : plays
  MediaClip <|-- VideoClip
  MediaClip <|-- SoundClip
  MediaClip <|-- AdSequence
  AdSequence o-- MediaClip : 0..* children
```

### I · Interceptor part 1

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1442061/View) · Fri 11 Dec

POSA2. Context: frameworks that can be extended transparently (s.9). Add services without restructuring or breaking existing ones; let apps monitor and control the framework.

- ORB kernel: marshalling, connections, security (s.5–6)
- Extras: transactions, load balancing, trader, logging (s.5)
- Option 1 build all in: infeasible (s.8)
- Option 2 each client adds its own (s.8)
- Option 3 kernel + transparent extension (s.8)
- Not just middleware: bespoke logging (s.7)
- Callbacks: "Command … OO pattern for callbacks" (s.13)
- CRC cards for six participants (s.15–17)
- Benefits and liabilities (s.18–19); 7 steps (s.22)
- Homework: draw the sequence from memory (s.23)

Dynamics (s.11):

```mermaid
sequenceDiagram
  participant A as Application
  participant F as Framework
  participant D as Dispatcher
  participant I as ConcreteInterceptor
  participant X as ContextObject
  F->>D: create dispatcher
  A->>I: create interceptor
  A->>D: register(interceptor)
  Note over F: event fires
  F->>X: create context
  F->>D: callback(context)
  loop each registered interceptor
    D->>I: hook(context)
    I->>X: query or control framework
  end
  D-->>F: framework continues
```

### J · Interceptor part 2

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445786/View) · Fri 11 Dec

The seven steps worked on a client-side ORB (s.11–30), then where Interceptor sits among other patterns (s.32–34).

- Step 1: composite state machine of framework (s.12)
- Step 2: points, Reader/Writer, intermediary states, groups (s.13–18)
- Step 3: context semantics, how many, how passed (s.19–23)
- Step 4: one interceptor per group (s.24)
- Interceptor = Observer; hook = `update()` (s.24)
- Step 5: register/remove, priority token (s.25–26)
- Dispatcher implements the interceptor interface (s.27)
- Step 6: callbacks via Observer; Strategy for order (s.28–29)
- Step 7: concrete interceptor, register via `theInstance()` (s.30)
- Dispatcher ≈ dynamic proxy; Abstract Client (s.32)
- Meta-programming, like smart proxies (s.33)
- Variant: Interceptor Proxy (Delegator) (s.34)

```text
 client side                                     server side
 Client -> Stub -> ORB  ======= request ======>  ORB -> Skeleton -> method
          OutRequest group                       InRequest group
          Pre/PostMarshalOutRequest              Pre/PostMarshalInRequest
 Client <- Stub <- ORB  <====== reply ========  ORB <- Skeleton <- method
          InReply group                          OutReply group
          Pre/PostMarshalInReply                 Pre/PostMarshalOutReply
                                                               (s.16-18)
```

### K · Adapter

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1445572/View) · Sat 12 Dec

"A class has the functionality required but not the interface expected" (s.3). Class adapter inherits the adaptee (s.5); object adapter delegates to it (s.6).

- Roles: ITarget `Shape`, Adaptee `Circle` (s.8)
- Adapter `CircleShape`, Request `getArea()` (s.8)
- SpecificRequest `getRadius()` (s.8)
- Class: one adaptee class, can override, one object (s.13)
- Object: any adaptee subclass, harder to override (s.13)
- Issues: how much adaptation, `getPerimeter()` placement (s.14)
- Pluggable: narrow interface; abstract ops or delegates (s.18–24)
- Delegate = signature of a method (s.26)
- Two-way: implements both interfaces (s.42–48)

```mermaid
classDiagram
  class Shape {
    <<interface>>
    +getArea() float
  }
  class Circle {
    +getRadius() float
  }
  Shape <|.. CircleShape
  Circle <|-- CircleShape
  Shape <|.. CircleShape2
  CircleShape2 --> Circle : delegates
```

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Shape shape = new CircleShape2(new Circle(2));
        System.out.println(shape.getArea());
    }
}

class CircleShape2 implements Shape { // object adapter (s.12)
    private final Circle circle;

    public CircleShape2(Circle circle) {
        this.circle = circle;
    }

    public float getArea() {
        return circle.getRadius() * circle.getRadius() * 3.14f;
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
```

### L · SOLID and Martin metrics

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1448964/View) · Sat 12 Dec

SOLID manages dependencies, which manages volatility (s.35). Package principles and the A/I metrics make that measurable. Formulas and the chart are in the cheat sheet.

- Smells: rigidity, fragility, immobility, viscosity (s.5)
- …needless complexity, opacity ("7" sins, 6 listed) (s.5)
- OCP: shape switch vs virtual `Draw()` (s.12–15)
- Strategic closure: "no program 100% closed" (s.16)
- LSP: Square breaks Rectangle's `setWidth` contract (s.18–23)
- DIP: `copy()` gains device flags, then interfaces (s.24–30)
- ISP: split fat interfaces per client (s.31–33)
- ADP: dependencies form a DAG (s.36)
- CCP: separate volatilities, depend on less volatile (s.40)
- X/Y dilemma fixed by DIP (s.44–50)
- "Crude indicators … informed interpretation" (s.54)
- C&K metrics: "look up" (s.57)

```java
public class Main {
    public static void main(String[] args) throws Exception {
        var input = "hello".chars().iterator();
        Reader reader = () -> input.hasNext() ? input.nextInt() : -1;
        new Copier().copy(reader, c -> System.out.print((char) c));
    }
}

interface Reader {
    int read();
} // DIP (s.28-29)
interface Writer {
    void write(int c);
}

class Copier {
    void copy(Reader r, Writer w) {
        int c;
        while ((c = r.read()) != -1) w.write(c);
    }
}

// before: copy() with tapeReader / tapePunch flags and if/else (s.25-27)
```

### M · Coupling, components, deployment

[Slides](https://learn.ul.ie/d2l/le/content/91675/viewContent/1460165/View) · Sun 13 Dec

Yourdon and Constantine, then Coad and Yourdon coupling and cohesion; component vs deployment models; exam format and module summary (s.25–28).

- Poor cohesion: coincidental, logical, temporal, sequential (s.4)
- Interaction coupling: messages × parameters, minimise (s.5)
- Inheritance coupling: how much subclass needs inherited (s.5)
- Operation, class, specialisation cohesion (s.6–7)
- Person/Company from Address: bad specialisation cohesion (s.7)
- LSP gives maximal inheritance coupling (s.8)
- Operation design: OCL, decision tables, activity, pseudocode (s.9)
- `<<import>>` unqualified; `<<access>>` needs `Q::E` (s.12)
- Component = code view, types, lollipops (s.17–19)
- Deployment = physical/process view, nodes, artefacts (s.20–22)
- Module summary: the topic checklist for the exam (s.26)

```text
COMPONENT (development view, TYPES)       DEPLOYMENT (physical view, INSTANCES)
 +-----------+ IBilling   +--------+       +----------------+  TCP   +--------------+
 | <<comp>>  |---O  )-----| <<comp>>|      | <<device>>     |--------| <<device>>   |
 | Billing   | provided   | UI      |      | AppServer      | 1 Gb/s | DBServer     |
 +-----------+   required +--------+       |  billing.jar   |        |  gym.db      |
 depend on interfaces, not internals       +----------------+        +--------------+
                                           artefacts = component instances on nodes
```

## Cheat sheet

### Exam focus

Q1 (12 marks) is compulsory; then answer two of Q2–Q5 (14 marks each). The two long questions are 28 of the 40 marks, so this sheet puts four long-question topics first. Learn them and answer the best two.

| Long question | Why | Be able to produce from memory |
| --- | --- | --- |
| [Interceptor](#interceptor) | the lecturer said a question is likely (M s.25) | context and forces, six participants, eight-message sequence, seven steps, Java, consequences |
| [Command](#command) | long question on both past finals | participants, remote control with undo in Java, Replace Conditional Dispatcher |
| [Factory Method](#factory-method) | full Q5 on both past finals | structure, maze refactor, dependency firewall, creation versus factory method |
| [Decorator](#decorator) | the lecturer said it is likely: new this year, not on past papers | structure (is-a and has-a), pizza and sales ticket in Java, output order, consequences |

Every long answer earns its marks from the same three things: **a diagram, Java code and consequences**.

For Q1, learn the [short answers](#q1-short-answers) as three or four lines each. Cite the source with each one: [books and authors](#books-and-authors). Everything under [Lower priority](#lower-priority) is a skim only.

Backup long question: [MVC](#mvc).

**Exam morning? Read [the morning guide](#morning-of-the-exam) once.** For quick recall, use the [night-before cards](#night-before-cards).

### Morning of the exam

One read, about 25 minutes. Each pattern opens with its definition, then tells it as a problem and its fix. Q1 at the end gives the wording to write.

#### The paper

- 120 minutes for 40 marks is **3 minutes a mark**. Q1: 35 minutes. Each long question: 40 minutes. 5 minutes spare.
- Spend the first 3 minutes reading Q2 to Q5. Pick the two where you can **draw the diagram and write the code**.
- When Q1's 35 minutes are up, move on. Come back at the end.
- Never leave a part blank. If the definition will not come, write the idea in plain words and give an example.
- In a long answer, add a small diagram and a few lines of code even when the part only says "explain".

#### Factory Method (your strongest)

**Definition (GoF).** "Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses."

- *an interface for creating an object*: the method `makeRoom()`
- *subclasses decide which class*: `MinedMazeGame` overrides it to return a `MinedRoom`
- *defer instantiation*: `MazeGame` never needs to say which room; its subclass does

**The story.** `createMaze()` knows the steps: make two rooms, join them with a door. If it says `new Room()`, the steps are tied to one kind of room, and a mined maze means copying the whole method. The fix: every `new` becomes a call to a method such as `makeRoom()`. The steps are written once. A subclass overrides `makeRoom()` to choose the kind of room.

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

```text
class MazeGame {                                  // Creator
    void createMaze() {                           // the steps, written once
        Room r1 = makeRoom(1);
        Room r2 = makeRoom(2);
        Door door = makeDoor(r1, r2);
    }
    Room makeRoom(int n)          { return new Room(n); }      // factory methods
    Wall makeWall()               { return new Wall(); }
    Door makeDoor(Room a, Room b) { return new Door(a, b); }
}

class MinedRoom extends Room {                    // new product
    MinedRoom(int n) { super(n); }
}

class MinedMazeGame extends MazeGame {            // new creator
    @Override Room makeRoom(int n) { return new MinedRoom(n); }
}
```

**Dependency firewall, in your own words.** The names of the concrete classes appear only inside the factory methods. `createMaze()` mentions only `Room`, `Wall` and `Door`. So a new kind of maze cannot reach the building logic: the change stops at the factory methods. For a mined maze you **add** `MinedRoom`, `BoobyTrappedDoor` and `MinedMazeGame`, and you change nothing that exists. That is the Open-Closed Principle. It works because the part that varies, which class gets created, is encapsulated in the factory methods.

**Which `makeRoom` runs?** The one belonging to the actual object (`new MinedMazeGame()`), even though `createMaze()` was written in `MazeGame`. The result comes back typed as plain `Room`.

**The cost.** Even a small variation needs a new subclass of the creator.

**Creation method or factory method?** `Loan.createTermLoan(...)` is a static method with a clear name that replaces a confusing constructor: nothing is overridden. A factory method is non-static and exists to be overridden by a subclass.

**Your slips**

- You forget the **product classes**. A mined maze is three new classes, and two of them are products.
- Say the subclass **overrides** `makeRoom`. Nothing is edited.
- The principles are **Open-Closed** (new mazes are added, nothing is changed) and **Encapsulate what varies** (which class gets created is hidden inside `makeRoom()`). Hiding the varying part is what makes it open to extension. Not Interface Segregation.

#### Decorator

**Definition (GoF).** "Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality."

- *additional responsibilities*: the toppings, each adding to `cost()`
- *to an object, dynamically*: one pizza object is wrapped at run time; the class is not changed
- *alternative to subclassing*: 8 classes that combine, not 48 subclasses

**The story.** A pizza has optional toppings. One subclass for every combination is 3 sizes × 16 topping combinations = 48 classes. Instead, make each topping a **wrapper**. A wrapper is a pizza, so it can stand wherever a pizza can and can itself be wrapped. A wrapper also holds a pizza: it asks the one inside for its cost and adds its own. Now there are 3 + 1 + 4 = 8 classes and any combination is built at run time.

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

```text
abstract class Pizza { abstract int cost(); }

class LargePizza extends Pizza { int cost() { return 12; } }

class PizzaDecorator extends Pizza {              // is a Pizza
    Pizza p;                                      // has a Pizza
    PizzaDecorator(Pizza p) { this.p = p; }
    int cost() { return p.cost(); }               // forward
}

class WithCheese extends PizzaDecorator {
    WithCheese(Pizza p) { super(p); }
    int cost() { return super.cost() + 3; }       // forward, then add
}

new WithCheese(new WithOlive(new LargePizza())).cost()   // 12 + 2 + 3 = 17
```

**Output order (sales ticket).** A header prints and then calls the object inside it, so headers appear in the order they were wrapped, outermost first. A footer calls the object inside it first and prints afterwards, so footers appear on the way back out, innermost first.

**Good and bad.** Good: combine, repeat and remove features at run time; no huge class that has every feature. Bad: a wrapped pizza is not the same object as the one inside (`instanceof LargePizza` is false); many small objects that look alike are hard to debug.

**Principles it shows.** Composition over inheritance (wrap, do not subclass each combination). Encapsulate what varies (which extras an object has). Open-Closed (`LargePizza` is never edited).

**Your slip:** you gave one principle of the two. Give both.

#### Command

**Definition (GoF).** "Encapsulate a request as an object, thereby letting you parameterise clients with different requests, queue or log requests, and support undoable operations."

- *a request as an object*: "switch the light on" becomes a `LightOnCommand`
- *parameterise clients with different requests*: the remote is handed its commands through `setCommand()`, so the same button can do anything
- *queue or log requests*: objects can be stored in a list and run later, or written down
- *undoable operations*: the object remembers how to reverse itself with `undo()`

**The story.** A remote control has buttons, and it should not know about lights or stereos. So each request becomes an object with `execute()`. A button holds a command and calls `execute()`; that is all the remote knows. The command knows its **receiver** (the light), which it was given in its constructor. Because the request is now an object, you can also keep it: remember the last one and you have **undo**; put them in a list and you have a queue or a log.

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

```text
interface Command { void execute(); void undo(); }

class Light {                                     // receiver
    void switchOn() {...}
    void switchOff() {...}
}

class LightOnCommand implements Command {
    private final Light light;
    LightOnCommand(Light light) { this.light = light; }   // receiver passed in
    public void execute() { light.switchOn(); }
    public void undo()    { light.switchOff(); }          // the opposite
}

class NoCommand implements Command {              // does nothing
    public void execute() {}
    public void undo() {}
}

class RemoteControl {                             // invoker
    private final Command[] onCommands, offCommands;
    private Command undoCommand;

    RemoteControl(int slots) {
        // create both arrays; fill every slot and undoCommand with a NoCommand
    }

    void setCommand(int slot, Command on, Command off) {
        onCommands[slot] = on;
        offCommands[slot] = off;
    }
    void onButtonPushed(int slot) {
        onCommands[slot].execute();
        undoCommand = onCommands[slot];           // remember it for undo
    }
    void offButtonPushed(int slot) {
        offCommands[slot].execute();
        undoCommand = offCommands[slot];
    }
    void undoButtonPushed() { undoCommand.undo(); }
}
```

**Why `NoCommand`?** Empty slots hold an object that does nothing, so the remote never checks for `null`.

**The refactoring (Replace Conditional Dispatcher with Command).** You start with one long `if / else if` chain that tests a request name and runs a block of code for each. Move each block into its own method, then each method into its own class. Give those classes one shared `Command` type with `execute()`. Put them in a map from name to command. The chain becomes: look up the name, call `execute()`. A new action is then one new class and one map entry, and the dispatcher is not edited.

**Your slips**

- Pass the **receiver into the command's constructor**; `execute()` calls the receiver.
- `implements Command`, not `extends`.
- **`undo()` on every command**, including `NoCommand`.
- Each button push must **save the command in `undoCommand`**. Write the off button too.

#### Interceptor

**Definition (POSA2).** "The Interceptor architectural pattern allows services to be added transparently to a framework and triggered automatically when certain events occur."

- *services added transparently*: logging or encryption is plugged in, and the framework's code and existing applications do not change
- *triggered automatically*: the framework calls the interceptors itself; nobody calls them by hand
- *when certain events occur*: only at the interception points the framework chose to expose

**The story.** You ship a framework. Its users want logging, encryption, load balancing and things you cannot predict, and they must not edit your framework. So at chosen events the framework **calls out** to objects the users have registered. For each event the framework has a **dispatcher**, which keeps the list of registered **interceptors** and calls each one. With each call it passes a **context object**, which is the interceptor's only window into the framework: it can read values and, if allowed, steer. The **application** writes a concrete interceptor and registers it with the dispatcher.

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

Draw it as one column, as above: Application, ConcreteInterceptor, ContextObject, ConcreteFramework, Dispatcher, Interceptor. ContextObject and ConcreteFramework sit in the middle with two arrows between them, forming a loop: the framework creates the context, and the context reaches back into the framework. Two long arrows run down the sides: Application registers with the Dispatcher, and ConcreteInterceptor implements Interceptor.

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

The sequence diagram keeps the POSA2 message names and the class diagram and Java use Java names. They are the same calls: `attach` is `register`, `callback` is `dispatch`, and `event_callback` is `eventCallback`.

Setup is three messages: the framework creates the dispatcher, the application creates its interceptor, the application registers it. Then for each event: the framework creates a context object and hands it to the dispatcher, the dispatcher calls each interceptor, and the interceptor asks the context object, which reaches into the framework.

```text
public class Dispatcher {
    private final List<Interceptor> interceptors = new ArrayList<>();

    public synchronized void register(Interceptor i) { interceptors.add(i); }
    public synchronized void remove(Interceptor i)   { interceptors.remove(i); }

    public void dispatch(ContextObject context) {
        List<Interceptor> copy;
        synchronized (this) {                     // copy inside the lock
            copy = new ArrayList<>(interceptors);
        }
        for (Interceptor i : copy) {              // loop outside it
            i.eventCallback(context);
        }
    }
}
```

**Why copy, why outside the lock?** Another thread may register or remove an interceptor during the loop. And the interceptors are someone else's code: if one is slow or hangs, the lock is already released, so nothing else is blocked.

**Building one, in a sensible order (the seven steps).** Understand how the framework behaves inside. Choose the events worth exposing. Decide what each event shows to an interceptor (the context object). Write the interceptor interface. Write the dispatcher. Put the callbacks into the framework. Write the concrete interceptors.

**Good.** New services without touching the framework. The extra services stay apart from the main logic. You can watch and steer the framework. What the client side does, the server side can undo (encrypt, decrypt). One interceptor, such as a logger, is reused across applications.

**Bad.** Hard to design: which events, and how much to expose? A wrong or hostile interceptor can break the framework. An interceptor can trigger the event it listens to, and loop forever.

**Your slips**

- The diamond is on the **Dispatcher**, and the line ends at the **Interceptor interface**. The framework owns its dispatchers (filled diamond). ConcreteInterceptor to Interceptor is dashed with a hollow triangle.
- Initialise the list. Copy **inside** `synchronized`, loop **outside**, and say why.

#### Q1: the wording to write

**Software architecture** (Bass, Clements and Kazman)

"The **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them."

- Sketch three packages: `ui` uses `business` uses `data`, each depending only on the one below.

**Good software** (Stevens and Pooley)

"A good system consists of **encapsulated modules** with **high cohesion** and **managed dependencies** that are at the **correct level of abstraction**. The services provided by the system are clearly specified through **interfaces**."

- Also: usable, reliable, affordable, flexible, available.

**Dependency Inversion Principle** (Martin)

1. "High-level modules should not depend on low-level modules. Both should depend on abstractions."
2. "Abstractions should not depend on details. Details should depend on abstractions."

- Example: `Copy` depends on the `Reader` and `Writer` interfaces, and `Keyboard` and `Printer` implement them.
- "Inversion": the dependency used to run from policy down to device; now the device points up at an interface.

**Weak packaging** (Greenfield and Short, 2004)

A component ships with little more than its **operation signatures**, so the assumptions it makes stay **implicit**. The assumptions concern:

- the **component** itself: services required, who controls execution
- its **relationships**: interaction style, synchronous or asynchronous
- the **architecture** it expects
- the **processes** it assumes

When two components make conflicting assumptions, they do not fit together even when their signatures match. This is **architectural mismatch**. Because parts do not fit, developers build **monolithically**.

**Why the view owns its controller** (MVC)

- **One-to-one and view-specific**: a controller interprets input in terms of its view's widgets.
- **The view creates it** in `makeController()`, a **Factory Method**.
- **Swappable**: a view subclass overrides `makeController()` to install a different controller (**Strategy**).

**UML**

- Benefits: reason about the problem and explore solutions; communicate; manage complexity; test the design before building.
- Liabilities: cost of learning the notation; cost of producing designs; cost of maintaining them; managers rewarded for code, not design.

**Four design principles (COPE)**

- **C**omposition over inheritance
- **O**pen-Closed
- **P**rogram to interfaces
- **E**ncapsulate what varies

**SOLID** (Martin)

- **S**ingle Responsibility: a class has one, and only one, reason to change.
- **O**pen/Closed: add functionality by adding code, not editing old code.
- **L**iskov Substitution: derived classes are usable through the base interface without the client knowing.
- **I**nterface Segregation: many client-specific interfaces beat one general-purpose one.
- **D**ependency Inversion: details depend on abstractions; abstractions do not depend on details.

**Design smells** (Martin)

- **Rigidity**: one change cascades into many others.
- **Fragility**: a change breaks things in unrelated places.
- **Immobility**: a part cannot be reused apart from its dependencies.
- **Viscosity**: the hack is easier than the right change.
- Also: needless complexity, needless repetition, opacity.

**Cohesion, coupling and measuring modularisation**

- **Cohesion** is how strongly the things inside one module belong together.
- **Coupling** is how strongly separate modules depend on each other.
- Good designs have **high cohesion and low coupling**.
- **MQ, Modularisation Quality** (Mancoridis et al.): high when links inside modules are many and links between modules are few.

**Critique of the UML** (four points)

- **Weak extensibility**: stereotypes and profiles such as `«persistent»` mean nothing outside the team that defined them, and tools ignore them.
- **Bloat**: too many diagrams and notations.
- **Linguistic incoherence**: overlapping, inconsistent concepts.
- **Poorly defined semantics**: diagrams can be read different ways, which blocks code generation and verification.

**Design by Contract** (Meyer)

- A **precondition** is what must be true before the call: the client's job.
- A **postcondition** is what will be true after it: the provider's job.
- Precondition false: the provider has no obligation. Precondition true: the provider guarantees the postcondition.
- For subclasses: **demand no more, promise no less**. The precondition may not be stronger and the postcondition may not be weaker.

**Liskov Substitution Principle**

- A client must be able to treat a derived class as its base class without noticing.
- Violation: `MortgageAccount extends ChequeAccount`, but a mortgage must not allow `debit()`.

**Monolithic construction: four causes** (Greenfield and Short, 2004)

- Platform-specific protocols
- Weak packaging
- Eager encapsulation
- Not Invented Here

**MVC intent**

- Divide an interactive application into a **model** (core data and functionality), **views** (output) and **controllers** (input), with a **change-propagation mechanism** keeping the user interface consistent with the model.

**Intents of the other patterns** (GoF)

- **Observer**: "Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically."
- **Singleton**: "Ensure a class only has one instance, and provide a global point of access to it."
- **Composite**: "Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly."
- **State**: "Allow an object to alter its behaviour when its internal state changes. The object will appear to change its class."
- **Strategy**: "Define a family of algorithms, encapsulate each one, and make them interchangeable."
- **Adapter**: "Convert the interface of a class into another interface clients expect."

**Martin's package metrics**

- Instability: I = Ce / (Ca + Ce). Ca is fan-in, Ce is fan-out. 0 is stable, 1 is unstable.
- Abstractness: A = abstract classes / all classes.
- Distance from the main sequence: D = |A + I − 1|. 0 is ideal.

**Your paper** (Chen et al., 2017)

- Dataflow-driven decomposition: draw a data-flow diagram, purify it, and derive candidate services from it.
- **Rule 5** merged the premium surcharge, late-cancellation fee and no-show fee into one candidate, `charge booking fee`.
- 28 occurrences became **18 candidates**; the paper stops there.
- The team added a step: group candidates by **data ownership** into Member, Membership, Scheduling and Billing.
- Service Cutter (Gysel et al., 2016) instead scores **16 coupling criteria** and clusters a weighted graph.

**Sources to cite for the patterns:** POSA2 for Interceptor, GoF for the other three, Kerievsky for the Command refactoring and creation methods.

### Night-before cards

Read the prompt, say the points aloud, then check. Bold words are the ones a marker looks for.

#### Interceptor cards

**Kind of pattern and source**

- **Architectural** pattern, Schmidt et al. (**POSA2**)

**Context**

- Developing frameworks that can be **extended transparently**

**Three forces**

- **Add** services without restructuring
- **Don't break** existing applications
- **Watch and steer** (monitor and control)

**Six participants**

- Concrete Framework
- Interceptor
- Concrete Interceptor
- Dispatcher
- Context Object
- Application

**Sequence senders**

- Setup: **F, A, A** (framework creates dispatcher, application creates interceptor, application attaches it)
- On an event: **F, F, D, I, C** (create context, callback, event_callback, get_value, access_internals)

**Seven implementation steps**

1. **Model** the internal behaviour of the framework
2. Identify and model **interception points**
3. Specify the **context objects**
4. Specify the **interceptors**
5. Specify the **dispatchers**
6. Implement the **callback mechanisms** in the concrete framework
7. Implement the **concrete interceptors**

**Five benefits (E-S-M-L-R)**

- **Extensibility**
- **Separation of concerns** (functional vs meta path)
- **Monitoring and control**
- **Layer symmetry** (encrypt on client, decrypt on server)
- **Reusability** (one logger, many apps)

**Three liabilities**

- **Complex design**
- **Malicious or erroneous interceptors**
- **Interception cascades** (infinite recursion)

**Class diagram traps**

- Aggregation diamond on **Dispatcher**, ending at the **Interceptor interface**
- Framework **composes** Dispatchers
- Realisation is **dashed**

**`dispatch`**

- Copy the list inside `synchronized (this)`
- Loop over the copy **outside** the lock
- Call `eventCallback(context)` on each

**Why loop over a copy**

- The list may change during the loop
- The lock is not held while third-party code runs

#### Command cards

**Intent (GoF)**

- Encapsulate a **request as an object**
- **Parameterise** clients with different requests
- **Queue or log** requests
- Support **undoable** operations

**Five participants**

- Command
- Concrete Command
- Invoker
- Receiver
- Client

**Who knows whom**

- Client creates the command and gives it a **receiver**
- Invoker knows only `execute()`
- Concrete Command calls the receiver

**Every command class has**

- **Two methods:** `execute()` and `undo()`

**Concrete command holds**

- A **receiver passed in** through the constructor
- `undo()` does the opposite of `execute()`

**Writing order**

1. `Command`
2. `Light`
3. `LightOnCommand`
4. `NoCommand`
5. `RemoteControl`
6. `main`

**`RemoteControl` contents**

- Fields: `onCommands[]`, `offCommands[]`, `undoCommand`
- Constructor fills every slot and `undoCommand` with `NoCommand`
- `setCommand(slot, on, off)`
- `onButtonPushed(slot)` and `offButtonPushed(slot)`
- `undoButtonPushed()`

**How undo works**

- A button push calls `execute()`
- Then it saves that command in `undoCommand`
- The undo button calls `undoCommand.undo()`

**Why `NoCommand`**

- It is a **Null Object**: both methods do nothing
- Empty slots hold it, so the invoker needs no `null` checks

**Conditional Dispatcher, five steps**

1. **Extract Method**
2. **Extract Class**
3. Common `Command` type (interface)
4. **Command map** filled in the constructor
5. Look up by name and `execute()`

Source: Kerievsky.

**Why it is better**

- A new action is one new class and one map entry
- The dispatcher is not edited (**Open-Closed**)

**Interface or abstract class**

- **Interface** when receivers differ
- **Abstract class** when all commands share one receiver

#### Factory Method cards

**Intent (GoF)**

- Define an interface for creating an object
- Let **subclasses decide which class to instantiate**
- A class **defers instantiation** to subclasses

**Four participants**

- Product
- Concrete Product
- Creator
- Concrete Creator

**Maze factory methods**

- `makeMaze`, `makeRoom`, `makeWall`, `makeDoor`
- All called by `createMaze()`, which holds the building logic

**How the class is chosen**

- `createMaze()` never says `new`
- The object's actual class decides which `makeRoom` runs
- The result comes back typed as **`Room`**

**Mined maze**

- **Add** `MinedRoom` and `BoobyTrappedDoor` (products)
- **Add** `MinedMazeGame`, overriding `makeRoom` and `makeDoor`
- **Edit nothing** that exists

**Dependency firewall (D-W-S-P)**

- **Dependency:** `createMaze()` depends only on `Room`, `Wall`, `Door`
- **Wall:** concrete names live only in the factory methods
- **Scenario:** mined maze
- **Principle:** Open-Closed

**Consequences**

- Hook for subclasses
- Connects parallel hierarchies
- Liability: must **subclass the creator** for each product variation

**Creation vs factory method**

- **Creation method:** any named method that returns a new object, e.g. static `Loan.createTermLoan`
- **Factory method:** non-static, **overridden** by subclasses
- Every factory method is a creation method, not the reverse (Kerievsky)

#### Decorator cards

**Intent (GoF)**

- Attach additional responsibilities to an object **dynamically**
- A **flexible alternative to subclassing**
- Also known as **Wrapper**

**Four participants**

- Component
- Concrete Component
- Decorator
- Concrete Decorator

**The key idea**

- A decorator **IS-A** Component (inheritance, for type matching)
- A decorator **HAS-A** Component (aggregation, to wrap and forward)
- The chain ends at a Concrete Component

**Pizza explosion**

- 3 sizes and 4 toppings
- Subclassing: 3 × 2^4 = **48 classes**
- Decorator: 3 + 1 + 4 = **8 classes**

**Pizza writing order**

1. `abstract class Pizza` with `cost()`
2. `SmallPizza`, `LargePizza`
3. `PizzaDecorator extends Pizza`, holding a `Pizza` and forwarding `cost()`
4. `WithOlive`, `WithCheese`: `super.cost() + price`
5. `new WithCheese(new WithOlive(new LargePizza())).cost()`

**Sales ticket order rule**

- A header prints, then calls its trailer
- A footer calls its trailer, then prints
- Headers appear in chain order, footers in reverse chain order

**Consequences**

- Benefit: add, remove and repeat responsibilities at run time
- Benefit: no feature-laden superclasses
- Liability: a decorator is **not identical** to its component (`==`, `instanceof` fail)
- Liability: **lots of little objects**

**Uses**

- Java I/O streams
- Pre- and postcondition checks
- Encryption, compression, filtering

**Principles (COPE)**

- **C**omposition over inheritance
- **E**ncapsulate what varies

#### Q1 short answers cards

**Software architecture**

- The **structure or structures** of the system, which comprise
- **software elements**,
- the **externally visible properties** of those elements,
- and the **relationships** among them

Source: Bass, Clements and Kazman.

**Good software**

- Usable, reliable, affordable, flexible, available
- **Encapsulated modules**
- **High cohesion**
- **Managed dependencies**
- **Correct level of abstraction**
- Services specified through **interfaces**

Source: Stevens and Pooley.

**DIP, half one**

- High-level modules should not depend on low-level modules
- **Both depend on abstractions**

**DIP, half two**

- **Abstractions should not depend on details**
- **Details depend on abstractions** (Martin)

**Weak packaging**

- A component ships with little more than its signatures
- So its assumptions stay **implicit**
- Conflicting assumptions cause **architectural mismatch**
- So developers build monolithically

Source: Greenfield and Short (2004).

**Four kinds of assumption**

- The component itself
- Its relationships
- The architecture
- The processes

**View owns its controller**

- The controller interprets input in terms of **that view's widgets**
- The view creates it in `makeController()` (**Factory Method**)
- A view subclass can install a different controller (**Strategy**)

**UML benefits**

- Reason about the problem
- Communicate
- Manage complexity
- Test the design before building

**UML liabilities**

- Cost of learning
- Cost of producing
- Cost of maintaining (designs go stale)
- Managers rewarded for code, not design

**Four principles (COPE)**

- **C**omposition over inheritance (Decorator)
- **O**pen-Closed (Factory Method)
- **P**rogram to interfaces (Observer)
- **E**ncapsulate what varies (Factory Method, Decorator)

**Your paper**

- Chen et al. (2017): follow the data with a purified data-flow diagram
- **Rule 5** merged three fees into one candidate
- **18 candidates** came out; the paper stops there
- The team grouped them by **data ownership** into four services
- Service Cutter instead scores **16 coupling criteria** and clusters a graph

### Interceptor

An **architectural pattern** (POSA2), bigger than a GoF class-level pattern.

- **Context:** developing frameworks that can be extended transparently.
- **Forces:** add, don't break, watch and steer.
  1. Integrate additional out-of-band services (logging, security, timing) **without restructuring** the architecture.
  2. Integration must **not affect existing** services or applications.
  3. Applications may need to **monitor and control** the framework's behaviour.
- **Solution:** the framework announces chosen events, outsiders register for them, and the framework calls them back with a context object they use to read and steer it.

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

| Participant (I s.15–17) | Does | Collaborates with |
| --- | --- | --- |
| Concrete Framework | app services; owns dispatchers; delegates events | Dispatcher |
| Interceptor | interface for out-of-band services | none |
| Concrete Interceptor | one service; controls framework via context | Context Object |
| Dispatcher | register / remove; fires callbacks | Interceptor, Application |
| Context Object | read state, control behaviour | Concrete Framework |
| Application | creates and registers interceptors | Dispatcher, Concrete Interceptor |

**Sequence: eight messages.** Senders go **F, A, A**, then **F, F, D, I, C**.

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

- The **framework** creates both the dispatcher and the context object.
- The interceptor **never calls the framework directly**; it goes through the context.
- One sentence covers the rest: "the interceptor can also call `consume_service()` on the context to change the framework's behaviour."

```text
7 STEPS (I s.22, J s.11)
1 Model framework       composite state machine of intercept-able behaviour
2 Interception points   (a) find hidden transitions  (b) Reader / Writer sets
                        (c) intermediary states      (d) disjoint groups
3 Context objects       3.1 semantics  3.2 one vs many interfaces
                        3.3 per registration (once) vs per event (costlier)
4 Interceptors          one per group, one hook per point (= Observer.update)
5 Dispatchers           5.1 register + priority token  5.2 implements interceptor
6 Framework callbacks   Observer; context as param or singleton; Strategy order
7 Concrete interceptors app writes them, registers via theInstance()
```

| Client point (J s.14) | Use | Set |
| --- | --- | --- |
| Binding | monitor load on bind | Reader |
| PreMarshalOutRequest | load balance, preconditions, encrypt | Reader + Writer |
| PostMarshalOutRequest | start latency timer | Reader |
| PreMarshalInReply | stop latency timer | Reader |
| PostMarshalInReply | postconditions, decrypt, validate | Reader + Writer |

**Smallest Java version: write this first.** The comment numbers match the eight messages.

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

`dispatch` loops over a **copy** for two reasons: the list can change during the loop (an interceptor removes itself, another thread registers one), and the lock is not held while third-party code runs.

**The ORB version**, with lecture J's names:

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ClientRequestDispatcher dispatcher = new ClientRequestDispatcher();
        dispatcher.register(new LoggingInterceptor());
        dispatcher.dispatchPreMarshal(new UnmarshaledRequest());
    }
}

interface ClientRequestInterceptor { // step 4 (J s.24)
    void onPreMarshalRequest(UnmarshaledRequest context);
    void onPostMarshalRequest(MarshaledRequest context);
}

class ClientRequestDispatcher { // steps 5-6 (s.26, s.29)
    private Vector<ClientRequestInterceptor> interceptors = new Vector<>();

    public synchronized void register(ClientRequestInterceptor i) {
        interceptors.add(i);
    }

    public synchronized void remove(ClientRequestInterceptor i) {
        interceptors.remove(i);
    }

    public void dispatchPreMarshal(UnmarshaledRequest context) {
        Vector<ClientRequestInterceptor> copy;
        synchronized (this) {
            copy = new Vector<>(interceptors);
        } // safe if one registers mid-loop
        for (ClientRequestInterceptor i : copy) i.onPreMarshalRequest(context);
    }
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

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        UnmarshaledRequest request = new Request("server", 80, "Account", "credit");
        request.setHost("backup");
        System.out.println(request.getHost());
    }
}

interface UnmarshaledRequest { // context object (J s.22)
    String getHost();
    void setHost(String host);
    long getPort();
    void setPort(long port);
    String getObjName();
    void setObjName(String name);
    String getMethod();
    void setMethod(String name);
    void addInfo(Object info); // security token, tx context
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

| Benefits (I s.18) | Liabilities (I s.19) |
| --- | --- |
| extensibility and flexibility | complex design of APIs and semantics |
| separation of concerns: functional vs meta path | malicious or erroneous interceptors |
| monitoring and control (logging) | interception cascades, infinite recursion |
| layer symmetry: client transform, server inverse | |
| reusability | |

Benefits in order: **E-S-M-L-R**. Cascade example: a logging interceptor sends its log through the same ORB, which triggers the interceptor again.

- Known uses: all middleware, Glassfish, Tomcat, SharePoint, IE plugins (I s.21)
- Links: Observer (registration), Command (callback), Strategy (order), Singleton (`theInstance()`), Proxy (dispatcher)

| Command | Interceptor |
| --- | --- |
| Command, `execute()` | Interceptor, `eventCallback(context)` |
| ConcreteCommand | ConcreteInterceptor |
| Invoker | Dispatcher |
| Client | Application |
| Receiver | the framework, reached through the context |

### Command

**Intent (GoF):** "Encapsulates a request as an object, thereby letting you parameterise clients with different requests, queue or log requests, and support undoable operations."

| Participant | Remote example | Job |
| --- | --- | --- |
| Command | `Command` | declares `execute()` and `undo()` |
| ConcreteCommand | `LightOnCommand` | binds a receiver to an action; `execute()` calls it |
| Invoker | `RemoteControl` | asks the command to carry out the request |
| Receiver | `Light`, `TV` | performs the real operation |
| Client | `main()` | creates receivers and commands; registers them with the invoker |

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

**Remote control with undo** (22/23 Q2b–c, 23/24 Q3a). `Command` is an interface because the receivers differ (`Light`, `TV`).

```java
public class Main {
    public static void main(String[] args) throws Exception {
        RemoteControl remote = new RemoteControl(2);
        Light light = new Light();
        remote.setCommand(0, new LightOnCommand(light), new LightOffCommand(light));
        remote.onButtonPushed(0); // Light is on
        remote.undoButtonPushed(); // Light is off
    }
}

interface Command {
    void execute();
    void undo();
}

class Light { // receiver
    void switchOn() {
        System.out.println("Light is on");
    }

    void switchOff() {
        System.out.println("Light is off");
    }
}

class LightOnCommand implements Command {
    private final Light light;

    LightOnCommand(Light light) {
        this.light = light;
    }

    public void execute() {
        light.switchOn();
    }

    public void undo() {
        light.switchOff();
    }
}

class LightOffCommand implements Command {
    private final Light light;

    LightOffCommand(Light light) {
        this.light = light;
    }

    public void execute() {
        light.switchOff();
    }

    public void undo() {
        light.switchOn();
    }
}

class NoCommand implements Command { // null object
    public void execute() {
    }

    public void undo() {
    }
}

class RemoteControl { // invoker
    private final Command[] onCommands;
    private final Command[] offCommands;
    private Command undoCommand;

    RemoteControl(int slots) {
        onCommands = new Command[slots];
        offCommands = new Command[slots];
        Command none = new NoCommand();
        for (int i = 0; i < slots; i++) {
            onCommands[i] = none;
            offCommands[i] = none;
        }
        undoCommand = none;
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
```

- **Undo is two things:** every command knows its own opposite (`undo()`), and the invoker remembers the last command it ran (`undoCommand`).
- **`NoCommand` is a null object:** it does nothing and fills empty slots, so the remote never checks for `null`.
- **Undo that needs state:** a ceiling fan's off command saves `prevSpeed = fan.getSpeed()` in `execute()` and restores it in `undo()`.

**Consequences:** decoupling (invoker from receiver); commands are first-class objects (store, pass, queue, log); composite commands (macros); easy to add commands (a new class, nothing existing changes).

**Replace Conditional Dispatcher with Command** (Kerievsky; 22/23 Q3a, 23/24 Q3c). The problem is one method with an `if/else` chain on an action name, edited for every new action.

1. Extract each branch into its own method (Extract Method).
2. Move each method into its own class with `execute()` (Extract Class).
3. Give the classes a common type: an interface or abstract class declaring `execute()`.
4. Build a map from action name to command object, filled once in the constructor.
5. Replace the chain with a lookup, then `execute()`.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CatalogApp app = new CatalogApp();
        System.out.println(app.executeActionAndGetResponse("NEW_WORKSHOP", Map.of("name", "Design")));
        System.out.println(app.executeActionAndGetResponse("RENAME", Map.of()));
    }
}

abstract class Handler { // Command
    protected final CatalogApp app; // receiver

    Handler(CatalogApp app) {
        this.app = app;
    }

    abstract String execute(Map<String, String> parameters);
}

class NewWorkshopHandler extends Handler { // ConcreteCommand
    NewWorkshopHandler(CatalogApp app) {
        super(app);
    }

    String execute(Map<String, String> parameters) {
        app.catalog.add(parameters.get("name"));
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

class CatalogApp { // invoker
    final List<String> catalog = new ArrayList<>();
    private final Map<String, Handler> handlers = new HashMap<>();

    CatalogApp() {
        handlers.put("NEW_WORKSHOP", new NewWorkshopHandler(this));
        handlers.put("ALL_WORKSHOPS", new AllWorkshopsHandler(this));
    }

    String executeActionAndGetResponse(String actionName, Map<String, String> parameters) {
        Handler handler = handlers.get(actionName);
        if (handler == null) {
            return "Unknown action";
        }
        return handler.execute(parameters);
    }
}
```

- **Benefit:** a new action is one new class and one `put` line; the dispatch method never changes. Each action is small and testable alone.
- **Cost:** one class per action; overkill for a short chain that rarely changes.
- **Abstract class or interface?** Abstract class here because every handler shares one receiver (`CatalogApp`); an interface when receivers differ, as on the remote.
- The real paper returns a `HandlerResponse` from `execute()`; use the type the question's code uses.

### Factory Method

**Intent (GoF):** "Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses." Also known as Virtual Constructor.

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

Notes for the diagram: `anOperation()` does `product = factoryMethod()`; `ConcreteCreator.factoryMethod()` does `return new ConcreteProduct()`.

| Participant | Job | In the maze |
| --- | --- | --- |
| Product | interface of the objects created | `Room`, `Wall`, `Door` |
| ConcreteProduct | implements it | `RoomWithABomb`, `BombedWall` |
| Creator | declares the factory method and calls it in its own operations | `MazeGame` |
| ConcreteCreator | overrides it to return a ConcreteProduct | `BombedMazeGame` |

**Consequences:** gives subclasses a hook to swap in an extended product; connects parallel class hierarchies; weak coupling between the client and the product family. The catch: products must share a base class or interface.

**Maze game** (22/23 Q5, 23/24 Q5). Before, `createMaze()` calls `new Maze`, `new Room(111)`, `new Door(r1, r2)` and `new Wall` directly, so a new kind of maze means rewriting it. The refactor replaces each `new` with an overridable `make...()` method that returns the default product.

```java
public class Main {
    public static void main(String[] args) throws Exception {
        MazeGame game = new BombedMazeGame();
        game.createMaze();
    }
}

class Room {
    Room(int number) {
    }
}

class Wall {}

class Door {
    Door(Room a, Room b) {
    }
}

class RoomWithABomb extends Room {
    RoomWithABomb(int number) {
        super(number);
    }
}

class BombedWall extends Wall {}

class MazeGame { // Creator
    void createMaze() { // the same for every kind of maze
        Room r1 = makeRoom(111);
        Room r2 = makeRoom(222);
        Door door = makeDoor(r1, r2);
        Wall wall = makeWall();
        System.out.println(r1.getClass().getSimpleName() + ", " + wall.getClass().getSimpleName());
    }

    Room makeRoom(int number) { // factory methods with defaults
        return new Room(number);
    }

    Wall makeWall() {
        return new Wall();
    }

    Door makeDoor(Room a, Room b) {
        return new Door(a, b);
    }
}

class BombedMazeGame extends MazeGame { // ConcreteCreator
    Room makeRoom(int number) {
        return new RoomWithABomb(number);
    }

    Wall makeWall() {
        return new BombedWall();
    }
}
```

Only `MazeGame` changes and subclasses are added; `Room`, `Wall`, `Door` and `Maze` are untouched.

**How a factory method changes which class is created.** `createMaze()` never says `new`. It calls `makeRoom(111)` on itself, and Java runs the version of `makeRoom` that belongs to the object's actual class.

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

**Dependency firewall.** `createMaze()` and the code that plays the game depend only on `Room`, `Wall` and `Door`, never on `BombedWall`. New concrete classes go in behind the factory methods, so the change does not spread to the code that uses them. This is the open-closed principle: `MazeGame` is closed for modification and open for extension.

**Mined maze scenario** (23/24 Q5b, 22/23 Q5c). Add `MinedRoom extends Room`, `BoobyTrappedDoor extends Door`, and `MinedMazeGame` overriding `makeRoom` and `makeDoor`. Nothing existing is edited.

| | Creation method | Factory method |
| --- | --- | --- |
| What it is | any method, static or not, that creates and returns an object | a non-static method returning an abstract type, overridden in a hierarchy |
| Can a subclass change what is created? | not if static | yes |
| Example | `Loan.createTermLoan(...)` | `makeRoom()` |

All factory methods are creation methods, but not all creation methods are factory methods. **Replace Constructors with Creation Methods:** `Loan` has five overloaded constructors that do not say which loan you get; fix with one private full constructor plus named static methods such as `createTermLoan` and `createRevolver`.

### Decorator

The lecturer said a Decorator question is likely: it is new this year and not on the past papers. A GoF **design pattern** (structural), also known as **Wrapper**.

**Intent (GoF):** "Attach additional responsibilities to an object **dynamically**. Decorators provide a **flexible alternative to subclassing** for extending functionality."

**The problem: combinatorial explosion.** A pizza shop has 3 sizes and 4 toppings, each on or off. Subclassing needs 3 × 2^4 = **48 subclasses**, and double cheese needs more. With decorators: 3 sizes + 1 abstract decorator + 4 toppings = **8 classes**, and any combination is built at run time. Subclassing grows by multiplication, decorators by addition.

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

| Participant | Job | In the pizza |
| --- | --- | --- |
| Component | the common type for plain and decorated objects | `Pizza` |
| Concrete Component | the real object at the centre of the chain | `SmallPizza`, `LargePizza` |
| Decorator | holds a Component and forwards to it | `PizzaDecorator` |
| Concrete Decorator | adds behaviour before or after forwarding | `WithOlive`, `WithCheese` |

**The one idea to state:** a decorator **IS-A** Component and **HAS-A** Component.

- **IS-A** (inheritance) is for type matching: a decorated object can be used wherever a Component is expected, and can itself be wrapped.
- **HAS-A** (aggregation) is for behaviour: it holds the object it wraps and forwards the call to it.
- The chain always ends at a Concrete Component.

**How a call travels.** Inwards through each wrapper to the core, then each wrapper adds its part on the way back:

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

**Pizza: each decorator adds to the result on the way back.**

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(new WithCheese(new WithOlive(new LargePizza())).cost()); // 17
        System.out.println(new WithCheese(new WithCheese(new SmallPizza())).cost()); // 14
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
```

**Sales ticket: where a decorator does its work decides the output order.** A header prints and then calls the next object (its "trailer"); a footer calls its trailer first and then prints. A factory builds the chain.

```java
public class Main {
    public static void main(String[] args) {
        Component ticket = new Factory().getComponent();
        ticket.prtTicket(); // HEADER 1 / SALES TICKET / FOOTER 1
    }
}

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

| Chain | Prints |
| --- | --- |
| `new Header1(new Footer1(new SalesTicket()))` | HEADER 1 / SALES TICKET / FOOTER 1 |
| `new Header1(new Header2(new Footer1(new SalesTicket())))` | HEADER 1 / HEADER 2 / SALES TICKET / FOOTER 1 |
| `new Footer2(new Header1(new Footer1(new SalesTicket())))` | HEADER 1 / SALES TICKET / FOOTER 1 / FOOTER 2 |

Rule: **headers print in chain order at the top; footers print in reverse chain order at the bottom** (the outermost footer prints last).

**Consequences**

| Benefits | Liabilities |
| --- | --- |
| more flexible than static inheritance: add, remove and repeat responsibilities at run time | a decorator is **not identical** to its component: `==` and `instanceof LargePizza` fail on a wrapped object |
| avoids feature-laden classes high in the hierarchy; pay only for what you use | **lots of little objects** that look alike: harder to learn and debug |

**Uses:** Java I/O streams (`new DataInputStream(new BufferedInputStream(new FileInputStream("data.bin")))`), checking pre- and postconditions, encryption, compression, filtering.

**When not to use it.** Match the pattern to the amount of variation:

- one optional header and footer: a control method (`if` in `prtTicket()`) is enough;
- choosing one of several headers: Strategy;
- several headers and footers in varying order: Decorator.

**Principles it shows (COPE):** **C**omposition over inheritance (features are added by wrapping, not by a subclass per combination) and **E**ncapsulate what varies (which extras an object has). It also keeps `SalesTicket` closed to modification (Open-Closed).

### Q1 short answers

Three or four lines each. These are the items that have appeared in Q1.

**Software architecture** (22/23 Q1a). Bass, Clements and Kazman: "the **structure or structures** of the system, which comprise **software elements**, the **externally visible properties** of those elements, and the **relationships** among them." Sketch three packages for the gym project: `ui` uses `business` uses `data`, each depending only on the one below.

**Good software** (23/24 Q1a). Usable, reliable, affordable, flexible, available. Stevens and Pooley: "A good system consists of **encapsulated modules** with **high cohesion** and **managed dependencies** that are at the **correct level of abstraction**. The services provided by the system are clearly specified through **interfaces**."

**UML benefits and liabilities** (23/24 Q1b).

| Benefits | Liabilities |
| --- | --- |
| reason about the problem, explore solutions | cost of learning the notation |
| communicate, especially in distributed teams | cost of producing designs |
| manage complexity | cost of maintaining them (they go stale) |
| test the design before building; bugs are cheaper to fix | managers rewarded for code, not design |

**DIP: Dependency Inversion Principle** (23/24 Q1c). The D in SOLID. The statement has two halves:

1. High-level modules should not depend on low-level modules. Both should depend on abstractions.
2. Abstractions should not depend on details. Details should depend on abstractions.

- **High-level** is the policy, what the program is for ("copy characters"). **Low-level** is the detail (which keyboard, which printer).
- **Example:** `copy()` reads the keyboard and writes the printer directly; each new device adds a flag and a conditional. Fix: `Copy` depends on the `Reader` and `Writer` interfaces, and the devices implement them.
- **Why "inversion":** the dependency used to run from policy down to device; now the device points up at an interface.

```text
Before:   Copy ───────> Keyboard
          Copy ───────> Printer

After:    Copy ───────> Reader (interface) <─────── Keyboard
          Copy ───────> Writer (interface) <─────── Printer
```

- **Benefits:** the policy is reusable with any device and closed to new ones; details are added or replaced without touching it; easy to test with stubs; no flag-driven conditionals.
- **Implication (s.30):** do not derive from, associate with or depend on concrete classes. Exceptions: object creation (localise it in factories) and non-volatile classes such as `String`.
- OCP is the goal; DIP is the mechanism.

**Four design principles** (22/23 Q2a, 23/24 Q1d): the COPE table under [Patterns at a glance](#patterns-at-a-glance).

**Weak packaging** (23/24 Q1f, 4 marks). A component ships with little more than its operation signatures, so its assumptions stay **implicit**: about the component itself (services required, who controls execution), its relationships (interaction style, sync or async), the architecture it expects and the processes it assumes. Two components with conflicting assumptions do not fit even when signatures match (**architectural mismatch**), so developers build monolithically.

**MVC and why the view owns its controller:** see [MVC](#mvc). The controller is one-to-one with its view and interprets input in terms of that view's widgets; the view creates it in `makeController()` (a Factory Method); a subclass can install a different controller (Strategy).

**Your paper:** the next section.

### Books and authors

Cite the surname next to the idea: it shows the marker where the answer comes from. Titles are here for orientation; in the exam the surname is enough.

**The eight to know cold**

| Cite as | Book or paper | What it gives you | Lecture |
| --- | --- | --- | --- |
| **Schmidt et al. (POSA2)** | *Pattern-Oriented Software Architecture*, vol. 2 | **Interceptor**: participants, sequence, seven steps, consequences | I, J |
| **GoF** (Gamma, Helm, Johnson, Vlissides) | *Design Patterns* | **Command** and **Factory Method**: intent, participants, consequences. Also Observer, Composite, State, Strategy, Adapter, Decorator, Singleton | D2, E, F, G, H, K |
| **Kerievsky** | *Refactoring to Patterns* | **Replace Conditional Dispatcher with Command**; **creation method vs factory method**; Replace Constructors with Creation Methods | E, G |
| **Bass, Clements and Kazman** | *Software Architecture in Practice* | Definition of **software architecture**: structure or structures, elements, externally visible properties, relationships | D1 |
| **Stevens and Pooley** | *Using UML* | **Good software**: encapsulated modules, high cohesion, managed dependencies, correct level of abstraction, services specified through interfaces | A |
| **Greenfield and Short (2004)** | *Software Factories* | **Weak packaging**, architectural mismatch, monolithic construction | D3 |
| **Martin** ("Uncle Bob") | *Agile Software Development: Principles, Patterns, and Practices* | **SOLID**, the two-part **DIP** statement, design smells, metrics I, A and D | L |
| **Chen et al. (2017)** | Dataflow-driven microservice decomposition paper | **Your paper**: data-flow diagrams to candidate services, Rule 5. Li et al. (2019) is the follow-up | Project |

**How to remember them**

- **Your three long questions use three books.** Interceptor is POSA2. Command and Factory Method are GoF. The refactorings attached to both are Kerievsky.
- **POSA is architecture, GoF is design.** POSA patterns shape a whole system (Interceptor, Broker, MVC); GoF patterns shape a few classes.
- **Each Q1 definition has one name.** Architecture is Bass. Good software is Stevens and Pooley. Weak packaging is Greenfield and Short. DIP is Martin.
- **Two authors, one topic each, in pairs:** Stevens and Pooley define a *good system*; Greenfield and Short explain why systems are *not assembled from parts*.

**Others that appear in the notes** (lower priority)

| Cite as | What it gives you | Lecture |
| --- | --- | --- |
| Buschmann et al. (POSA1) | MVC and Broker as architectural patterns | D1 |
| Fowler | Movie rental refactoring: the `priceCode` switch becomes State | H |
| Meyer | Design by Contract; Open-Closed Principle; "demand no more, promise no less" | A, C, L |
| Liskov (and Wing) | Liskov Substitution Principle, behavioural subtyping | C, L |
| Parnas | Information hiding: a module hides one design decision likely to change | A |
| Mancoridis et al. | MQ, the modularisation quality score | A |
| Bennett et al. | Agate case study: use cases, class and sequence diagrams | B, C, H |
| Alexander | The original idea of a pattern: a problem plus a reusable core solution | H |

### Your paper and microservice boundaries

**Exam prompt (paraphrased).** How did you use the paper you chose (e.g., Chen et al., 2017) to identify microservices in your module project (e.g., the gym membership project)? How would another method draw those boundaries?

**Build your answer around one decision.**

1. Name the evidence your paper uses and show one example from your project.
2. Apply the paper’s rule to that example. Identify the candidate boundary it suggested.
3. Explain which services your team actually deployed and why. Distinguish the paper’s result from your team’s design decisions.
4. Compare the same decision with a method that uses different evidence.

#### What the team did: Chen's method plus one step of its own

Chen, Li and Li (2017) split a monolith by **following its data instead of its classes**. Two operations that produce the same kind of data belong together, and the place where data changes hands is a good place to cut.

```mermaid
flowchart LR
  subgraph paper["From the paper"]
    direction LR
    A["Use cases and<br/>Part 1 service classes"] --> B["Step 1<br/>Purified data-flow diagram<br/>(drawn by hand)"]
    B --> C["Step 2<br/>Condense with<br/>Rules 3, 4 and 5"]
    C --> D["Step 3<br/>18 fine-grained<br/>candidates"]
  end
  subgraph team["Added by the team"]
    direction LR
    E["Step 4<br/>Group candidates by<br/>who owns the data"] --> F["4 business services<br/>+ API gateway"]
  end
  D --> E
```

| Step | What happens | Gym project |
| --- | --- | --- |
| 1 Purified DFD | Draw each operation as a verb (oval) and each piece of data as a noun (box). Leave out data stores and external actors. Rule 1: one processing step per operation. Rule 2: names come from the business logic. | One diagram per Part 1 feature. `signUp()` was one long method; drawn out, it touched a member, a plan, a membership and an invoice. |
| 2 Condense | Rule 3: one output per operation. Rule 4: each data item comes from one type of operation. **Rule 5: merge operations of the same kind that produce the same data.** | The premium surcharge, late-cancellation fee and no-show fee all produce a booking charge, so they merged into one `charge booking fee` operation. |
| 3 Candidates | Each remaining operation plus its output is one candidate. The paper says these are the most fine-grained candidates, not final services. | 28 occurrences across four diagrams (Membership 8, Billing 9, Member 5, Scheduling 6), **18 distinct** after removing overlaps. |
| 4 Group (team) | Not in the 2017 paper. Put candidates that create or change the same data in the same service. | **Member, Membership, Scheduling, Billing**, plus a gateway for a single entry point. |

Sources: [Gym project decomposition](https://github.com/CS6451-Advanced-Software-Design/Gym-Membership/blob/v2.0.0/report/part2/sections/02-porting-approach.md) · [Gym project evaluation](https://github.com/CS6451-Advanced-Software-Design/Gym-Membership/blob/v2.0.0/report/part2/sections/06-approach-evaluation.md) · [Chen et al.](https://doi.org/10.1109/APSEC.2017.53)

#### The one decision to draw: three fees become one candidate

```mermaid
flowchart LR
  O1(["add premium<br/>surcharge"]) --> D1["booking charge"]
  O2(["charge late-<br/>cancellation fee"]) --> D1
  O3(["charge<br/>no-show fee"]) --> D1
  D1 -. "Rule 5: same kind of operation,<br/>same output" .-> M(["charge booking fee"])
  M --> D2["booking charge"]
  D2 -. "Step 4 (team): charges<br/>belong to the account" .-> S["Billing service"]
```

- **Ovals are operations, boxes are data.** That is all the notation a purified DFD has, so it is quick to draw.
- **The paper's part:** Rule 5 merges the three fee operations because they produce the same data.
- **The team's part:** putting that candidate in Billing, and deciding that Scheduling records attendance and calls Billing for the no-show fee.

**Where the paper stopped helping.** Attendance was first planned for Member, which would have called Scheduling over HTTP. Scheduling already held the booking and already called Billing for its other fees, so moving attendance there removed a whole HTTP call. Chen's rules did not say which option was better; the team talked it through. Other choices the rules did not make: notifications stayed as an adapter inside each service (too small for a service of its own), and Membership and Billing still call each other at sign-up.

#### How other methods would draw the same boundary

All three methods end with a grouping. They differ in **what evidence goes in** and **who or what decides the cut**.

```mermaid
flowchart TB
  subgraph chen["Chen et al. (2017): follow the data"]
    direction LR
    c1["Use cases and<br/>business logic"] --> c2["Purified DFD,<br/>drawn by hand"] --> c3["Merge rules<br/>3 to 5"] --> c4["Fine-grained candidates;<br/>people group them"]
  end
  subgraph sc["Service Cutter (Gysel et al., 2016): score the coupling"]
    direction LR
    s1["Entity-relationship model<br/>+ use cases, roles,<br/>security zones"] --> s2["Nanoentities scored on<br/>16 coupling criteria,<br/>with priorities"] --> s3["Weighted graph,<br/>clustering algorithm"] --> s4["Suggested<br/>service cuts"]
  end
  subgraph maz["Mazlami et al. (2017): mine the code history"]
    direction LR
    m1["The monolith's<br/>version-control<br/>history"] --> m2["Class graph weighted by<br/>logical, semantic or<br/>contributor coupling"] --> m3["Graph clustering<br/>algorithm"] --> m4["Classes grouped<br/>into services"]
  end
  chen ~~~ sc ~~~ maz
```

| | [Chen et al.](https://doi.org/10.1109/APSEC.2017.53) | [Service Cutter](https://servicecutter.github.io/) | [Mazlami et al.](https://doi.org/10.1109/ICWS.2017.61) |
| --- | --- | --- | --- |
| **Evidence** | How business data flows through operations | A domain model plus requirements: use cases, owners, security, consistency | The existing code and its commit history |
| **Unit that gets grouped** | Operation with its output data | **Nanoentity**: a single attribute or operation, finer than an entity | Class |
| **What decides the cut** | Merge rules, then people | A clustering algorithm over a weighted graph. The priorities you set per criterion change the result | A clustering algorithm over the coupling graph |
| **Coupling means** | Producing the same data | 16 criteria, e.g. same identity and lifecycle, shared owner, consistency, security | Classes that **change together** (logical), use the **same vocabulary** (semantic) or are edited by the **same developers** (contributor) |
| **Setup cost** | One hand-drawn diagram | An entity-relationship model and scores for the criteria | A real commit history; nothing to draw |
| **Main weakness** | Step 1 is manual and another person might draw it differently. Stops at candidates. Says nothing about data ownership | The scores are still someone's judgement, made earlier and in a tool | Only sees what the code already does. A young or tangled history gives weak evidence, and it says nothing about requirements |

**The same decision under each method** (where should attendance and the booking fees live?):

- **Chen:** the rules merge the three fees but are silent on attendance. The team decided by talking it through.
- **Service Cutter:** it would measure the answer. Booking and attendance data share identity and lifecycle and are used by the same use cases, so their nanoentities would score as tightly coupled and cluster together. It would need an entity-relationship model and scored criteria first.
- **Mazlami et al.:** it would look at the Part 1 commits. If the booking and attendance classes kept changing together, it would group them. It only works from a real history, so it suits a mature monolith better than a one-semester project.

**Why Chen's method fitted this project.** It needs one diagram that every team member can read and trace back to a use case, and four people could agree on four services and a gateway in one afternoon. It would be worth rethinking for a much larger system, where not every ownership question stays a quick conversation and a measured method such as Service Cutter pays back its setup cost.

**Model answer to rehearse (about 120 words).** "We used Chen et al. (2017), which decomposes by data flow. We drew a purified data-flow diagram per feature, with operations as ovals and data as boxes. Rule 5 merges operations of the same kind with the same output, so our premium surcharge, late-cancellation fee and no-show fee became one `charge booking fee` candidate. The method gave 18 fine-grained candidates and stops there, so we added a step: group candidates by data ownership, giving Member, Membership, Scheduling and Billing behind a gateway. Service Cutter (Gysel et al., 2016) works differently: it scores 16 coupling criteria between nanoentities and clusters a weighted graph, so the cut is computed, not argued, but it needs an entity-relationship model and scores that are still judgement calls."

**Rehearse from memory.** Draw the three-fees diagram above, then say which step came from the paper and which the team decided. Then name one thing Service Cutter needs that Chen's method does not.

### MVC

An **architectural pattern** (POSA1, Buschmann et al.). A backup long question: it has been asked on both past finals and two midterms.

**The problem.** An interactive application shows the same data in several places (a table, a chart, a summary), and all of them must update the moment the data changes. If the screen code also holds the data and the rules, every new screen copies logic, and changing the user interface risks breaking the core.

**Intent (POSA1).** "MVC divides an interactive application into three components. The **model** contains the core functionality and data. **Views** display information to the user. **Controllers** handle user input. Views and controllers together make up the user interface. A **change-propagation mechanism** ensures consistency between the user interface and the model."

**Forces**

- The same information is shown in different formats in different windows.
- A change in one view must be reflected **immediately** in all the others.
- The user interface should be easy to change.
- Core functionality should be independent of the interface, so several interface styles can co-exist.

**Structure** (Agate example). The change-propagation mechanism is the **Observer** pattern: the model is the subject, and the view and the controller are both observers.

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

| Participant | Does | Knows |
| --- | --- | --- |
| **Model** | holds the core data and functionality; keeps the set of observers; `notify()` on every change | nothing about screens |
| **View** | displays the data; `update()` redraws; creates its controller | the model and its own controller |
| **Controller** | turns user input into requests on the model; `update()` adjusts what input is allowed | the model and its own view |

Arrows point **towards the model**, never away from it. That is why a new view is added without touching the model.

**Initialisation: who creates whom.** The model must exist before anyone can observe it.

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

1. Main creates the **model**.
2. Main creates the **view** and initialises it with the model.
3. The view **attaches** itself to the model.
4. The view calls `makeController()` and creates **its own controller**.
5. The controller is initialised with the model and the view, and **attaches** itself too.
6. Main starts event processing.

**Run time: one user action.** Input goes in through the controller, the model changes, and the change flows out to every observer.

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

- The model **never sends the data** in `update()`. It only says "I changed"; each observer then asks for what it needs with `getData()` (pull style).
- The view is updated first and redraws; the controller is updated too.

**When is the controller updated?** The controller observes the model because how it handles input depends on the model's state. Example: a campaign becomes Completed, so the controller's `update()` reads the state and disables the "change advert" button. Later clicks are ignored.

**Why does the view own its controller?**

1. **One-to-one and view-specific:** a controller interprets input in terms of its view's widgets ("click at x,y" means "the Save button" only in that view).
2. **The view creates it** in `makeController()`, so the view controls the pair's lifetime.
3. **Swappable:** a view subclass overrides `makeController()` (a **Factory Method**) to install a different controller, for example a read-only one. GoF call the view–controller relationship a **Strategy**.
4. Input (controller) stays separate from output (view), while the two remain paired as the user-interface half.

**Java in miniature.** Model as subject, view and controller as observers, view creating its controller.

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

**Consequences**

| Benefits | Liabilities (POSA1, not on the slides) |
| --- | --- |
| several views of the same model, kept in step | more classes and indirection for a simple screen |
| views and controllers can be changed or added without touching the model | many updates: one small change can redraw every view |
| easier maintenance and portability; a tailored view per kind of user | view and controller are closely tied to each other and to the model's interface |

**Patterns inside MVC:** **Observer** (model to view and controller), **Factory Method** (`makeController()`), **Strategy** (the controller is the view's swappable input behaviour), **Composite** (views nested inside views).

**Smalltalk MVC versus Spring Boot.** In Smalltalk MVC the view has registered with the model, so it is told when the model changes and redraws itself. A Spring Boot application handling a plain HTTP request is **layered** (controller → service → repository): the page shows the new state only when the browser asks again.

**From analysis classes:** boundary classes become views and controllers, entity classes become the model, control classes become services.

### SOLID

| | Principle | Lecture L example |
| --- | --- | --- |
| S | one reason to change (s.7) | one business function per class |
| O | extend by adding code, not editing (s.9) | `DrawAllShapes` switch → `shape.Draw()` |
| L | subtypes usable via base interface (s.17) | Square/Rectangle fails `unitTest` |
| I | many client-specific interfaces (s.31) | segregate polluted interface |
| D | depend on abstractions (s.24) | `copy(Reader, Writer)` |

### Patterns at a glance

| Pattern | Intent | Structure keyword | When |
| --- | --- | --- | --- |
| Observer | one-to-many notify | Subject 0..* Observer, `update()` | unknown dependants |
| Factory Method | subclass picks product | Creator `make()` overridden | framework can't know class |
| Decorator | add duties dynamically | is-a + has-a Component | combinatorial subclasses |
| Command | request as object | Invoker → Command → Receiver | undo, queue, callbacks |
| Singleton | exactly one instance | private ctor, static `getInstance()` | one Company object |
| Composite | treat part and whole alike | Composite ◇ 1..* Component | trees: AdSequence |
| State | behaviour varies by state | Context → State subclasses | Campaign `calcCosts()` |
| Strategy | swap algorithms | Context → Strategy subclasses | `evolve()` variants |
| Adapter | convert an interface | Adapter implements Target, wraps Adaptee | right functionality, wrong interface |
| Interceptor | transparent framework extension | Dispatcher, context, hooks | out-of-band services |

**Memory aid · COPE** helps you recall the four principles embodied in design patterns.

| Principle (F s.29, H s.32) | Typified by |
| --- | --- |
| **C** — Composition over inheritance | Decorator |
| **O** — Open/Closed | Factory Method (all) |
| **P** — Program to interfaces | Observer (all) |
| **E** — Encapsulate what varies | Factory Method, Decorator |

```text
Refactorings (M s.27; Kerievsky, not in slides)
Replace Conditional Dispatcher with Command  if/else on action name -> Map<String, Handler>
Replace Constructors with Creation Methods   5 Loan ctors -> Loan.createTermLoan(), createRevolver()
Replace switch with polymorphism             Fowler ch.1: Movie price code -> Price subclasses (State)
```

### Lower priority

Skim only. These have appeared as part-questions, and none is one of the three long-question topics above.

### Broker

```text
Client -> Stub (client-side proxy) -> ORB (client) ~~~ ORB (server) -> Skeleton (server-side proxy) -> remote method
          generated from IDL          marshal                          unmarshal
ORB = kernel: marshalling, connection management, security          (I s.6, J s.4)
```

- POSA1 participants (not in slides): Client, Server, Broker, client/server proxies, Bridge
- Pros (not in slides): location transparency, portability, interoperability
- Cons (not in slides): indirection cost, fault tolerance, debugging
- Interceptor plugs out-of-band services into the ORB

### Martin metrics

```text
Ca = fan-in   (modules depending on me)        Ce = fan-out (modules I depend on)
I  = Ce / (Ca + Ce)    0 stable .. 1 instable                  (L s.46-47)
A  = Na / Nc           abstract classes / all classes          (L s.52)
D  = |A + I - 1|       0 on main sequence .. 1 far             (L s.53)
ADP no cycles · SDP depend on I <= mine · SAP depend on A >= mine   (L s.55)

  A
 1.0 |\                        zone of uselessness (1,1)
     |  \
     |    \   main sequence
     |      \   A + I = 1
     |        \
     | zone of  \
     | pain (0,0) \
 0.0 +-------------\------ I
     0.0               1.0
```

- Saver: Ca 3, Ce 0, I 0, A 1, D 0; DocumentProcessor and both savers: Ca 0, Ce 1, I 1, A 0, D 0 (L s.38)
- X/Y fix: new module with interface AC; X uses it, Y implements it (L s.49)
- Zone names are Martin's, not in slides

### UML notation

```text
CLASS                 + public  - private  # protected  ~ package     (C s.63)
  A ------> B         association, navigable A to B
  A <>----- B         aggregation (part shareable)
  A <#>---- B         composition (whole owns, mult 1 or 0..1)
  A ----|> B          generalisation (A is-a B)
  A - - -|> I         realisation (A implements I)
  A - - -> B          dependency
  Order [p:Product] -- 0..1 OrderLine     qualified association
  /teaches                                 derived association
  {xor}  {self.n > 50 implies ...}         constraints, OCL
USE CASE  base - - <<include>> - -> shared    variant - - <<extend>> - -> base
SEQUENCE  frames: loop alt opt par region neg ref sd    [guard]
COMMS     1: m1()  1.1: m2()  1.2: m3()   nested numbers
STATE     event(args) [guard] / action    when(cond)  after(30 days)
          composite, concurrent regions (dashed), (H) shallow history
PACKAGE   P::R::C    <<import>> unqualified   <<access>> Q::E
COMPONENT --O provided (lollipop)   --( required (socket)
```

## Practice

Mock paper. 2 hours. Q1 and any two of Q2–Q5.

### Q1 · Foundations (12 marks, compulsory)

(a) What are the characteristics of good software? How might modularisation be measured? *[2]*

(b) Critique the UML. Explain "weak extensibility mechanism" with an example. *[2]*

(c) What does SOLID stand for? State the Dependency Inversion Principle and its benefits. Illustrate with a diagram. *[3]*

(d) List four design principles embodied in design patterns, naming a pattern for each. Discuss one in your module project. *[2]*

(e) Describe weak packaging as a key contributor to monolithic construction (Greenfield and Short, 2004). *[3]*

**Marking points**

- (a) Usable, reliable, affordable, flexible, available [1]. MQ: intra- vs inter-cluster edges; also coupling/cohesion, Martin D [1].
- (b) Bloat, linguistic incoherence, weak extensibility, poor semantics [1]. Stereotypes and profiles degrade the standard, tools ignore them: `<<persistent>>` means nothing outside one software house [1].
- (c) SRP, OCP, LSP, ISP, DIP [½]. "Details depend on abstractions; abstractions not on details" [1]. Benefits: reusable policy, OCP mechanism, testable via fakes [½]. Diagram [1]:

```mermaid
classDiagram
  class Reader {
    <<interface>>
    +read() int
  }
  class Writer {
    <<interface>>
    +write(int)
  }
  Copier ..> Reader
  Copier ..> Writer
  Reader <|.. KeyboardReader
  Writer <|.. PrinterWriter
```

- (d) Four principles table above [1]. One concrete project example: interface plus swapped implementation [1].
- (e) Components ship with unstated assumptions about components, relationships, architecture, processes [1]. So they can't be assembled; teams rebuild everything as one piece [1]. Plus platform-specific protocols, eager encapsulation, NIH [1].

### Q2 · Interceptor (14 marks)

Imagine several customers deploy your module project (e.g., franchises using the gym membership project). Each wants its own audit logging and request encryption without the vendor changing the core.

(a) State the context and problem the Interceptor addresses. Why not build every service in? *[2]*

(b) Name the six participants with responsibilities. Draw a class diagram. *[4]*

(c) Draw a sequence diagram: an audit interceptor registers, then a `PreMarshalOutRequest` event is dispatched to it. *[3]*

(d) For the client side, list the interception points, classify each as Reader or Writer, and group them. *[2]*

(e) Write Java for the OutRequest interceptor interface and the dispatcher's register and dispatch methods. *[2]*

(f) Give one benefit and one liability. *[1]*

**Marking points**

- (a) Context: frameworks extended transparently [½]. Problem: add services without restructuring; existing apps unaffected; monitor and control [1]. Infeasible to integrate all at design time [½].
- (b) ½ per participant (CRC table above) [3]; diagram with 0..* aggregation, realisation, context links [1].
- (c) Lifelines Application, Framework, Dispatcher, AuditInterceptor, Context [1]; create + `register()` [1]; create context, `dispatch(ctx)`, `loop` of hooks, context calls, return [1]. Same shape as lecture I diagram.
- (d) Table above [1]; OutRequest {Pre, PostMarshalOutRequest}, InReply {Pre, PostMarshalInReply} [1].
- (e) Interface [1]; synchronized register/remove + clone-then-loop dispatch [1].
- (f) Any from the table [½ + ½].

### Q3 · Command (14 marks)

(a) A remote has two columns of on/off buttons and one undo button. It drives vendor classes `Light` and `TV`. Draw the structure. Write a receiver, the invoker, `Command`, one concrete command and `main`. *[6]*

(b) A CD player has Play and Stop buttons. Sketch code where `Button` does not know about `CDPlayer`. *[3]*

(c) Critique a `CatalogApp` whose `executeActionAndGetResponse()` is an if/else chain on action names. Draw the design after Replace Conditional Dispatcher with Command; write the abstract handler. *[3]*

(d) Why is Command "an object-oriented pattern for callbacks"? Where does Interceptor rely on this? *[2]*

**Marking points**

- (a) Diagram [2], code [4]: receiver, invoker with `on[]`, `off[]`, `undo` (lecture G snippet), interface, `LightOnCommand`, `main` wiring slots.

```mermaid
classDiagram
  class Command {
    <<interface>>
    +execute()
    +undo()
  }
  RemoteControl o-- "0..*" Command : slots
  Command <|.. LightOnCommand
  Command <|.. TVOffCommand
  Command <|.. NoCommand
  LightOnCommand --> Light : receiver
  TVOffCommand --> TV : receiver
  Client ..> RemoteControl : setCommand()
```

- (b) [3]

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

- (c) Critique: long method, grows per action, violates OCP and SRP, hard to test [1]. Diagram: `CatalogApp` → `Map<String, Handler>`; `Handler` ← `NewWorkshopHandler`, `AllWorkshopsHandler` [1]. Code [1]:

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

    public Handler(CatalogApp catalogApp) {
        this.catalogApp = catalogApp;
    }

    public abstract HandlerResponse execute(Map<String, String> parameters)
        throws Exception;
}

// CatalogApp: return handlers.get(actionName).execute(parameters);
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

- (d) Request (receiver + action) stored as an object, invoked later by someone who doesn't know the receiver [1]. Framework calls dispatcher, dispatcher calls interceptor hooks (I s.13) [1].

### Q4 · Creational and structural patterns (14 marks)

(a) Refactor the maze game's `CreateMaze()` to use Factory Method. Show only changed and new classes. *[4]*

(b) Factory Method "acts as a dependency firewall". Illustrate with a scenario on your part (a) code. *[2]*

(c) "All factory methods are creation methods, but not all creation methods are factory methods." Explain using the `Loan` constructors. *[2]*

(d) Draw class and object adapters for `Shape`/`Circle`. Give one consequence of each. Code the object adapter. *[4]*

(e) What does `new Header1(new Header2(new Footer1(new SalesTicket())))` print? Why prefer this to subclassing? *[2]*

**Marking points**

- (a) Four `virtual` make methods; `CreateMaze()` calls only them (lecture E snippet) [4].
- (b) `BombedMazeGame` overrides `MakeWall`, `MakeRoom`; `CreateMaze()` untouched (OCP); add `GameFactory` so `main` stays clean too [2].
- (c) Creation method: intention-revealing method returning an instance, e.g. `Loan.createTermLoan(…)`, `createRevolver(…)` over one private catch-all constructor [1]. Factory method: a creation method overridden polymorphically in subclasses [1].
- (d) Lecture K diagram and code [3]. Class: one adaptee class, can override. Object: works with adaptee subclasses, harder to override [1].
- (e) HEADER 1, HEADER 2, SALES TICKET, FOOTER 1 [1]. No subclass explosion; order set at run time by the factory (F s.20) [1].

### Q5 · Architecture, statecharts, metrics (14 marks)

(a) Describe MVC and its intent. Draw a sequence diagram of general runtime behaviour. Why does the View own its Controller? *[4]*

(b) Campaign's Active state has concurrent regions Running and Monitoring with shallow history. Draw it. Write `authorised(authorisationCode)`. *[4]*

(c) Dependencies: `ui → billing`, `ui → pricing`, `billing → pricing`, `billing → persistence`, `persistence → pricing`.

| Package | Nc | Na |
| --- | --- | --- |
| ui | 4 | 0 |
| billing | 6 | 1 |
| pricing | 5 | 4 |
| persistence | 4 | 0 |

(i) Compute Ca, Ce, I, A, D. *[3]* (ii) Check ADP, SDP, SAP. *[1]* (iii) Remove any violation; recompute changed packages. *[2]*

**Marking points**

- (a) Model / View / Controller roles; intent: one model, many consistent views [1]. Runtime sequence (cheat sheet) [2]. Controller tied to view's widgets; swappable Strategy [1].
- (b) Statechart in lecture C with H in both regions [2]. Code [2]:

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Campaign campaign = new Campaign();
        campaign.authorised("ABC");
        System.out.println(campaign.state);
    }
}

enum State { COMMISSIONED, ACTIVE, SUSPENDED, COMPLETED, PAID }

class Campaign {
    State state = State.COMMISSIONED;
    boolean contractSigned = true;

    public void authorised(String authorisationCode) {
        if (state == State.COMMISSIONED
            && contractSigned) { // guard, checked on the event
            setCampaignActive(); // action
            state = State.ACTIVE; // transition
        } // otherwise ignored
    }

    private void setCampaignActive() { /* start running and monitoring */
    }
}
```

- (c)(i) [3]

| Package | Ca | Ce | I | A | D |
| --- | --- | --- | --- | --- | --- |
| ui | 0 | 2 | 2/2 = 1 | 0/4 = 0 | \|0 + 1 − 1\| = 0 |
| billing | 1 | 2 | 2/3 ≈ 0.67 | 1/6 ≈ 0.17 | \|1/6 + 2/3 − 1\| = 1/6 ≈ 0.17 |
| pricing | 3 | 0 | 0/3 = 0 | 4/5 = 0.8 | \|0.8 + 0 − 1\| = 0.2 |
| persistence | 1 | 1 | 1/2 = 0.5 | 0/4 = 0 | \|0 + 0.5 − 1\| = 0.5 |

Check: ΣCa = 5 = ΣCe = 5 = edges.

- (c)(ii) ADP ok: no cycle. SDP ok: every edge goes to lower I. SAP fails: billing (A 0.17) → persistence (A 0) [1].
- (c)(iii) DIP: new package `store` with interface `InvoiceStore`; billing → store, persistence → store; drop billing → persistence [1].

```text
ui --------------------------------> pricing (I 0, A 0.8)
 |                                     ^   ^
 v                                     |   |
billing -------------------------------+   |
 |                                         |
 v                                         |
store (I 0, A 1) <-------- persistence ----+
store:       Ca 2, Ce 0, I 0, A 1/1 = 1, D 0
persistence: Ca 0, Ce 2, I 1, A 0,       D 0
billing:     Ca 1, Ce 2, I 0.67, D 0.17 (same)
mean D 0.87/4 = 0.22  ->  0.37/5 = 0.07
```

[1]

### Past paper drill

Interceptor has never been examined: it is new to this module, so expect it to replace a CS5721 question.

| Paper | Q | Topic | Lecture |
| --- | --- | --- | --- |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 1a–c | good software, UML critique, SOLID/DIP | A, C s.64, L |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 1d, 1f | four principles; weak packaging | F s.29, D3 |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 2 | Composite: AdSequence, safety vs transparency | H s.13–19 |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 3 | Command remote, CD player, Conditional Dispatcher | G |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 4 | MVC structure, init, runtime; architecture | D1 |
| [Final 23/24](pdf/sd/FinalCS5721AY2324.pdf) | 5 | Factory Method maze, firewall, Creation Methods | E |
| [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) | 1 | architecture, package diagram, MVC | D1, M |
| [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) | 2 | four principles; Command smart home | H s.32, G |
| [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) | 3 | CD player; Fowler movie → State; Campaign statechart | G, H, C s.44–48 |
| [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) | 4 | Agate use cases, class diagram, sequence | B, C |
| [Final 22/23](pdf/sd/FinalCS5721Sem1AY2223.pdf) | 5 | factory vs creation methods; maze | E |
| [Midterm 24/25](pdf/sd/CS5721-Midterm-Sem1AY2425-HANDOUT.pdf) | 1–2 | include/extend; use case class diagram steps | B s.29–31, s.42–53 |
| [Midterm 24/25](pdf/sd/CS5721-Midterm-Sem1AY2425-HANDOUT.pdf) | 3–6 | qualified assoc., subtyping, frames, `authorised()` | C |
| [Midterm 24/25](pdf/sd/CS5721-Midterm-Sem1AY2425-HANDOUT.pdf) | 7–10 | principles, Observer, MVC init | H, D2, D1 |
| [Midterm 26/27](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437144/View) | 1–3 | polymorphism (Fowler), good software + MQ, DbC/CBD | A |
| [Midterm 26/27](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437144/View) | 4–7 | extension point, UML extensibility, qualified code, statechart | B, C |
| [Midterm 26/27](https://learn.ul.ie/d2l/le/content/91675/viewContent/1437144/View) | 8–10 | architecture, MVC runtime, Observer issues | D1, D2 |
