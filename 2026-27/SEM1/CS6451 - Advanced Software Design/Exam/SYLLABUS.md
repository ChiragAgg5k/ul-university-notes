# Software Design syllabus

## The exam

| | |
| --- | --- |
| When | Tue 15 Dec, 09:00, PE building PG053 |
| Format | 2 hours, pen and paper, out of 40: **Q1 (12 marks, compulsory)** plus **any two of Q2–Q5 (14 each)**. Paper dictionary allowed |
| Tip | One question is likely on **Interceptor** (Lecture M s.25); it has never been on a past paper |
| Strategy | Pick your two Q2–Q5 topics now and master them fully: diagram + Java code + consequences. Q1 is broad: definitions and short explanations |

Priority: **★★★** a full 14-mark question likely · **★★** has appeared in past papers or midterms · **★** Q1 material, short answers.

## Syllabus

Tick a lecture only when you can do every "I can" line without notes.

### Your paper and microservice boundaries

**Exam prompt (paraphrased).** Explain how you used the paper you chose (e.g., Chen et al., 2017) in your module project (e.g., the gym membership project). Compare its approach to another way of identifying service boundaries. [Worked answer and comparison](revision.html#your-paper-and-microservice-boundaries)

- I can trace one boundary from my paper’s rule to my team’s deployed design (e.g., the gym team used Chen’s Rule 5 on fees and grouped 18 distinct candidates into four business services).
- I can explain what evidence an alternative method uses (e.g., coupling criteria in Service Cutter or code evolution in Mazlami et al.).

### I · Interceptor part 1 ★★★

*What gets asked:* the Interceptor intent, forces, structure and sequence diagrams, participants and consequences; one question is likely on Interceptor (M s.25), and it has never been on a past paper, so expect it in place of an older question.

- I can state intent, context, problem and forces
- I can draw the structure diagram and the dynamics (sequence) diagram
- I can describe each participant (CRC style) and the three options for extending a framework
- I can give consequences (benefits and liabilities) and known uses
- I can relate Interceptor to Observer, Command and Broker

### J · Interceptor part 2 ★★★

*What gets asked:* the seven implementation steps applied to the ORB with Java code for the context, interceptor interface, dispatcher and a concrete interceptor, plus the class and sequence diagrams; the Interceptor question is likely (M s.25).

- I can list the seven implementation steps in order
- I can apply them to the ORB: interception points, context object, interceptor interface, dispatcher
- I can write Java for the context, interceptor, dispatcher and a concrete interceptor
- I can draw the class and sequence diagrams of the worked ORB

### D1 · MVC and Broker ★★★

*What gets asked:* MVC intent, structure, initialisation and runtime sequences and why the view owns its controller (in every final and both midterms), MVC in your project with a framework (22/23 Q1c), the definition of software architecture with a package diagram (22/23 Q1a, 26/27 Q8), and Broker as the base for Interceptor (M s.26 item 11).

- I can give MVC intent, forces and structure
- I can draw the initialisation and runtime sequences
- I can explain why the view owns its controller
- I can describe MVC in a framework (your project)
- I can define software architecture and draw a package diagram
- I can describe Broker and why it is the base for Interceptor

### G · Command ★★★

*What gets asked:* the remote control with undo (diagram plus code for Command, a receiver, a concrete command, the invoker and main), the CD player with a reusable Button, and Replace Conditional Dispatcher with Command (22/23 Q2b–c and Q3a, 23/24 Q3).

- I can draw the Command structure and name the participants
- I can write the remote control with undo: Command, receiver, concrete command, invoker, main
- I can explain the CD player reusable Button
- I can apply Replace Conditional Dispatcher with Command
- I can give consequences and implementation issues (undo state, macro commands)

### E · Factory Method ★★★

*What gets asked:* refactoring the maze game to Factory Method, the dependency firewall and how it supports change, and creation versus factory methods with the Loan example (full question in 22/23 Q5 and 23/24 Q5).

- I can give intent, structure, participants and consequences
- I can refactor the maze game to Factory Method
- I can explain the dependency firewall and how it supports change
- I can contrast creation methods and factory methods (Loan example)

### H · Singleton, Composite, State, Strategy ★★★

*What gets asked:* Composite with the AdSequence/MediaClip example and safety versus transparency (23/24 Q2), State or Strategy for Fowler's movie rental (22/23 Q3b), Singleton code, and the GoF purpose/scope classification.

- I can write Singleton
- I can draw Composite with AdSequence / MediaClip, and contrast transparency vs safety
- I can apply State or Strategy to Fowler's movie rental
- I can use the GoF purpose / scope classification

### L · SOLID and Martin metrics ★★★

*What gets asked:* SOLID and DIP with a diagram and benefits (23/24 Q1c), OCP with the shapes switch, LSP with Square/Rectangle, and the Martin metrics I, A and D calculated on a package graph with ADP, SDP and SAP (M s.27 "main sequence").

- I can state SOLID and explain DIP with a diagram and its benefits
- I can show OCP with the shapes switch and LSP with Square / Rectangle
- I can compute Ca, Ce, I = Ce/(Ca+Ce), A = Na/Nc and D = |A + I − 1| on a package graph
- I can apply ADP, SDP and SAP and read the main sequence (zone of pain, zone of uselessness)

### F · Decorator and design principles ★★

*What gets asked:* the Decorator structure and pizza and sales ticket code, and the four design principles embodied in patterns with a pattern for each (22/23 Q2a, 23/24 Q1d, midterm 24/25 Q7).

- I can draw Decorator and write the pizza / sales ticket code
- I can name the four design principles embodied in patterns, with a pattern for each

### C · Analysis diagrams and LSP ★★

*What gets asked:* qualified association code for Order/OrderLine (midterm 24/25 Q3, 26/27 Q6), interaction operators (24/25 Q5), the Campaign statechart with concurrent regions and history plus `authorised()` code (22/23 Q3c, 24/25 Q6, 26/27 Q7), behavioural subtyping and LSP (24/25 Q4), the sequence diagram for adding an advert (22/23 Q4c), and the UML critique (23/24 Q1b, 26/27 Q5).

- I can code a qualified association (Order / OrderLine)
- I can use sequence diagram interaction operators (alt, opt, loop)
- I can draw the Campaign statechart: concurrent regions, history, guards, and code `authorised()`
- I can explain behavioural subtyping and LSP

### B · Requirements and analysis ★★

*What gets asked:* use case diagrams (22/23 Q4a), `<<include>>` versus `<<extend>>` and extension points (midterm 24/25 Q1, 26/27 Q4), and the seven steps from use case realisation to the analysis class diagram (midterm 24/25 Q2, 22/23 Q4b); NFRs and lifecycles are on the module summary (M s.26).

- I can draw a use case diagram with `<<include>>`, `<<extend>>` and extension points
- I can list the seven steps from use case realisation to the analysis class diagram

### D2 · Observer ★★

*What gets asked:* the Observer structure diagram, applicability, consequences and implementation issues such as aspects of interest and the Change Manager (midterm 24/25 Q8–Q9, 26/27 Q10).

- I can draw the structure and give applicability and consequences
- I can explain implementation issues: aspects of interest, the Change Manager

### K · Adapter ★★

*What gets asked:* class versus object adapter with diagrams, code and consequences, the five roles, and pluggable and two-way adapters; Adapter is on the module summary pattern list (M s.27).

- I can draw and code class vs object adapter, with consequences
- I can name the five roles and explain pluggable and two-way adapters

### A · Good software and OO recap ★

*What gets asked:* characteristics of good software and the Stevens and Pooley summary (23/24 Q1a, midterm 26/27 Q2), measuring modularisation with MQ, interfaces with pre/postconditions and CBD via Meyer (midterm 26/27 Q3; M s.26 item 3), syntax versus semantics, polymorphism with and without, including Fowler's movie rental (midterm 26/27 Q1), and UML benefits and liabilities (23/24 Q1b).

- I can list characteristics of good software and measure modularisation (MQ)
- I can write an interface with pre- and postconditions (Design by Contract)
- I can show polymorphism with and without (Fowler's movie rental)

### M · Coupling, components, deployment ★

*What gets asked:* coupling and cohesion kinds, package `<<import>>` versus `<<access>>`, component and deployment diagrams (M s.26 item 6; package diagram in 22/23 Q1a), and the module summary checklist (M s.26–27).

- I can name kinds of coupling and cohesion
- I can use package `<<import>>` vs `<<access>>`
- I can draw component and deployment diagrams
- I can walk the module summary checklist (M s.26–27)

### D3 · Software factories ★

*What gets asked:* weak packaging as a cause of monolithic construction (23/24 Q1f, 4 marks) and the four problems with their remedies.

- I can explain weak packaging as a cause of monolithic construction, and the four problems with their remedies

## Not examined

Module admin, lecturer bio, history of OO and UML, language comparisons, long sample code beyond the patterns above.
