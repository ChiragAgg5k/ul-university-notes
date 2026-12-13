### Q1 · Contracts and dependencies (12 marks, compulsory)

(a) A withdrawal takes two integers, account number and amount. Reversing them still compiles. Write a precondition and two postconditions for a successful withdrawal. Explain who guarantees each. [4]

(b) A kiosk offers both cash withdrawal and balance enquiry. Both always validate a card. Draw the shared behaviour and add an optional printed receipt for withdrawal. Label both arrows and their directions. [4]

(c) A payroll client switches on employee type. Explain how to remove that switch and why the revised design accommodates a new pay rule. Name one cost of the redesign. [4]

**Marking points**

(a) Require a positive amount and sufficient funds under the overdraft policy [1]. The client must establish the precondition [1]. After success the balance equals its old value minus the amount [1] and the ledger contains the matching debit [1].

(b) Show two base use cases inside the system boundary [1]. Both point to Validate card with «include» [1]. Print receipt points to Withdraw with «extend» [1]. State the extension condition and point, e.g. receipt requested after cash dispensed [1].

(c) Introduce a pay calculation contract [1]. Delegate through it from payroll [1]. Supply a new implementation and select it at creation time [1]. More types or wiring must be understood when tracing a payment [1].

### Q2 · Intercepting a request (14 marks)

A messaging framework must allow applications to register request tracing and compression independently. Show how a request travels through the framework.

(a) Draw and label the six Interceptor participants. [4]

(b) Draw registration and one outgoing invocation with two registered interceptors. [4]

(c) Design the callback context for a read-only trace hook and a hook that can change the payload. [3]

(d) Explain how ordering, a registration change during dispatch, and a callback that calls the framework again can affect behaviour. [3]

**Marking points**

(a) Framework triggers an interception point and delegates to a dispatcher [1]. Application registers concrete interceptors [1]. Concrete interceptors implement the callback interface [1]. The interface accepts a context object representing this event [1].

(b) Show registration before the event [1], framework constructing context [1], dispatcher iterating through the two callbacks in policy order [1], then returning to the normal request path [1].

(c) Expose only tracing metadata at the reader hook [1]. Give the writer hook controlled access to replace the outgoing bytes [1]. Invoke it at a stage where that representation exists and before transmission [1].

(d) Trace before compression records different bytes than trace after compression [1]. Snapshot the registration list under a lock and invoke callbacks outside the lock [1]. A callback that triggers the same hook can recurse, so scope or guard re-entry [1].

### Q3 · Object collaboration (14 marks)

(a) A dashboard displays one temperature model as a dial and a table. Draw an MVC update sequence for a user changing the threshold. [5]

(b) The table closes while notifications are being processed. Explain explicit unsubscription, safe iteration and the distinction between push and pull. [4]

(c) A vendor dial exposes setAngle(degrees), while your display port expects show(value). Sketch an object Adapter for a 0–100 value on a 270-degree dial. Give its trade-off. [5]

**Marking points**

(a) Input reaches controller [1], controller changes model [1], model notifies registered observers [1], both views receive the update [1] and read the model and redraw [1].

(b) Detach the closing view to avoid stale callbacks or retention [1]. Use a snapshot or deferred changes while traversing observers [1]. Push carries changed data [1]. Pull signals change and lets observers query the model [1].

(c) Adapter implements the display port [1], holds a vendor dial [1], defines show(v) [1] and delegates setAngle(2.7 * v) for valid input [1]. Wrapping permits alternative dial instances while adding indirection [1].

### Q4 · Package metrics (14 marks)

A system has dependencies Web → Policy, Web → SQL and SQL → Policy. Web has four concrete classes, SQL has three concrete classes, and Policy has one interface and one concrete class.

(a) Tabulate Ca, Ce, instability, abstractness and distance from the main sequence. Show the formulae. [7]

(b) Check for cycles and check the stable dependencies principle along every edge. [3]

(c) SQL gains a dependency on Web to report progress. Describe the structural problem and redesign the callback so SQL can publish progress without importing Web. [4]

**Marking points**

(a) I = Ce/(Ca + Ce), A = abstract types/all types and D = |A + I − 1| [3]. Web (0, 2, 1, 0, 0), SQL (1, 1, 0.5, 0, 0.5), Policy (2, 0, 0, 0.5, 0.5) [3]. Incoming and outgoing totals both equal three [1].

(b) Web, SQL, Policy is a valid topological order [1]. Web's outgoing edges go from 1 to 0.5 and 0 [1]. SQL → Policy goes from 0.5 to 0 [1].

(c) Web → SQL → Web forms a cycle [1]. Define a ProgressListener interface in an independent port package [1]. SQL calls that interface and Web implements it [1]. Inject the listener when assembling the application, removing SQL → Web [1].

### Q5 · Designing for change (14 marks)

(a) A drawing editor contains shapes and nested groups. Sketch Composite and trace drawing a group containing one line and another group. [5]

(b) Add undoable moves with Command. Identify the receiver and the state that must be recorded. [5]

(c) Exporters support several file formats. Compare choosing an export algorithm with Strategy to changing behaviour when a document enters a locked state. [4]

**Marking points**

(a) Shared Shape operation [1], Line implements it [1], Group implements it and owns children typed Shape [1], Group delegates draw to each child [1], traversal recurses into nested groups [1].

(b) Represent the move as a command [1]. The receiver is the selected shape or group [1]. Capture its original position or inverse delta [1]. Execute the move and retain the command on history [1]. Undo restores that receiver and removes the history entry [1].

(c) A client selects an interchangeable export strategy [1]. Exporting delegates to the selected algorithm [1]. A document delegates editing to its current state [1]. Locking changes that state and thus its response to the same editing request [1].
