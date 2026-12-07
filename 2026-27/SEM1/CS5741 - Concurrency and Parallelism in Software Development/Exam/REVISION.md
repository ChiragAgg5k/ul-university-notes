# Concurrency

Exam Thu 10 Dec, 12:30: 40 MCQs, 2.5 h, Lectures 1–10 and all labs ([LABS.md](LABS.md)), bubble sheet with a 2B pencil. Fri 4 Dec: L6 + Amdahl (L2) + Foster (L3). Sun 6 Dec: L1–5. Mon 7 Dec: L6–10.
Assignment 1 feedback: derive serial fraction from code (Q8, Q9); answer every Foster checklist item per step (Q14, Q15).

## Lecture plan

### L1 · Concurrency vs parallelism
[Slides](pdf/cc/lecture-1-w01-terminology.pdf) · [Overview](pdf/cc/lecture-1-w01-overview.pdf) · Sun 6 Dec

Key: [Concurrency def p.7](pdf/cc/lecture-1-w01-terminology.pdf#page=7) · [Web server p.8](pdf/cc/lecture-1-w01-terminology.pdf#page=8)

Parallel computing: split a problem into tasks run at the same time to cut time to solution. Needs multiprocessor hardware plus parallel programming.

```text
Concurrency (1 core, interleaved)     Parallelism (2 cores, simultaneous)
core0: A A B B A B A                  core0: A A A A
                                      core1: B B B B
goal: task management, responsiveness goal: speed up computation
e.g. web server threads, UI thread    e.g. ML, graphics rendering
```

| Challenge | Sub-issues |
| --- | --- |
| Partitioning | granularity, load balancing |
| Communication | latency, overhead |
| Synchronisation | race conditions, deadlocks |

- Why bother: performance, responsiveness, resource use
- Assessment: 2 assignments × 30%, exam 40%

### L2 · Parallelisable problems
[Slides](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf) · Sun 6 Dec

Key: [Amdahl p.42](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf#page=42) · [Amdahl example p.44](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf#page=44) · [Granularity p.24](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf#page=24) · [Strong vs weak p.46](pdf/cc/lecture-2-w02-identifying-parallelisable-problems.pdf#page=46)

- Greatly: array sum. Partially: merge sort. Not: Fibonacci
- Characteristics: decomposability, independence (data vs task), granularity
- Data parallel: same op, different data
- Task parallel: different ops, maybe same data

```mermaid
flowchart LR
  A["Components analysis"] --> B["Dependency analysis"] --> C["Communication analysis"]
```

| | Fine-grained | Coarse-grained |
| --- | --- | --- |
| Tasks | many, small | few, large |
| Communication | frequent | infrequent |
| Overhead | higher | lower |
| Scalability | high | low |

```text
Amdahl, p = 0.8 (serial 20% caps at 5x)
f:   2     4     8     16    inf
S: 1.67   2.5   3.33   4     5     <- diminishing returns

Strong scaling: fixed size, more cores, less time  (Amdahl)
Weak scaling:   size grows with cores, same time   (Gustafson)
```

### L3 · Parallel algorithms and Foster
[Slides](pdf/cc/lecture-3-w03-parallel-algorithm.pdf) · Sun 6 Dec

Key: [Serial fraction p.10](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=10) · [Dependencies p.16](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=16) · [FDM p.24](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=24) · Checklists [P p.28](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=28) [C p.31](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=31) [A p.34](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=34) [M p.38](pdf/cc/lecture-3-w03-parallel-algorithm.pdf#page=38)

```java
class SumTask extends RecursiveTask<Long> {
  protected Long compute() {
    if (end - start <= THRESHOLD) return serialSum(); // leaf
    int mid = (start + end) / 2;
    SumTask left = new SumTask(array, start, mid);
    left.fork();                                       // async
    long right = new SumTask(array, mid, end).compute();
    return left.join() + right;                        // combine
  }
}
// serial fraction = THRESHOLD/arraySize = 100,000/100,000,000 = 0.001 (0.1%)
```

```text
Dependencies
RAW  true:   B reads after A writes
WAR  anti:   B writes after A reads
WAW  output: B writes after A writes
+ control dependency, resource dependency
```

```mermaid
flowchart LR
  S["Problem statement"] --> P["1 Partitioning: data or functional"]
  P --> C["2 Communication: local/global, structured/unstructured"]
  C --> A["3 Agglomeration: group for locality"]
  A --> M["4 Mapping: tasks to processors (NP-hard)"]
```

| Step | Checklist (answer each) |
| --- | --- |
| Partitioning | ≥10× tasks vs processors; similar sizes; tasks grow with problem; alternatives identified |
| Communication | similar comm ops per task; few neighbours; comms concurrent |
| Agglomeration | locality up, comm down; similar costs; still scales; code-change cost reasonable |
| Mapping | one and many tasks/processor; static and dynamic; central manager not bottleneck; dynamic costs evaluated |

- Mapping: regular → even/cyclic; irregular known → static; unknown → dynamic
- Sync: locks, barriers, atomics; risks deadlock, livelock, overhead
- Patterns: data, task, divide and conquer, pipeline, MapReduce

### L4 · Common faults
[Slides](pdf/cc/lecture-4-w04-common-faults.pdf) · Sun 6 Dec

Key: [Race p.6](pdf/cc/lecture-4-w04-common-faults.pdf#page=6) · [Semaphore p.14](pdf/cc/lecture-4-w04-common-faults.pdf#page=14) · [Deadlock p.23](pdf/cc/lecture-4-w04-common-faults.pdf#page=23) · [Livelock p.28](pdf/cc/lecture-4-w04-common-faults.pdf#page=28)

```text
Race: withdraw(600) || withdraw(500), balance 1000
T1: read 1000 ─ check ok ─────────── write 400
T2: ──── read 1000 ─ check ok ─ write 500
=> 1100 paid out, final balance depends on order
Fix: critical section  acquire -> execute -> release
```

```mermaid
flowchart LR
  T1["T1 holds r1"] -->|"waits for"| R2["r2"]
  R2 -->|"held by"| T2["T2 holds r2"]
  T2 -->|"waits for"| R1["r1"]
  R1 -->|"held by"| T1
```

| Mechanism | Guards |
| --- | --- |
| Semaphore | N resources (permit counter; binary/counting) |
| Mutex | one resource, ownership |
| Monitor | mutex + condition queue (wait/notify), `synchronized` |

- Deadlock: mutual exclusion, hold and wait, no preemption, circular wait
- Prevent: break one (all upfront, release if denied, lock order)
- Livelock: busy, no progress → timeout, random backoff, priority
- Starvation: greedy threads → fair `ReentrantLock`, aging, short sections
- Use `ConcurrentHashMap`, `CopyOnWriteArrayList`, immutables, `ThreadLocal`

### L5 · Reflection and scheduling
[Slides](pdf/cc/lecture-5-w05-scheduling-techniques.pdf) · [Reflection](pdf/cc/lecture-5-w05-reflection.pdf) · Sun 6 Dec

Key: [Static p.6](pdf/cc/lecture-5-w05-scheduling-techniques.pdf#page=6) · [Round-robin p.9](pdf/cc/lecture-5-w05-scheduling-techniques.pdf#page=9) · [Dynamic p.15](pdf/cc/lecture-5-w05-scheduling-techniques.pdf#page=15) · [Real-time p.23](pdf/cc/lecture-5-w05-scheduling-techniques.pdf#page=23)

Reflection: problem space (find parallelism) vs solution space (design algorithm). Is every problem worth parallelising? Case: 100M log records a day.

Scheduler goals: max throughput, min wait, min latency, max fairness.

```text
Round-robin T1..T6     Block [1..9]          Affinity
P1: T1 T4              P1: 1 2 3             same task -> same core
P2: T2 T5              P2: 4 5 6             (cache reuse)
P3: T3 T6              P3: 7 8 9
```

| | Static | Dynamic |
| --- | --- | --- |
| When assigned | before run | at runtime |
| Overhead | low/none | runtime cost |
| Suits | regular work | irregular, cloud |
| Algorithms | round-robin, block, affinity | work-stealing, LLF, EDF |
| Con | load imbalance | unpredictable |

- Hard real-time: miss = failure (braking)
- Soft real-time: misses tolerable (video)
- RMS: shorter period → higher priority; EDF

### L6 · Complexity and performance
[Slides](pdf/cc/lecture-6-w07-performance-measurement.pdf) · Fri 4 Dec

Key: [Parallel sum p.14](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=14) · [Work p.17](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=17) · [Speedup/efficiency p.22](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=22) · [Amdahl p.25](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=25) · [Gustafson p.29](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=29) · [Karp-Flatt p.32](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=32) · [K-F tables p.34](pdf/cc/lecture-6-w07-performance-measurement.pdf#page=34)

- Complexity: time, space, work, communication
- Big O worst case: x³+4x²+200x is O(x³)
- Speedup baseline: fastest known sequential algorithm
- E > 1: super-linear (caching effects)

```text
Parallel sum, n elements, p processors
[ chunk1 | chunk2 | chunk3 | chunk4 ]   O(n/p) each, in parallel
     \      /          \      /
      +                 +               log p combine levels
           \           /
                 +                      => O(n/p + log p)

T_parallel = sequential part + parallel part + overhead
                                (comms, redundant work, process creation)
```

```mermaid
flowchart TD
  K["Karp-Flatt e vs p"] --> F["e flat"]
  K --> R["e rising"]
  F --> F1["cause: inherently sequential code"]
  R --> R1["cause: parallel overhead too"]
```

### L7 · Multi-core architectures
[Slides](pdf/cc/lecture-7-w08-multi-core-architectures.pdf) · Mon 7 Dec

Key: [SMP/AMP p.9](pdf/cc/lecture-7-w08-multi-core-architectures.pdf#page=9) · [Shared memory p.14](pdf/cc/lecture-7-w08-multi-core-architectures.pdf#page=14) · [Distributed p.16](pdf/cc/lecture-7-w08-multi-core-architectures.pdf#page=16) · [ExecutorService p.29](pdf/cc/lecture-7-w08-multi-core-architectures.pdf#page=29)

- SMP (Symmetric MultiProcessing): identical cores, shared memory, one OS
- AMP (Asymmetric MultiProcessing): master–slave, specialised cores
- Heterogeneous: CPU (control) + GPU/FPGA (Field-Programmable Gate Array) (data)
- ARM (Advanced RISC Machines; RISC = Reduced Instruction Set Computer) big.LITTLE: performance + efficiency cores

```text
Shared                 Distributed              Hybrid
[C0][C1][C2][C3]       [C0+M] [C1+M]            node: [C C C]-[M]
   \  |  |  /             \     /  MPI            <---- network ---->
   [  memory  ]          [ network ]            node: [C C C]-[M]
+ easy                 + scalable               shared in node,
- cache coherence,     - explicit messages,     distributed across;
  contention, bandwidth  partitioning, faults   CPU<->GPU via CUDA/OpenCL
```

```java
ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> f = pool.submit(() -> compute());   // task parallelism
if (f.isDone()) System.out.println(f.get());         // also cancel()
pool.shutdown();
```

| Paradigm | Grain | Java |
| --- | --- | --- |
| Thread | fine, shared memory | `Thread`, OpenMP |
| Task | coarse, heterogeneous | `ExecutorService`, MPI |
| Data | homogeneous, massive | parallel streams |

### L8 · Data parallel 1: SIMD and MIMD
[Slides](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf) · Mon 7 Dec

Key: [SIMD p.7](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf#page=7) · [Flynn p.10](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf#page=10) · [Registers p.14](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf#page=14) · [loopBound p.19](pdf/cc/lecture-8-w09-data-parallel-techniques-part-1.pdf#page=19)

```text
SIMD: one control unit, one instruction, many lanes
          [ CU: ADD ]
        /    |    |    \
     [PE0][PE1][PE2][PE3]
      a0+b0 a1+b1 a2+b2 a3+b3

128-bit register = 2x64 | 4x32 | 8x16 | 16x8
Flynn: SISD  SIMD  MISD  MIMD  (instruction x data streams)
```

```java
VectorSpecies<Float> S = FloatVector.SPECIES_256;   // 8 lanes
int bound = S.loopBound(a.length);                  // 1010 -> 1008
int i = 0;
for (; i < bound; i += S.length())
  FloatVector.fromArray(S, a, i)
      .add(FloatVector.fromArray(S, b, i)).intoArray(c, i);
for (; i < a.length; i++) c[i] = a[i] + b[i];       // scalar tail
```

- Examples: ARM NEON, Intel AVX
- SIMD pros: throughput, fewer instructions, power
- SIMD cons: branching, alignment, applicability, hardware lock-in
- MIMD: own control units, shared or distributed memory
- MIMD cons: sync overhead, complexity, load balancing

### L9 · Data parallel 2: vectors and GPUs
[Slides](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf) · Mon 7 Dec

Key: [Vector registers p.14](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf#page=14) · [Challenges p.20](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf#page=20) · [SIMT p.26](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf#page=26) · [CUDA index p.33](pdf/cc/lecture-9-w10-data-parallel-techniques-part-2.pdf#page=33)

```text
256-bit register, 32-bit floats = 8 lanes
1000 elements / 8 = 125 cycles  (8x)
lanes: [x][x][x][x][x][x][x][x]
tail:  [x][x][ ][ ][ ][ ][ ][ ]  <- idle lanes

CPU: few strong cores, latency, branching
GPU: thousands of simple cores, throughput
```

```text
CUDA grid (blocks of threads)
i = blockDim.x*blockIdx.x + threadIdx.x   (column)
j = blockDim.y*blockIdx.y + threadIdx.y   (row)
global = i + j*N                          (N = columns)
```

- SIMT (NVIDIA Tesla): per-thread flow → divergence
- Volta GV100: 84 SMs; CUDA cores, Tensor Cores
- CUDA: `__global__` kernel, called from CPU
- OpenCL: vendor-agnostic
- Cons: complexity, CPU↔GPU memory bottleneck, power

### L10 · Shared-memory techniques
[Slides](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf) · Mon 7 Dec

Key: [Locks p.13](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf#page=13) · [DSM strategy p.19](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf#page=19) · [OpenMP p.28](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf#page=28) · [Directives p.30](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf#page=30) · [Reduction p.36](pdf/cc/lecture-10-w11-shared-memory-techniques.pdf#page=36)

- Thread: shares process memory. Process: own memory
- Locks: mutex, read-write (many readers, one writer), spinlock

```java
private final ReentrantLock lock = new ReentrantLock();
void update() {
  lock.lock();               // just before critical section
  try { counter++; }
  finally { lock.unlock(); } // always release
}
```

| DSM | Options |
| --- | --- |
| Distribution | fixed location, migration, read replication, full replication |
| Data location | central server, distributed servers, dynamic distributed, home based, directory based |

```c
#pragma omp parallel for reduction(+:sum)  // private copy, combined at end
for (int i = 0; i < N; i++) sum += a[i];
// also: sections, single, master, critical, atomic, barrier
```

## Formula sheet

`p` = parallel fraction in Amdahl/Gustafson, but number of processors in work/efficiency. Say which.

| Formula | Meaning | When |
| --- | --- | --- |
| S = T_seq / T_par | speedup | measured times |
| S(f) = 1 / ((1 − p) + p/f) | Amdahl | fixed size, strong scaling |
| S_max = 1 / (1 − p) | Amdahl limit | f → ∞ |
| S = (1 − p) + p × N | Gustafson-Barsis | size grows, weak scaling |
| E = S / N | efficiency, 0..1 (>1 super-linear) | per-processor use |
| W = N × T_par | work complexity | total processor time |
| ε = (1/S − 1/N) / (1 − 1/N) | Karp-Flatt | diagnose bottleneck |
| serial = THRESHOLD / arraySize | ForkJoin serial fraction | from code |
| O(n/p + log p) | parallel sum | complexity |
| loopBound = len − floorMod(len, vlen) | vector main loop end | Java Vector API |
| lanes = register bits / element bits | vector length | SIMD |
| i + j × N | CUDA global index | 2D grid |

Worked examples (from slides):

- Amdahl p = 0.8: S(2) = 1.67, S(4) = 2.5, S(8) = 3.33, S(16) = 4, max 5
- Amdahl limit p = 0.8: 1 / 0.2 = 5
- Gustafson p = 0.8, N = 4: 0.2 + 3.2 = 3.4
- Speedup/efficiency n = 1,000,000, N = 4: T_par = 250,000, S = 4, E = 1
- Work, squares sum, N = 10: W_seq = 2,000,000, T_par = 200,000, S = 10
- Karp-Flatt S = 5, N = 8: (0.2 − 0.125) / 0.875 ≈ 0.086
- Karp-Flatt tables: ε = 0.1 flat → sequential part; 0.07 → 0.1 rising → overhead
- ForkJoin: 100,000 / 100,000,000 = 0.001
- Parallel sum: n/p chunks then log p combine steps
- loopBound: 1010 − floorMod(1010, 8) = 1008
- Lanes: 128 / 32 = 4
- CUDA: thread (0,0) of block (1,1) → i = blockDim.x, j = blockDim.y

## Practice

### Q1 · Concurrency vs parallelism
Define both, one example each. Concurrency on a single core?

**Answer.**

- Concurrency: progress many tasks, interleaved. Web server threads, UI
- Parallelism: simultaneous on many cores. ML, rendering
- Single core: yes, time-sliced = concurrent, not parallel
- Lab 1: `static synchronized` sum → concurrent, not parallel

### Q2 · Three challenges
Name the three challenges every parallel design must solve (L1 p.19), and give two sub-issues for each.

**Answer.**

- Partitioning: granularity, load balancing
- Communication: latency, overhead
- Synchronisation: race conditions, deadlocks

### Q3 · Granularity
Fine vs coarse with examples. Why is Fibonacci not parallelisable?

**Answer.**

```text
Fine:   matrix add 1000x1000 -> 1,000,000 tasks; overhead up, scalability up
Coarse: matrix mult -> 4 quarter tasks;          overhead down, scalability down
Too fine = overhead; too coarse = idle resources
Fibonacci: F(n) <-RAW- F(n-1) <-RAW- F(n-2) ... no independent tasks
```

### Q4 · Amdahl, strong scaling
p = 0.9. Speedup and efficiency on 8 and 16 processors; maximum.

**Answer.**

```text
S(8)  = 1/(0.1 + 0.1125)  = 1/0.2125  = 4.71   E = 0.588
S(16) = 1/(0.1 + 0.05625) = 1/0.15625 = 6.4    E = 0.40
max   = 1/0.1 = 10
8 -> 16 cores: +1.69 speedup, efficiency falls (diminishing returns)
```

### Q5 · Gustafson vs Amdahl
p = 0.9, N = 8. Gustafson speedup; why it differs from Q4.

**Answer.**

```text
S = 0.1 + 0.9 x 8 = 7.3   vs Amdahl 4.71
Amdahl:    fixed size, strong scaling, serial share grows
Gustafson: parallel part grows with N, weak scaling, serial share shrinks
```
Amdahl limitation: problem size often grows in large systems.

### Q6 · Speedup, efficiency, work
T_seq = 120 s; T_par = 20 s on 8 processors.

**Answer.**

```text
S = 120/20 = 6
E = 6/8 = 0.75
W = 8 x 20 = 160 processor-s  vs 120 s sequential
gap 40 = sequential part + overhead  ("overhead time" framing not in slides)
```

### Q7 · Karp-Flatt
(a) S = 6, N = 8. (b) S(2) = 1.9, S(4) = 3.4, S(8) = 5.5: ε each, and the cause.

**Answer.**

```text
(a) (1/6 - 1/8)/(1 - 1/8) = 0.04167/0.875 = 0.0476
(b) N=2: (0.52632 - 0.5)/0.5    = 0.0526
    N=4: (0.29412 - 0.25)/0.75  = 0.0588
    N=8: (0.18182 - 0.125)/0.875 = 0.0649
ε rising -> parallel overhead contributes (flat would mean sequential code)
```

### Q8 · Serial fraction from ForkJoin code

```java
int arraySize = 50_000_000;
static final int THRESHOLD = 500_000;  // compute(): leaf sums if size <= THRESHOLD, else fork/join halves
```
Serial fraction (slide method), S(8), maximum.

**Answer.**

```text
serial = THRESHOLD/arraySize = 500,000/50,000,000 = 0.01  -> p = 0.99
S(8)   = 1/(0.01 + 0.99/8) = 1/0.13375 = 7.48
max    = 1/0.01 = 100
Lower THRESHOLD -> smaller estimate but more tasks, more overhead
```

### Q9 · Serial fraction by counting work

```java
for (i < N) data[i] = load(i);                   // A: 1 unit, serial
pool.parallelFor(0, N, i -> out[i] = transform(data[i])); // B: 8 units
for (i < N) total += out[i];                     // C: 1 unit, serial
```
(a) Fractions. (b) S(4), S(8), max. (c) C becomes a parallel reduction: redo.

**Answer.**

```text
| block | runs     | cost |
| A     | serial   | 1N   |
| B     | parallel | 8N   |
| C     | serial   | 1N   |   total 10N
(a) serial = 2N/10N = 0.2, p = 0.8   (N cancels)
(b) S(4) = 1/(0.2+0.2) = 2.5; S(8) = 1/(0.2+0.1) = 3.33; max = 5
(c) serial = 1N/10N = 0.1, p = 0.9; S(8) = 1/0.2125 = 4.71; max = 10
```
Method: list blocks, mark serial/parallel, cost, divide. Timings only to check (Karp-Flatt).

### Q10 · Spot the race

```java
void withdraw(int amount) {
  if (balance >= amount) balance = balance - amount;   // balance = 1000
} // Thread A: withdraw(600)   Thread B: withdraw(500)
```

**Answer.**

```text
A: check(1000 ok) ............ write 400
B: ....... check(1000 ok) ............. write 500
-> 1100 paid; final 400 or 500 (lost update), or -100 if B reads after A writes
correct: one succeeds, one refused
```
Fix: make check+update a critical section.

```java
synchronized void withdraw(int amount) { ... }        // monitor
lock.lock(); try { /* check + update */ } finally { lock.unlock(); }
```
Binary semaphore also works. Best: avoid shared mutable data.

### Q11 · Spot the deadlock

```java
t1: synchronized (r1) { sleep(50); synchronized (r2) { work(); } }
t2: synchronized (r2) { sleep(50); synchronized (r1) { work(); } }
```
Explain with the four conditions; fix.

**Answer.**

```text
t1 holds r1 --wants--> r2 (held by t2) --wants--> r1   circular
Mutual exclusion: monitor held by one thread
Hold and wait:    holds one, waits for other
No preemption:    lock cannot be taken away
Circular wait:    t1 -> t2 -> t1
```
Fix: lock ordering (both take r1 then r2). Or acquire all upfront, or `tryLock` with timeout and release.

### Q12 · Livelock vs starvation
Distinguish from deadlock; two remedies each.

**Answer.**

| | State | Remedies |
| --- | --- | --- |
| Deadlock | blocked forever, mutual waiting | break a condition |
| Livelock | busy reacting, no progress | timeout/retry limit, random backoff, priority |
| Starvation | always denied, greedy threads | fair `ReentrantLock`, aging, short critical sections |

### Q13 · Counting semaphore trace
3 permits, connection pool. T1–T4 `acquire()`, then T2 `release()`.

**Answer.**

```text
start 3
T1 acquire -> 2
T2 acquire -> 1
T3 acquire -> 0
T4 acquire -> blocks (0)
T2 release -> permit to T4, T4 runs (0; T1,T3,T4 inside)
binary (0/1) semaphore ~ mutex
```

### Q14 · Foster PCAM with checklists
4096×4096 image: 3×3 blur (from input image), then 256-bin histogram. 8-core shared memory. Design with Foster; alternatives; every checklist item.

**Answer.**

```text
pixel tasks (16.8M) -> row blocks -> 8 cores
[blur + hist per pixel] -> [64-row chunks, private hist] -> [static block / work-stealing]
```
- **P**: domain decomposition, task = 1 output pixel (16.8M). Alternatives: pixel, row (4096), 64×64 tiles, pipeline (2 tasks, rejected)
  - ≥10× tasks? 16.8M ≫ 80, yes
  - Equal size? 9 reads each, yes
  - Grows with problem? more pixels, yes
  - Alternatives? pixel, row, tile, pipeline, yes
- **C**: blur = local, structured stencil, read-only input (no RAW). Histogram = global reduction. Alternatives: shared + lock/atomic vs private + merge → private
  - Equal comm ops? 8 reads + 1 contribution (edges fewer), yes
  - Few neighbours? 8, yes
  - Concurrent? blur yes; merge as tree or 8 × 256 adds
- **A**: row blocks (512 static or 64-row chunks). Alternatives: tiles (fewer boundary pixels, non-contiguous) vs rows (cache-friendly) → rows
  - Locality up? only 2 boundary rows shared, yes
  - Similar costs? equal rows, yes
  - Still scales? yes with fixed 64-row chunks
  - Code change reasonable? row loop takes a range, yes
- **M**: one task/core static block vs many chunks dynamic (work-stealing). Uniform work → static
  - One and many per processor? yes
  - Static and dynamic? yes
  - Central manager bottleneck? none
  - Dynamic costs evaluated? chunk count vs overhead, benchmark
- Serial from code: histogram merge + setup, tiny → p ≈ 1

### Q15 · Foster on word count
Apply four steps to counting each word in a large text dataset; name the pattern.

**Answer.**

```mermaid
flowchart LR
  D["Dataset"] --> C1["chunk 1: local map"]
  D --> C2["chunk 2: local map"]
  D --> C3["chunk n: local map"]
  C1 --> R["Reduce: sum per word"]
  C2 --> R
  C3 --> R
```
- P: fixed-size byte chunks ≫ cores, similar size; alternatives per line, file, word
- C: chunks independent; one global, unstructured reduction
- A: many chunks per worker, one local hash map each
- M: uneven files → dynamic (work-stealing / task queue)
- Pattern: MapReduce. Shared map → `ConcurrentHashMap`

### Q16 · Scheduling
(a) Round-robin T1–T7 on P1–P3. (b) Block [1..10] on 3. (c) When dynamic; two algorithms. (d) RMS.

**Answer.**

```text
(a) P1: T1 T4 T7   P2: T2 T5   P3: T3 T6
(b) P1: 1..4   P2: 5..7   P3: 8..10   uneven -> idle processors
(c) irregular/unknown task times, changing resources (cloud)
    work-stealing, LLF, EDF; cost: overhead, unpredictable
(d) RMS: real-time, shorter period = higher priority
```

### Q17 · SIMD lanes
(a) 32-bit ints in 128 bits? (b) 256-bit `FloatVector`, 1010 floats: `loopBound`? (c) 512-bit, 16-bit values, 10,000 elements?

**Answer.**

```text
(a) 128/32 = 4 lanes
(b) vlen = 8; 1010 - floorMod(1010, 8) = 1008; 2 left -> scalar tail
(c) 512/16 = 32 lanes; 312 full ops = 9,984; 16 left -> idle lanes (mask or tail)
```

### Q18 · CUDA indexing
16×16 matrix, 4×4 blocks. Thread (2,1) of block (2,3)?

**Answer.**

```text
i = 4x2 + 2 = 10   (column)
j = 4x3 + 1 = 13   (row)
global = 10 + 13x16 = 218
```

### Q19 · Architectures, Flynn, SIMT
(a) Shared vs distributed vs hybrid. (b) SIMD vs MIMD vs SIMT. (c) Why are GPUs poor at branchy code?

**Answer.**

| | Shared | Distributed | Hybrid |
| --- | --- | --- | --- |
| Memory | one physical | private per node | shared in node, distributed across |
| Comms | implicit | MPI messages | both, CUDA/OpenCL |
| Pro | easy | scalable, no contention | scalable |
| Con | coherence, contention, bandwidth | complexity, partitioning, faults | two models, data movement |

- SIMD: one CU, same instruction, many data (AVX, NEON)
- MIMD: own CUs, different instructions (multicore, clusters)
- SIMT: one instruction, many threads, own flow
- (c) branches → thread divergence; CPU suits latency/branching

### Q20 · OpenMP race

```c
int sum = 0;
#pragma omp parallel for
for (int i = 0; i < N; i++) sum += a[i];
```
(a) Bug? (b) Three fixes ranked. (c) Four DSM strategies; Fixed Location drawback.

**Answer.**

```c
// (a) shared sum, unsynchronised read-modify-write -> race, wrong total
// (b) best to worst
#pragma omp parallel for reduction(+:sum)   // private copies, combined at end
#pragma omp atomic                          // light lock on one update
#pragma omp critical                        // serialises every iteration
```
(c) Fixed location, migration, read replication, full replication. Fixed location: home node bottleneck, single point of failure.
