Two full-length papers in the real exam format: 40 questions, four options, one right, Lectures 1–10 and the labs (no MPI). Unlike the Practice exam, these are new questions. Check one question at a time, or answer all 40 and press **Submit** at the end. Give yourself 2.5 hours for a full paper.

## Mock exam 1

### A1 · Two cores, two tasks (L1)

A machine has two cores. Core 1 runs, in order, pieces 1.1, 2.2, 2.3, 1.4 of Task 1 and Task 2; Core 2 runs pieces 2.1, 1.2, 1.3, 2.4 at the same time. How is this execution best described?

- A. Concurrent but not parallel
- B. Parallel but not concurrent
- C. Both concurrent and parallel
- D. Neither: it is sequential execution split over two cores

**Answer.** **C**. Each core interleaves pieces of both tasks, which is concurrency; the two cores run at the same instant, which is parallelism. The two ideas are not opposites, so A and B each describe only half of what is happening.

### A2 · Naming the challenge (L1)

A job is split into 8 subtasks for an 8-core machine, but one subtask has five times the work of the others, so seven cores sit idle while it finishes. Which of the three parallel-design challenges, and which of its sub-issues, does this illustrate?

- A. Partitioning: load balancing
- B. Communication: latency
- C. Synchronisation: deadlock
- D. Communication: overhead

**Answer.** **A**. Load balancing, a sub-issue of partitioning, is spreading subtasks evenly over the resources; here the spread is uneven. Latency and overhead (communication) concern moving data between subtasks, and nothing here is waiting on data.

### A3 · Why merge sort is only partially parallel (L2)

The lecture classifies merge sort as **partially** parallelisable, not greatly parallelisable. Why?

- A. Comparison is not associative, so sorted chunks can never be combined
- B. Each element's position depends on the element before it, as in the Fibonacci sequence
- C. Merge sort can only run on shared-memory hardware
- D. The two halves sort independently, but each merge must wait for both halves, and the final merge is one serial pass over all n elements

**Answer.** **D**. The split phase is parallel, but the merges depend on both halves, and the top-level merge runs on one thread. Option B describes a problem that is not parallelisable at all (Fibonacci), which is a different group.

### A4 · Choosing a granularity (L2)

You must sum 1,000,000 numbers on a 4-core machine. Which split does the lecture's granularity trade-off favour?

- A. 1,000,000 tasks of one addition each
- B. 64 tasks of 15,625 additions each
- C. 4 tasks of 250,000 additions each
- D. 2 tasks of 500,000 additions each

**Answer.** **B**. 64 tasks (far more than 4 cores) leave room to rebalance if one core is slowed, and each task is large enough that creation and scheduling overhead is small. Option A is too fine (overhead per task costs more than one addition); C is too coarse, because a busy core delays its quarter and the others sit idle.

### A5 · Dependency analysis (L2)

An image program loads an image (task A), then blurs the loaded image (task B) and, separately, computes a colour histogram of the loaded image (task C). What does the **dependency analysis** step of decomposition analysis conclude?

- A. All three tasks can start at the same time
- B. B and C both depend on A, but not on each other, so they can run in parallel after A
- C. C depends on B, because the histogram must be computed from the blurred image
- D. A depends on B and C, because the load must wait for the outputs

**Answer.** **B**. B and C both read the loaded image, so both need A first, and neither reads the other's output. Option C invents a dependency: the histogram is of the loaded image, not the blurred one.

### A6 · ForkJoin serial fraction to speedup (L3)

A ForkJoin array sum has `arraySize = 50_000_000` and `THRESHOLD = 500_000`. Using the lecture's method (serial fraction = THRESHOLD / arraySize) and Amdahl's law, what is the predicted speedup on 4 cores?

- A. 3.97
- B. 100
- C. 3.88
- D. 7.48

**Answer.** **C**. s = 500,000 / 50,000,000 = 0.01, p = 0.99; S(4) = 1 / (0.01 + 0.99/4) = 1 / 0.2575 = 3.88. Option A is Gustafson's 0.01 + 0.99 × 4 = 3.97, B is the ceiling 1/0.01, and D is S(8).

### A7 · Classifying dependencies (L3)

The statements run in this order:

```text
S1: x = y + 1;
S2: y = 4;
S3: x = 9;
```

Which correctly classifies the dependency of S2 on S1, and of S3 on S1?

- A. S1–S2: WAR (anti); S1–S3: WAW (output)
- B. S1–S2: RAW (true); S1–S3: WAW (output)
- C. S1–S2: WAR (anti); S1–S3: RAW (true)
- D. S1–S2: WAW (output); S1–S3: WAR (anti)

**Answer.** **A**. S2 writes y after S1 has read it (write after read), and S3 writes x after S1 has written it (write after write). Option B is the common slip of calling any dependency on y "RAW": a RAW would need the later statement to read what the earlier one wrote.

### A8 · Agglomeration checklist (L3)

For an array sum on an 8-core machine, a designer agglomerates the primitive tasks into exactly 8 chunks, one per core, whatever the array size. Which item of Foster's **agglomeration** checklist does this design fail?

- A. Agglomeration reduces communication costs by increasing locality
- B. Agglomerated tasks have similar computation and communication costs
- C. The trade-off with the cost of modifying existing sequential code is reasonable
- D. The number of tasks still scales with the problem size

**Answer.** **D**. With a fixed 8 chunks, a bigger array gives bigger tasks, not more tasks, so the design cannot use more processors later. A fixed chunk size (for example THRESHOLD elements) passes this item; locality and equal costs (A, B) are actually satisfied by 8 equal chunks.

### A9 · Bank transfer (L4)

```java
void transfer(Account from, Account to, int amount) {
    synchronized (from) {
        synchronized (to) {
            from.balance -= amount;
            to.balance += amount;
        }
    }
}
// Thread 1: transfer(a, b, 10);    Thread 2: transfer(b, a, 20);
```

What can go wrong, and what fixes it?

- A. Lost updates on `balance`; fix by declaring `balance` volatile
- B. Livelock; fix with randomised back-off
- C. Deadlock; fix by always locking the account with the lower ID first
- D. Nothing: both monitors are held during the update, so the code is safe

**Answer.** **C**. Thread 1 can hold a and wait for b while Thread 2 holds b and waits for a: a circular wait, so both block forever. A global lock order breaks circular wait; D is wrong because holding both locks prevents races but not the opposite-order deadlock.

### A10 · Semaphore trace (L4)

`Semaphore s = new Semaphore(2);` Events in order: T1 calls `acquire()`; T2 calls `acquire()`; T3 calls `acquire()`; T2 calls `release()` and the waiting T3 receives that permit; then T4 calls `acquire()`. What is the state now?

- A. T1 and T3 hold permits, T4 is blocked, 0 permits free
- B. T1 and T4 hold permits, T3 is blocked, 0 permits free
- C. T1, T3 and T4 hold permits, the counter is −1
- D. Only T1 holds a permit, T3 and T4 are blocked, 1 permit free

**Answer.** **A**. 2 → 1 (T1) → 0 (T2); T3 blocks; T2's release goes straight to T3, so the counter stays 0; T4 then finds 0 and blocks. A counting semaphore never goes below 0 (C): `acquire` blocks instead.

### A11 · Breaking a deadlock condition (L4)

A system requires every thread to request **all** the locks it will need in one step before it starts, so no thread ever holds one lock while waiting for another. Which of the four deadlock (Coffman) conditions does this break?

- A. Mutual exclusion
- B. Hold and wait
- C. No preemption
- D. Circular wait

**Answer.** **B**. Asking for all resources at the start means a thread never holds some while waiting for others. A global lock order would break circular wait (D); releasing held locks when a request is denied would break no preemption (C).

### A12 · Round-robin assignment (L5)

Ten tasks T1–T10 are assigned to four processors P1–P4 with **round-robin** static scheduling. Which tasks does P2 receive?

- A. T4, T5, T6
- B. T2, T5, T8
- C. T3, T7
- D. T2, T6, T10

**Answer.** **D**. Round-robin deals tasks out in a cycle: Ti goes to processor ((i − 1) mod 4) + 1, so P2 gets T2, T6, T10. Option A is block scheduling (blocks of ceil(10/4) = 3), and C is P3's share.

### A13 · EDF vs LLF (L5)

At time 0, three tasks are ready:

```text
P: deadline 9,  remaining work 6
Q: deadline 7,  remaining work 2
R: deadline 12, remaining work 3
```

Which task runs first under Earliest Deadline First (EDF), and which under Least Laxity First (LLF)?

- A. EDF: Q; LLF: Q
- B. EDF: P; LLF: Q
- C. EDF: Q; LLF: P
- D. EDF: R; LLF: P

**Answer.** **C**. EDF picks the soonest deadline, Q (7). Laxity = (deadline − now) − remaining: P = 9 − 6 = 3, Q = 7 − 2 = 5, R = 12 − 3 = 9, so LLF picks P. Option A forgets that LLF also weighs remaining work.

### A14 · Real-time classification and RMS (L5)

An airbag controller runs three periodic tasks with periods 5 ms, 20 ms and 100 ms. Missing a deadline can mean system failure. Which statement is correct if Rate-Monotonic Scheduling (RMS) is used?

- A. Hard real-time; the 5 ms task gets the highest priority, fixed from the periods
- B. Soft real-time; the 100 ms task gets the highest priority because it does the most work
- C. Hard real-time; priority goes to whichever task has the least laxity at each moment
- D. Soft real-time; the 5 ms task gets the highest priority

**Answer.** **A**. A miss that can cause failure makes it hard real-time, and RMS gives the shortest period (highest frequency) the highest priority, fixed in advance. Option C describes LLF, whose priorities change at run time.

### A15 · Amdahl's law (L6)

A program is 75% parallelisable. What speedup does Amdahl's law predict on 12 processors?

- A. 9.25
- B. 1.30
- C. 4.00
- D. 3.20

**Answer.** **D**. S = 1 / (0.25 + 0.75/12) = 1 / (0.25 + 0.0625) = 1 / 0.3125 = 3.20. Option A is Gustafson's 0.25 + 0.75 × 12 = 9.25, C is the ceiling 1/0.25, and B swaps the serial and parallel fractions.

### A16 · Speedup, efficiency and work (L6)

A job takes 240 s on one processor and 20 s on 16 processors. Which line is correct?

- A. S = 16, E = 1, W = 320 processor-seconds
- B. S = 12, E = 0.75, W = 320 processor-seconds
- C. S = 12, E = 1.33, W = 240 processor-seconds
- D. S = 0.083, E = 0.75, W = 320 processor-seconds

**Answer.** **B**. S = 240 / 20 = 12; E = S / N = 12 / 16 = 0.75; W = N × T_par = 16 × 20 = 320, so 80 processor-seconds went on overhead or idle time. Option C divides the wrong way (16 / 12) and takes the serial time as the work.

### A17 · Karp–Flatt diagnosis (L6)

Measured speedups are S(2) = 1.67, S(4) = 2.50 and S(8) = 3.33. Using e = (1/S − 1/N) / (1 − 1/N), what limits performance?

- A. e rises from 0.2 to 0.4, so parallel overhead grows with N
- B. e falls as N grows, which signals super-linear speedup
- C. e ≈ 0.2 at every N, so about 20% inherently sequential code is the limit and no number of cores can exceed about 5×
- D. e ≈ 0.2 at every N, so parallel overhead grows with N

**Answer.** **C**. N = 2: (0.599 − 0.5)/0.5 = 0.20; N = 4: (0.4 − 0.25)/0.75 = 0.20; N = 8: (0.300 − 0.125)/0.875 = 0.20. A constant e points to a fixed serial fraction (ceiling 1/0.2 = 5); a rising e would point to overhead, so D misreads a flat trend.

### A18 · Parallel sum cost (L6)

Summing n = 65,536 elements on p = 256 processors costs O(n/p + log p): each processor sums its chunk, then the partial sums are combined as a tree. Counting one step per addition level, about how many steps does this take?

- A. 264
- B. 256
- C. 512
- D. 8

**Answer.** **A**. n/p = 65,536 / 256 = 256 steps for the chunks, plus log₂ 256 = 8 tree levels, giving 264. Option B ignores the combine; C adds p instead of log p, as a single collector receiving one value at a time would.

### A19 · Core architectures (L7)

An embedded controller has several cores. One master core runs the operating system and assigns work; the other cores each run the dedicated tasks they are given, and their memory is not necessarily shared. Which architecture is this?

- A. SMP (Symmetric MultiProcessing)
- B. AMP (Asymmetric MultiProcessing)
- C. Heterogeneous CPU + GPU
- D. ARM big.LITTLE

**Answer.** **B**. AMP gives cores different roles in a master–slave arrangement, and memory need not be shared. SMP has identical cores sharing memory, scheduled by one OS on any core.

### A20 · A shared-memory challenge (L7)

On a shared-memory multi-core CPU, core 0 writes x = 5 into its own cache, but core 1 keeps reading the old value x = 3 from its cache. Which challenge of shared memory is this?

- A. Contention
- B. Explicit message passing
- C. Fault tolerance
- D. Cache coherence

**Answer.** **D**. Cache coherence is keeping every core's cached copy of a value up to date. Contention (A) is cores queuing for the same memory, which slows access but does not leave a stale value.

### A21 · Thread, task or data parallelism (L7)

A program downloads, parses and indexes documents in three separate stages, and the stages take very different amounts of time. Which paradigm and Java tool fit best, according to the lecture?

- A. Task parallelism, with an `ExecutorService` (`submit` returning a `Future`)
- B. Data parallelism, with `parallelStream()`
- C. Thread parallelism, with OpenMP
- D. Data parallelism, with MPI

**Answer.** **A**. Different functions with uneven, coarse-grained work are task parallelism, and `ExecutorService` is its Java tool. `parallelStream()` (B) suits the same operation applied to a large collection, which is data parallelism.

### A22 · Flynn's taxonomy (L8)

A quad-core CPU runs four Java threads at once; each executes a different method (parse, compress, encrypt, log) on its own data. In Flynn's taxonomy this is:

- A. SIMD
- B. MISD
- C. MIMD
- D. SISD

**Answer.** **C**. Multiple instruction streams (each thread has its own program counter) work on multiple data streams. SIMD (A) would need one instruction broadcast to all data elements.

### A23 · Counting lanes (L8)

A 256-bit SIMD register is used to add two arrays of 4,096 16-bit values element by element. How many lanes does the register have, and how many vector add instructions are needed?

- A. 8 lanes, 512 instructions
- B. 16 lanes, 256 instructions
- C. 32 lanes, 128 instructions
- D. 16 lanes, 4,096 instructions

**Answer.** **B**. Lanes = 256 / 16 = 16, and 4,096 / 16 = 256 vector instructions (no remainder). Option A uses 32-bit elements; D is the scalar instruction count.

### A24 · loopBound and the tail (L8)

```java
VectorSpecies<Float> SPECIES = FloatVector.SPECIES_256;   // 32-bit floats
int i = 0;
for (; i < SPECIES.loopBound(a.length); i += SPECIES.length()) { /* vector add */ }
for (; i < a.length; i++) { /* scalar add */ }
```

For `a.length = 77`, what is `loopBound`, and how many vector and scalar iterations run?

- A. 80; 10 vector, 0 scalar
- B. 72; 8 vector, 5 scalar
- C. 76; 19 vector, 1 scalar
- D. 72; 9 vector, 5 scalar

**Answer.** **D**. 256 / 32 = 8 lanes; loopBound = 77 − floorMod(77, 8) = 77 − 5 = 72, giving 72 / 8 = 9 vector iterations and indices 72–76 (5) in the tail. Option A rounds up and would read past the end of the array; C assumes 4 lanes (a 128-bit register).

### A25 · CUDA global index (L9)

A 12 × 12 matrix (N = 12 columns, stored row-major) is processed with 4 × 4 thread blocks. Using i = blockDim.x × blockIdx.x + threadIdx.x (column), j = blockDim.y × blockIdx.y + threadIdx.y (row) and global = i + j × N, which element does thread (3, 2) of block (1, 2) handle?

- A. 127
- B. 94
- C. 27
- D. 47

**Answer.** **A**. i = 4 × 1 + 3 = 7; j = 4 × 2 + 2 = 10; global = 7 + 10 × 12 = 127. Option B swaps row and column (10 + 7 × 12), and C forgets the block offset (3 + 2 × 12).

### A26 · Kernel launch size (L9)

```c
int threadsPerBlock = 128;
int blocksPerGrid = (N + threadsPerBlock - 1) / threadsPerBlock;   // integer division
vectorAdd<<<blocksPerGrid, threadsPerBlock>>>(d_A, d_B, d_C, N);  // kernel has if (i < N)
```

For N = 5,000, how many blocks are launched, and how many threads fail the `i < N` test and do nothing?

- A. 39 blocks; no idle threads
- B. 40 blocks; no idle threads
- C. 40 blocks; 120 idle threads
- D. 41 blocks; 248 idle threads

**Answer.** **C**. (5,000 + 127) / 128 = 5,127 / 128 = 40 (integer division); 40 × 128 = 5,120 threads, so 120 have i ≥ 5,000. Option A (plain 5,000 / 128 rounded down) gives only 4,992 threads and misses 8 elements.

### A27 · SIMT vs SIMD (L9)

Which statement correctly describes SIMT (single instruction, multiple threads) as used by NVIDIA GPUs?

- A. Each GPU thread runs a different instruction every cycle, with no relation to SIMD
- B. One instruction is applied across many threads, but each thread has its own instruction flow, so threads can branch differently and cause divergence
- C. The programmer writes vector operations on fixed-width registers, as with AVX
- D. It was introduced by Intel with AVX-512

**Answer.** **B**. SIMT is like SIMD in applying one instruction across many data elements, but each thread has its own flow and can branch, which is what causes thread divergence. Option C describes SIMD, where width is fixed by the register.

### A28 · OpenMP single and atomic (L10)

```c
int count = 0;
omp_set_num_threads(4);
#pragma omp parallel
{
    #pragma omp atomic
    count++;
    #pragma omp single
    printf("A\n");
}
printf("count = %d\n", count);
```

What is printed?

- A. "A" four times, then `count = 4`
- B. "A" once, then `count = 1`
- C. "A" four times, then a count that varies between runs
- D. "A" once, then `count = 4`

**Answer.** **D**. All 4 threads run the parallel block, and `atomic` makes each `count++` indivisible, so count = 4; `single` lets only one thread print. Option A ignores `single`; C would apply only without `atomic`.

### A29 · Why reduction beats atomic (L10)

A racy loop `sum += a[i]` under `#pragma omp parallel for` can be fixed with `reduction(+:sum)` or with `#pragma omp atomic` on the update. Why is `reduction` the faster fix?

- A. Each thread adds into its own private copy without locking, and the copies are combined once at the end; with `atomic`, every iteration contends for the one shared variable
- B. `reduction` runs the loop on the master thread only, avoiding thread overhead
- C. `atomic` gives the wrong answer for `+=`, so it must be retried
- D. `reduction` removes the implicit barrier at the end of the loop

**Answer.** **A**. The private copies need no synchronisation inside the loop, and the only combine is one addition per thread at the end. `atomic` is correct (C is false) but pays one atomic operation per iteration on a single contended variable.

### A30 · What a lock guarantees (L10)

```java
private static int i = 10;
private static Lock lock = new ReentrantLock();
Thread threadA = new Thread(() -> {
    lock.lock();
    try { System.out.println("A reads " + i); Thread.sleep(100); i = 20; }
    catch (InterruptedException e) { }
    finally { lock.unlock(); }
});
Thread threadB = new Thread(() -> {
    lock.lock();
    try { System.out.println("B reads " + i); } finally { lock.unlock(); }
});
threadA.start();
threadB.start();
```

What can Thread B print?

- A. Always 20, because the lock forces A to run first
- B. 10 or 20: the lock stops B seeing A's half-finished update, but it does not decide which thread gets the lock first
- C. Always 10, because B reads before A's sleep ends
- D. Nothing: both threads use the same lock, so they deadlock

**Answer.** **B**. If A takes the lock first, B blocks until A has written 20 and unlocked; if B gets it first, it prints 10, which is also a consistent result. A lock gives mutual exclusion (atomicity), not ordering; forcing "B after A" needs something like `threadA.join()`.

### A31 · Doubling the array (Lab 1)

In a ForkJoin sum, each task halves its range until a piece has at most `THRESHOLD = 100_000` elements, then sums that piece with a plain loop (a leaf). The lab changes `arraySize` from 100,000,000 to 200,000,000. Using serial fraction = THRESHOLD / arraySize, what are the new serial fraction and number of leaf tasks?

- A. 0.001 and 1,024
- B. 0.0005 and 2,000
- C. 0.0005 and 2,048
- D. 0.0005 and 1,024

**Answer.** **C**. s = 100,000 / 200,000,000 = 0.0005. 200,000,000 / 2¹⁰ = 195,312 > 100,000 but / 2¹¹ = 97,656 ≤ 100,000, so depth 11 and 2¹¹ = 2,048 leaves. Halving always gives a power of 2, which rules out 2,000 (B).

### A32 · Making the threaded sum fast (Lab 1)

```java
private static long sum = 0;
private static synchronized void addRange(int[] array, int start, int end) {
    for (int i = start; i < end; i++) sum += array[i];
}
// main: two threads, each calls addRange on its own half, then main joins both
```

The total is correct, but two threads are no faster than one. Which change makes it both correct and parallel?

- A. Remove `synchronized` from `addRange`
- B. Raise the thread count from 2 to 16
- C. Declare `sum` as `volatile` and remove `synchronized`
- D. Have each thread add its range into a local variable, then add that local total to `sum` once (or store it in `partial[i]` and let `main` add the partials after `join()`)

**Answer.** **D**. `static synchronized` locks the class for the whole loop, so the threads take turns; local partial sums let the loops run at the same time, with only one protected update per thread. Removing the lock (A, C) turns `sum += …` into a race, and `volatile` does not make a read-modify-write atomic.

### A33 · Join too early (Lab 1)

A student rewrites the end of a ForkJoin `compute()`:

```java
left.fork();
long leftResult = left.join();
long rightResult = right.compute();
return leftResult + rightResult;
```

What is the effect, compared with forking left, computing right, then joining left?

- A. The sum is still correct, but each task waits for its left half before starting its right half, so the two halves never overlap and the parallel speedup is lost
- B. The sum is wrong, because left and right race on the array
- C. Deadlock, because `join()` waits on a task that was never started
- D. No effect: the order of `join()` and `compute()` does not matter

**Answer.** **A**. `join()` blocks until the left half is finished, and only then does this thread start the right half, so the halves run one after the other. The halves read disjoint ranges and return their own results, so there is no race (B); the left task was forked, so it does run (C).

### A34 · Serial work in the temperature program (Lab 2)

A program fills a 50 × 50 matrix `temperature[city][reading]` using a single `Random` object, computes the average of all readings, multiplies the matrix by itself, and prints the results. After parallelising it, which part remains serial?

- A. Summing each city's row of readings
- B. Generating the array with the single `Random`, combining the threads' partial sums, and printing
- C. Computing each cell of the product matrix
- D. The innermost loop over k in the multiplication

**Answer.** **B**. One `Random` fills the array on one thread, and the final combine and the output are single-threaded. Row sums (A) and product cells (C) are independent per thread, which is data parallelism.

### A35 · Amdahl for the temperature program (Lab 2)

In the program from the previous question, take n = 50 and count one unit per operation: generating the readings costs n² = 2,500 units (serial), the average costs n² = 2,500 units (parallel), and the multiplication costs n³ = 125,000 units (parallel). What are the Amdahl speedup on 8 cores and the maximum speedup?

- A. S(8) = 8.00; maximum 52
- B. S(8) ≈ 7.86; no upper limit
- C. S(8) ≈ 7.05; maximum 26
- D. S(8) ≈ 7.05; maximum 52

**Answer.** **D**. s = 2,500 / 130,000 = 1/52 ≈ 0.0192, p = 51/52; S(8) = 1 / (1/52 + 51/416) = 416 / 59 ≈ 7.05, and the maximum is 1/s = 52. Option B is Gustafson's scaled speedup (1/52 + 51/52 × 8 ≈ 7.86), which assumes the problem grows with the cores.

### A36 · Merge-sort leaves (Lab 3)

A parallel merge sort splits `[lo, hi)` into halves with Fork/Join and, once a piece has at most `SEQ_THRESHOLD = 1 << 14` elements, sorts it with `Arrays.sort` instead of splitting further. How many leaf pieces does an array of 4,000,000 elements produce?

- A. 244
- B. 128
- C. 256
- D. 512

**Answer.** **C**. 1 << 14 = 16,384. 4,000,000 / 2⁷ = 31,250 > 16,384, but 4,000,000 / 2⁸ = 15,625 ≤ 16,384, so depth 8 and 2⁸ = 256 leaves. Option A divides 4,000,000 by 16,384 directly, but halving always gives a power of 2.

### A37 · Not a livelock fix (Lab 4)

Two threads each loop while either of two resource flags is `true`. In each pass, a thread that sees its own resource available "politely" gives it up (sets its flag to `false` and the other's to `true`), prints a message and sleeps 100 ms. The program prints forever and never finishes. Which change would **not** fix this?

- A. Make both threads sleep a fixed 200 ms instead of 100 ms before retrying
- B. Make each thread wait a random delay before retrying
- C. Give one thread priority, so it always goes first on a tie
- D. Use one real lock that lets a thread take both resources and finish

**Answer.** **A**. The livelock comes from two threads reacting identically at the same moment; a longer but equal fixed delay keeps them in step. Random back-off, a priority and a single lock all break the symmetry, which is what the lab's fixes do.

### A38 · Atomic, but still a race (Lab 4)

```java
AtomicInteger counter = new AtomicInteger(0);
// each of two threads runs:
for (int k = 0; k < 1000; k++) {
    if (counter.get() < 1500) counter.incrementAndGet();
}
```

After both threads finish, what can `counter` be?

- A. Always exactly 1500, because `AtomicInteger` makes the code thread-safe
- B. 1500 or 1501, because `get()` and `incrementAndGet()` are each atomic but the check and the act are separate steps
- C. Any value below 1500, because increments are lost
- D. Always 2000

**Answer.** **B**. Both threads can read 1499, both pass the check, and both increment, giving 1501: a check-then-act race. No increment is lost (C), because each `incrementAndGet()` is an indivisible read-modify-write.

### A39 · When dynamic scheduling pays off (Lab 5)

A filter is applied to an image row by row on 4 threads. Rows in the top quarter cost ten times more to process than the other rows. Version 1 gives each thread a fixed quarter of the rows before the run (static); version 2 uses a `ForkJoinPool(4)` that hands out chunks of up to 100 rows to whichever thread is free (dynamic). Which is likely faster, and why?

- A. Static, because it has the lowest run-time overhead
- B. Static, because each pixel is written by only one thread
- C. Dynamic, but only if a lock protects every pixel
- D. Dynamic, because under static one thread gets all the expensive rows and the others sit idle, while small chunks let free threads take the remaining work

**Answer.** **D**. Static block scheduling fails when task costs vary, because the job finishes only when the slowest thread does. Low overhead (A) matters when every chunk costs the same; no lock is needed in either version (C), since each pixel has one writer.

### A40 · Amdahl vs Gustafson (Lab 6)

A matrix multiplication has parallel fraction f = 0.85 (serial s = 0.15). What do Amdahl's law and Gustafson–Barsis's law predict on P = 8 processors?

- A. Amdahl 6.95; Gustafson 3.90
- B. Amdahl 3.90; Gustafson 6.67
- C. Amdahl 3.90; Gustafson 6.95
- D. Amdahl 3.48; Gustafson 6.95

**Answer.** **C**. Amdahl: 1 / (0.15 + 0.85/8) = 1 / 0.25625 = 3.90. Gustafson: 0.15 + 0.85 × 8 = 0.15 + 6.8 = 6.95. Option B uses Amdahl's ceiling 1/0.15 = 6.67 as the Gustafson value; Gustafson is higher because it assumes the problem grows with P.

## Mock exam 2

### B1 · Busy web server on four cores (L1)

A web server runs on a 4-core machine. At peak it has 200 request-handling threads alive. The OS time-slices the threads on each core, and all four cores run at the same time. How is this execution best described?

- A. Concurrent only, because there are far more threads than cores
- B. Parallel only, because four cores execute at the same instant
- C. Neither: the requests are handled sequentially, one per core
- D. Both concurrent and parallel

**Answer.** **D**. Interleaving many threads on each core is concurrency, and four cores running at the same instant is parallelism, so it is both (the lecture's two-core case). Option A ignores that the four cores really do run simultaneously.

### B2 · Making subtasks smaller (L1)

A designer halves the size of every subtask, doubling how many subtasks there are. According to the lecture's discussion of how the three challenges interact, what is the typical effect?

- A. Load balance improves, but communication and synchronisation costs rise
- B. Communication falls and fewer cores sit idle
- C. Race conditions become less likely because each subtask touches less data
- D. Latency per message falls, so total communication time falls

**Answer.** **A**. Finer granularity spreads work more evenly but means more subtasks exchanging data and coordinating. Option B describes the opposite trade-off: larger subtasks cut communication, but they risk idle cores.

### B3 · Which decomposition step? (L2)

You are summing a 40,000,000-element sensor array. You have already split it into 16 chunk-sum tasks plus one combine task, and established that the combine needs every chunk's result. You now decide that each chunk task writes its partial sum into its own slot of a shared array, so no locks or messages are needed. Which step of decomposition analysis is this?

- A. Component analysis
- B. Dependency analysis
- C. Agglomeration
- D. Communication analysis

**Answer.** **D**. Deciding what data moves, how often and by which method (shared memory or message passing) is communication analysis, the third step. Finding the tasks (A) and fixing who needs whom (B) were already done; agglomeration is a step of Foster's method, not decomposition analysis.

### B4 · Clustering synchronisation point (L2)

In the lecture's document-clustering example, N documents are turned into vectors, K initial centres are chosen, and then two steps repeat. Which step is the synchronisation point?

- A. Converting the N documents into D-dimensional vectors
- B. Adjusting the K centres after the documents have been assigned
- C. Choosing the K initial centres
- D. Finding each document's closest centre

**Answer.** **B**. The centres can only be adjusted once every document has found its closest centre, so all workers must meet there. Finding the closest centre (D) is data parallel: each document is handled independently.

### B5 · A drawback of data parallelism (L2)

Which of the following is a disadvantage of data parallelism listed in the lecture?

- A. Each worker must run a different operation on the data
- B. It gives only small speedups on data-intensive tasks
- C. Synchronisation overhead when combining results, especially in shared memory
- D. It needs communication between pipeline stages

**Answer.** **C**. Data parallelism is limited to problems that fit the model, and combining the per-chunk results costs synchronisation. Options A and D describe task parallelism (different operations, often in a pipeline).

### B6 · Agglomerating to one task per core (L3)

A 50,000,000-element array is summed on a 16-core machine. In Foster's agglomeration step the designer groups the work into exactly 16 equal contiguous chunks, one per core, each summed by the original serial loop. Which agglomeration checklist item does this design fail?

- A. The number of tasks still scales with problem size
- B. Agglomeration reduces communication costs by increasing locality
- C. Agglomerated tasks have similar computation and communication costs
- D. The trade-off with the cost of modifying the sequential code is reasonable

**Answer.** **A**. With exactly one chunk per core, a bigger array gives bigger tasks, not more tasks, so the design cannot use more processors later. The other items are satisfied: contiguous chunks are local, equal-sized, and reuse the serial loop.

### B7 · Foster's mapping decision tree (L3)

A climate simulation has a fixed number of grid tasks known before it starts. Each task talks only to its north, south, east and west neighbours (a regular pattern), but tasks over the tropics take much longer to compute than tasks near the poles. What does Foster's mapping decision tree recommend?

- A. Agglomerate tasks to minimise communication, one task per processor
- B. Use a static load-balancing algorithm
- C. Cyclically map tasks to processors to balance the computation load
- D. Use a dynamic load-balancing algorithm

**Answer.** **C**. Static number of tasks, structured communication, and computation time that varies by region leads to cyclic mapping. Option A is the branch for equal computation time per task; B is for unstructured communication; D is for a dynamic number of tasks.

### B8 · Decomposing a 3D grid (L3)

A 3D cube of temperature points measures 100 × 100 × 100. In Foster's partitioning step, which domain decomposition gives the most primitive tasks, and how many?

- A. 1D decomposition into slabs: 100 tasks
- B. 3D decomposition into points: 1,000,000 tasks
- C. 2D decomposition into columns: 10,000 tasks
- D. Functional decomposition into a pipeline: 3 tasks

**Answer.** **B**. Splitting along all three axes gives one task per point, 100³ = 1,000,000, the finest partition. 2D gives 100 × 100 = 10,000 columns and 1D gives only 100 slabs.

### B9 · Spot the anti-dependency (L3)

```java
S1: temp = x * 2;
S2: y = temp + 1;
S3: temp = z - 4;
```

The statements are listed in program order. Which pair has a write-after-read (WAR) dependency, and how can it be removed?

- A. S2 and S3; give S3 its own variable instead of `temp` (renaming)
- B. S1 and S2; give S2 its own variable instead of `temp` (renaming)
- C. S1 and S3; it cannot be removed
- D. S2 and S3; it cannot be removed, because it is a true dependency

**Answer.** **A**. S2 reads `temp` and S3 then writes it: if S3 ran first, S2 would read the wrong value. WAR comes only from reusing storage, so renaming removes it. S1 and S2 is RAW (the true dependency), and S1 and S3 is WAW.

### B10 · Semaphore around a connection pool (L4)

```java
Semaphore permits = new Semaphore(3);

void useConnection() {
    try {
        permits.acquire();
        query();
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
    } finally {
        permits.release();
    }
}
```

What is wrong with this code?

- A. `release()` must be called by the thread that acquired the permit, or it throws an exception
- B. With 3 permits the semaphore behaves as a mutex, so only one thread can run `query()` at a time
- C. A fourth caller deadlocks, because no permit is ever returned
- D. If `acquire()` is interrupted, `finally` releases a permit that was never acquired, so more than 3 threads can later get in; `acquire()` belongs before the `try`

**Answer.** **D**. `finally` always runs, so an interrupted `acquire()` still calls `release()` and adds an extra permit. Option A describes a mutex: it has ownership, but a semaphore has none and any thread may release.

### B11 · Three threads, three locks (L4)

```java
T1: synchronized (A) { synchronized (B) { work(); } }
T2: synchronized (B) { synchronized (C) { work(); } }
T3: synchronized (C) { synchronized (A) { work(); } }
```

The three threads run at the same time and can deadlock. Which single change guarantees they never deadlock?

- A. Add `Thread.sleep(100)` between the two `synchronized` lines in every thread
- B. Make T3 lock A first, then C
- C. Start the threads in the order T3, T2, T1
- D. Replace each `synchronized` block with `ReentrantLock.lock()` / `unlock()`

**Answer.** **B**. T1 → B, T2 → C, T3 → A forms a cycle; with T3 taking A before C, every thread follows one global order (A, then B, then C), which breaks circular wait. Sleeping or reordering start-up only changes timing, and a plain `lock()` blocks exactly as `synchronized` does.

### B12 · Synchronized, but on what? (L4)

```java
class Worker extends Thread {
    static int total = 0;
    synchronized void add() { total++; }
    public void run() { for (int i = 0; i < 100_000; i++) add(); }
}

Worker w1 = new Worker(), w2 = new Worker();
w1.start(); w2.start();
w1.join(); w2.join();
System.out.println(Worker.total);
```

What does this print?

- A. Always 200,000, because `add()` is `synchronized`
- B. Always 200,000, but the threads take turns (concurrent, not parallel), as with `static synchronized`
- C. It can print less than 200,000 and vary between runs: each `add()` locks its own `Worker` object, so the threads do not exclude each other on the shared `total`
- D. Nothing: the program deadlocks because both threads call a `synchronized` method at once

**Answer.** **C**. An instance `synchronized` method locks `this`, and w1 and w2 are different objects, so `total++` (read, add, write) on the static field races. Making `add()` `static synchronized` (locks the class) or using an `AtomicInteger` fixes it; option B describes that fixed version.

### B13 · Busy but stuck (L4)

Two order-matching threads each detect a conflict with the other, roll back, and immediately retry, in step with each other. Monitoring shows both threads at 100% CPU and the log printing "conflict, retrying" every few milliseconds, yet no order is ever matched. Neither thread is blocked on a lock. Which fault is this, and which remedy fits?

- A. Livelock; add a randomised back-off before retrying
- B. Deadlock; make both threads take their locks in the same order
- C. Starvation; use a fair `ReentrantLock(true)`
- D. Race condition; make the retry counter an `AtomicInteger`

**Answer.** **A**. The threads are busy reacting to each other without progress, which is livelock; a random delay breaks the symmetry so they fall out of step. In a deadlock the threads would be blocked and silent, not printing.

### B14 · EDF versus LLF (L5)

At time 0, three tasks are ready on one processor:

| Task | Deadline | Remaining execution time |
| --- | --- | --- |
| P | 9 | 4 |
| Q | 14 | 11 |
| R | 7 | 1 |

Which task runs first under Earliest Deadline First (EDF) and under Least Laxity First (LLF)?

- A. EDF: R; LLF: R
- B. EDF: Q; LLF: Q
- C. EDF: R; LLF: P
- D. EDF: R; LLF: Q

**Answer.** **D**. EDF picks the earliest deadline, R (7). Laxity = (deadline − now) − remaining: P = 9 − 4 = 5, Q = 14 − 11 = 3, R = 7 − 1 = 6, so LLF picks Q. Option A confuses least laxity with least remaining work.

### B15 · Rate-monotonic priorities in a car (L5)

An embedded car controller runs three periodic tasks: an airbag sensor check every 5 ms, engine telemetry every 25 ms and a dashboard refresh every 100 ms. Under Rate-Monotonic Scheduling (RMS), what is the priority order, and what kind of real-time task is the airbag check?

- A. Dashboard > telemetry > airbag; hard real-time
- B. Airbag > telemetry > dashboard; soft real-time
- C. Airbag > telemetry > dashboard; hard real-time
- D. Priorities are recomputed at each deadline; hard real-time

**Answer.** **C**. RMS gives fixed priorities from the periods, with the shortest period highest. A missed airbag deadline means system failure, so it is hard real-time, like the lecture's braking example. Option D describes EDF, not RMS.

### B16 · Amdahl on 16 processors (L6)

A program is 70% parallelisable. Using Amdahl's law, what is the speedup on 16 processors?

- A. 3.33
- B. 2.91
- C. 11.5
- D. 1.43

**Answer.** **B**. S = 1 / (0.3 + 0.7/16) = 1 / (0.3 + 0.04375) = 1 / 0.34375 = 2.91. Option A is the ceiling 1/0.3; C is Gustafson's 0.3 + 0.7 × 16 = 11.5.

### B17 · Karp–Flatt from one measurement (L6)

A program achieves a measured speedup of 6.4 on 16 processors. What is the Karp–Flatt experimentally determined serial fraction e?

- A. 0.40
- B. 0.094
- C. 0.60
- D. 0.10

**Answer.** **D**. e = (1/6.4 − 1/16) / (1 − 1/16) = (0.15625 − 0.0625) / 0.9375 = 0.09375 / 0.9375 = 0.10. Option B forgets to divide by 1 − 1/N; option A is the efficiency 6.4/16.

### B18 · Reading the Karp–Flatt trend (L6)

Measured speedups for a fixed-size problem are S(2) = 1.923, S(4) = 3.571 and S(8) = 6.250. What does the Karp–Flatt metric say about the bottleneck?

- A. e rises with N, so parallel overhead is growing; cut communication and synchronisation
- B. e ≈ 0.04 at every N, so inherently sequential code is the limit; parallelise more of the code
- C. e falls with N, so the program shows super-linear caching effects
- D. e ≈ 0.96, so almost none of the program runs in parallel

**Answer.** **B**. N = 2: (0.5200 − 0.5)/0.5 = 0.040; N = 4: (0.2800 − 0.25)/0.75 = 0.040; N = 8: (0.16 − 0.125)/0.875 = 0.040. A constant e points to a fixed serial part, not to overhead that grows with N (A).

### B19 · Parallel sum cost (L6)

An array of n = 4,096 elements is summed on p = 64 processors: each processor sums its own chunk, then the partial sums are combined as a tree. Counting one step per addition level, what does O(n/p + log₂ p) give?

- A. 64
- B. 4,160
- C. 70
- D. 384

**Answer.** **C**. n/p = 4,096/64 = 64 steps for the chunks, plus log₂ 64 = 6 tree levels, so 70. Option A forgets the combine, and D multiplies the two terms instead of adding them.

### B20 · Designing for a cluster (L7)

An algorithm will run on a cluster of 32 nodes. Each node has its own private memory, and nodes are connected only by a network. Which concern most shapes the algorithm design?

- A. Cache coherence and lock contention on the single shared memory
- B. Partitioning data to maximise local work, sending explicit messages, and handling node failures
- C. Copying data between the CPU host and the GPU device with CUDA
- D. None: communication is implicit through ordinary reads and writes

**Answer.** **B**. That is distributed memory: no shared address space, so data must be partitioned and exchanged in explicit messages, and nodes can fail. Option A describes shared-memory challenges; D describes shared memory's implicit communication.

### B21 · Waiting on a Future (L7)

```java
ExecutorService ex = Executors.newFixedThreadPool(2);
Future<Integer> f = ex.submit(() -> slowCompute());
System.out.println(f.isDone());
System.out.println(f.get());
ex.shutdown();
```

`slowCompute()` takes several seconds. Which statement is correct?

- A. `isDone()` may print `false`; `get()` blocks until `slowCompute()` finishes, then returns its result
- B. `get()` returns `null` immediately if the task has not finished
- C. `submit()` runs `slowCompute()` on the main thread, so `isDone()` always prints `true`
- D. `get()` throws an exception because `shutdown()` has not been called yet

**Answer.** **A**. `submit` hands the task to a pool thread and returns a `Future` at once; `get()` waits for the result. It does not return `null` early (B), and `shutdown()` only stops new tasks being accepted.

### B22 · loopBound with 512-bit ints (L8)

A Java Vector API loop uses `IntVector.SPECIES_512` (512-bit vectors of 32-bit ints) on an array of length 2,050, with the usual main loop up to `species.loopBound(a.length)` followed by a scalar tail loop. What are the loop bound, the number of vector iterations and the number of scalar iterations?

- A. 2,050; 129 vector iterations (the last one partial); 0 scalar
- B. 2,048; 256 vector iterations; 2 scalar
- C. 2,032; 127 vector iterations; 18 scalar
- D. 2,048; 128 vector iterations; 2 scalar

**Answer.** **D**. Lanes = 512/32 = 16; loopBound = 2,050 − floorMod(2,050, 16) = 2,050 − 2 = 2,048, so 2,048/16 = 128 vector iterations and 2 scalar ones. Option B uses 8 lanes (a 256-bit species).

### B23 · Classifying a modern CPU (L8)

An 8-core desktop CPU runs 8 Java threads. Each core has AVX-512 units, and each thread uses vector instructions to add up its own chunk of an array. How does Flynn's taxonomy classify what is happening?

- A. MIMD across the cores, with SIMD inside each core
- B. Pure SIMD, because every thread performs additions
- C. MISD, because all threads work on the same array
- D. SISD, because each core runs one thread

**Answer.** **A**. Each core has its own control unit and program counter, so the cores together are MIMD, and each core's vector unit applies one instruction to many lanes (SIMD). The lecture notes that modern machines combine both this way.

### B24 · A branchy loop (L8)

```java
for (int i = 0; i < n; i++) {
    if (a[i] % 2 == 0) b[i] = a[i] * 3;
    else               b[i] = a[i] / 2;
}
```

Which SIMD challenge does this loop mainly raise?

- A. Data alignment: the loop cannot be vectorised unless `a` starts on a 64-byte boundary
- B. Loop-carried dependency: `b[i]` needs `b[i - 1]`
- C. Branching: lanes need different operations, so a SIMD version computes both results for every lane and uses a mask to pick one, wasting work
- D. Hardware lock-in: the modulo operator exists only in AVX

**Answer.** **C**. When elements take different control paths, SIMD loses efficiency: both `a*3` and `a/2` are computed for all lanes and blended by the comparison mask. There is no loop-carried dependency here, since each iteration reads only `a[i]` and writes only `b[i]`.

### B25 · CUDA global index (L9)

A 24 × 24 matrix (24 columns, stored row-major) is processed with 8 × 8 thread blocks. Using i = blockDim.x × blockIdx.x + threadIdx.x (column), j = blockDim.y × blockIdx.y + threadIdx.y (row) and global = i + j × N, which element does thread (5, 2) of block (2, 1) handle?

- A. 514
- B. 101
- C. 79
- D. 261

**Answer.** **D**. i = 8 × 2 + 5 = 21, j = 8 × 1 + 2 = 10, global = 21 + 10 × 24 = 261. Option A swaps rows and columns (10 + 21 × 24); B multiplies by the block width 8 instead of N = 24.

### B26 · Launch size for a 1D kernel (L9)

A CUDA `vectorAdd` kernel processes N = 10,000 elements with `threadsPerBlock = 256` and `blocksPerGrid = (N + threadsPerBlock − 1) / threadsPerBlock` (integer division). Each thread runs `if (i < N) C[i] = A[i] + B[i];`. How many blocks are launched, and how many threads do nothing?

- A. 40 blocks; 240 idle threads
- B. 39 blocks; 0 idle threads
- C. 40 blocks; 0 idle threads
- D. 41 blocks; 496 idle threads

**Answer.** **A**. (10,000 + 255)/256 = 10,255/256 = 40 (integer division), giving 40 × 256 = 10,240 threads, of which 240 fail `i < N`. Option B rounds down: 39 × 256 = 9,984 threads would leave 16 elements unprocessed.

### B27 · Cost of a divergent warp (L9)

On a GPU where a warp has one program counter (Pascal and earlier), a kernel contains:

```c
if (threadIdx.x % 2 == 0) { /* path X: 10 cycles */ }
else                       { /* path Y: 6 cycles  */ }
```

Half the threads in every warp take each path. Roughly how long does the warp spend in this branch region?

- A. 10 cycles
- B. 6 cycles
- C. 16 cycles
- D. 8 cycles

**Answer.** **C**. The warp diverges: path X runs with the odd threads idle, then path Y runs with the even threads idle, so the times add, 10 + 6 = 16. Option A assumes the two paths run at the same time, which is what SIMT divergence prevents.

### B28 · Finding data that moves (L10)

In a Distributed Shared Memory system, data migrates often between nodes. The locating servers do not record a fixed place for each datum; they keep a log of its last known location. Which data-location approach is this?

- A. Central server
- B. Dynamic distributed servers
- C. Home-based distribution
- D. Directory-based distribution

**Answer.** **B**. Dynamic distributed servers track the last known location, which is what migration needs. Home-based routes every request to a fixed origin node, which does not suit data that keeps moving.

### B29 · Counting OpenMP output (L10)

```c
omp_set_num_threads(4);
#pragma omp parallel
{
    printf("A\n");
    #pragma omp master
    printf("B\n");
}
printf("C\n");
```

How many times are A, B and C printed?

- A. A 4, B 4, C 4
- B. A 4, B 4, C 1
- C. A 1, B 1, C 1
- D. A 4, B 1, C 1

**Answer.** **D**. Every thread in the team runs the parallel block, so A prints 4 times; `master` runs only on thread 0, so B prints once; C is after the join, on the master alone. Option B ignores the `master` directive.

### B30 · Does the lock fix the order? (L10)

```java
static int i = 10;
static Lock lock = new ReentrantLock();

Thread a = new Thread(() -> {
    lock.lock();
    try { System.out.println("A reads " + i); Thread.sleep(100); i = 20; }
    catch (InterruptedException e) { }
    finally { lock.unlock(); }
});
Thread b = new Thread(() -> {
    lock.lock();
    try { System.out.println("B reads " + i); }
    finally { lock.unlock(); }
});
a.start();
b.start();
```

Is thread B guaranteed to print 20?

- A. Yes: `ReentrantLock` is fair by default, so A is served first
- B. Yes: `a` is started before `b`, so A always takes the lock first
- C. No: B can still see a half-finished update while A sleeps
- D. No: the lock makes A's read–sleep–write atomic, but if B takes the lock first it prints 10; forcing the order needs something like `a.join()` before starting B

**Answer.** **D**. A lock gives mutual exclusion, not ordering, so B prints 10 or 20 but never sees A's half-way state (which rules out C). Starting A first does not guarantee it reaches `lock()` first, and the default `ReentrantLock` is unfair.

### B31 · ForkJoin sum, new numbers (Lab 1)

A Fork/Join `RecursiveTask` sums an array of `arraySize = 64_000_000` elements. `compute()` runs a plain loop if `end - start <= THRESHOLD` with `THRESHOLD = 250_000`; otherwise it splits the range into two equal halves. Using the slide method, what is the serial fraction, and how many leaf tasks are created?

- A. 0.0039; 128 leaves
- B. 0.039; 256 leaves
- C. 0.0039; 256 leaves
- D. 0.0039; 255 leaves

**Answer.** **C**. Serial fraction = THRESHOLD / arraySize = 250,000 / 64,000,000 ≈ 0.0039 (Amdahl ceiling 1/0.0039 = 256). 64,000,000/2⁷ = 500,000 > 250,000, but /2⁸ = 250,000 ≤ 250,000, so depth 8 and 2⁸ = 256 leaves; 255 is the number of internal (split) tasks.

### B32 · Fork, then join too early (Lab 1)

A student rewrites the body of a Fork/Join sum task as:

```java
SumTask left = new SumTask(array, start, mid);
SumTask right = new SumTask(array, mid, end);
left.fork();
long leftSum = left.join();
long rightSum = right.compute();
return leftSum + rightSum;
```

What is the effect compared with the usual `fork(); compute(); join()` order?

- A. None: it is correct and just as fast
- B. The result is correct, but the right half does not start until the left half has finished, so there is little or no speedup
- C. `leftSum` is written by two threads, so the total is wrong
- D. It deadlocks, because a task cannot join a task it forked itself

**Answer.** **B**. `join()` waits for the left half, so `right.compute()` only starts afterwards and the two halves never overlap. Calling `compute()` on the right half before `join()` is what lets both halves run at the same time.

### B33 · Rows versus the inner dimension (Lab 6)

A Fork/Join matrix multiply computes `result[i][j] += A[i][k] * B[k][j]` with three nested loops. Version 1 gives each task a range of rows `i`. Version 2 instead gives each task a range of `k` values, and every task loops over all `i` and `j`. Neither uses a lock. Which statement is correct?

- A. Version 1 is safe because each task writes only its own rows; Version 2 races, because several tasks do `+=` on the same `result[i][j]`
- B. Version 1 needs a lock, Version 2 does not
- C. Both need a lock around every update of `result`
- D. Both are safe, because `result` holds doubles

**Answer.** **A**. Splitting by rows means no two tasks write the same cell of `result`. Splitting by `k` makes every task add into every cell, so read-modify-write updates are lost: a race.

### B34 · Gustafson on the matrix lab (Lab 6)

For the matrix multiplication, the serial fraction measured on the parallel run is 0.08 (parallel fraction 0.92). Using Gustafson–Barsis's law, what is the predicted speedup on P = 8 threads?

- A. 7.44
- B. 5.13
- C. 12.5
- D. 7.36

**Answer.** **A**. S = (1 − p) + p × N = 0.08 + 0.92 × 8 = 0.08 + 7.36 = 7.44. Option B is Amdahl's prediction, 1 / (0.08 + 0.115) = 5.13, which assumes a fixed problem size; D forgets to add the serial part.

### B35 · Speedup, efficiency and work (Lab 6)

The sequential 2000 × 2000 multiplication takes 48 s. With `ForkJoinPool(8)` it takes 7.5 s. What are the speedup, the efficiency and the work?

- A. S = 6.4, E = 0.8, W = 48 processor-seconds
- B. S = 6.4, E = 0.8, W = 60 processor-seconds
- C. S = 6.4, E = 1.25, W = 60 processor-seconds
- D. S = 0.156, E = 0.8, W = 60 processor-seconds

**Answer.** **B**. S = 48/7.5 = 6.4, E = 6.4/8 = 0.8, W = 8 × 7.5 = 60 processor-seconds; the 12 extra over the 48 s serial run is overhead and idle time. Option A gives the sequential work, not P × T_parallel.

### B36 · Sobel border pixels (Lab 7)

A Sobel edge detector runs on a 640 × 480 image (width 640, height 480):

```java
for (int y = 1; y < height - 1; y++)
    for (int x = 1; x < width - 1; x++) {
        // read the 3 × 3 neighbourhood of (x, y), write one output pixel
    }
```

How many output pixels does it compute?

- A. 307,200
- B. 306,081
- C. 304,964
- D. 305,920

**Answer.** **C**. The loops skip a 1-pixel border on every side: (640 − 2) × (480 − 2) = 638 × 478 = 304,964. Option A is the full image; B only drops one row and one column (639 × 479).

### B37 · Flynn classes of the two lab tasks (Lab 8)

In the lab's Task 1, a Vector API loop multiplies every element of an `int[]` by 3 using `IntVector` lanes. In Task 2, three different `Callable` tasks (sum, maximum, count of evens) run at the same time on a 3-thread `ExecutorService`, all reading the same array. How are the two tasks classified?

- A. Task 1 is SIMD; Task 2 is MIMD
- B. Task 1 is MIMD, because many lanes work at once; Task 2 is SIMD, because all tasks use the same array
- C. Both are SIMD
- D. Task 1 is SISD, because it is one loop; Task 2 is MISD

**Answer.** **A**. One multiply instruction applied to many lanes is single instruction, multiple data. Three independent instruction streams running at once on separate threads is multiple instruction, multiple data (task parallelism), even though they read the same array.

### B38 · Forgetting the tail loop (Lab 8)

```java
VectorSpecies<Integer> species = IntVector.SPECIES_256;   // 8 int lanes
int upper = species.loopBound(a.length);
for (int i = 0; i < upper; i += species.length()) {
    IntVector v = IntVector.fromArray(species, a, i);
    v.mul(3).intoArray(a, i);
}
// the scalar tail loop has been deleted
```

`a` has 21 elements. Which elements are left unmultiplied?

- A. None: `loopBound` rounds up and masks the last vector
- B. Only index 20
- C. Indices 0 to 4
- D. Indices 16 to 20

**Answer.** **D**. loopBound = 21 − floorMod(21, 8) = 21 − 5 = 16, so the vector loop covers indices 0–15 in 2 iterations and the 5 leftovers (16–20) needed the scalar tail. `loopBound` rounds down, never up.

### B39 · Parallelising the wrong loop (Lab 10)

A student parallelises a matrix-vector product y = A·x like this:

```c
for (int i = 0; i < m; i++) {
    #pragma omp parallel for
    for (int j = 0; j < n; j++)
        y[i] += A[i][j] * x[j];
}
```

What is the problem?

- A. None: each thread handles different `j` values, so no two threads touch the same data
- B. It is correct, only slower because a thread team is created for every row
- C. Threads working on the same row all do `y[i] +=` at once, which races; parallelise the outer `i` loop instead (or use a reduction)
- D. It deadlocks at the implicit barrier at the end of the inner loop

**Answer.** **C**. With the inner loop split, every thread updates the same `y[i]`, an unsynchronised read-modify-write. The lab splits the outer loop, so each `y[i]` is written by exactly one thread; option A overlooks that the threads share the write target.

### B40 · Static schedule assignment (Lab 10)

```c
omp_set_num_threads(4);
#pragma omp parallel for
for (int i = 0; i < 12; i++)
    printf("Iteration %d, executed by thread %d\n", i, omp_get_thread_num());
```

Assume the default static schedule, which splits the iterations into equal contiguous blocks. Which iterations does thread 2 execute?

- A. 2, 6 and 10
- B. 6, 7 and 8
- C. 8, 9, 10 and 11
- D. Whichever three it grabs first at run time

**Answer.** **B**. 12 iterations / 4 threads = 3 each in contiguous blocks: thread 0 gets 0–2, thread 1 gets 3–5, thread 2 gets 6–8. Option A is a round-robin (cyclic) deal, and D describes dynamic scheduling. The print order still varies between runs.
