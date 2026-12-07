# Concurrency syllabus

## The exam

| | |
| --- | --- |
| When | Thu 10 Dec, 12:30, Main Building EGO10 |
| Weight | 40% of the module (final written exam) |
| Format | **40 multiple-choice questions, 2.5 hours**, equal marks, one answer each, no negative marking (Review lecture, W12 p.18). Answers on the **bubble sheet only**: bring a black 2B pencil and an eraser. Quiz 2 "mimics the final exam questions". |
| Covered | **Lectures 1–10 (not MPI) and all labs** (see [LABS.md](LABS.md)). Web resources referred to in lectures are also examinable (L1 p.11) |
| Strategy | Mostly the same few things, done well: formulas with numbers, Foster step by step, spot-and-fix faults in code |

Priority: **★★★** computable or code-based, do first · **★★** compare and explain · **★** definitions, skim last.

## Syllabus

Tick a lecture only when you can do every "I can" line without notes.

### L6 · Complexity and performance ★★★

*What gets asked:* numeric questions on speedup, efficiency, work, Amdahl (Quiz 1 asked 45% parallelisable on 32 processors), Gustafson–Barsis and Karp–Flatt with its constant-vs-rising diagnosis, strong vs weak scaling and O(n/p + log p). Amdahl also appeared in L2 (p.40–47); both decks are merged here.

- I can compute speedup S = T₁/Tₚ and efficiency E = S/p, and spot super-linear speedup
- I can apply Amdahl: S = 1/((1−p) + p/N), and its limit 1/(1−p) (Quiz 1: 45% on 32 cores)
- I can apply Gustafson–Barsis: S = (1−p) + p×N, and say when it applies instead of Amdahl
- I can compute the Karp–Flatt serial fraction e and read constant vs rising e
- I can explain strong vs weak scaling and match each to Amdahl / Gustafson
- I can give the parallel sum cost O(n/p + log p) and work-efficiency

### L3 · Parallel algorithms and Foster ★★★

*What gets asked:* deriving the serial fraction from code and answering Foster's checklists item by item at every PCAM step (both lost marks in Assignment 1), plus the ForkJoin sum, RAW/WAR/WAW dependencies, static vs dynamic load balancing and the five patterns (Reflection recap).

- I can derive the serial fraction from code, block by block (lost marks in Assignment 1)
- I can describe the ForkJoin parallel sum and its threshold
- I can apply Foster's four steps (partitioning, communication, agglomeration, mapping) to a problem
- I can answer every checklist item at each step, explicitly (lost marks in Assignment 1)
- I can classify RAW / WAR / WAW dependencies
- I can compare static and dynamic load balancing and name the five algorithm patterns

### L4 · Common faults ★★★

*What gets asked:* read code, name the fault and fix it: race conditions (including check-then-act), deadlock (four conditions and how to break each), livelock, starvation; a semaphore trace; semaphore vs mutex vs monitor (the Reflection recap lists all four faults).

- I can read code and name the fault: race condition (incl. check-then-act), deadlock, livelock, starvation
- I can fix each one (lock, ordering, back-off with randomness, fairness)
- I can list the four deadlock conditions and how breaking each prevents it
- I can trace a semaphore and compare semaphore, mutex and monitor

### L10 · Shared-memory techniques ★★★

*What gets asked:* the shared-variable race and its lock fix, threads vs processes, the four DSM distribution strategies and five data-location approaches, OpenMP directives and fixing a racy sum with reduction, atomic or critical (revision practice Q20).

- I can show the shared-variable race and fix it with a lock
- I can compare threads and processes
- I can use OpenMP: parallel region, work-sharing (`for`, `sections`), synchronisation (`critical`, `atomic`, `barrier`)
- I can fix a racy sum with `reduction`, and say why it beats `critical`
- I can list the DSM distribution strategies and data-location approaches

### L5 · Scheduling and Reflection ★★

*What gets asked:* static vs dynamic vs real-time scheduling with their algorithms (round-robin and block assignments, EDF vs LLF, RMS), and the Reflection case study: dependent tasks, algorithm, synchronisation challenges, evaluation (Reflection p.8–10).

- I can compare static, dynamic and real-time scheduling
- I can work round-robin and block assignments, and EDF vs LLF vs RMS
- I can walk the Reflection case study: tasks, dependencies, algorithm, synchronisation, evaluation

### L9 · Vectors and GPUs ★★

*What gets asked:* vector vs scalar throughput and idle-lane arithmetic, challenges of vector processing, CPU vs GPU, SIMT and thread divergence, CUDA index and launch-size calculations, CUDA vs OpenCL.

- I can compute vector vs scalar throughput and idle lanes
- I can compare CPU and GPU architecture, and explain SIMT
- I can calculate a CUDA global index and launch size, and explain thread divergence
- I can compare CUDA and OpenCL

### L8 · SIMD and MIMD ★★

*What gets asked:* Flynn's taxonomy, SIMD vs MIMD architecture, lane counts and loopBound arithmetic, SIMD advantages and challenges, MIMD types and challenges (p.10, p.14, p.19, p.21–23, p.37).

- I can place an architecture in Flynn's taxonomy (SISD, SIMD, MISD, MIMD)
- I can compute lanes and the loop bound for a SIMD loop
- I can compare SIMD and MIMD, with advantages and challenges of each

### L2 · Parallelisable problems ★★

*What gets asked:* classifying problems as greatly/partially/not parallelisable with the reason, the three characteristics and the granularity trade-off, decomposition analysis, data vs task parallelism (all on the Reflection recap slide). Amdahl and scaling from this deck are covered once, in L6.

- I can classify a problem as greatly, partially or not parallelisable, with the reason
- I can explain decomposability, independence and granularity (the trade-off)
- I can compare data and task parallelism with an example each

### L7 · Multi-core architectures ★

*What gets asked:* SMP vs AMP vs heterogeneous, shared vs distributed vs hybrid memory and how each shapes algorithm design, thread vs task vs data parallelism with their Java tools (comparison tables p.7, p.35).

- I can compare SMP, AMP and heterogeneous cores
- I can compare shared, distributed and hybrid memory and how each shapes the algorithm
- I can match thread, task and data parallelism to their Java tools

### L1 · Overview and terminology ★

*What gets asked:* concurrency vs parallelism with an example of each, including the two-core "both" case, and the three challenges with their sub-issues (revision practice Q1–Q2; Reflection recap p.6).

- I can tell concurrency from parallelism with an example of each
- I can list the three challenges and their sub-issues

## Not examined

Module admin, hardware specs (Volta, SM internals), applications and benchmark lists, history.
