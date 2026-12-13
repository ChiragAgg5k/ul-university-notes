### Activity diagrams and state machines

An activity diagram follows work through a process. Start with a filled initial node, name actions with verbs and finish with an activity-final node. A decision chooses one outgoing edge by guard; a merge reunites alternatives without waiting. A fork starts concurrent flows and a join waits for the required incoming flows. Use swimlanes to assign responsibility.

Sketch a membership application. Validate it, then reject it if incomplete. For an accepted application, start the welcome message and ID-card preparation independently. Finish onboarding only after both complete. In the sketch below the two bars stand for fork and join; draw them as solid bars on paper.

```mermaid
flowchart TD
    Start((Start)) --> Validate[Validate application]
    Validate --> Valid{Complete?}
    Valid -->|No| Reject[Request missing details]
    Reject --> End1((End))
    Valid -->|Yes| Fork[━━━━ fork ━━━━]
    Fork --> Mail[Send welcome message]
    Fork --> Card[Prepare ID card]
    Mail --> Join[━━━━ join ━━━━]
    Card --> Join
    Join --> Done[Complete onboarding]
    Done --> End2((End))
```

A state machine answers a different question about the same domain. For a membership, label states Pending, Active and Cancelled. The transition Pending → Active might be labelled `paymentReceived [amountDue == 0] / enableAccess()`. That transition describes the lifetime of one object. The activity diagram describes the work of several participants.

### Choosing architecture boundaries

In a **closed layered architecture**, a layer calls the layer immediately beneath it. For example, a controller calls an application service, which calls a repository. The extra hop gives the service one place to enforce application policy. In an **open layered architecture**, a layer may skip an intervening layer. A direct read of a reporting projection can simplify a query, but a direct write that bypasses validation can violate an invariant. State which dependency is permitted and trace how a change would propagate.

A **microservice** owns a business capability and exposes a contract across a process boundary. Independent deployment is valuable when a capability changes at its own pace. The boundary also introduces network failure, latency and the problem of coordinating updates across data owners. Splitting classes into separate processes alone establishes none of the ownership or consistency rules.

Worked design exercise: route sign-up through a gateway to Membership. Membership asks Billing to issue an invoice. Suppose Billing commits the invoice and the reply is lost. A blind retry can charge twice. Give the operation a stable request ID, let Billing return the existing outcome on a retry, and keep Membership pending until the outcome is known. A definite rejection can trigger compensation; a timeout alone leaves the outcome uncertain.

```mermaid
sequenceDiagram
    participant U as Client
    participant G as Gateway
    participant M as Membership
    participant B as Billing
    U->>G: Sign up
    G->>M: Create pending membership
    M->>B: Issue invoice for request R
    B->>B: Record invoice and request R
    Note over M,B: First reply lost
    M->>B: Retry with R
    B-->>M: Existing invoice for R
    M-->>G: Confirm membership
    G-->>U: Membership and invoice
```

For an exam answer, draw the data owner on each side, identify the call that can fail and explain what the caller can safely conclude. Compare this with one local transaction in the monolith.
