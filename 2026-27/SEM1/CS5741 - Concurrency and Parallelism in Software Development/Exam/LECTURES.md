## L1 · Overview and Terminology
[Slides](pdf/cc/lecture-1-w01-terminology.pdf) · [Overview](pdf/cc/lecture-1-w01-overview.pdf) · 22 + 14 slides

A single processor core can only follow one stream of instructions at a time. Modern machines have several cores, and programs have many jobs to juggle (serve users, read files, crunch numbers). This module is about writing software that handles many tasks at once and, where the hardware allows, runs them at the same time to finish faster. This lecture fixes the two words the whole module rests on, **concurrency** and **parallelism**, then names the three challenges every parallel design has to solve.

### Concurrency vs parallelism

These two words are often used as if they meant the same thing. They don't, and exam questions test the difference. A **task** here is just a piece of work a program has to do, such as handling one web request or summing one part of an array.

| | Concurrency | Parallelism |
| --- | --- | --- |
| Definition | ability to *progress* multiple tasks at the same time | ability to *execute* multiple tasks at the same time |
| Main concern | task management: handling many tasks in the same time frame | simultaneous execution across processors or cores |
| Execution | tasks may be interleaved, not simultaneous | tasks run truly at the same time |
| Hardware | works on one core | needs multi-core or multi-processor hardware |
| Focus | efficient use of resources while tasks progress | speeding up computation |
| Examples | web server threads, UI thread | ML training, graphics rendering |

In short: concurrency means tasks *overlap in time*; parallelism means they *run at the same instant*. The picture below shows the three ways to run tasks on one or two CPUs.

```text
SEQUENTIAL          PARALLEL               CONCURRENT
CPU1                CPU1     CPU2          CPU1
[task1]             [task1]  [task2]       [t1][t2][t3][t1][t3][t2]...
[task1]             [task3]                (short slices, interleaved)
[task2]
one after another   at the same instant    switching between tasks
```

A system can be both at once. Picture two cores, each switching between pieces of Task 1 and Task 2 (p.16). That is **both**: interleaving on each core is concurrency, the two cores at once is parallelism. Concurrency works on one core; parallelism needs several.

A short way to remember it: concurrency is about *dealing with* many things at once (structure); parallelism is about *doing* many things at once (execution).

### Challenges

Running a job on several cores is not free. You have to cut it into pieces, the pieces have to pass data to each other, and they must not trip over each other when they touch the same data. Those three jobs are the three challenges of every parallel design (p.19). Each has two named sub-issues. L3 (Foster's method) and L4 (faults) come back to all of them.

| Challenge | What it is | Sub-issues |
| --- | --- | --- |
| **Partitioning** | chopping the task into subtasks | **Granularity**: finding the right size for subtasks. **Load balancing**: spreading subtasks evenly over the available resources. |
| **Communication** | exchanging data between subtasks | **Latency**: the delay when data moves between subtasks. **Overhead**: the extra time and resources to transfer data (for example protocol overhead). |
| **Synchronisation** | coordinating subtasks so data stays consistent and correct | **Race conditions**: accessing shared resources without proper synchronisation. **Deadlocks**: two or more tasks each waiting for the other to release resources. |

How they interact: smaller subtasks (fine granularity) give better load balance but more communication and synchronisation. Larger subtasks cut communication but may leave cores idle. Every design trades these off.

### Check yourself

**Q1.** Define concurrency and parallelism. Can a program be concurrent on a single-core machine? Can it be parallel?

**Answer.** Concurrency is progressing several tasks in the same time frame; the tasks may be interleaved rather than run simultaneously. Parallelism is executing several tasks at the same instant on different cores or processors. On one core a program can be concurrent: the OS time-slices its threads, so each makes progress. It cannot be parallel, because only one instruction stream runs at any instant. Parallelism needs multi-core or multi-processor hardware.

**Q2.** Two cores each run alternating pieces of Task 1 and Task 2 (Core 1: 1.1, 2.2, 2.3, 1.4, 1.5; Core 2: 2.1, 1.2, 1.3, 2.4, 2.5). Is this concurrency or parallelism?

**Answer.** Both. On each core, pieces of the two tasks are interleaved, which is concurrency. The two cores run at the same instant, which is parallelism. The concepts are not opposites: concurrency is about structure and progress, parallelism about simultaneous execution.

**Q3.** Name the three challenges of parallel computing and give two sub-issues for each.

**Answer.** Partitioning: granularity (right subtask size) and load balancing (even spread over resources). Communication: latency (delay moving data) and overhead (extra time and resources to transfer, such as protocol cost). Synchronisation: race conditions (unsynchronised access to shared resources) and deadlocks (tasks waiting on each other to release resources forever).

## L2 · Identifying parallelisable problems
[Slides](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf) · 48 slides

Before designing a parallel program you have to know whether the problem can be split at all, and how. Some problems fall apart into independent pieces; others are a chain where every step needs the one before. This lecture gives you the tools to tell them apart. In order: the three groups (greatly, partially, not parallelisable), the three characteristics that decide which group a problem is in, a three-step decomposition analysis, and the two basic ways to split work (by data or by task).

### Greatly, partially or not parallelisable

A parallelisable problem divides into smaller **independent** tasks that can be **executed simultaneously** (p.4). "Independent" means no task needs another task's result before it can start. How much of a problem is independent decides which of three groups it falls in.

| Group | Slide example | Why |
| --- | --- | --- |
| **Greatly** parallelisable (p.5) | sum of integers in an array of 100K elements: `for (int value : array) sum += value;` | Addition is associative. Split the array into chunks, sum each chunk at the same time, then add the partial sums. Only the final combine is serial. |
| **Partially** parallelisable (p.6) | merge sort | The two halves sort independently (the split phase is parallel). The merge steps must wait for both halves, and the final merge of the whole array is one serial pass over n elements. |
| **Not** parallelisable (p.7) | Fibonacci sequence of n | Each value is the sum of the previous two. You cannot compute F(n) before F(n−1) and F(n−2). Every step has a true (read-after-write) dependency on the step before. |

The slides ask "WHY?" for each group, and that is what an exam answer must explain. For Fibonacci: the sequence 0, 1, 1, 2, 3, 5, 8, 13, … is a chain: F(n) needs F(n−1), which needs F(n−2), and so on. The chain of dependencies is as long as the problem, so no two *sequence* elements can be computed at the same time. (The naive recursion above does make two calls that could run in parallel, but they redo the same work; the sequence itself is inherently serial.)

```text
Array sum (greatly)            Fibonacci (not)
[c1][c2][c3][c4]               F0 -> F1 -> F2 -> F3 -> F4 -> ... -> Fn
  |   |   |   |                each arrow = "needs the result of"
 s1  s2  s3  s4   in parallel  no two can run at once
   \  |   |  /
     total        serial combine
```

### Three characteristics

How do you decide which group a problem is in? Look at three properties. Can it be broken into sub-problems (decomposability)? Do those pieces need each other's results (independence)? And how big is each piece (granularity)?

| Characteristic (p.9–24) | Meaning | Example |
| --- | --- | --- |
| **Decomposability** | breaks into sub-problems solvable in parallel with no or minimal dependencies; challenges: dependency management, load balancing | blocked matrix multiplication: C11 = A11·B11 + A12·B21 etc., four result blocks = four independent tasks (each writes only its own block) |
| **Independence** | tasks do not rely on each other's results. **Data** independence: different pieces of data. **Task** independence: no communication or sync needed. Benefits: less synchronisation, no blocking, error isolation. Challenge: results still need merging | summing different array sections; keyword search, word count and sentiment analysis on one document at once |
| **Granularity** | the amount of work per task: fine (many small) or coarse (few large) | below |

Granularity needs more space, because it is a trade-off rather than a yes/no property. Every task costs something to create, schedule and talk to. Small tasks give lots of parallelism but pay that cost many times; big tasks pay it rarely but may leave cores with nothing to do.

| | Fine-grained (p.20) | Coarse-grained (p.22) |
| --- | --- | --- |
| Number and size | large number of small tasks; minimal computation each | small number of large tasks; maximal computation each |
| Communication | may be frequent; can cost more than the parallelism gains | infrequent; better where communication is expensive (distributed systems) |
| Overhead | higher: creating, scheduling and switching many threads | lower: fewer tasks to schedule and synchronise |
| Scalability | high potential, if the system can manage many tasks; poor on limited resources | low potential: fewer tasks to spread over processors |
| Example | **matrix addition** (p.21): each result element is a task; 1000×1000 → **1,000,000 tasks** | **matrix multiplication** (p.23): each task computes a row, a block of rows, or a quarter of the result; 4 processors → 4 tasks |

**Balancing granularity** (p.24). The key challenge is the balance:

- too fine → excessive overhead;
- too coarse → parallel resources sit idle (underutilisation).

The best granularity depends on the **nature of the problem**, the **system architecture** and **communication costs**. Some frameworks use **adaptive granularity**: they adjust task size at run time. Java's ForkJoin THRESHOLD in L3 is a hand-set granularity knob.

Worked example. Sum 1,000,000 numbers on 4 cores.

```text
Fine:   1,000,000 tasks of 1 addition each.
        Creating and scheduling one task costs far more than one addition,
        so overhead dominates and it runs slower than serial.
Coarse: 4 tasks of 250,000 additions.  Low overhead, but if one core is busy
        with something else, its quarter finishes late and the others wait.
Middle: e.g. 64 tasks of 15,625.  Enough tasks to rebalance (64 >> 4),
        each big enough that overhead is small.
```

### Decomposition analysis

Knowing a problem *can* be split is not enough: you need a routine for actually splitting it. Decomposition analysis is that routine.

**Definition** (p.27): breaking a problem into smaller, manageable sub-problems that can be executed concurrently or in parallel. Three key steps, done in order. Each step answers one question, and each needs the answer from the step before: you can't find dependencies until you know the tasks, and you can't plan data movement until you know who needs what.

```mermaid
flowchart LR
  A["1 Component analysis: what are the tasks?"] --> B["2 Dependency analysis: which task needs which?"]
  B --> C["3 Communication analysis: what data moves, how often, how?"]
```

Component analysis finds self-contained tasks. Dependency analysis fixes the order (fetch A, then filter1 B and filter2 C in parallel, since both need only A). Communication analysis covers volume, frequency and method: **message passing** (tasks send each other copies of data) or **shared memory** (tasks read and write the same variables).

**Worked example: summing a large array of 10M elements** (p.31). The same three questions, applied in turn:

| Step | Analysis |
| --- | --- |
| Component | Split the 10M elements into chunks, e.g. 8 chunks of 1.25M; each chunk sum is a task. Plus one task to combine the partial sums. |
| Dependency | Chunk sums do not depend on each other (they read disjoint ranges and write their own partial result). The combine depends on all chunk sums. |
| Communication | Each chunk task sends one number (its partial sum) to the combiner. In shared memory that is a write to its own slot; no locks needed during summing. |

### Data parallelism vs task parallelism

Once you have decided to split a problem, there are two basic directions to cut it (p.33). You can cut the *data* and give every worker the same job on its own slice, or cut the *job* into different operations and give one operation to each worker. Picture a kitchen: four cooks each chopping a quarter of the onions (data), or one chopping, one frying, one plating (task).

- **Data parallelism** divides the **data**: the same operation (e.g. add) runs on different chunks.
- **Task parallelism** divides the **tasks** (functions/operations): different operations (e.g. add, search, multiply) run at the same time, possibly on the same data.

```text
Data parallelism                      Task parallelism
array 1..100K, operation: add         same array 1..100K
[1..10K][10K..20K]...[90K..100K]      add      -> worker 1
  w1      w2    ...    w10            search   -> worker 2
same op, different data               multiply -> worker 3
                                      different ops, same data
```

Data parallelism is the one that gives big speedups on big data, but only when the problem fits its shape:

| Data parallelism: advantages (p.35) | Disadvantages |
| --- | --- |
| Efficient for large datasets with repeated identical computation | Limited to problems that fit the model |
| Simple to implement when the problem fits | Synchronisation overhead when combining results, especially in shared memory |
| Large speedups for data-intensive tasks | |

Task parallelism (p.36) suits diverse operations, often in a workflow or pipeline (load image → filter → detect edges); it may need inter-task communication.

Real programs usually mix both. **Example: clustering** (p.37–38), which groups similar documents together. N documents become D-dimensional vectors (data parallel, N tasks) while K initial centres are chosen (task parallel with it); then repeat: find each document's closest centre (data parallel), adjust the centres (a synchronisation point).

### Check yourself

**Q1.** Classify each as greatly, partially or not parallelisable and justify: (a) summing an array, (b) merge sort, (c) the Fibonacci sequence.

**Answer.** (a) Greatly: chunks are summed independently and only the partial sums are combined. (b) Partially: the two halves sort independently, but each merge waits for both halves and the final merge is a single serial pass. (c) Not: F(n) depends on F(n−1) and F(n−2), a chain of read-after-write dependencies the length of the problem, so no two sequence values can be computed at once.

**Q2.** Contrast fine- and coarse-grained parallelism with an example each. What happens if granularity is too fine or too coarse?

**Answer.** Fine-grained: many small tasks, frequent communication, high overhead, high scalability potential. Example: matrix addition, one task per element, 1,000,000 tasks for 1000×1000. Coarse-grained: few large tasks, infrequent communication, low overhead, limited scalability. Example: matrix multiplication with four tasks, each computing a quarter of the result. Too fine: task creation, scheduling and communication cost more than the work. Too coarse: too few tasks to keep all processors busy, so some sit idle. The right size depends on the problem, the architecture and communication costs.

**Q3.** Apply decomposition analysis to an image pipeline: load an image, then apply a blur and, separately, compute a colour histogram of the loaded image.

**Answer.** Component analysis: load (A), blur (B), histogram (C); B and C can each be split further by rows. Dependency analysis: B and C both read the loaded image, so both depend on A; B and C do not depend on each other, so they run in parallel after A. Communication analysis: in shared memory B and C read the same image (read-only, so no locks); B writes its own output image; C's per-row partial histograms are merged once at the end.

## L3 · Parallel algorithms and Foster
[Slides](pdf/cc/lecture-3-w03-parallel-algorithm.pdf) · 43 slides

L2 asked *whether* a problem can be split. This lecture is about *designing* the parallel algorithm that does the splitting, and estimating how much faster it can get. It starts with one concrete program, a Java ForkJoin array sum, and uses it to show how to read the **serial fraction** (the share of work that cannot run in parallel) straight from code. Then it covers what can stop tasks running in parallel (dependencies, uneven load, synchronisation). The second half is **Foster's methodology**, a four-step recipe for designing any parallel algorithm, with two fully worked examples, and ends with five common algorithm patterns.

### ForkJoin parallel sum

The running example of the lecture: add up a huge array using Java's ForkJoin framework. The idea is divide and conquer. **Fork** splits a task in two, again and again, until each piece is small enough to do with a plain loop; **join** waits for the pieces and adds their results back together (p.8–9).

Three Java names to know. `ForkJoinPool` is the pool of worker threads that run the tasks; an idle worker can take ("steal") waiting tasks from a busy one, which is called **work stealing**. `RecursiveTask<V>` is one unit of work that returns a value of type V. Its `compute()` method decides whether to split further or just loop, by comparing the range size with a constant, THRESHOLD.

```java
// arraySize = 100_000_000; long sum = new ForkJoinPool().invoke(new SumTask(array, 0, array.length));
static final int THRESHOLD = 100_000;
protected Long compute() {
    if (end - start <= THRESHOLD) {                 // leaf: plain serial loop
        long sum = 0;
        for (int i = start; i < end; i++) sum += array[i];
        return sum;
    }
    int mid = (start + end) / 2;
    SumTask left = new SumTask(array, start, mid);
    SumTask right = new SumTask(array, mid, end);
    left.fork();                                    // left runs asynchronously
    long rightResult = right.compute();             // this thread does the right half
    return left.join() + rightResult;               // wait for left, combine
}
```

Why fork one half and compute the other: the current thread would otherwise sit idle waiting. Computing the right half itself keeps it busy, and `join()` then collects the left half (which another worker may have stolen).

How many tasks does this create? Each split halves the range, so after k levels a leaf has 100,000,000 / 2^k elements. Leaves appear once that is ≤ 100,000:

```text
2^9  = 512   -> 100,000,000 / 512  = 195,313  > 100,000  keep splitting
2^10 = 1024  -> 100,000,000 / 1024 =  97,656 <= 100,000  stop
=> depth 10, 1024 leaf tasks of ~97,656 elements, 1023 internal (split/join) tasks
```

### Serial fraction from code

**What it is.** Every program has some work that must happen one step at a time, on one thread, however many cores you have: reading one input file, a loop where each step needs the previous step's answer, adding up the final partial results. The **serial fraction** s is that work's share of the total running time on one core. The rest, p = 1 − s, is the **parallel fraction**.

**Why you care.** Serial work does not shrink when you add cores. If 10% of the work is serial, then even with infinitely many cores the program still needs that 10% of its original time, so it can never be more than 10× faster. **Amdahl's law** (fully explained in L6) turns s into a predicted **speedup**, which is simply "how many times faster than on one core":

```text
speedup with N cores:  S(N) = 1 / (s + p/N)        best possible (N -> infinity):  1 / s
```

The serial part s stays as it is; the parallel part p is shared out over N cores. So finding s is the first step of any speedup question.

**The slide's method** (p.10). For the ForkJoin sum, the slide asks "Serial fraction?" and answers:

```text
serial fraction = THRESHOLD / arraySize
                = 100,000 / 100,000,000
                = 0.001  -> 0.1%   (99.9% parallel, "Ideally!!")
```

The slide highlights the leaf block of the code (`if (end - start <= THRESHOLD) { … serial loop … }`). The reasoning: THRESHOLD is the smallest piece of work the algorithm will not split. That leaf runs as one serial loop on one thread, so in the idealised model a THRESHOLD-sized chunk of the array is the work that cannot be parallelised further, and everything else can be spread across workers. The "Ideally!!" warns that this ignores the overheads (task creation, `fork`/`join`, the 1023 additions in the combine tree, thread start-up).

Then plug into Amdahl. Each line reads: "serial part, plus the parallel part split N ways; one divided by that total":

```text
p = 1 - 0.001 = 0.999
S(8)  = 1 / (0.001 + 0.999/8)  = 1 / 0.125875 = 7.94
S(16) = 1 / (0.001 + 0.999/16) = 1 / 0.063438 = 15.76
max   = 1 / 0.001 = 1000
```

The slide invites you to "try changing this value". Here is what happens to the estimate and to the number of tasks:

| THRESHOLD | serial fraction (slide method) | leaves | S(8) | Comment |
| --- | --- | --- | --- | --- |
| 1,000,000 | 0.01 | 128 | 7.48 | fewer, bigger tasks; less overhead |
| 100,000 | 0.001 | 1024 | 7.94 | slide's value |
| 1,000 | 0.00001 | 131,072 | 8.00 | tiny serial fraction on paper, but task overhead swamps the 1,000 additions per leaf |

(leaves: 100,000,000/2^7 = 781,250 ≤ 1,000,000 → 128; /2^17 = 763 ≤ 1,000 → 131,072.) So lowering THRESHOLD improves the *estimate* but can make the *measured* time worse: the granularity trade-off from L2.

**The general method: count the work in each block.** Most exam code is not a ForkJoin sum, so you need a method that works on any program. The marker wants p **derived from the code**, not from measured timings. The idea is simple: chop the program into blocks, decide for each block whether extra cores would help it, add up how much work sits in the blocks they can't help. Step by step:

1. **Split the program into blocks**: setup, input, each loop, combine, output.
2. **Mark each block serial or parallel.** A block is parallel if its iterations are independent (each iteration writes its own element and reads nothing another iteration writes). A block is serial if it runs on one thread (setup, I/O from one file, printing, the final combine of partial results) or has a **loop-carried dependency** (iteration i reads what iteration i−1 wrote: a RAW dependency, see Task dependencies).
3. **Cost each block in a common unit**: iterations × cost per iteration. If costs per iteration are not given, count operations or treat each iteration as 1 unit.
4. **s = serial cost / total cost; p = 1 − s.** If the cost depends on N, N usually cancels. If it does not cancel, say so and give s for a stated N.
5. **Apply Amdahl** and state the maximum `1/s`.
6. Say what you ignored (overheads), and that measured timings are only for checking (Karp-Flatt in L6).

Step 2 is where marks are won or lost, so here is how to recognise each kind of loop. The test: could two iterations run at the same time without one needing the other's result? A **reduction** is a loop that folds many values into one (a sum, a count, a maximum); each thread can fold its own range and the few partial results are combined at the end.

```java
for (int i = 0; i < n; i++) b[i] = 2 * x[i];          // parallel: iterations independent
for (int i = 1; i < n; i++) a[i] = a[i - 1] + x[i];   // serial: reads a[i-1] written by the
                                                      // previous iteration (RAW, loop-carried)
for (int i = 0; i < n; i++) total += x[i];            // reduction: parallel as partial sums
                                                      // plus a serial combine of P values
```

**Worked example 1: a log-analysis program.** Four loops over N records, each with a given cost per record. Apply the six steps.

```java
// Block A: read N records from one file, one thread        cost 2 units per record
for (int i = 0; i < N; i++) records[i] = reader.next();
// Block B: parse and score each record                      cost 15 units per record
for (int i = 0; i < N; i++) score[i] = parseAndScore(records[i]);
// Block C: running total (cumulative)                       cost 1 unit per record
for (int i = 1; i < N; i++) running[i] = running[i - 1] + score[i];
// Block D: count high scores                                cost 2 units per record
for (int i = 0; i < N; i++) if (score[i] > LIMIT) high++;
```

| Block | Serial or parallel | Why | Cost |
| --- | --- | --- | --- |
| A | serial | one reader on one file | 2N |
| B | parallel | each iteration reads `records[i]`, writes `score[i]` only | 15N |
| C | serial | `running[i]` needs `running[i-1]` (RAW loop-carried) | 1N |
| D | parallel | reduction: each thread counts its range, then add P counts | 2N |
| **Total** | | | **20N** |

Add the serial costs, divide by the total, then apply Amdahl:

```text
serial s   = (2N + 1N) / 20N = 3/20 = 0.15      (N cancels)
parallel p = 1 - 0.15 = 0.85
S(4) = 1 / (0.15 + 0.85/4) = 1 / 0.3625  = 2.76
S(8) = 1 / (0.15 + 0.85/8) = 1 / 0.25625 = 3.90
max  = 1 / 0.15 = 6.67
```

What to say next: the biggest gain is now from the serial blocks. Reading the file in parallel chunks (if the storage allows) would make A parallel, giving s = 1/20 = 0.05 and a maximum of 20. The combine in D (P additions) is ignored because P ≪ N.

**Worked example 2: trapezoidal integration** (the kind of code set in Assignment 1). The trapezoidal rule approximates the area under a curve f between a and b by slicing it into n thin strips of width h and adding up their areas. Almost all the work is evaluating f once per strip:

```java
double h = (b - a) / n;                     // 1 op, serial
double sum = 0.5 * (f(a) + f(b));           // 2 evaluations of f, serial
for (int i = 1; i < n; i++) {               // n - 1 evaluations of f
    sum += f(a + i * h);                    // reduction: parallel as partial sums
}
double result = sum * h;                    // 1 op, serial
```

Parallel version with T threads: each thread sums its own range of i into a local partial sum, then the main thread adds the T partial sums.

| Block | Serial or parallel | Cost (in f-evaluations, 1 op ≈ 0 next to f) |
| --- | --- | --- |
| h, endpoints, final multiply | serial | 2 |
| main loop | parallel | n − 1 |
| add T partial sums | serial | T additions (tiny, but count them if asked) |

```text
n = 1,000,000, T = 8 (counting only f-evaluations):
s = 2 / (2 + 999,999) = 2 / 1,000,001 ≈ 0.000002
p ≈ 0.999998 -> S(8) ≈ 8.0, max ≈ 500,000
```

Here N does not cancel: s shrinks as n grows. State the n you used. The honest conclusion: Amdahl's serial fraction is negligible, so any gap between 8× and the measured speedup comes from overhead (thread creation, the join, memory bandwidth), not from serial code. Say that in words; do not back-calculate p from the timings.

**Common mistakes** (from the marker's feedback). Most come from mixing up "work the code forces to be serial" with "time lost in practice":

- Computing p from measured speedup and calling it the serial fraction. That number mixes serial code with overhead. Derive p from the code; use timings only to compare.
- Forgetting a serial block (input reading, the combine step, output).
- Calling a loop with `a[i-1]` in it parallel.
- Not stating the unit of cost or the problem size used.

### Task dependencies

The serial fraction comes from dependencies, so it pays to name them precisely. A dependency means one task's execution depends on another's completion (p.16): B must wait for A. Two tasks with a dependency between them cannot run at the same time.

**Data dependency**: a task needs data produced by another. There are three kinds. Each is named after the order of the two accesses to the same variable, A first and B second ("read after write" = B reads after A writes):

| Kind | Rule | Also called | Example (A then B) |
| --- | --- | --- | --- |
| **RAW** read-after-write | B cannot read the data until A has written it | **true** dependency | `A: x = 5;  B: y = x + 1;` B must see 5 |
| **WAR** write-after-read | B cannot write the data until A has read it | **anti**-dependency | `A: y = x + 1;  B: x = 7;` if B runs first, A reads 7 |
| **WAW** write-after-write | B cannot write until A has written | **output** dependency | `A: x = 5;  B: x = 7;` final x must be 7 |

Only RAW is a real flow of data. WAR and WAW come from reusing the same storage; they can often be removed by giving each task its own copy (renaming). RAW cannot be removed: the value really must be produced first.

**Control dependency**: a task runs only if another's condition holds (`if (validate(order)) ship(order);`). **Resource dependency**: tasks need the same resource (memory, an I/O device); it also breaks down into RAW, WAR and WAW.

### Load balancing

Even with no dependencies, a parallel job only finishes when its *slowest* processor finishes. If one processor gets more work, the others sit idle waiting. Load balancing means distributing work evenly across all processors so none is under-used or overloaded (p.18). You can decide the split up front (static) or while running (dynamic).

| | Static load balancing | Dynamic load balancing |
| --- | --- | --- |
| How | work divided and assigned at the start by a predefined strategy | work distributed during execution based on each processor's state |
| Pros | simple, minimal run-time overhead | flexible, adapts to varying work |
| Cons | ineffective if work is unpredictable or task times vary a lot | run-time overhead from redistribution and scheduling |
| Example | split a large dataset into equal chunks, one per processor | parallel search: a processor that finishes early takes tasks from one still busy |

The table says static fails when task times vary. Here is that failure in numbers. Example: 4 processors, 8 tasks in the order 9, 1, 1, 1, 1, 1, 1, 1 (time units).

```text
Static (blocks of 2, in order): P1 = 9+1 = 10, P2 = 1+1, P3 = 1+1, P4 = 1+1  -> finish at 10
Dynamic (each processor takes the next task when it becomes free):
  t=0: P1 takes 9; P2, P3, P4 take a 1 each
  t=1: P2, P3, P4 take a 1 each;  t=2: P2 takes the last 1
  P1: 9   P2: 1,1,1   P3: 1,1   P4: 1,1                                  -> finish at 9
No schedule can beat 9 (the longest task), so dynamic is optimal here.
```

### Synchronisation

When tasks share data or must happen in a set order, something has to coordinate them. That coordination is synchronisation: making sure shared resources are accessed safely and dependencies run in order (p.20–21). A **critical section** is a piece of code that touches shared data and so must only be run by one task at a time. Three tools:

- **Locks/mutexes**: one task at a time in a critical section (overuse creates bottlenecks, because everyone else queues).
- **Barriers**: every task waits at a point until all have arrived, e.g. before combining results.
- **Atomic operations**: an indivisible read-modify-write, one that no other thread can interrupt half-way (`AtomicInteger.incrementAndGet()`).

The catch: synchronisation is waiting, and waiting is serial time. Too much of it causes deadlock, livelock or waiting that cancels the gain (L4).

### Foster's design methodology

So far the lecture has listed things that go wrong: dependencies, uneven load, too much synchronisation. Foster's method is a recipe that deals with them in a sensible order, so you don't have to invent a design from scratch each time.

**Foster's Design Methodology (FDM)** is a four-stage design process whose input is the problem statement (p.23–24). The stages are often called PCAM, from their initials. The strategy is: first split the problem as finely as possible, then work out what the pieces must tell each other, then glue pieces back together until the overhead is acceptable, then place the glued pieces on real processors.

1. **Partitioning**: divide the computation and the data into chunks (primitive tasks).
2. **Communication**: decide how tasks will communicate with each other.
3. **Agglomeration**: group tasks into larger tasks to improve performance.
4. **Mapping**: assign tasks to physical processors.

```mermaid
flowchart LR
  P0["Problem statement"] --> P["1 Partitioning: many primitive tasks"]
  P --> C["2 Communication: channels between tasks"]
  C --> A["3 Agglomeration: combine into larger tasks"]
  A --> M["4 Mapping: tasks onto processors"]
```

The first two stages are machine-independent: they expose all the parallelism. The last two think about the real machine: how many processors, what communication costs. Why split it like that? If you start by thinking "I have 8 cores, so 8 chunks", you never see the other ways the problem could be cut. Finding all the parallelism first, and only then trimming it to fit the machine, keeps the design open.

Each stage ends with a short **checklist** from Foster: questions that catch the typical mistakes of that stage. **In an exam, answer every checklist item of every stage, one by one, with a yes/no and a reason tied to the problem.** That is what the marker looks for.

### Foster step 1: Partitioning

**What this step is for.** Partitioning finds the parallelism. You cut the problem into the smallest sensible pieces of work, called **primitive tasks**, without worrying yet about overhead or how many cores you have. Goal: discover as many parallel tasks as possible (p.25). More tasks now means more freedom later, because the next steps can always merge tasks but can never invent parallelism that partitioning missed.

There are two ways to cut, matching data vs task parallelism from L2:

**Domain (data) decomposition** (p.26): split the data into parallel chunks, then attach the computation to each chunk. The slide's figure shows a 3D grid of points (think of a cube of temperature readings) decomposed three ways:

```text
1D decomposition: split along one axis  -> slabs   (each task = a plane of the cube)
2D decomposition: split along two axes  -> columns (each task = a line of points)
3D decomposition: split along all axes  -> points  (each task = one point; finest)
```

3D gives the most tasks (most parallelism). 1D gives the fewest.

**Functional (task) decomposition** (p.27): split into different functions, either as a **pipeline** (stages P1 → P4, each working on a different item) or **non-pipeline** (the climate model: atmosphere, hydrology, ocean and land models as separate tasks exchanging data).

**Foster's checklist for partitioning** (p.28). Each item checks that the partition leaves enough room for the later steps; the reason is in brackets:

1. The partition defines at least an **order of magnitude more tasks than processors** in the target computer. (10× or more. Otherwise later steps have no room to balance load.)
2. Primitive tasks are **roughly the same size**. (Otherwise load balancing is hard.)
3. The number of tasks is an **increasing function of the problem size**. Ideally a bigger problem gives *more* tasks, not *bigger* tasks. (Otherwise larger problems cannot use more processors.)
4. You have identified **several alternative partitions**. (Domain and functional; different dimensions. The first idea is rarely the best, and you can only compare if you have more than one.)

### Foster step 2: Communication

**What this step is for.** The primitive tasks from step 1 are rarely fully independent: a grid point needs its neighbours' values, a sum needs every task's contribution. This step makes that visible. You define the data flow between tasks (p.29): which tasks need data from which, and how much. Communication is pure overhead (time spent moving data, not computing), so you need to see it before you can reduce it in step 3.

Communication patterns are described along two independent axes (p.30). Local vs global: how many tasks one task talks to. Structured vs unstructured: whether the pattern is regular.

| | Meaning | Example |
| --- | --- | --- |
| **Local** | a task needs values from a small number of other tasks | a grid point needing its 4 neighbours |
| **Global** | many tasks must contribute data to one computation | summing a value from every task |
| **Structured** | a regular pattern between tasks | a 2D grid where each task talks to north, south, east, west (stencil) |
| **Unstructured** | an irregular pattern | a finite-element mesh of a human head; each node has a different set and number of neighbours |

**Foster's checklist for communication** (p.31). All three ask the same thing: will communication stay cheap and balanced as the problem grows?

1. All tasks perform **about the same number of communication operations**. Unbalanced communication suggests a design that will not scale.
2. Each task communicates only with a **small number of neighbours**. Talking to many tasks adds too much overhead.
3. The communication operations can **proceed concurrently**. If not, the algorithm is likely inefficient and will not scale to larger problems. (A global sum done as a tree lets pairs combine at the same time; a single collector receiving from everyone one by one does not.)

Item 3 is easiest to see with a global sum. One collector receiving values one by one turns communication into a serial queue; a tree lets many pairs combine at once:

```text
Global sum of 8 values
Serial collector: 1 <- 2,3,4,5,6,7,8      7 steps, one at a time
Tree:            (1+2)(3+4)(5+6)(7+8)     step 1: 4 adds at once
                 ((1+2)+(3+4)) ((5+6)+(7+8))  step 2: 2 adds
                 total                    step 3: 1 add  -> log2(8) = 3 steps
```

### Foster step 3: Agglomeration

**What this step is for.** Steps 1 and 2 deliberately went too far: millions of tiny tasks, each paying start-up and messaging costs. Parallelising to the maximum introduces a lot of overhead, including communication (p.32). Agglomeration (literally "gluing into a lump") pulls it back: revisit partitioning and communication and **combine small tasks into larger ones**, so the overhead is paid fewer times. This is where the granularity trade-off from L2 gets decided. Agglomeration is an **optimisation problem**: the goals often conflict and trade-offs are needed.

What it does (p.33):

- It tackles **granularity**.
- **Increase locality**: combining two or more tasks removes the communication between them (it becomes a local memory access).
- **Combine groups of senders and groups of receivers**: merge the tasks that all send into one task and the tasks that all receive into one, so many small messages become one larger message. This cuts overhead such as start-up time per message.
- **Too much agglomeration is bad**: it must not prevent scalability or other aspects such as code reuse.

```text
Increase locality              Combine senders and receivers
o-->o   =>   [ oo ]            o-->o           [o]     [o]
                               o-->o    =>     [o] ==> [o]
two tasks, one internal        two small messages  one larger message
```

**Foster's agglomeration checklist** (p.34). Item 1 checks the merge actually helped; items 2 and 3 check it didn't break what step 1 secured; item 4 checks it is worth the programming effort:

1. Agglomeration **reduces communication costs by increasing locality**.
2. Agglomerated tasks have **similar computation and communication costs**. (Otherwise load is uneven again.)
3. The **number of tasks still scales** with problem size. (Merging into exactly "one task per core" fails this: a bigger problem gives bigger tasks, not more.)
4. The **trade-off** between the chosen agglomeration and the **cost of modifying existing sequential code** is reasonable. (A design that reuses the existing serial loop inside each task is cheaper to build.)

### Foster step 4: Mapping

**What this step is for.** Now the design meets the real machine: assign tasks to processors (p.35). A good mapping keeps every processor busy and keeps chatty tasks close together. Goal: **minimise total execution time** and **maximise processor utilisation** (the share of time processors spend doing useful work).

Approach (p.36), two rules of thumb:

- Tasks that **run in parallel** go on **different** processors (more parallelism).
- Tasks that **communicate frequently** go on the **same** processor (more locality).

These two pull against each other: spreading tasks out gains parallelism but adds communication; packing them together saves communication but loses parallelism. Finding the optimal mapping is computationally intractable (**NP-hard**: no known method finds the best answer in reasonable time for large inputs), so heuristics (good-enough rules of thumb) are used.

Which heuristic depends on how regular the communication is:

- Regular communication: even, cyclic or interleaved assignment.
- Irregular communication known in advance: **static** load balancing.
- Irregular communication not known in advance: **dynamic** load balancing.

**Deciding a mapping strategy** (p.37). Foster's decision tree asks three questions in turn: is the number of tasks known up front, is the communication regular, and does each task take the same time?

```mermaid
flowchart TD
  Q1{"Static number of tasks?"} -->|"static"| Q2{"Is communication pattern structured?"}
  Q1 -->|"no, dynamic"| Q4{"Frequent task communication, or no communication?"}
  Q2 -->|"structured"| Q3{"Computation time per task the same, or varies by region?"}
  Q2 -->|"unstructured"| L3["Use a static load balancing algorithm"]
  Q3 -->|"same"| L1["Agglomerate tasks to minimise communication; one task per processor"]
  Q3 -->|"varying"| L2["Cyclically map tasks to processors to balance computation load"]
  Q4 -->|"frequent"| L4["Use a dynamic load balancing algorithm"]
  Q4 -->|"no communication"| L5["Use a run-time task-scheduling algorithm"]
```

Takeaway: the more predictable the work, the more you can decide in advance (static); the less predictable, the more you leave to run time (dynamic).

**Foster's mapping design checklist** (p.38). Items 1 and 2 make sure you compared the options; items 3 and 4 make sure the load-balancing scheme itself doesn't become the new overhead:

1. Designs with **one task per processor** and with **multiple tasks per processor** have both been considered.
2. Both **static and dynamic** allocation of tasks to processors have been considered.
3. If a **centralised** load-balancing scheme is chosen, the **manager will not become a bottleneck**.
4. If a **dynamic** scheme is chosen, you have **evaluated the relative costs** of different strategies.

### Foster worked example: the ForkJoin array sum

This section runs all four steps on the ForkJoin sum from the start of the lecture, showing what a full-marks answer looks like. Problem: sum an array of 100,000,000 ints on an 8-core machine. Every checklist item is answered.

**1. Partitioning.** Domain decomposition. The primitive task is "add one element into a partial sum": 100,000,000 tasks.

| Item | Answer |
| --- | --- |
| ≥ 10× more tasks than processors? | Yes. 100,000,000 ≫ 80 (10 × 8). |
| Tasks roughly the same size? | Yes. Each is one addition. |
| Number of tasks grows with problem size? | Yes. Double the array, double the tasks; each task stays one addition. |
| Alternative partitions identified? | Yes. (a) one task per element; (b) fixed-size chunks; (c) recursive halving (divide and conquer, what ForkJoin does); (d) a functional split is not useful because there is only one operation. |

**2. Communication.** Each element's contribution must reach one global total: global, structured communication (a reduction). Chosen: tree reduction, as ForkJoin does (each parent adds its two children's results).

| Item | Answer |
| --- | --- |
| Tasks do about the same number of communication operations? | Yes. In the tree each internal node receives 2 values and sends 1. |
| Each task talks to a small number of neighbours? | Yes. Two children and one parent. |
| Communications proceed concurrently? | Yes. All nodes at one tree level combine at the same time; log2(leaves) levels. A single shared `sum` with a lock was the rejected alternative: every update would wait for the lock. |

**3. Agglomeration.** Combine contiguous elements into leaf chunks of at most THRESHOLD = 100,000 elements (1024 leaves of ~97,656). All communication inside a chunk becomes a local loop.

| Item | Answer |
| --- | --- |
| Reduces communication by increasing locality? | Yes. 100M messages become 1024 partial sums; contiguous ranges are cache-friendly. |
| Tasks have similar computation and communication costs? | Yes. Every leaf has ~97,656 additions and sends one value. |
| Number of tasks still scales with problem size? | Yes, because THRESHOLD is a fixed chunk size: 200M elements gives 2048 leaves. (Splitting into exactly 8 chunks would fail this item.) |
| Trade-off with modifying sequential code reasonable? | Yes. The leaf is the original serial loop over a `start..end` range; only the split/join wrapper is new. |

**4. Mapping.** `ForkJoinPool` with one worker per core and work stealing.

| Item | Answer |
| --- | --- |
| One task per processor and many tasks per processor considered? | Yes. 8 equal chunks (one per core) is simplest; 1024 leaves (~128 per core) lets fast cores take more. Chose many. |
| Static and dynamic allocation considered? | Yes. Static block mapping would suit equal work, but other processes on the machine make core speed uneven, so dynamic (work stealing) was chosen. |
| Centralised manager not a bottleneck? | Not applicable: work stealing has no central manager; each worker has its own deque. |
| Relative costs of dynamic strategies evaluated? | Yes: work stealing vs a single shared queue (contention on one queue) vs static blocks (no overhead, but imbalance risk). Benchmark THRESHOLD values (e.g. 10^4, 10^5, 10^6) to measure. |

Serial fraction to report with it: THRESHOLD/arraySize = 0.001 (slide method), so S(8) = 7.94 ideally.

### Foster worked example: word count (class activity)

The class activity applies the same four steps to a different problem, condensed into one table. Count each word's occurrences in a large text dataset (p.42), 8 cores, about 10 GB.

| Step | Design | Checklist answers |
| --- | --- | --- |
| Partitioning | domain: fixed 1 MB blocks cut at word boundaries (~10,000 tasks) | ≫ 80 tasks yes; similar size yes; grows with data yes; alternatives: per file (uneven), per word (too fine), by first letter (every task scans all text) |
| Communication | no dependencies between blocks; one global reduction merging per-block maps | one map sent per task; one receiver each; concurrent if merged as a tree or by hashing words to k reducers |
| Agglomeration | many blocks per worker into one private map: 10,000 messages become 8 maps | locality up (no shared writes); similar costs; still scales (fixed block size); serial loop reused |
| Mapping | dynamic: workers pull blocks from a queue or work-stealing pool | one vs many tasks per worker considered; static vs dynamic considered; queue hands out indices only, so no bottleneck; block sizes 64 KB / 1 MB / 16 MB compared |

Pattern: MapReduce. A shared map instead of private ones would need `ConcurrentHashMap.merge`, or updates race.

### Common parallel algorithm patterns

Many parallel algorithms turn out to be one of a handful of shapes. Recognising the shape gives you a ready-made design to start from. Five patterns (p.40):

| Pattern | Idea | Slide example |
| --- | --- | --- |
| **Data parallelism** | divide the data into chunks and do the same operation on each chunk | matrix multiplication |
| **Task parallelism** | divide a task into sub-tasks applied to the same data (could be different data) | upload and process an image |
| **Divide and conquer** | recursively split a problem into sub-problems, solve them, combine the results | merge sort (and the ForkJoin sum) |
| **Pipeline parallelism** | computation split into stages; each stage runs on a different processor; items flow through | a compiler: lexical analysis → parsing → … |
| **MapReduce** | two phases: Map (process data in parallel) and Reduce (aggregate the results) | common in distributed systems for large datasets; word count |

Pipeline is the least obvious, so here it is in numbers. It works like a car assembly line: once the line is full, a finished item comes out every time unit. 3 stages of 1 time unit each, 4 items:

```text
time:     1    2    3    4    5    6
stage 1:  i1   i2   i3   i4
stage 2:       i1   i2   i3   i4
stage 3:            i1   i2   i3   i4
Serial: 4 items x 3 stages = 12 units.  Pipeline: 3 + (4 - 1) = 6 units.
```

### Check yourself

**Q1.** A ForkJoin sum uses `arraySize = 20_000_000` and `THRESHOLD = 250_000`. (a) Using the slide method, what is the serial fraction? (b) Speedup on 4 and 8 cores, and the maximum. (c) How many leaf tasks are created?

**Answer.** (a) s = THRESHOLD / arraySize = 250,000 / 20,000,000 = 0.0125, so p = 0.9875. (b) S(4) = 1 / (0.0125 + 0.9875/4) = 1 / 0.259375 = 3.86. S(8) = 1 / (0.0125 + 0.9875/8) = 1 / 0.135938 = 7.36. Max = 1 / 0.0125 = 80. (c) Halving: 20,000,000/2^6 = 312,500 > 250,000; 20,000,000/2^7 = 156,250 ≤ 250,000, so depth 7 and 2^7 = 128 leaves. This is idealised: it ignores fork/join and combine overhead.

**Q2.** Derive the serial fraction of this program and the speedup on 8 cores.

```java
for (int i = 0; i < N; i++) img[i] = decode(raw[i]);          // 4 units, independent
for (int i = 1; i < N; i++) ema[i] = 0.9 * ema[i - 1] + img[i]; // 1 unit
for (int i = 0; i < N; i++) out[i] = sharpen(img[i]);        // 10 units, independent
writeFile(out);                                               // 5 units per element, one writer
```

**Answer.** Blocks: decode is parallel (each iteration writes only `img[i]`), 4N. The `ema` loop reads `ema[i-1]` written by the previous iteration: a RAW loop-carried dependency, so serial, 1N. Sharpen is parallel, 10N. Writing one file with one writer is serial, 5N. Total 20N. s = (1N + 5N)/20N = 0.3, p = 0.7. S(8) = 1 / (0.3 + 0.7/8) = 1 / 0.3875 = 2.58. Max = 1/0.3 = 3.33. The output write dominates the serial part, so parallel I/O (or overlapping the write with computation) would help most.

**Q3.** Apply Foster's methodology, answering every checklist item, to trapezoidal integration of f over [a, b] with n = 10,000,000 strips on an 8-core machine.

**Answer.** Partitioning: domain decomposition, one task per strip evaluation f(a + i·h) (10^7 tasks). Checklist: 10^7 ≫ 80, yes; each task is one f-evaluation, same size if f costs the same everywhere, yes; doubling n doubles tasks, yes; alternatives: per strip, fixed chunks of strips, recursive halving of the interval, yes. Communication: global, structured reduction of all f values into one sum. Checklist: each task contributes one value, yes; each sends to one parent in a tree, yes; tree levels combine concurrently, yes (a single locked shared sum rejected). Agglomeration: contiguous chunks of strips, each summed into a local partial sum. Checklist: locality up, only one value per chunk leaves the thread, yes; equal-sized chunks have equal cost, yes; with a fixed chunk size (e.g. 100,000 strips → 100 chunks) the task count still grows with n, yes, whereas exactly 8 chunks would not; the leaf is the original serial loop over a range, so the code change is small, yes. Mapping: considered 8 chunks one per core (static block) and 100 chunks with work stealing (dynamic). Checklist: both one and many tasks per processor considered, yes; static and dynamic considered, yes, static is fine when f is uniform, dynamic if f's cost varies over the interval; no central manager with work stealing, yes; dynamic costs evaluated by benchmarking chunk sizes, yes. Serial fraction from code: the endpoint evaluations, h and the final multiply plus 8 partial-sum additions; with n = 10^7, s ≈ 2/10^7, so p ≈ 1 and any shortfall from 8× is overhead.

## L4 · Common faults
[Slides](pdf/cc/lecture-4-w04-common-faults.pdf) · 38 slides

When threads share data or resources, new kinds of bug appear that a single-threaded program can never have. They depend on timing, so they may show up once in a thousand runs and vanish when you add a print statement to look for them. This lecture names the four classic faults: race conditions, deadlock, livelock and starvation. For each it shows what goes wrong, a small Java example, and how to prevent it. Along the way it introduces the three tools that prevent races (semaphore, mutex, monitor), which are also the tools that can cause the other three faults if misused.

### The four faults

First, a picture of each, using people sharing a kitchen:

- **Race condition**: two people update the same shopping list from memory at the same time; one person's additions get overwritten.
- **Deadlock**: one holds the knife and waits for the board; the other holds the board and waits for the knife. Neither lets go, so both stand still forever.
- **Livelock**: both keep politely saying "you first" and stepping back. Lots of movement, nothing cooked.
- **Starvation**: one person keeps grabbing the stove every time it's free; the other is never rude enough to get a turn.

The formal definitions (p.4):

| Fault | Definition | Threads are… |
| --- | --- | --- |
| **Race condition** | two or more tasks access shared resources (memory, variables) at the same time, and the final result depends on the non-deterministic order of those accesses | running, but producing wrong or varying results |
| **Deadlock** | two or more tasks are blocked forever, each waiting for the other to release resources | blocked, doing nothing |
| **Livelock** | tasks keep changing state in response to each other without making progress | busy, but going nowhere |
| **Starvation** | a thread is continuously denied the resources it needs, often because other threads monopolise them | one thread waits while others run |

The last column is the quickest way to tell them apart: wrong answers (race), frozen (deadlock), busy but stuck (livelock), one thread left out (starvation).

### Race conditions

**The picture.** A line like `x = x + 1` looks like one step, but the processor does it in three: read x into a register, add 1, write it back. If two threads do this at the same time, both can read the old value before either writes, and one update is lost. The result then depends on which thread happened to run when: that is a **race**, because the threads "race" to the shared variable and the winner decides the answer.

The slides walk through this with two threads, A and B, that share `mem = 0` (p.7). Each does `reg := mem; reg := reg + k; mem := reg` with k = 1 for A and 8 for B. Correct result: 0 + 1 + 8 = 9. Three possible timings:

```text
Lock-step (p.8):      A and B both read 0; A writes 1, B writes 8      -> 1 or 8
B reads early (p.9):  A reads 0, B reads 0, A writes 1, then B writes 8 -> 8 (lost update)
No overlap (p.10):    A reads, adds, writes 1; then B reads 1, writes 9 -> 9, by luck
```

The lesson: the same code gives 1, 8 or 9 depending on timing. Tests may pass by luck. A race is a bug even if you never saw it fail.

**Code example: bank withdrawal** (p.11). A more realistic race is **check-then-act**: the code checks a condition, then acts on it, but the condition can change between the two steps. Picture two people at two ATMs both seeing "balance 1000" and both withdrawing. Two threads withdraw from one account with balance 1000: Thread A `withdraw(600)`, Thread B `withdraw(500)`. Only one should succeed (600 + 500 > 1000).

```java
public void withdraw(int amount) {
    if (amount > balance) {
        System.err.println("Error: Withdrawal amount exceeds current balance");
    } else {
        int newBalance = balance - amount;
        balance = newBalance;
    }
}
```

What can go wrong: the check and the update are separate steps, and another thread can run between them.

```text
A: check 600 > 1000? no ........... newBalance = 1000 - 600 = 400; balance = 400
B: ....... check 500 > 1000? no ........................ newBalance = 1000 - 500 = 500; balance = 500
Both withdrawals succeed: 1100 paid out, final balance 500 (A's update lost).

Other interleaving: B checks while balance is 1000, A then writes 400,
B computes 400 - 500 = -100. Overdrawn account.
```

**Avoiding race conditions** (p.12). Races happen because two threads are inside the shared-data code at the same time. So don't let them: allow only one process to execute the **critical section** (the code that touches the shared state) at a time. Every thread follows the same three steps, like taking the single key to a shared room:

```mermaid
flowchart LR
  A["Acquire access rights"] --> B["Execute critical section"] --> C["Release access rights"]
```

For `withdraw`, the critical section is the whole check-then-update, not just the write.

### Synchronisation mechanisms

"Acquire access rights" needs something to acquire. The lecture gives three such mechanisms (p.13). They differ in how many threads they let in and how much they do for you. The next three sections take them one at a time.

| Mechanism | Guards | Note |
| --- | --- | --- |
| **Semaphore** | N resources | a permit counter |
| **Mutex** | one resource | like a binary semaphore, but with ownership |
| **Monitor** | one resource | a mutex plus a thread queue (allows wait and notify) |

### Semaphore

Think of a car park with a sign showing free spaces. Each car entering takes a space; each leaving frees one; when the sign says 0, the next car waits at the barrier. A semaphore (p.14) is that sign: it keeps a **counter of available permits** for a resource, which limits how many threads can use it at the same time. Use it when you have N identical resources, not just one.

- **Binary semaphore**: two states (0 and 1), either full access or none. Works like a mutex.
- **Counting semaphore**: allows a limited number of threads at once. The counter **decrements when a thread enters** (`acquire`) and **increments when it leaves** (`release`). When it is 0, `acquire` blocks.

**Counting semaphore trace** (p.15). Semaphore with 3 permits; Process A and Process B. The numbers are how many permits each process holds.

```mermaid
sequenceDiagram
  participant A as Process A
  participant S as Semaphore (3)
  participant B as Process B
  A->>S: acquire (A holds 1, free 2)
  B->>S: acquire (B holds 1, free 1)
  A->>S: acquire (A holds 2, free 0)
  B->>S: acquire - no permit, B blocked
  A->>S: release (A holds 1)
  S-->>B: permit granted (B holds 2, free 0)
  A->>S: release (A holds 0, free 1)
  B->>S: release (B holds 1, free 2)
  B->>S: release (B holds 0, free 3)
```

Java (p.16): `new Semaphore(5)` lets at most five threads in; call `acquire()`, do the work, and `release()` in `finally`. If `acquire()` is interrupted, that `finally` releases a permit never acquired, so put `acquire()` before the `try`. Use cases (p.17): connection pools, thread pools, limited printers or ports.

### Mutex

A mutex (short for *mutual exclusion*) is like the single key to a bathroom: whoever has it is inside, everyone else waits, and only the person holding the key can hand it back. A mutex (p.18) allows only one thread to own the lock at a time. It is a low-level structure: the developer must lock and release.

- **Ownership**: the thread that locks it owns it, and only that thread can unlock it. (A semaphore has no owner: any thread can release.)
- **Blocking**: a thread trying to acquire a locked mutex waits until it is released.
- **Simple usage**: straightforward mutual exclusion; only one thread in the critical section.

```java
private final Lock lock = new ReentrantLock();
lock.lock();
try { /* critical section */ } finally { lock.unlock(); }   // always release
```

Pattern: `lock()` just before `try`, `unlock()` in `finally`, so an exception never leaves the lock held (which would block every other thread forever).

### Monitor

A mutex makes you remember to lock and unlock. A monitor does that for you. A monitor (p.20) is a high-level construct that combines a mutex with condition variables (wait and signal). A **condition variable** is a waiting room: a thread inside can say "I'll wait until something changes" (`wait`), releasing the lock, and another thread can wake it when it does (`signal`/`notify`). Lock and release happen internally. In Java, the keyword is `synchronized`; every object has a monitor, and `wait()` / `notify()` / `notifyAll()` use its queue.

**Example** (p.21): the slides fix the bank `withdraw` race in two ways. Only one of them actually works.

```java
// 1. Synchronized method: check and update together hold the monitor
public synchronized void withdraw(int amount) {
    if (amount > balance) System.out.println("insufficient funds");
    else balance = balance - amount;
}

// 2. Synchronized block: only the update holds the monitor
public void withdraw(int amount) {
    if (amount > balance) System.out.println("insufficient funds");
    else synchronized (this) { balance = balance - amount; }
}
```

Version 1 is correct. Run with A = 600 and B = 500 it printed "Thread A completed withdrawal. Remaining balance: 400" then "Thread B insufficient funds to withdraw 500".

Version 2 is a smaller critical section but **still has a race**: the check `amount > balance` is outside the lock. Both threads can pass the check while the balance is 1000, then each subtracts in turn, giving 1000 − 600 − 500 = −100. The update itself is no longer lost, but the overdraft is possible. For check-then-act code, the check must be inside the same critical section as the act. This is a good exam trap.

### Deadlocks

**The picture.** Two cars meet on a one-lane bridge from opposite ends. Each needs the other to reverse, neither will, so both wait forever. Locks fix races, but they create this new danger: a thread holding one lock and waiting for another. Formally: two or more threads cannot proceed because each waits for the other to release a resource it needs. They are stuck (p.23).

**Four conditions** (Coffman conditions); all four must hold for deadlock. That "all four" is the useful part: it means breaking any single one is enough to prevent deadlock.

| Condition | Meaning | Slide example |
| --- | --- | --- |
| **Mutual exclusion** | at least one resource is held in a non-shareable mode | a printer only one process can use at a time |
| **Hold and wait** | a process holding one resource waits for another | holding a file, waiting for a database another process holds |
| **No preemption** | resources cannot be taken away by force | a process holding a file lock cannot be forced to release it |
| **Circular wait** | a cycle of processes, each waiting for a resource held by the next | A holds R1 and wants R2; B holds R2 and wants R1 |

The slides' Java example is the bridge in code: two methods take the same two locks in opposite orders.

```java
public void method1() {
    synchronized (resource1) {
        sleep(100);                       // make sure the other thread grabs its first lock
        synchronized (resource2) { /* work */ }
    }
}
public void method2() {
    synchronized (resource2) {
        sleep(100);
        synchronized (resource1) { /* work */ }
    }
}
```

Thread 1 holds resource1 and waits for resource2. Thread 2 holds resource2 and waits for resource1. The `sleep(100)` makes sure each grabs its first lock before trying the second, so the deadlock happens almost every run.

```mermaid
flowchart LR
  T1["Thread 1"] -->|"holds"| R1["resource1"]
  T1 -.->|"waits for"| R2["resource2"]
  T2["Thread 2"] -->|"holds"| R2
  T2 -.->|"waits for"| R1
```

Mapping to the four conditions: mutual exclusion (a monitor has one owner); hold and wait (each holds one and waits); no preemption (Java cannot take a monitor away); circular wait (T1 → R2 → T2 → R1 → T1).

**Prevention** (p.25): break at least one of the four conditions. Since all four are needed, removing one makes deadlock impossible. The easiest in practice is usually circular wait: if everyone takes locks in the same order, no cycle can form.

| Break | How | For the example |
| --- | --- | --- |
| Mutual exclusion | make the resource shareable, if possible (e.g. read-only data) | rarely possible for locks |
| Hold and wait | ask for **all** resources at the start | take one lock that guards both resources |
| No preemption | a process **releases what it holds if denied** another | `tryLock()` with timeout; if the second lock fails, unlock the first and retry |
| Circular wait | impose a **global order** on resources; always request in that order | both methods lock resource1 then resource2 |

Lock ordering fix (compiles and runs; both threads finish):

```java
void work(String name) {
    synchronized (resource1) {        // every thread takes resource1 first
        synchronized (resource2) {    // then resource2
            System.out.println(name + ": holding both resources");
        }
    }
}
```

**Detection and recovery** (p.26). Prevention has a cost (a fixed lock order is not always possible), so some systems let deadlocks happen, detect them, then recover. Detection usually means drawing a **wait-for graph** (an arrow from each thread to the thread it waits for) and looking for a cycle, like the diagram above. Recovery options:

- **Abort processes**: terminate one or more processes in the deadlock to break the cycle.
- **Resource preemption**: temporarily take resources from some processes and give them to the deadlocked one.

### Livelocks

**The picture.** Two people meet in a corridor. Both step aside the same way, then both step back, forever. Neither is blocked; both are moving; neither gets past. Unlike deadlock, nobody is waiting on a lock: the threads are too busy reacting to each other to do their real work.

Formally: two or more threads keep changing state in response to each other, but no progress is made (p.28). Harder to detect than deadlock, because the threads **appear to be doing something** (CPU is busy, logs are printing).

**Example** (p.29): two polite workers who each let the other go first.

```java
public void doWork(Worker other) {
    while (active) {
        if (other.isActive()) {                 // be polite: let the other go first
            System.out.println(name + ": You go first, " + other.name);
            Thread.yield();
            continue;
        }
        System.out.println(name + ": I am working!");
        active = false;
    }
}
// thread 1: alice.doWork(bob); thread 2: bob.doWork(alice)
```

Output, forever: `Bob: You go first, Alice` and `Alice: You go first, Bob`. Each worker only works when the other is inactive, and each stays active until it has worked, so neither ever works.

**Avoiding livelocks** (p.30). The root cause is that both threads react identically and at the same moment, so every fix breaks the symmetry:

- **Timeout mechanisms**: a time limit or a maximum number of tries, then do something different.
- **Randomised backoff**: wait a random delay before retrying, not a fixed one, so the two threads fall out of step.
- **Give priority to one thread**: e.g. Alice always goes first on a tie.

### Starvation

**The picture.** A queue at a bar where the barman always serves whoever shouts loudest. The quiet customer is never refused outright, and the bar keeps serving, but he never gets a drink. The system as a whole is making progress; one thread is not.

Formally: a thread is constantly denied access to resources it needs (p.32). The resources are available, but are always given to other threads. It happens when some threads monopolise resources: **greedy threads**.

**Example** (p.33): an unfair lock. A lock is **fair** if it hands itself to whichever thread has waited longest (first in, first out); an **unfair** lock lets any thread grab it, including the one that just released it.

```java
private static Lock lock = new ReentrantLock(false);   // unfair (default); true = fair, FIFO
public void run() {                                    // run by "Greedy Thread" and "Normal Thread 1"
    for (int i = 0; i < 5; i++) {
        lock.lock();
        try { System.out.println(name + " is working"); Thread.sleep(100); }
        catch (InterruptedException e) { e.printStackTrace(); }
        finally { lock.unlock(); }
    }
}
```

With `ReentrantLock(false)` a thread that releases the lock can grab it again on its next iteration, ahead of the waiting thread, so one thread can run several or all of its iterations while the other waits. With `ReentrantLock(true)` the longest-waiting thread gets it, and the two alternate.

**Preventing starvation** (p.34). Each fix makes sure a waiting thread's turn eventually comes:

- **Fair locking**: e.g. `ReentrantLock(true)`, the fairness parameter.
- **Aging in scheduling**: gradually raise the priority of a task the longer it waits, so eventually it wins.
- **Avoid long critical sections**: break a critical section into parts, so no thread holds the lock for a long time.

### Deadlock vs livelock vs starvation

All three are "a thread doesn't make progress", so exam questions like to ask you to tell them apart. The difference is what the stuck threads are doing and whether anyone else gets work done.

| | Deadlock | Livelock | Starvation |
| --- | --- | --- | --- |
| Threads doing | nothing (blocked) | busy, reacting to each other | others work; victim waits |
| Progress | none for the involved threads | none | system progresses, one thread does not |
| Detection | fairly easy (cycle, threads blocked) | hard (looks busy) | hard (looks like slowness) |
| Fix | break one of the four conditions; lock order | timeout, random backoff, priority | fair locks, aging, short critical sections |

Takeaway: deadlock is frozen, livelock is busy going nowhere, starvation is everyone else getting served.

### Check yourself

**Q1.** Two threads run `count = count + 1` 1000 times each on a shared `int count = 0`. What final values are possible, and why? How do you fix it?

**Answer.** `count = count + 1` is a read-modify-write (read into a register, add, write back). If both threads read the same value before either writes, one increment is lost (scenario 2 in the lecture). So the result can be anything from much less than 2000 up to 2000, varying per run; 2000 only when, by luck, no updates overlap. Fix by making the increment a critical section: a `synchronized` method or block, a `ReentrantLock` with `unlock()` in `finally`, or an atomic variable (`AtomicInteger.incrementAndGet()`).

**Q2.** Using the four deadlock conditions, explain why `method1` (locks resource1 then resource2) and `method2` (locks resource2 then resource1) deadlock, and give two different fixes.

**Answer.** Mutual exclusion: each monitor can be held by one thread. Hold and wait: each thread holds its first lock while waiting for the second. No preemption: Java cannot take a monitor away. Circular wait: T1 waits for T2's resource2, T2 waits for T1's resource1. Fix 1 (break circular wait): both methods lock resource1 first, then resource2. Fix 2 (break no preemption / hold and wait): use `ReentrantLock.tryLock(timeout)` for the second lock and, if it fails, release the first and retry after a random delay.

**Q3.** A counting semaphore has 2 permits. T1 and T2 acquire, T3 acquires, then T1 releases. Trace the counter and thread states. How does a binary semaphore differ from a mutex?

**Answer.** Start 2. T1 acquires → 1. T2 acquires → 0. T3 acquires → blocks (0). T1 releases → the permit goes to T3, which runs; counter stays 0 (T2, T3 inside). A binary semaphore (0/1) gives the same mutual exclusion as a mutex, but a mutex has ownership: only the thread that locked it can unlock it, whereas any thread can release a semaphore.

## L5 · Scheduling techniques and Reflection
[Slides](pdf/cc/lecture-5-w05-scheduling-techniques.pdf) · [Reflection](pdf/cc/lecture-5-w05-reflection.pdf) · 26 + 11 slides

Once a program is split into tasks, something has to decide which task runs on which processor, and when. That is **scheduling**. A good schedule keeps processors busy and gets urgent work done on time; a bad one leaves cores idle or misses deadlines. This lecture covers what a scheduler tries to optimise, then three families of scheduling (static, decided up front; dynamic, decided while running; real-time, driven by deadlines) and compares them. The second part, Reflection, steps back to ask whether a problem is worth parallelising at all, and works a full case study.

### Scheduling goals

A **scheduler** is the part of the system (the OS, or a runtime like Java's thread pool) that assigns tasks to resources over time (p.3). It can aim for different things, and you can't maximise all of them at once:

| Goal | Meaning |
| --- | --- |
| **Maximise throughput** | the total amount of work completed in a time period |
| **Minimise wait time** | time from when a task is ready until it first starts executing |
| **Minimise latency / response time** | time from when a task is ready until it finishes, or hands its first output to the user |
| **Maximise fairness** | equal resource time for each task |

These goals conflict. For example, maximising throughput favours running long jobs to completion, while minimising response time favours switching often to short interactive jobs.

Worked example: the order alone changes wait time and latency. Tasks ready at time 0 with lengths A = 6, B = 2, C = 1, run on one processor.

```text
Order A, B, C:  A 0-6, B 6-8, C 8-9
  wait: A 0, B 6, C 8   -> average 14/3 = 4.67
  finish (latency): A 6, B 8, C 9 -> average 23/3 = 7.67
Order C, B, A:  C 0-1, B 1-3, A 3-9
  wait: C 0, B 1, A 3   -> average 4/3 = 1.33
  finish: C 1, B 3, A 9 -> average 13/3 = 4.33
Throughput is the same (3 tasks in 9 units); wait and latency differ.
```

Takeaway: running short tasks first cuts average waiting, but the long task waits longer. That is the fairness trade-off in miniature.

### Static scheduling

Static scheduling is like a rota written before the week starts: everyone knows their shifts, and nobody spends time re-planning. Tasks are assigned before the program starts and stay fixed (p.6): no run-time overhead, simple mapping. The risk is the same as for any rota: if the work turns out uneven, some people are swamped while others idle. Use it for regular, predictable work (100 matrix rows on 4 processors, 25 each) or when overhead must be minimal (p.7). Three ways to write the rota:

**Round-robin scheduling** (p.8–9): deal tasks out like cards. Assign tasks to processors in a cycle; each task goes to the next processor in sequence until all are distributed.

- Works for tasks of roughly equal size. Easy to implement.
- Does not account for varying task complexity or processor speed.
- Example: web-server requests to threads. P1, P2, P3 and tasks T1–T6:

```text
P1 -> T1, T4
P2 -> T2, T5
P3 -> T3, T6
Rule: task Ti goes to processor ((i - 1) mod P) + 1
```

**Block scheduling** (p.10–11): cut the list into consecutive runs instead of dealing one at a time. Split tasks into blocks, one per processor. Simple, but leaves processors idle when tasks do not divide evenly.

Round-robin vs block on 7 tasks, 3 processors:

```text
Round-robin: P1: T1 T4 T7   P2: T2 T5   P3: T3 T6
Block (ceil(7/3) = 3 per block): P1: T1 T2 T3   P2: T4 T5 T6   P3: T7
```

Block keeps neighbouring tasks (neighbouring data) together, which is good for cache; round-robin spreads work more evenly when cost rises or falls along the list.

**Affinity scheduling** (p.12): assign tasks based on **processor/cache affinity**: a task always runs on the same processor if possible. A **cache** is a small, fast memory next to each core that keeps recently used data; reading from it is far quicker than reading main memory. Moving a task to another core throws that warm cache away.

- Optimises cache performance: the data the task used last time is still in that core's cache.
- For problems where cache performance is critical, such as loop nests in numerical simulations or scientific computing.

### Dynamic scheduling

When you can't predict how long tasks take, a fixed rota fails. Dynamic scheduling decides as it goes: tasks are assigned at run time according to availability and current load (p.15). It costs some overhead for those decisions but adapts to surprises. Use it for irregular or unknown task times (a parallel maze search) and changing resources (cloud) (p.16). Three algorithms, the first for balancing load and the other two for meeting deadlines:

**Work stealing** (p.17): each worker keeps its own queue of tasks (a **deque**, a queue you can take from at either end). An idle worker "steals" tasks from the queues of busy workers. Used where some tasks take longer, such as the branches of a recursive computation like merge sort. Java's `ForkJoinPool` (L3) works this way.

```text
Worker 1 deque: [t1 t2 t3 t4 t5]    busy
Worker 2 deque: [ ]                  idle -> steals t1 from the other end
Worker 2 deque: [t1]
```

**Least Laxity First (LLF)** (p.17). Laxity is how long a task could still afford to sit idle and finish on time, like the slack between "when I must leave" and "now" for catching a train. Priority depends on the difference between the task's deadline and its remaining execution time (its **laxity**, or slack). The task with the least laxity runs first. Used where strict deadlines matter: industrial control, telecommunications, autonomous systems.

```text
laxity = (deadline - current time) - remaining execution time

At time 0:  task X: deadline 10, remaining 7 -> laxity 3
            task Y: deadline 6,  remaining 2 -> laxity 4
LLF runs X first (less slack), even though Y's deadline is sooner.
Laxity 0 means the task must run now or it will miss its deadline.
```

**Earliest Deadline First (EDF)** (p.18): simpler than LLF, it ignores how much work is left and looks only at deadlines. Each task has a deadline; the scheduler always runs the one whose deadline is soonest. As tasks complete or arrive, priorities are re-evaluated. Example: an embedded controller for a robotic arm, where motor control and sensor readings each have deadlines.

```text
Same X and Y at time 0: EDF runs Y (deadline 6) first: Y 0-2, X 2-9.
Both meet their deadlines (Y by 6, X by 10).
```

### Real-time scheduling

In some systems a late answer is a wrong answer: a brake that engages a second late has failed. Real-time scheduling is for these: tasks must finish within timing constraints (p.21), as in embedded systems, avionics and trading. The key question is how bad a missed deadline is.

- **Hard real-time**: deadlines must be met; missing one can mean system failure. Example: a car's braking system must engage within a fixed time window.
- **Soft real-time**: deadlines should be met as often as possible; occasional misses are tolerable. Example: video streaming, where a few dropped frames are acceptable.

**When to use** (p.22): time-sensitive systems such as embedded systems, industrial control, avionics and financial trading, where missing deadlines has serious consequences.

Algorithms (p.23):

- **EDF**, seen above as a dynamic algorithm.
- **Rate-Monotonic Scheduling (RMS)**: for **periodic** tasks, ones that repeat at a fixed interval (the **period**), like reading a sensor every 10 ms. Priority-based; tasks with **shorter periods** (higher frequency) get **higher priority**. Priorities are fixed from the periods.

```text
RMS example
Task  period  priority
S     10 ms   high    (runs 100 times a second)
M     50 ms   medium
L     200 ms  low
Whenever S is ready it preempts M and L.
```

### Static vs dynamic vs real-time

The three families side by side. They answer different questions: static asks "can I plan it all in advance?", dynamic "how do I react to load?", real-time "how do I guarantee deadlines?".

| (p.13, 19, 24, 25) | Static | Dynamic | Real-time |
| --- | --- | --- | --- |
| Assignment | before run time | at run time | by deadlines and priority |
| Overhead | low (no run-time decisions) | higher | moderate to high |
| Pros | no run-time overhead; predictable | flexible; better load balance | guaranteed timing; predictable |
| Cons | inflexible; load imbalance with uneven tasks | run-time overhead; unpredictable performance | complex timing analysis; poor with unexpected work |
| Use cases | predictable (scientific) | unpredictable (web servers) | time-sensitive (robotics, cars) |
| Algorithms | round-robin, block, affinity | work stealing, LLF, EDF | EDF, RMS |

Takeaway: the less predictable the work, the more decisions move to run time, and the more overhead you pay for them.

### Reflection: is every problem worth parallelising?

The Reflection session pulls L1–L5 together and asks the question every design should start with (p.8). Just because a problem *can* be parallelised does not mean it *should* be. It is not worth it when the work is small (overhead of threads exceeds the work), when the serial fraction is large (Amdahl caps the gain), when communication or synchronisation would dominate, or when the extra complexity and fault risk outweigh a small speedup. The two halves of the course so far form a loop: the **problem space** (understanding the problem and finding its parallelism, L2) informs the **solution space** (designing the algorithm, L3), and the design's costs feed back into how you see the problem (Reflection p.9).

### Case study: large-scale log processing

The case study is a full design question of the kind the exam asks: it uses decomposition (L2), Foster (L3), faults (L4) and evaluation (L6) on one realistic problem. The case (Reflection p.10): a cloud application produces **100 million log records a day** from many services. Each record holds: Timestamp | ServiceID | Log Type | MSG | Response Time. The system must:

- count errors and warnings per service;
- compute average response time per service;
- detect unusual patterns, such as sudden increases in errors;
- generate hourly and daily summary reports.

Tasks set: identify independent and dependent tasks; propose a parallel algorithm; identify synchronisation challenges; explain how you would evaluate the solution.

A model answer:

**Independent and dependent tasks.**

- Independent (data parallel): parsing records; per-chunk counts of errors and warnings per service; per-chunk sums and counts of response times. Each record is processed on its own.
- Dependent: the merge needs every chunk's results; averages need the merged total and count (merge sums and counts, not averages, since averaging averages is wrong when chunk sizes differ); hourly reports need the hour's merged data; daily reports need all hourly data; anomaly detection compares an hour with earlier hours, so it is ordered in time.

**Parallel algorithm.** MapReduce, designed with Foster. Partition into fixed-size chunks (≫ cores). Communication is one global reduction keyed by (service, hour). Agglomerate many chunks per worker with private hash maps. Map dynamically with a work-stealing pool, because record parse cost and chunk density vary. The four computations (counts, averages, patterns, reports) are task-parallel consumers of the merged result.

**Synchronisation challenges.** Shared counters per service would race (lost updates); use private maps and merge, or `ConcurrentHashMap.merge` / `LongAdder`. A barrier (or join) is needed before averages and reports, which need complete data. Records arriving out of order near hour boundaries must be assigned to the right hour. Anomaly detection reads history while new hours are written: needs consistent snapshots.

**Evaluation.** Check correctness against a serial run on the same data. Derive the serial fraction from the code (the merge and report steps are serial), then apply Amdahl for expected speedup. Measure speedup and efficiency on 1, 2, 4, 8 cores (strong scaling), and with data growing alongside cores (weak scaling). L6 adds efficiency and Karp-Flatt to diagnose whether a shortfall is serial code or overhead.

### Check yourself

**Q1.** Assign tasks T1–T8 to processors P1–P3 using (a) round-robin and (b) block scheduling. Which leaves a processor with less work, and what is the cost?

**Answer.** (a) Round-robin: P1: T1, T4, T7; P2: T2, T5, T8; P3: T3, T6. (b) Block with blocks of ceil(8/3) = 3: P1: T1–T3; P2: T4–T6; P3: T7–T8. Both leave one processor with 2 tasks instead of 3, because 8 is not a multiple of 3. If tasks are equal, that processor sits idle for one task's time at the end. Block keeps neighbouring tasks together (good for cache); round-robin spreads uneven costs that follow the task order more evenly.

**Q2.** Compare static and dynamic scheduling: when to use each, two algorithms each, and the main drawback of each.

**Answer.** Static assigns tasks before run time; it suits regular, predictable work (e.g. 100 matrix rows on 4 processors, 25 each) and cases needing minimal run-time overhead. Algorithms: round-robin, block, affinity. Drawback: load imbalance and inflexibility if the real workload differs from the prediction. Dynamic assigns tasks at run time based on load; it suits irregular or unknown task times (a maze search) and changing resources (cloud). Algorithms: work stealing, LLF, EDF. Drawbacks: run-time overhead and less predictable performance.

**Q3.** At time 0, task X has deadline 12 and 5 units of work left; task Y has deadline 8 and 6 units left. Which runs first under EDF and under LLF?

**Answer.** EDF picks the earliest deadline: Y (8) before X (12). LLF computes laxity = deadline − now − remaining: X = 12 − 0 − 5 = 7; Y = 8 − 0 − 6 = 2. Y has least laxity, so Y runs first under LLF too. Running Y 0–6 then X 6–11 meets both deadlines.

## L6 · Complexity and performance
[Slides](pdf/cc/lecture-6-w07-performance-measurement.pdf) · 36 slides

You've parallelised a program. Was it worth it? This lecture gives the numbers that answer that. It starts with **complexity** (how cost grows with input size, written in Big-O), then the measures of a parallel run: **work** (total effort over all processors), **speedup** (how many times faster) and **efficiency** (how well the processors were used). Then three laws: **Amdahl** predicts the best speedup for a fixed-size problem, **Gustafson–Barsis** for a problem that grows with the machine, and **Karp–Flatt** works backwards from measured speedups to tell you *why* you didn't get more. A summary table of every formula closes the lecture.

### Complexity and Big-O

Before measuring a real run, you can predict how an algorithm's cost grows as the input grows. That prediction is its **complexity**. For parallel programs there are four kinds worth asking about, not just time:

| Kind | What it measures | Typical question |
| --- | --- | --- |
| Time complexity | time taken to execute | How fast does it finish with p processors? |
| Space complexity | memory required | How much RAM in total, across all processors? |
| Work complexity | total computational effort (operations summed over all processors) | Does the parallel version do more total work than the serial one? |
| Communication complexity | data exchanged between processors | How many messages or bytes move between cores or nodes? |

**Big-O** is the notation for these growth rates. It gives an upper bound, usually the worst case: keep the fastest-growing term and drop constants, so x³ + 4x² + 200x is O(x³) (p.5). Why drop the rest? For large x the biggest term swamps the others: at x = 1000, x³ is a billion while 200x is only 200,000. Big-O describes the shape of the growth, not the exact count.

Classes, best to worst (p.6–13): O(1) array index; O(log n) binary search; O(n) one loop; O(n log n) quicksort average (worst case O(n²)); O(n²) nested loops, bubble sort; O(2ⁿ) recursive Fibonacci; O(n!) every ordering of a set.

Space complexity depends on the memory model (p.16): shared memory keeps one copy (a 1 GB table for 8 workers = 1 GB); distributed memory duplicates it and needs buffers (8 × 1 GB = 8 GB).

### Parallel sum: O(n/p + log p)

Summing an array is the lecture's example of Big-O for a parallel algorithm. Here n is the number of elements and p the number of processors. The formula has two terms because the job has two phases: everyone sums their own chunk (shrinks as p grows), then the chunk totals are combined (grows as p grows). Neither term can be skipped, which is why adding processors stops helping at some point.

- Serial: O(n). One processor touches every element once.
- Parallel with p processors: O(n/p), for p large enough relative to n. Each processor sums its own chunk of n/p elements at the same time.
- But the chunk results still have to be added together. Done as a tree, that takes log p levels: each level pairs up the totals and halves how many are left, and you can halve p only log₂ p times before one remains. So the full complexity is **O(n/p + log p)**.
- As p increases, the speedup starts dropping, and at some point the overhead is too much.

```text
n elements, p = 4 processors
[ chunk 0 | chunk 1 | chunk 2 | chunk 3 ]   each O(n/p), all at once
     \       /           \       /
      s0+s1                s2+s3            level 1
           \               /
             s0+s1+s2+s3                    level 2   -> log2(4) = 2 levels
Total: O(n/p + log p)
```

Worked example. Watch the two terms trade places as p grows:

```text
n = 1,000,000, p = 4:     n/p + log2 p = 250,000 + 2      = 250,002 steps
n = 1,000,000, p = 1,024: n/p + log2 p = ~977 + 10         = ~987 steps
n = 1,000,  p = 1,024:    n/p + log2 p = ~1 + 10           = ~11 steps
                          (the log p combine now dominates: more processors than
                           data gives almost nothing)
```

### Work complexity and efficiency

Time tells you how long you waited. **Work** tells you how much effort you paid for. It is the total computational effort: the total number of basic operations (add, subtract, multiply, divide, memory read or write) executed across all processors (p.17). Think of it as a wage bill: 4 builders for 3 days is 12 builder-days, whether or not they were all busy.

```text
Work  W = p x T_parallel      p = number of processors, T_parallel = time each one takes
Efficiency E = S / p          S = speedup
```

**Why the work formula is p × T_parallel.** Every processor is occupied for the whole parallel run, busy or idle, so the bill is processors times run time. That is also why idle time shows up as extra work.

**Efficiency** E is the share of that bill that was useful. Speedup S is how many times faster the parallel run was (defined fully in the next section). With p processors the best possible is S = p, so S / p says what fraction of the ideal you achieved: 1 means every processor was busy with useful work the whole time.

The comparison that matters is with the serial version. If W_parallel equals W_seq, the parallel algorithm is **work-efficient**: it does no extra operations, it only spreads them out. If W_parallel is larger, the extra is overhead (communication, duplicated computation, idle time).

**Example 1 (p.18).** Add n = 1,000,000 numbers on N = 4 processors.

```text
W_seq      = n = 1,000,000
T_seq      = 1,000,000          (time proportional to work)
W_parallel = 1,000,000          (same additions, just split up)
T_parallel = n / p = 1,000,000 / 4 = 250,000
Check: W = p x T_parallel = 4 x 250,000 = 1,000,000  (equals W_seq: work-efficient)
S = T_seq / T_parallel = 1,000,000 / 250,000 = 4
E = S / p = 4 / 4 = 1
```

This example is ideal: it ignores the log p combine step and all overhead. A more realistic version of Example 1, with a measured T_parallel of 300,000, shows how overhead appears as extra work:

```text
S = 1,000,000 / 300,000 = 3.33
E = 3.33 / 4 = 0.83
W = 4 x 300,000 = 1,200,000  -> 200,000 units of overhead or idle time
```

### Speedup

Speedup is the headline number of any parallel program: how many times faster the parallel algorithm is than a sequential one (p.22). If the serial version takes 60 s and the parallel one 15 s, the speedup is 4.

```text
Speedup = sequential execution time / parallel execution time
```

It is a ratio of old time to new time, so bigger is better, 1 means no gain, and below 1 means the parallel version is slower.

Which sequential algorithm? **The fastest one we know.** Comparing against a slow sequential version would flatter the parallel one. Example: if parallel merge sort on 4 cores takes 2 s, and the best sequential sort takes 6 s but a naive bubble sort takes 60 s, the honest speedup is 6 / 2 = 3, not 60 / 2 = 30.

Why is speedup usually less than the number of processors? Because parallel execution time has three components (p.22), and only one of them shrinks when you add processors:

```text
T_parallel = inherently sequential part
           + parallelisable part (divided among processors)
           + overhead
               - communication overhead
               - redundant computations
               - overhead from creating multiple processes (or threads)
```

The sequential part stays fixed, the parallelisable part divides by p, and the overhead *grows* with p. So there is a sweet spot. Worked example: a job has 10 s sequential, 90 s parallelisable, and creating and coordinating p workers costs 0.5 s per worker.

```text
p = 1:  T = 10 + 90       = 100 s        S = 1
p = 4:  T = 10 + 22.5 + 2 = 34.5 s       S = 100 / 34.5 = 2.90
p = 16: T = 10 + 5.6 + 8  = 23.6 s       S = 4.23
p = 64: T = 10 + 1.4 + 32 = 43.4 s       S = 2.30   (overhead now hurts: slower than 16)
```

This is what the slides mean by "at some point the overhead is going to be too much" (p.14).

### Efficiency and super-linear speedup

A speedup of 6 sounds good, but not if you used 100 processors to get it. Efficiency puts speedup in context: it measures processor utilisation (p.23), the fraction of the processors' time that went into useful work.

```text
efficiency = sequential time / (parallel time x number of processors)
           = speedup / number of processors

0 <= efficiency <= 1   (normal range)
```

Why that shape: N processors could at best make the program N times faster, so dividing the achieved speedup by N gives "fraction of ideal". The two forms are the same thing, since speedup = sequential time / parallel time.

Example: S = 6 on 8 processors: E = 6 / 8 = 0.75. Each processor is doing useful work 75% of the time.

Normally E cannot exceed 1, because N processors shouldn't be more than N times faster. In rare cases efficiency is **greater than 1**. This is called **super-linear speedup**. It can happen because of caching effects or improved memory behaviour: split across 8 processors, each chunk of data may now fit in that core's cache, so each core runs faster than the single processor did on the whole data set. Example: S = 9 on 8 processors gives E = 9 / 8 = 1.125.

### Amdahl's law

**The question it answers.** You can only speed up the part of a program that can run in parallel. How much faster can the *whole* program get, then? Amdahl's law gives the **theoretical maximum improvement** in performance of a system when only part of it is improved (p.25).

**The picture.** A trip is 1 hour of walking to the station and 4 hours on the train. A train twice as fast saves 2 hours: 3 hours instead of 5. An infinitely fast train still leaves the 1-hour walk, so the trip can never be more than 5× faster. The walk is the serial part.

**What each quantity means.**

- **p** is the fraction of the original running time that can be parallelised, a number between 0 and 1. In the trip, p = 4/5 = 0.8.
- **1 − p** is the serial fraction (the walk). Extra processors do nothing for it.
- **f** is how many times faster the parallel part gets. With N processors and perfect sharing, f = N.
- **S** is the overall speedup of the whole program.

**Why the formula has this shape.** Call the original running time 1. After the change, the serial part still takes 1 − p. The parallel part took p and now takes p / f. The new total is (1 − p) + p/f, and speedup is old time divided by new time:

```text
Overall speedup  S(f) = 1 / ( (1 - p) + p / f )

p = portion of the system that can be parallelised (0..1)
f = speedup factor of that portion (can also be the number of processors, N)

Max speedup = lim (f -> infinity) S(f) = 1 / (1 - p)
```

The maximum: as f grows without limit, p/f shrinks to 0, and only the serial part is left in the denominator. So the ceiling is 1 / (1 − p), whatever hardware you buy. Trip check: p = 0.8, f = 2 gives 1 / (0.2 + 0.4) = 1.67 (5 h → 3 h); the ceiling is 1 / 0.2 = 5.

Worked example from the task brief: 45% parallel on 32 processors.

```text
S = 1 / (0.55 + 0.45/32) = 1 / (0.55 + 0.0140625) = 1 / 0.5640625 = 1.77
Max = 1 / 0.55 = 1.82
32 processors give only 1.77x; even infinitely many cap out at 1.82x.
```

Worked example, p = 0.8, with efficiency alongside. Watch the denominator: the 0.2 never shrinks, so it soon dominates:

```text
N     (1-p) + p/N        S       E = S/N
2     0.2 + 0.4  = 0.6   1.67    0.83
4     0.2 + 0.2  = 0.4   2.50    0.63
8     0.2 + 0.1  = 0.3   3.33    0.42
16    0.2 + 0.05 = 0.25  4.00    0.25
1024  0.2 + 0.0008       4.98    0.005
max   1 / 0.2            5
```

Doubling processors from 8 to 16 adds only 0.67x speedup while efficiency halves. These are **diminishing returns**: the serial 20% dominates.

The classic Amdahl graph (shown in L2, p.43) plots speedup against processor count for p = 50%, 75%, 90% and 95%. Each curve rises then flattens, at 2, 4, 10 and 20 respectively, which are exactly 1/(1 − p).

How to answer an Amdahl question:

1. Find p (the parallel fraction). If you are given the serial fraction s, p = 1 − s. If you are given code, derive it (method in L3, "Serial fraction from code").
2. Write the formula with numbers in it: `1 / ((1 − p) + p/N)`.
3. Compute the denominator first, then invert. Two decimal places.
4. Give the maximum `1 / (1 − p)` and comment on diminishing returns.

Amdahl applies to **strong scalability**: reduce execution time as resources increase while the problem size stays fixed (p.26). "Scalability" just means how performance changes as you add processors; "strong" means the same job, more workers.

Its **limitation** (p.26): it assumes the problem size stays fixed, so the parallelisable fraction does not change as processors are added. In practice the problem size often changes, especially in large-scale systems: people use more processors to solve bigger problems, not the same problem faster.

### Strong vs weak scaling

Amdahl's limitation suggests a second way to use more processors. **Strong scaling** keeps the job fixed and asks "how much faster?". **Weak scaling** grows the job with the machine and asks "can I do N times more in the same time?". A restaurant can add cooks to serve the same 50 diners faster (strong), or add cooks to serve 500 diners in the same evening (weak).

| Aspect (L2 slides, p.47) | Strong scaling | Weak scaling |
| --- | --- | --- |
| Problem size | fixed | grows with the number of processors |
| Objective | reduce execution time | keep execution time constant |
| Measured by | how time falls with more processors | how time stays constant as size and processors grow |
| Ideal | linear speedup | constant execution time |
| Practical problem | diminishing returns from overheads | growing communication and synchronisation overhead |
| When to use | fixed problem, want it faster | large datasets split over more processors |
| Law | Amdahl | Gustafson–Barsis |

Example. A 10 GB log file takes 100 s on 1 core. Strong scaling: process the same 10 GB on 10 cores; ideal is 10 s. Weak scaling: process 100 GB on 10 cores; ideal is still 100 s.

### Gustafson–Barsis's law

**The question it answers.** Amdahl asks "how much faster can I do *this* job?". Gustafson–Barsis asks "with N processors, how much *more* work can I do in the same time?". It addresses Amdahl's limitation: as processors increase, the problem size typically grows too (**weak scalability**). It assumes the parallel part grows in proportion to the number of processors (p.29), while the serial part (start-up, reading settings, writing the final result) stays the same size.

**What each quantity means.** The quantities are measured on the **parallel** run, not the serial one. That is the key difference from Amdahl.

- **p** is the fraction of the parallel run's time spent in parallel work.
- **1 − p** is the fraction spent in serial work.
- **N** is the number of processors.
- **S** is the speedup: how long one processor would need for the same (big) job, divided by how long N processors took.

**Why the formula has this shape.** Call the time on N processors 1: (1 − p) serial plus p parallel. Now ask how long one processor would take for the same job. The serial part still takes 1 − p. The parallel part kept N processors busy for p, so one processor would need N times as long: p × N. The serial time is (1 − p) + p × N, and dividing by the parallel time of 1 gives the speedup:

```text
S = (1 - p) + (p x N)

S = speedup
p = fraction of the program that is parallelisable
N = number of processors
```

Because the serial part doesn't grow while the parallel work does, the serial share of a bigger job keeps shrinking. That is why there is no ceiling here.

Example from the slide (p.30): p = 0.8, N = 4.

```text
S = (1 - 0.8) + (0.8 x 4) = 0.2 + 3.2 = 3.4
Amdahl for the same p and N: 1 / (0.2 + 0.2) = 2.5
```

The speedup of 3.4 is larger than Amdahl's prediction, because the serial share shrinks as the problem grows.

More worked values:

```text
p = 0.8:  N = 8  -> 0.2 + 6.4  = 6.6     (Amdahl 3.33)
          N = 16 -> 0.2 + 12.8 = 13.0    (Amdahl 4.00)
p = 0.9:  N = 8  -> 0.1 + 7.2  = 7.3     (Amdahl 4.71)
          N = 64 -> 0.1 + 57.6 = 57.7    (Amdahl 8.77)
```

Gustafson's speedup grows linearly with N with no ceiling, unlike Amdahl's. The two laws don't contradict each other; they answer different questions, and the side-by-side comparison makes that clear:

| | Amdahl | Gustafson–Barsis |
| --- | --- | --- |
| Assumes | fixed problem size | problem grows with N |
| Scaling | strong | weak |
| Formula | 1 / ((1 − p) + p/N) | (1 − p) + p × N |
| Limit as N → ∞ | 1 / (1 − p) | unbounded (linear in N) |
| View | pessimistic | optimistic |

### The Karp–Flatt metric

**The question it answers.** Amdahl and Gustafson *predict* speedup from a known p. In practice you often have the opposite: you ran the program, measured a disappointing speedup, and want to know why. Karp–Flatt works backwards from a **measured** speedup. It identifies how much of the performance bottleneck comes from non-parallelisable code and from overhead introduced by parallelisation. It gives a measure of the overhead or inefficiency in the parallel system (p.32).

**The picture.** A doctor reads your symptoms (the measured speedups) and infers the cause. Karp–Flatt asks: "if this program obeyed Amdahl perfectly, what serial fraction would produce the speedup I measured?" That number, e, lumps together the real serial code *and* every kind of overhead, because a measurement cannot tell them apart.

**What each quantity means.**

- **S** is the speedup you measured on N processors.
- **N** is the number of processors.
- **e** is the **experimentally determined serial fraction**: the serial fraction that would explain S. Small e means the program is behaving almost ideally.

**Why the formula has this shape.** Amdahl, written with serial fraction e, says 1/S = e + (1 − e)/N (the new time, as a share of the old). Solve that for e and you get the formula below. The top line, 1/S − 1/N, is how far the measured time is from the perfect time 1/N; the bottom line, 1 − 1/N, scales it so that e = 0 for perfect speedup (S = N) and e = 1 for no speedup at all (S = 1).

```text
e = (1/S - 1/N) / (1 - 1/N)

e = experimentally determined serial fraction (bottleneck from sequential code + overhead)
S = measured speedup
N = number of processors

e close to 0: very parallelisable, minimal overhead
e large:      significant sequential portions or overhead
```

Sanity check that it really is Amdahl run backwards: Amdahl with p = 0.9, N = 8 gives S = 4.706; Karp–Flatt on (4.706, 8) returns exactly 0.1 = 1 − p.

**The real power: compute e for several N and watch the trend.** A genuinely serial part of the code is a fixed share of the work, so it gives the same e at every N. Overhead (communication, synchronisation, creating threads) grows as you add processors, so it makes e climb. Examples 2 and 3 below show both cases.

**Example 1 (p.33).** Observed speedup 5 on 8 processors.

```text
e = (1/5 - 1/8) / (1 - 1/8) = (0.2 - 0.125) / 0.875 = 0.075 / 0.875 = 0.086
```

About 8.6% of the bottleneck (compared with ideal scaling) comes from sequential parts or parallel overhead.

**Example 2 (p.34).** Why only 4.71 on 8 processors?

| p | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S(p) | 1.82 | 2.50 | 3.08 | 3.57 | 4.00 | 4.38 | 4.71 |
| e | 0.1 | 0.1 | 0.1 | 0.1 | 0.1 | 0.1 | 0.1 |

e stays constant as p increases. So the main reason for poor speedup is the 10% of the computation that is **inherently sequential**. Parallel overhead is not the reason.

Working one column: p = 2: (1/1.82 − 0.5) / 0.5 = (0.5495 − 0.5) / 0.5 = 0.099 ≈ 0.1.

**Example 3 (p.35).** Same final speedup, 4.71 on 8, but a different story.

| p | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S(p) | 1.87 | 2.61 | 3.23 | 3.73 | 4.14 | 4.46 | 4.71 |
| e | 0.07 | 0.075 | 0.08 | 0.085 | 0.09 | 0.095 | 0.1 |

e **increases steadily** with p. So **parallel overhead** also contributes to the poor speedup: overhead grows as you add processors (more communication, synchronisation, process creation).

Working one column: p = 2: (1/1.87 − 0.5) / 0.5 = (0.5348 − 0.5) / 0.5 = 0.0695 ≈ 0.07.

The whole diagnosis as a flowchart:

```mermaid
flowchart TD
  M["Measure S for several N"] --> K["Compute Karp-Flatt e for each N"]
  K --> F["e roughly constant"]
  K --> R["e rising with N"]
  F --> F1["Cause: inherently sequential code. Fix: parallelise more of the code"]
  R --> R1["Cause: parallel overhead grows with N. Fix: cut communication, sync, task creation"]
```

### Summary of formulas

Every formula from this lecture on one table, for last-minute revision. T_seq and T_par are the serial and parallel run times; N is the number of processors.

| Formula | Meaning | Worked example |
| --- | --- | --- |
| S = T_seq / T_par | speedup | 120 s / 20 s = 6 |
| E = S / N | efficiency | 6 / 8 = 0.75 |
| W = N × T_par | work | 8 × 20 = 160 processor-seconds |
| S = 1 / ((1 − p) + p/N) | Amdahl, fixed size | p = 0.45, N = 32: 1.77 |
| S_max = 1 / (1 − p) | Amdahl ceiling | p = 0.45: 1.82 |
| S = (1 − p) + p × N | Gustafson–Barsis, growing size | p = 0.8, N = 4: 3.4 |
| e = (1/S − 1/N) / (1 − 1/N) | Karp–Flatt serial fraction | S = 5, N = 8: 0.086 |
| O(n/p + log p) | parallel array sum | n = 10⁶, p = 4: 250,002 steps |

Watch the letter p: in Amdahl and Gustafson it is the parallel **fraction**; in the work and efficiency slides it is the number of **processors**. Say which you mean in an exam answer.

### Check yourself

**Q1.** A program is 90% parallelisable. Using Amdahl's law, find the speedup and efficiency on 8 and 16 processors, and the maximum possible speedup. Comment on the result.

**Answer.** S(8) = 1 / (0.1 + 0.9/8) = 1 / (0.1 + 0.1125) = 1 / 0.2125 = 4.71, so E = 4.71 / 8 = 0.59. S(16) = 1 / (0.1 + 0.05625) = 1 / 0.15625 = 6.4, so E = 6.4 / 16 = 0.40. Maximum = 1 / (1 − 0.9) = 10. Doubling from 8 to 16 processors adds only 1.69x and efficiency falls from 59% to 40%: diminishing returns, because the fixed 10% serial part dominates as the parallel part shrinks.

**Q2.** For the same program (p = 0.9, N = 8), what does Gustafson–Barsis predict? Why is it different from Amdahl?

**Answer.** S = (1 − 0.9) + 0.9 × 8 = 0.1 + 7.2 = 7.3, against Amdahl's 4.71. Amdahl assumes a fixed problem size (strong scaling): adding processors only shrinks the parallel part, so the serial share grows and caps speedup at 10. Gustafson assumes the problem grows with the number of processors (weak scaling): the parallel part grows in proportion to N, so the serial share shrinks and speedup grows linearly. Amdahl's limitation is that real large-scale systems usually solve bigger problems with more processors.

**Q3.** Measured speedups are S(2) = 1.9, S(4) = 3.4, S(8) = 5.5. Compute the Karp–Flatt metric for each and say what limits performance.

**Answer.** N = 2: (1/1.9 − 1/2) / (1 − 1/2) = (0.5263 − 0.5) / 0.5 = 0.053. N = 4: (0.2941 − 0.25) / 0.75 = 0.059. N = 8: (0.1818 − 0.125) / 0.875 = 0.065. e rises with N, so the limit is not only a fixed sequential part: parallel overhead grows as processors are added. If e had stayed constant, the cause would be inherently sequential code.

## L7 · Multi-core architectures
[Slides](pdf/cc/lecture-7-w08-multi-core-architectures.pdf) · 36 slides

The earlier lectures treated "processors" as interchangeable boxes. Real hardware is not like that: cores can be identical or different, and memory can be shared by all of them or split between them. These choices decide which algorithms fit and which faults you have to guard against. This lecture covers, in order, the main ways to arrange cores on a chip, the three ways to arrange memory, and the three programming styles (thread, task, data parallelism) with their Java tools.

### Core architectures

A **core** is one independent processing unit that can run its own stream of instructions. Multi-core puts several of them, with private and shared cache and an **interconnect** (the wiring that lets them talk), on one chip. Why not just one faster core? Because more cores at a moderate clock do more work per watt than one faster core (p.5–7): pushing one core's speed up costs disproportionately more power and heat. The designs differ in whether the cores are alike and who is in charge:

| (p.9–12) | SMP (Symmetric MultiProcessing) | AMP (Asymmetric MultiProcessing) | Heterogeneous | ARM big.LITTLE (ARM: Advanced RISC Machines) |
| --- | --- | --- | --- | --- |
| Cores | identical | may differ; roles differ (master–slave) | different kinds: CPU (Central Processing Unit), GPU (Graphics Processing Unit), FPGA (Field-Programmable Gate Array) | big (A73, fast) and LITTLE (A53, efficient) |
| Who schedules | any core, one OS | master core | runtime or programmer per device | switches cores by load |
| Memory | shared | not necessarily shared | often separate per device | cache-coherent interconnect |
| Programming | easy (standard threads) | harder (match task to core) | hardest (CUDA: Compute Unified Device Architecture; OpenCL: Open Computing Language) | OS scheduler handles it |
| Example | Intel/AMD desktop CPU | embedded controller | CPU + GPU workstation | phone: LITTLE for music, big for games |

SMP stands for symmetric multiprocessing (all cores equal), AMP for asymmetric (cores have different roles). Takeaway: the more the cores differ, the better the power and performance can be tuned, and the harder the programming.

### Memory architectures

Cores need data, and where that data lives changes how they share it. Either all cores see one memory (like a shared office whiteboard), or each has its own and they send each other messages (like colleagues in different buildings emailing), or a mix.

| | Shared | Distributed | Hybrid |
| --- | --- | --- | --- |
| Memory | one physical memory | private per core/node | shared in node, distributed across |
| Communication | implicit, through memory | explicit messages (MPI) | both; CPU↔GPU copies (CUDA/OpenCL) |
| Advantage | easy, no message passing | scalable, no contention | scalable and fast within nodes |
| Challenge | cache coherence, contention, bandwidth limits scaling | explicit comms, partitioning, fault tolerance, complexity | two programming models, data movement |
| Example | multi-core CPU | cluster | cluster of multi-core nodes; CPU + GPU |

Two terms from the table. **MPI** (Message Passing Interface) is the standard library for sending messages between nodes. **Cache coherence** is keeping every core's cached copy of a value up to date: if core 0 writes x = 5 into its cache, core 1 must not keep reading its old cached x = 3. **Contention** is cores queuing for the same memory.

Impact on algorithms (p.15, 17, 19):

- **Shared memory** needs locks, semaphores or atomics around shared data (the L4 tools), and bandwidth and contention limit scaling.
- **Distributed memory** needs explicit MPI messages, data partitioned to maximise local work (Foster's agglomeration), and handling of node failures.
- **Hybrid** uses task parallelism between CPU and GPU and data parallelism inside the GPU, so explicit copies can bottleneck.

### Thread, task and data parallelism

On top of the hardware sit three programming styles. They differ in what you divide: threads that share memory, separate tasks, or the data itself. L2 introduced data vs task parallelism; thread parallelism is the lower-level style underneath both. A **thread** is an independent path of execution inside one program, sharing that program's memory.

| Paradigm (p.35) | Focus | Example use cases | Key challenges | Tooling |
| --- | --- | --- | --- | --- |
| Thread | multiple threads sharing memory | concurrent access to shared resources, I/O-bound programs | race conditions, deadlocks, synchronisation | Java Threads, OpenMP |
| Task | dividing tasks across processors | independent tasks, pipelined processing, heterogeneous workloads | task scheduling, load balancing, dependencies | ExecutorService (Java), MPI |
| Data | dividing data across processors | large-scale data processing, simulations, machine learning | data partitioning, communication overhead | Java Streams |

Grain size: thread = fine-grained; task = coarse-grained; data = homogeneous and massive.

The Java tools in code. An `ExecutorService` is a ready-made pool of threads you hand tasks to; `submit` returns a `Future`, a placeholder for a result that will arrive later. A parallel stream splits a collection across cores for you.

```java
ExecutorService executor = Executors.newFixedThreadPool(3);     // task parallelism (p.28)
Future<Integer> f = executor.submit(() -> 6 * 7);                // Callable returns a value
System.out.println(f.get());                                     // 42; also isDone(), cancel()
executor.shutdown();                                             // no new tasks; running ones finish

int sum = numbers.parallelStream().mapToInt(Integer::intValue).sum();   // data parallelism (p.33)
```

Thread parallelism (p.24): `new MyThread().start()` creates a thread that runs `run()`; calling `run()` directly stays on the main thread. Output from two threads interleaves unpredictably.

### Check yourself

**Q1.** Compare SMP, AMP and heterogeneous architectures, with one example of each.

**Answer.** SMP: identical cores sharing one memory and running one OS; any core runs any task; easy to program with standard threads; for example an Intel or AMD desktop CPU. AMP: cores may differ or play different roles; a master core manages the system and schedules work, slave cores run dedicated tasks; harder to program because each task must go to the right core; the cores can still be the same type with different functions. Heterogeneous: mixes CPUs with GPUs or FPGAs to optimise the power–performance ratio; CPU does control-heavy work, GPU does data-heavy work; needs specific programming models such as CUDA; for example a CPU + GPU gaming or scientific machine. ARM big.LITTLE is a related design: big and LITTLE cores with dynamic switching based on load.

**Q2.** Give the main advantage and two challenges of shared and of distributed memory, and say how each affects algorithm design.

**Answer.** Shared memory: every core accesses the same physical memory, so sharing is simple and no message passing is needed. Challenges: cache coherence (one core's writes must become visible to others) and contention for memory, so bandwidth limits scalability as cores grow. Algorithms must synchronise access to shared data with locks, semaphores or atomics. Distributed memory: each node has private memory, so it scales to many machines and avoids contention. Challenges: explicit communication (MPI) and higher programming complexity. Algorithms must partition data to minimise communication and maximise local computation, and must handle node failures.

**Q3.** Classify each as thread, task or data parallelism and name a Java tool: (a) a web server handling many requests that update a shared cache; (b) resizing 1 million images with the same filter; (c) a pipeline that downloads, parses and indexes documents in separate stages.

**Answer.** (a) Thread parallelism: many fine-grained threads sharing memory; `Thread` or a thread pool, with locks around the cache. (b) Data parallelism: the same operation on different pieces of data; `parallelStream()`. (c) Task parallelism: different functions, coarse-grained, possibly uneven workloads; `ExecutorService` with `submit` and `Future`.

## L8 · Data parallel 1: SIMD and MIMD
[Slides](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf) · 38 slides

Data parallelism (L2) means doing the same operation on lots of data. This lecture looks at how hardware does that directly. The first approach, **SIMD**, makes one instruction process several numbers at once inside a single core. The second, **MIMD**, uses many cores each running its own instructions. In order: what SIMD is, Flynn's taxonomy (the standard way to classify these machines), how to count SIMD "lanes", SIMD in Java, its strengths and limits, then MIMD and a comparison of the two.

### SIMD: single instruction, multiple data

A normal instruction adds one pair of numbers. A SIMD instruction adds, say, four pairs in the same time, using a wide register that holds four numbers side by side. Like a stamp that prints four labels per press instead of one. SIMD (p.7) is a type of data parallelism where **one instruction operates on several data elements at the same time**. It is designed for highly repetitive work on large data sets. Example: adding two arrays, where the same addition is done on all corresponding elements at once.

```text
Vector A: [a0][a1][a2][a3]
Vector B: [b0][b1][b2][b3]
            |   |   |   |
          Op1 Op1 Op1 Op1        one instruction, four lanes
            |   |   |   |
Vector C: [c0][c1][c2][c3]
```

Inside the machine, one control unit (the part that decodes instructions) broadcasts the instruction to many processing elements (PEs), each with its own data; an alignment network routes memory modules to PEs (p.11–12). Hardware: ARM NEON (128-bit, 16 registers) and Intel AVX (AVX-512 has 512-bit registers). Example: adding two arrays of 8 numbers. SISD (an ordinary one-at-a-time processor, defined in the next section) needs 8 add instructions. A SIMD unit with 4 lanes needs 2.

### Flynn's taxonomy

SIMD is one of four classes in a standard classification. Flynn's taxonomy (p.10) classifies computers by asking two yes/no questions: does the machine handle one instruction stream or many, and one data stream or many? The two streams:

- **Instruction stream**: the flow of instructions from memory (the path to instruction memory).
- **Data stream**: the flow of data from memory (the path to data memory).

Each can be single or multiple, giving four classes:

| | Single data | Multiple data |
| --- | --- | --- |
| **Single instruction** | **SISD**: uniprocessors | **SIMD**: vector processors, parallel processing |
| **Multiple instruction** | **MISD**: may be pipelined computers | **MIMD**: multi-computers, multi-processors |

MISD is rare in practice; the slide notes it "may be" pipelined computers (several stages each applying a different instruction to the same data stream).

### Lanes and the worked multiply

A **lane** is one slot in a SIMD register: one number's worth of space. How many lanes you get decides the best-case speedup, and it is just how many numbers of a given size fit in the register:

```text
lanes = register width / element width

128 / 32 = 4 lanes    (4 ints or floats)
256 / 32 = 8 lanes    (8 floats, Java SPECIES_256)
512 / 16 = 32 lanes   (32 shorts)
128 / 8  = 16 lanes   (16 bytes)
```

Speedup on the loop body is up to the lane count: 1,000 float additions with 8 lanes take 1000 / 8 = 125 vector instructions instead of 1,000.

The slides work one multiply through by hand (p.16). Multiply A = [5, 9, 2, 8, 3, 7, 2, 1] by B = [3, 3, 3, 3, 4, 4, 4, 4] element-wise, with 8-bit numbers packed into 32-bit registers (32 bits = 4 × 8 bits, so 4 lanes).

```text
R1 (vector A, first 4):  [ 5 | 9 | 2 | 8 ]
R2 (vector B, first 4):  [ 3 | 3 | 3 | 3 ]
                           x   x   x   x       one multiply instruction
R3 (vector C):           [15 |27 | 6 |24 ]

Second half:  [3 | 7 | 2 | 1] x [4 | 4 | 4 | 4] = [12 | 28 | 8 | 4]

Operation count per 4 elements: 1 load, 1 multiply, 1 save
Scalar would need: 4 loads, 4 multiplies, 4 saves
```

### Programming SIMD in Java: the Vector API

Java normally hides the hardware, but since JDK 16 an experimental ("incubator") Vector API lets you write SIMD code directly (p.17–19). It has `FloatVector`, `IntVector` and `VectorSpecies<T>`, which sets the width. The pattern is always the same: a main loop that handles a full register's worth of elements per step, then a plain **tail** loop for the few left over.

```java
static final VectorSpecies<Float> SPECIES = FloatVector.SPECIES_256;   // 8 floats
static void simdAdd(float[] a, float[] b, float[] result) {
    int i = 0;
    for (; i < SPECIES.loopBound(a.length); i += SPECIES.length()) {
        FloatVector va = FloatVector.fromArray(SPECIES, a, i);
        FloatVector vb = FloatVector.fromArray(SPECIES, b, i);
        va.add(vb).intoArray(result, i);                               // 8 adds, one instruction
    }
    for (; i < a.length; i++) result[i] = a[i] + b[i];                 // scalar tail
}
```

**`loopBound`** (p.19) tells the main loop where to stop. It is the largest multiple of the lane count that is ≤ the array length, so the main loop never reads past the end of the array:

```text
loopBound(len) = len - floorMod(len, vlen)

len = 1010, vlen = 8:  1010 - floorMod(1010, 8) = 1010 - 2 = 1008
  -> main loop handles indices 0..1007 in 1008 / 8 = 126 vector iterations
  -> tail loop handles indices 1008 and 1009 (2 scalar iterations)

len = 1024 (the slide program): 1024 - floorMod(1024, 8) = 1024 - 0 = 1024
  -> 128 vector iterations, empty tail

len = 1000, 512-bit species of floats (vlen 16): 1000 - (1000 mod 16) = 1000 - 8 = 992
  -> 62 vector iterations + 8 scalar
```

### SIMD advantages and challenges

SIMD gives big gains, but only when every element gets exactly the same treatment. The advantages all come from doing one instruction's overhead for many numbers; the challenges all come from data that doesn't line up neatly.

Advantages (p.21):

- **Increased throughput**: many operations at once; big gains for vector operations, matrix computations, signal processing.
- **Reduced instruction overhead**: one instruction handles many data points, so less fetching, decoding and issuing of instructions.
- **Power efficiency**: one control unit drives many operations, so power per operation is often lower than scalar execution.

Challenges (p.22–23):

- **Uniformity of operations**: SIMD works best when every element gets the same operation. If operations differ (some multiply, some divide), SIMD may not apply.
- **Branching issues**: if elements need different control flow (some add, others subtract), SIMD loses efficiency handling the branches. Typically both paths are computed and a mask picks the result per lane, so lanes do wasted work.
- **Data alignment**: SIMD instructions often need data aligned in memory, at addresses that are multiples of the register size (for example 16-byte or 32-byte boundaries). A 256-bit register is 32 bytes, so a float array should start at an address divisible by 32.
- **Limited applicability**: not suited to irregular memory access patterns, or to work that cannot be broken into identical operations on different data.
- **Dependency on hardware and instruction set**: processors support different SIMD sets (AVX, NEON), so code optimised for one may not port to another without big changes. **Code maintenance**: developers must keep compatibility across SIMD extensions.

Example of a branch problem: `c[i] = (a[i] > 0) ? a[i] * 2 : a[i] - 1`. A SIMD version computes both `a*2` and `a-1` for all lanes and blends them using the comparison mask: two operations' worth of work for one result.

### MIMD: multiple instruction, multiple data

SIMD is a rowing crew: everyone makes the same stroke together. MIMD is a team of builders: each does a different job on a different part of the house. MIMD (p.25) is an architecture where **different processing units execute different instructions on different data at the same time**. Unlike SIMD, where every unit runs the same instruction, MIMD allows **independent operations**. It is the **most general** form of parallelism and is found in multicore processors, distributed systems and clusters. Each processor has its own control unit, so it supports both task-level and data-level parallelism (p.27). Java threads are MIMD: each thread has its own program counter (p.34). (The **program counter** is the register holding "which instruction am I on"; having one each is what lets threads follow different code.) The diagram shows the structural difference: one control unit for all in SIMD, one per processing element in MIMD.

```mermaid
flowchart LR
  subgraph SIMD
    CU["One control unit"] --> P1["PE 1"]
    CU --> P2["PE 2"]
    CU --> P3["PE 3"]
  end
  subgraph MIMD
    C1["CU 1"] --> Q1["PE 1"]
    C2["CU 2"] --> Q2["PE 2"]
    C3["CU 3"] --> Q3["PE 3"]
  end
```

Types (p.29–30): **shared memory MIMD** (cores share memory and sync with locks or semaphores; Intel i7, AMD Ryzen) and **distributed memory MIMD** (private memory per node, network messages; HPC clusters). Advantages: flexibility, scalability, task and data parallelism. Challenges: synchronisation overhead (memory and I/O contention in shared memory), programming complexity, load balancing (especially across distributed nodes) (p.35–36).

### MIMD vs SIMD: key differences

The two in one table. Nearly every row follows from one fact: SIMD has a single control unit, MIMD has one per processor.

| | SIMD | MIMD |
| --- | --- | --- |
| Instruction handling (p.37) | all processors run the same instruction on different data | each processor can run different instructions on different data |
| Control units | one, broadcasting | one per processor |
| Flexibility | best for the same operation on large data (matrix multiplication) | complex, diverse tasks (a web server handling independent requests) |
| Hardware | vector processors, GPUs, CPU extensions (AVX, NEON) | multicore CPUs, clusters, cloud platforms |
| Branching | costly | cheap: each processor follows its own path |
| Main problems | branching, alignment, applicability, hardware lock-in | synchronisation overhead, complexity, load balancing |

A modern machine uses both: each core of a multicore CPU (MIMD) has its own SIMD units (AVX or NEON).

### Check yourself

**Q1.** Draw Flynn's taxonomy and place SIMD, MIMD and a uniprocessor in it. Define instruction stream and data stream.

**Answer.** A 2 × 2 grid with instruction stream (single, multiple) on one axis and data stream (single, multiple) on the other. SISD: uniprocessors. SIMD: vector processors, parallel processing. MISD: may be pipelined computers. MIMD: multi-computers and multi-processors. The instruction stream is the flow of instructions from memory (path to instruction memory); the data stream is the flow of data from memory (path to data memory).

**Q2.** (a) How many 32-bit integers fit in a 128-bit register? (b) A 256-bit `FloatVector` species processes a 1,010-element array: what is `loopBound`, how many vector iterations, and how many scalar ones? (c) A 512-bit register processes 10,000 16-bit values: how many full vector operations, and how many elements are left?

**Answer.** (a) 128 / 32 = 4 lanes. (b) vlen = 256 / 32 = 8. loopBound = 1010 − floorMod(1010, 8) = 1010 − 2 = 1008. That is 1008 / 8 = 126 vector iterations, then 2 scalar iterations in the tail loop. (c) 512 / 16 = 32 lanes. 10,000 / 32 = 312 full operations covering 9,984 elements; 16 remain, handled by a scalar tail or a masked operation with 16 idle lanes.

**Q3.** Explain the SIMD and MIMD architectures, and give one application where each is the better choice.

**Answer.** SIMD has a single control unit that broadcasts one instruction to many processing elements, each working on its own data, connected to memory modules through an alignment network. MIMD gives every processor its own control unit, so each runs its own instruction stream on its own data, with shared memory (multicore CPU) or distributed memory (cluster). SIMD suits uniform data work such as applying a brightness filter to every pixel of an image. MIMD suits diverse independent work such as a web server where each core handles a different user request.

## L9 · Data parallel 2: vectors and GPUs
[Slides](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf) · 43 slides

L8 showed SIMD inside one CPU core. This lecture scales the same idea up. It first frames SIMD as **vector processing** and lists its benefits and pitfalls, then moves to the **GPU**, a chip with thousands of simple cores built for data-parallel work. GPUs use a variant called **SIMT**, programmed with NVIDIA's **CUDA**. In order: vector vs scalar, challenges, CPU vs GPU, SIMT, how a CUDA thread finds its data (the index formula), thread divergence, and a complete CUDA kernel.

### Vector vs scalar processing

A **scalar** is a single value; a **vector** here is an array of values. Scalar processing handles one value per instruction; vector processing handles a whole array slice per instruction. **Vector processing** performs operations on whole vectors (arrays of data) rather than on single scalar values (p.7). The processor runs the same operation on many data points at once. It is very efficient for large data sets and repetitive operations.

```text
SCALAR (1 operation)          VECTOR (N operations)
  r1   r2                       v1[0..N-1]   v2[0..N-1]
    \  /                              \        /
     +                                 + + + + +      N lanes
     |                                     |
    r3                              v3[0..N-1]
add r3, r1, r2                  add.vv v3, v1, v2
```

Why vector processing wins (p.9–13):

1. **Throughput**: 256-bit register / 32-bit numbers = 8 lanes, so 1,000 elements take 125 operations (8×); 512-bit with 16 lanes takes 63 (about 15.9×).
2. **Less instruction overhead**: one fetch and decode per vector, 125 instead of 1,000.
3. **Parallelism on one core**: 4 scalar cores do 4 adds at once; 4 cores with 8 lanes each do 32.
4. **Bulk memory access**: whole chunks load at once, which is cache-friendly.
5. **Scales with vector length**: performance rises with lane count; scalar stays flat.

### Challenges of vector processing

Vector processing only pays off when data is regular: same operation, no element depending on another, laid out neatly in memory. The challenges (p.19–20) are the ways real code fails those conditions:

| Area | Challenge | Explanation |
| --- | --- | --- |
| Data dependency | limited applicability | not every task can be vectorised, especially with data dependencies or irregular operations. `a[i] = a[i-1] + b[i]` needs the previous result, so lanes cannot run together. |
| | non-uniform memory access | vector processors struggle with sparse or scattered data (for example `x[index[i]]`), which reduces efficiency |
| Software | manual vectorisation | needs low-level knowledge, is time-consuming and error-prone |
| | limited compiler support | automatic vectorisation is often incomplete or inefficient for complex control flow |
| | debugging difficulty | errors in vectorised code are harder to isolate and need specialised tools |
| Memory | memory alignment | misaligned access degrades performance |
| | bandwidth constraints | vector units need high memory bandwidth, which can become the bottleneck |
| Hardware | increased complexity | vector hardware is more complex, increasing power use and cost |
| | idle lanes | if the number of elements is not a multiple of the lane count, some lanes sit idle |

Idle lanes, worked. The waste is only noticeable when the array is small compared with the lane count:

```text
1,000 elements, 8 lanes:   1000 / 8 = 125 exactly        -> no idle lanes
1,003 elements, 8 lanes:   125 full ops + 1 op with 3 used -> 5 idle lanes
   utilisation = 1003 / (126 x 8) = 1003 / 1008 = 99.5%
10 elements, 8 lanes:      1 full op + 1 op with 2 used   -> 6 idle lanes
   utilisation = 10 / 16 = 62.5%
```

```text
lanes:  [x][x][x][x][x][x][x][x]
tail:   [x][x][x][ ][ ][ ][ ][ ]   <- idle lanes
```

### CPU vs GPU

GPUs were built to colour millions of pixels, each independently, which is pure data parallelism. **GPGPU** (general-purpose computing on GPUs) reuses that hardware for other data-parallel work. It uses a GPU's many ALUs (arithmetic logic units, the parts that do the actual maths) for general data-parallel work; the CPU keeps control flow and serial parts (p.22–25). For scale: the Volta GV100 has 84 Streaming Multiprocessors (SMs), each with CUDA cores and Tensor Cores (p.27–30).

| CPU (p.24) | GPU |
| --- | --- |
| **Few powerful cores** (for example 4–16 in consumer CPUs) | **Many simple cores** (thousands) |
| Cores built for high-performance single-threaded execution | Cores built to handle many operations in parallel |
| Excels at complex, sequential tasks with lots of branching (control flow) | Ideal for massive parallelism: each core runs a small, lightweight task |
| Optimised for **latency**: good for tasks needing rapid context switching, such as web servers | Optimised for **throughput**: good for work spread across many data elements, such as matrix operations |

Latency = how quickly one task finishes. Throughput = how many tasks finish per second. A CPU is a sports car; a GPU is a bus.

So the two work as a team. The CPU (the **host**) runs the program and hands the heavy data-parallel part to the GPU (the **device**):

```mermaid
sequenceDiagram
  participant CPU as CPU host
  participant GPU as GPU device
  CPU->>CPU: control flow, set-up, serial parts
  CPU->>GPU: copy input arrays to GPU memory
  CPU->>GPU: launch kernel (thousands of threads)
  GPU->>GPU: each thread processes one element
  GPU->>CPU: copy results back
  CPU->>CPU: continue serial work
```

### SIMT: single instruction, multiple threads

SIMD makes the programmer think in vectors. GPUs let you write ordinary code for *one* element and run it as thousands of threads, while the hardware still groups those threads to execute one instruction together. That model is SIMT, introduced by **NVIDIA in their Tesla GPUs** (p.26).

- **Like SIMD**: one instruction is applied across many threads (data elements).
- **Unlike SIMD**: SIMD performs one operation on a fixed number of elements (vector lanes). SIMT gives **each thread its own instruction flow**, so threads can branch differently. This leads to **thread divergence**.

| | SIMD | SIMT |
| --- | --- | --- |
| Unit of work | a lane in a vector register | a thread with its own registers and program counter |
| Width | fixed by register (4, 8, 16 lanes) | groups of threads (warps) scheduled together |
| Branching | programmer or compiler must mask | allowed per thread; costs divergence |
| Programmer sees | vector operations | ordinary scalar code per thread |
| Example | AVX, NEON | NVIDIA GPUs (CUDA) |

### CUDA thread model and index calculation

**CUDA** is NVIDIA's platform for programming its GPUs, an extension of C/C++. When you launch thousands of identical threads, each must work out *which* element it is responsible for. CUDA organises threads in a hierarchy, and each level maps onto a piece of hardware:

```text
software               hardware
CUDA thread       ->   CUDA core
CUDA thread block ->   CUDA Streaming Multiprocessor (SM)
CUDA kernel grid  ->   CUDA-capable GPU
```

- A **kernel** is the function that runs on the GPU.
- Launching a kernel creates a **grid** of **blocks**; each block is a group of **threads**. Blocks and threads can be 1D, 2D or 3D.
- Each thread knows its position through built-in variables: `threadIdx` (position in its block), `blockIdx` (block's position in the grid), `blockDim` (threads per block in each dimension) and `gridDim` (blocks in the grid).

To find which matrix element a thread handles (p.33–34): i is the **column**, j is the **row**. The idea is like a seat number in a stadium: skip all the blocks before yours (block size × block number), then add your seat within the block. Do that once across and once down. Then turn (column, row) into a single position in memory, where the matrix is stored row after row (**row-major**), so each full row before yours adds N.

```text
i = (blockDim.x * blockIdx.x) + threadIdx.x      column
j = (blockDim.y * blockIdx.y) + threadIdx.y      row
global index = i + j * N                         N = total number of columns (row-major)
```

Slide example: thread (0,0) of block (1,1) in a 9 × 9 matrix with 3 × 3 blocks.

```text
i = (3 * 1) + 0 = 3
j = (3 * 1) + 0 = 3
global = 3 + 3 * 9 = 30
```

More worked examples:

```text
Same 9x9, thread (2,1) of block (2,0):
  i = 3*2 + 2 = 8, j = 3*0 + 1 = 1, global = 8 + 1*9 = 17      (matches the grid)

16x16 matrix, 4x4 blocks, thread (2,1) of block (2,3):
  i = 4*2 + 2 = 10, j = 4*3 + 1 = 13, global = 10 + 13*16 = 218
```

### Thread divergence

This is the price of SIMT. Picture a tour group that must stay together: if half want the museum and half the park, the guide takes everyone to the museum first (park people wait), then to the park (museum people wait). GPU threads are scheduled in groups (**warps**) that execute the same instruction together. When threads in a group take different branches, the group **diverges**: the two paths run one after the other, with the threads not on the current path idle (p.35).

```c
if (threadIdx.x < 4) {
    A;
    B;
} else {
    X;
    Y;
}
Z;
```

```text
Pascal and earlier (one program counter per warp):
time ->  [all] | diverge | A;B (threads 0-3, others idle) | X;Y (threads 4+, others idle) | reconverge | Z (all)

Volta (independent thread scheduling, per-thread program counter):
time ->  [all] | diverge | A | X | B | Y | Z | ... Z  (paths interleaved, no forced reconvergence before Z)
```

Either way, a divergent warp does not use all its cores at once. If half the threads take each branch, the branch region takes roughly the time of both paths added together, so it runs at about half throughput. This is why GPUs are poor at branch-heavy code and why CPUs keep control-flow work.

### CUDA kernel, launch and OpenCL

Everything so far, in one small program: add two arrays on the GPU, one thread per element. A **kernel** is the function each GPU thread runs; the CPU launches it with a chosen number of blocks and threads.

```c
__global__ void vectorAdd(const float *A, const float *B, float *C, int N) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < N) {
        C[i] = A[i] + B[i];
    }
}

int main() {
    // define the arrays
    // allocate memory to host and device

    // Launch kernel on the GPU
    int threadsPerBlock = 256;
    int blocksPerGrid = (N + threadsPerBlock - 1) / threadsPerBlock;
    vectorAdd<<<blocksPerGrid, threadsPerBlock>>>(d_A, d_B, d_C, N);
}
```

- `__global__` defines a **kernel function**: it runs on the GPU but must be **called from the CPU**.
- **Each GPU thread handles one element** of the arrays. `i` is the 1D version of the index formula.
- `<<<blocksPerGrid, threadsPerBlock>>>` is the launch configuration.
- `blocksPerGrid = (N + threadsPerBlock − 1) / threadsPerBlock` is ceiling division, so there are enough threads to cover N.
- `if (i < N)` stops the extra threads in the last block from writing past the end of the arrays.

```text
N = 1,000, threadsPerBlock = 256:
  blocksPerGrid = (1000 + 255) / 256 = 1255 / 256 = 4   (integer division)
  threads launched = 4 x 256 = 1,024
  threads that pass i < N: 1,000; idle: 24

N = 1,000,000, threadsPerBlock = 256:
  blocksPerGrid = (1,000,000 + 255) / 256 = 3,907
  threads = 3,907 x 256 = 1,000,192  -> 192 idle
```

CUDA only runs on NVIDIA hardware. OpenCL is the open alternative:

| | CUDA | OpenCL |
| --- | --- | --- |
| Vendor | NVIDIA only | any (NVIDIA, AMD, Intel, ...) |
| Targets | NVIDIA GPUs | CPUs, GPUs, other processors |
| Language | C/C++ with extensions | C-based kernel language plus host API |

GPGPU challenges (p.40–41): programming complexity (memory management, divergence), weak at task-parallel or control-heavy work, CPU↔GPU copies as a memory bottleneck, high power use.

### Check yourself

**Q1.** A 16 × 16 matrix is processed with 4 × 4 thread blocks. Which element does thread (2,1) of block (2,3) handle? How many blocks are in the grid?

**Answer.** i = blockDim.x × blockIdx.x + threadIdx.x = 4 × 2 + 2 = 10 (column). j = blockDim.y × blockIdx.y + threadIdx.y = 4 × 3 + 1 = 13 (row). Global index = i + j × N = 10 + 13 × 16 = 218. The grid is 16/4 × 16/4 = 4 × 4 = 16 blocks of 16 threads, 256 threads in total, one per element.

**Q2.** Compare CPU and GPU architecture and explain why GPUs are poor at branch-heavy code.

**Answer.** A CPU has few powerful cores (4–16) with large control logic and cache, built for fast single-thread execution, complex branching and low latency (for example web servers). A GPU has thousands of simple cores (many ALUs, little control), built for throughput on data-parallel work like matrix operations. GPUs use SIMT: threads in a group execute the same instruction. When threads branch differently they diverge, and the paths run one after another while the other threads idle (Pascal reconverges after both; Volta interleaves the paths). Half the threads on each side roughly halves throughput, so control-heavy code belongs on the CPU.

**Q3.** In the CUDA `vectorAdd` example with N = 1,000 and 256 threads per block, how many blocks are launched, why is `if (i < N)` needed, and what does `__global__` mean?

**Answer.** blocksPerGrid = (1000 + 255) / 256 = 4 (integer division), so 1,024 threads. The last 24 threads have i ≥ 1,000 and would read and write past the arrays, so `if (i < N)` makes them do nothing. `__global__` marks a kernel: a function that runs on the GPU but is called (launched) from the CPU with the `<<<blocks, threads>>>` syntax.

## L10 · Shared-memory techniques
[Slides](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf) · 39 slides

The last lecture returns to the commonest setup: many threads sharing one memory. Sharing is fast because nothing has to be copied, but it brings back the race conditions from L4. This lecture covers, in order, what threads share and what they keep private, the shared-variable race and how locks fix it, **Distributed Shared Memory** (making separate machines look like one shared memory), and **OpenMP**, a C/C++ tool that adds threads to a program with one-line directives.

### Threads vs processes

**Shared memory** is one memory space many threads or processes read and write (p.5). Its strength: no data transfer, and changes are seen at once. Its weakness: data can be corrupted without access control (p.6). A **process** is a running program with its own private memory; a **thread** is a path of execution inside a process. So the question "who shares what?" comes down to threads vs processes.

The multi-threaded model (p.10). Every thread has its own **registers** and **stack**; they share the process's **code**, **data** and **files**.

| | Process | Thread |
| --- | --- | --- |
| Memory | own, isolated address space | shares its process's code, data, files |
| Private parts | everything | registers, stack (program counter) |
| Communication | needs inter-process communication | read and write shared variables directly |
| Cost to create and switch | high | low |
| A crash | stays in that process | can take down the whole process |

### The shared-variable race

Because threads share data, one thread can see another's work half-done. The lecture's example: two threads and one shared variable `i`. Thread A reads it, pauses, then changes it; Thread B just reads it.

```java
private static int i = 10;                       // shared (p.11)
Thread threadA = new Thread(() -> {
    System.out.println("ThreadA reads i: " + i);  // 10
    sleep(100);
    i = 20;
});
Thread threadB = new Thread(() -> System.out.println("ThreadB reads i: " + i));   // 10 or 20
threadA.start();
threadB.start();
```

A sleeps between reading and writing; B reads in that gap and prints the stale 10, as the slide's sequence diagram shows (p.11). The output depends on timing, which is the definition of a **race condition**.

### Locks

The fix for the race above is the one from L4: make the read–sleep–write a critical section that only one thread can be inside. A **lock** is a synchronisation mechanism that restricts access to a shared resource, letting only **one thread at a time** into a **critical section** (p.12).

There are three types, differing in who may hold the lock and what waiting threads do:

- **Mutex** (mutual exclusion): only one thread can access the resource at a time.
- **Read-write lock**: many threads may read at the same time, but only one thread may write (and no one reads while it writes).
- **Spinlock**: a waiting thread repeatedly checks ("spins") until the lock is free, instead of sleeping.

| Lock | Who can hold it | When to use | Example |
| --- | --- | --- | --- |
| Mutex | one thread | general critical sections | updating a bank balance |
| Read-write | many readers or one writer | read-heavy data | a config map read 1,000 times a second, written once a minute |
| Spinlock | one thread; waiters busy-wait | very short critical sections on multi-core, where sleeping costs more than waiting | incrementing a counter in a kernel |

Using a lock (p.13):

1. **Create** the lock, using a `ReentrantLock` instance.
2. **Acquire** it **just before** entering the critical section.
3. **Release** it **after** finishing the critical section, in a `finally` block so it is released even if an exception is thrown.

```java
private static Lock lock = new ReentrantLock();
Thread threadA = new Thread(() -> {
    lock.lock();                                  // acquire just before the critical section
    try {
        System.out.println("ThreadA reads i: " + i);
        Thread.sleep(100);
        i = 20;
    } catch (InterruptedException e) {
        e.printStackTrace();
    } finally {
        lock.unlock();                            // always release
    }
});
// threadB does lock(); try { print i } finally { unlock(); }
```

"Reentrant" means the thread holding the lock may call `lock()` again without deadlocking itself; it must call `unlock()` the same number of times.

The slides then ask how the sequence diagram changes with locks (p.14). Answer: if A gets the lock first, B blocks at `lock.lock()` until A has written 20 and unlocked, so B prints 20.

```mermaid
sequenceDiagram
  participant A as Thread A
  participant L as Lock
  participant M as Shared i
  participant B as Thread B
  A->>L: lock
  A->>M: read i = 10
  B->>L: lock (blocked, A holds it)
  Note over A: sleep 100 ms
  A->>M: store i = 20
  A->>L: unlock
  L-->>B: lock granted
  B->>M: read i
  M-->>B: 20
  B->>L: unlock
```

Note the limit: a lock makes A's read-sleep-write **atomic** (B can never see the half-way state), but it does not fix the **order**. If B happens to start first and takes the lock, it prints 10, and that is also a correct, consistent result. To force "B after A" you need extra coordination, for example `threadA.join()` before starting B.

Challenges of shared memory (p.15):

- **Race conditions**: two or more threads read and write the same memory location at the same time.
- **Data corruption**: without synchronisation, threads overwrite each other's changes.
- **Deadlocks and starvation**: threads wait forever for locks held by others, stalling the application (see L4).

### Distributed Shared Memory (DSM)

Shared memory is easy to program but limited to one machine; distributed memory scales but forces you to send messages (L7). DSM tries to get both. A **node** is one machine in a cluster. DSM lets separate nodes share memory as one logical address space (p.17): the program reads and writes as if all memory were local, and a software layer fetches data across the network when needed. **Transparency**: the distribution is hidden. **Communication model**: plain reads and writes, which the DSM layer turns into network traffic. Two design aspects (p.18): how to **distribute** memory across nodes and how to **locate** data.

Distribution strategies (p.19–23). They range from keeping one copy of each piece of data in one place, to moving it, to copying it everywhere. More copies make reads faster but writes harder, because every copy must be kept in step:

| Strategy | Copies | Reads | Writes | Main risk |
| --- | --- | --- | --- | --- |
| Fixed location | 1, at home node | remote unless home | at home node | bottleneck, single point of failure |
| Migration | 1, moves | local once moved | local once moved | tracking and moving cost; ping-pong if two nodes share data |
| Read replication | many read copies | local | must keep copies consistent | consistency, memory |
| Full replication | all data on every node | local | broadcast to all | synchronisation and bandwidth |

Worked example: 4 nodes share 2 GB of data.

```text
Fixed location:   total memory 2 GB      a remote read = 1 network round trip
Read replication: hot 0.5 GB copied to 4 nodes -> 2 GB + 3 x 0.5 = 3.5 GB
Full replication: 4 x 2 GB = 8 GB        every write must reach 3 other nodes
```

Complexity and potential parallelism both rise from fixed location to migration, read replication and full replication (p.24).

### DSM data location

The second design question from the previous section. When data can live on any node, or move between nodes, a node that needs it must first find out where it is, like looking up a book's shelf in a library catalogue. Five common approaches (p.25), from one central catalogue to many distributed ones:

1. **Central server**: one designated node knows where all data is.
2. **Distributed servers**: more than one designated node locates data (the lookup work is split, for example by address range).
3. **Dynamic distributed servers**: servers keep a log of the **last known location** of data, not a fixed location (needed when data migrates).
4. **Home-based distribution**: each piece of data has a specific origin (home) to which all access requests are routed.
5. **Directory-based distribution**: nodes are grouped into directories, and requests are passed to those directories, which track which nodes hold which data.

The trade-off is complexity against size (p.26). The slide's chart plots added complexity against efficient system size. **Central server** is simplest but suits only small systems; **distributed servers** and **home based** are in the middle; **dynamic distributed servers** are higher; **directory based** is the most complex but scales to the largest systems.

### OpenMP: parallel region

Writing threads by hand (create, start, join, lock) is a lot of code. OpenMP lets you mark a block or loop with one line and have the compiler create the threads. **OpenMP** is an API for parallelism in **C, C++ and Fortran on shared-memory systems** (p.28). A **pragma** (`#pragma omp ...`) is a hint line to the compiler. It uses **compiler directives (pragmas)**, **library routines** and **environment variables**. It is easy and straightforward, and lets developers focus on the logic of parallel tasks rather than on managing threads.

Compile with the OpenMP flag, for example `gcc -fopenmp prog.c`. Without the flag, the pragmas are ignored and the program runs sequentially, which is a nice property: the same source works both ways. The environment variable `OMP_NUM_THREADS` sets the default thread count.

```c
#include <omp.h>
#include <stdio.h>

int main() {
    #pragma omp parallel
    {
        int thread_id = omp_get_thread_num();
        printf("Hello from thread %d\n", thread_id);
    }
    return 0;
}
```

`#pragma omp parallel` is the basic directive: it starts a team of threads and every one of them runs the block. So the code in the block runs once per thread. The slide's output, on a machine with 16 threads, prints `Hello from thread N` for N = 0..15 in a scrambled order (2, 8, 10, 3, 5, 15, 13, 1, 0, 9, 4, 12, 7, 6, 11, 14). `thread_id` is declared inside the block, so each thread has its own private copy.

This is the **fork-join** model, the same shape as Java's ForkJoin in L3: one master thread forks a team, they all work, and they join back into one:

```text
master thread ---- fork ---> thread 0 \
                             thread 1  |  run the block
                             ...       |  in parallel
                             thread 15/
                 <--- join (implicit barrier) --- master continues
```

### OpenMP: work-sharing directives

A plain parallel region makes every thread do the *same* thing. Usually you want them to *share* the work instead, each doing a different part. Work-sharing directives say how to divide it:

- **For loops** `#pragma omp parallel for`: divides the loop iterations across threads; each thread handles a subset.
- **Sections** `#pragma omp sections`: different blocks of code run in parallel by separate threads. Useful for **task parallelism**, when independent pieces of code should run at the same time.
- **Single** `#pragma omp single`: the block is run by **only one** thread (whichever arrives first).
- **Master** `#pragma omp master`: the block is run **only by the master** thread (thread 0).

```c
omp_set_num_threads(4);
#pragma omp parallel for                 // iterations split across the 4 threads
for (int i = 0; i < n; i++) {
    array[i] = i * i;                    // independent: each writes only its own element
}
```

- With the usual default (static) schedule, 1,000 iterations / 4 threads = 250 each: thread 0 does i = 0..249, thread 1 does 250..499, and so on.

### OpenMP: synchronisation directives

Threads in OpenMP share variables by default, so the races from L4 come straight back. These directives are OpenMP's versions of the L4 tools: a lock, an atomic update and a barrier.

- **Critical sections** `#pragma omp critical`: protects a block so only one thread runs it at a time. Prevents race conditions.
- **Atomic operations** `#pragma omp atomic`: a lightweight way to make a **single** operation atomic, for example incrementing a counter or updating a simple value.
- **Barriers** `#pragma omp barrier`: every thread waits at the barrier until all threads have reached it. **Implicit barriers** are already at the end of parallel regions, `for` loops and `sections` by default.

```c
#pragma omp parallel for
for (int i = 0; i < 1000; i++) {
    #pragma omp critical                 // full lock around the block (p.34)
    { total += 1; }
}

#pragma omp parallel for
for (int i = 0; i < 1000; i++) {
    #pragma omp atomic                   // one atomic update (p.35)
    total += 1;
}
```

Both print 1000. `atomic` ensures each thread's increment of `total` happens without interference. It is **more efficient than `critical`** for simple updates because it only locks access to the variable update itself (usually a single hardware atomic instruction), whereas `critical` takes a full lock around a whole block.

Why they are needed: `total += 1` is really read, add, write. Two threads can both read 5 and both write 6, losing one increment. Run without any directive, a loop of 1,000,000 increments on a 12-thread machine printed 347,283 one time and 182,892 the next (checked with gcc 16 and `-fopenmp`).

### OpenMP: the reduction clause

`critical` and `atomic` make every thread queue for the same variable. A reduction avoids the queue entirely: each thread keeps its own running total and they are added up once at the end. It is the same "partial sums, then combine" idea as the ForkJoin sum in L3. The **reduction** clause performs a reduction operation on a shared variable across threads (p.36). It is useful for summing an array, finding a maximum, or any accumulation where each thread contributes to one result. It **automatically combines** each thread's result at the end of the parallel region.

```c
int sum = 0;                                     // array[i] = i + 1, n = 1000 (p.37)
#pragma omp parallel for reduction(+:sum)
for (int i = 0; i < n; i++) {
    sum += array[i];
}
printf("Sum of array elements: %d\n", sum);     // 500500
```

What `reduction(+:sum)` does (the slide's callout):

1. Creates a **private copy** of `sum` for each thread (initialised to 0 for `+`).
2. Each thread performs `sum += array[i]` **independently** on its own copy, with no locking.
3. At the end, it **combines** every thread's copy by adding them together (the `+` in `+:sum`), into the original `sum`.

Worked with 4 threads, static schedule:

```text
thread 0: i = 0..249    sum of 1..250    =  31,375
thread 1: i = 250..499  sum of 251..500  =  93,875
thread 2: i = 500..749  sum of 501..750  = 156,375
thread 3: i = 750..999  sum of 751..1000 = 218,875
combine:  31,375 + 93,875 + 156,375 + 218,875 = 500,500 = 1000 x 1001 / 2
```

Output: `Sum of array elements: 500500`.

All three fixes give the right answer; they differ in how much threads wait for each other:

| Fix for `sum += a[i]` | How | Cost | Rank |
| --- | --- | --- | --- |
| `reduction(+:sum)` | private copy per thread, combined once at the end | almost none | best |
| `#pragma omp atomic` | hardware atomic on each update | one atomic per iteration; contention on one variable | middle |
| `#pragma omp critical` | full lock around each update | serialises every iteration; slowest | worst |

### OpenMP directive summary

Every directive and routine from this lecture in one table, for revision.

| Directive | Meaning |
| --- | --- |
| `#pragma omp parallel` | fork threads; every thread runs the block |
| `#pragma omp parallel for` | split loop iterations among threads (iterations must be independent) |
| `#pragma omp sections` / `section` | run different blocks in parallel (task parallelism) |
| `#pragma omp single` | one thread (any) runs the block |
| `#pragma omp master` | only the master thread runs the block |
| `#pragma omp critical` | one thread at a time in the block |
| `#pragma omp atomic` | make one simple update atomic; cheaper than critical |
| `#pragma omp barrier` | wait until all threads arrive; implicit at the end of parallel, for, sections |
| `reduction(op:var)` | private copies of var, combined with op at the end |
| `omp_get_thread_num()` | this thread's ID |
| `omp_set_num_threads(n)` | number of threads for later parallel regions |

### Check yourself

**Q1.** The `SharedValueExample`:

```java
private static int i = 10;                        // shared
Thread threadA = new Thread(() -> {
    System.out.println("ThreadA reads i: " + i);
    sleep(100);
    i = 20;
});
Thread threadB = new Thread(() -> System.out.println("ThreadB reads i: " + i));
threadA.start();
threadB.start();
```

What can Thread B print? Now wrap A's read–sleep–write and B's print in `lock.lock(); try { ... } finally { lock.unlock(); }` with a shared `ReentrantLock`. What changes, and does the lock guarantee B prints 20?

**Answer.** Without locks, B can read i while A is asleep between reading and writing, so it prints 10 (stale) or 20 depending on timing: a race condition. With the lock, A's read–sleep–write is a critical section: if A holds the lock, B blocks at `lock.lock()` until A unlocks after writing 20, so B prints 20. It does not guarantee 20: if B acquires the lock first it prints 10. The lock gives mutual exclusion (atomicity), not ordering; ordering needs something like `join()`. The lock is acquired just before the critical section and released in `finally`.

**Q2.** Name the four DSM distribution strategies and give one benefit and one challenge of each.

**Answer.** Fixed location: each datum lives on a home node; benefit: simple consistency and predictable access; challenge: the home node is a bottleneck and a single point of failure. Migration: data moves to the node that uses it most; benefit: lower latency and load balancing; challenge: tracking locations and synchronisation overhead while data moves. Read replication: copies on many nodes for reading; benefit: low latency and good read performance; challenge: keeping replicas consistent and extra memory. Full replication: every node holds everything; benefit: high availability and fault tolerance; challenge: heavy synchronisation for writes and high memory and network load. Complexity and potential parallelism both rise in that order.

**Q3.** This code gives the wrong answer. Why? Give three fixes, ranked, and the expected output for a[i] = i + 1, N = 1000.

```c
int sum = 0;
#pragma omp parallel for
for (int i = 0; i < N; i++) sum += a[i];
```

**Answer.** `sum` is shared and `sum += a[i]` is a read–modify–write that is not atomic, so threads overwrite each other's updates (race condition) and the total comes out too low and different each run. Fixes, best first: (1) `#pragma omp parallel for reduction(+:sum)`: each thread sums a private copy and OpenMP adds the copies at the end, no locking in the loop. (2) `#pragma omp atomic` before `sum += a[i]`: correct, lightweight lock on the single update, but every iteration contends for one variable. (3) `#pragma omp critical` around it: correct but serialises every iteration, so it is the slowest. All three print 500500.
