# Concurrency labs

The Review lecture (W12) says the exam covers **Lec 1–10 and all labs**. A Quiz 2 question came straight from lab code. For each lab: what it asks, the code it gives, and what a question could test.

Exam: **40 MCQs, 2.5 h**, 40% of the module, one answer each, no negative marking. Answers on the **bubble sheet only**: bring a **black 2B pencil** and an eraser.

| Lab | Topic | Lecture | Given code |
| --- | --- | --- | --- |
| 1 | Sequential vs concurrent vs parallel | L1 | `SequentialSum`, `SeqAndConcurrentSum`, `ParallelSum` |
| 2 | Decomposition, Amdahl | L2 | `TemperatureAnalysisSerial` |
| 3 | Foster, parallel merge sort | L3 | `ParallelMergeSort` |
| 4 | Race, deadlock, livelock, starvation | L4 | `DeadlockDemo`, `LivelockDemo`, `StarvationDemo` |
| 5 | Static vs dynamic scheduling | L5 | `SerialImageProcessing` |
| 6 | Complexity, Amdahl, Gustafson, Karp–Flatt | L6 | `SequentialMatrixMultiplication`, `ParallelMatrixMultiplication` |
| 7 | Thread, task and data paradigms | L7 | `EdgeDetection` (Sobel) |
| 8 | SIMD and MIMD | L8 | outline only (Vector API) |
| 10 | OpenMP | L10 | `iterations.c`, `matrixVectorMultiplication.c`, `histogram.c` |

Lab 9 was reserved (no lab).

## Lab 1 · Sequential vs concurrent vs parallel

[Handout](../Lab%2001/Handout/Lab%201%20-%20Sequential%20vs%20Concurrent%20vs%20Parallel.pdf) · Tasks: run all three, change `arraySize` (100M → 200M), change `numOfThreads` (2 → 3 or more), tune `THRESHOLD`.

### SeqAndConcurrentSum: the trap

```java
private static long sum = 0;                       // shared by all threads

int chunkSize = array.length / numOfThreads;      // numOfThreads = 2
for (int i = 0; i < numOfThreads; i++) {
    int start = i * chunkSize;
    int end = (i == numOfThreads - 1) ? array.length : start + chunkSize;  // last thread takes the remainder
    threads[i] = new Thread(() -> addRange(array, start, end));
    threads[i].start();
}
for (Thread t : threads) t.join();

private static synchronized void addRange(int[] array, int start, int end) {
    for (int i = start; i < end; i++) sum += array[i];
}
```

- `addRange` is **`static synchronized`**: it locks the class, so only **one thread at a time** runs the whole loop. The threads take turns: **concurrent, not parallel**. The sum is correct, but there is no speedup, and thread start-up makes it slower than sequential.
- Remove `synchronized` and `sum += …` becomes a **race condition** (read-modify-write on a shared variable): the total comes out wrong and changes between runs.
- Fix that is both correct and fast: each thread sums into a **local** variable, then adds it to the shared total once (inside a lock), or stores it in `partial[i]` and `main` adds them after `join()`.
- More threads than cores gives no extra speedup: threads just time-share the cores.

### ParallelSum: ForkJoin

```java
ForkJoinPool pool = new ForkJoinPool();            // parallelism = number of cores
long sum = pool.invoke(new SumTask(array, 0, array.length));

class SumTask extends RecursiveTask<Long> {        // RecursiveTask returns a value
    static final int THRESHOLD = 100_000;
    protected Long compute() {
        if (end - start <= THRESHOLD) { /* plain loop */ }
        int mid = (start + end) / 2;
        leftTask.fork();                          // left runs asynchronously
        long right = rightTask.compute();         // this thread does the right half itself
        long left = leftTask.join();              // wait for the left half
        return left + right;
    }
}
```

- 100M elements, THRESHOLD 100,000 → halve 10 times → **1024 leaf tasks** of about 97,656 elements.
- Slide method: serial fraction = THRESHOLD / arraySize = 0.001.
- `fork()` one half, `compute()` the other, then `join()`: the current thread stays busy instead of waiting.
- THRESHOLD too small → too many tiny tasks, overhead dominates; too large → too few tasks, idle cores. That is the granularity trade-off.
- Time is measured with `System.nanoTime()` and printed in ms (`/ 1_000_000`).

## Lab 2 · Identifying parallelisable problems

[Handout](../Lab%2002/Handout/Lab%202.pdf) · `temperature[city][reading]`, 50 × 50 (cities = readings so the matrix can be multiplied by itself). Tasks: decomposition analysis, then Amdahl for the speedup and the maximum.

```java
double avg = calculateAverageTemperature(temperatures);   // two nested loops: O(n²)
multiplyReadings(temperatures, temperatures);             // three nested loops: O(n³)
```

| Part | Kind of parallelism | How |
| --- | --- | --- |
| Average of all readings | **data** | split the rows (cities) across threads, each sums its rows, then add the partial sums (a reduction) |
| Matrix × itself | **data** | each thread computes a block of result rows; no two threads write the same cell |
| Average and multiply together | **task** | the two computations don't depend on each other, so they can run at the same time |

- Serial parts: generating the array with one `Random`, combining the partial sums, printing.
- The multiplication dominates the run time (O(n³) against O(n²)), so the parallel fraction is high and grows with n.
- `calculateAverageTemperature` keeps `total` as an `int`: fine at 50 × 50, but it can overflow for a much larger array. Use a `long`.

## Lab 3 · Foster and parallel merge sort

[Handout](../Lab%2003/Handout/Lab%203.pdf) · Sort transaction amounts (1–999) with a parallel sort designed with Foster's four steps.

```java
static final int SEQ_THRESHOLD = 1 << 14;            // 16,384: AGGLOMERATION

ForkJoinPool.commonPool().invoke(new SortTask(a, 0, a.length));   // MAPPING

class SortTask extends RecursiveAction {             // RecursiveAction: no return value
    protected void compute() {
        int size = hi - lo;
        if (size <= SEQ_THRESHOLD) { Arrays.sort(a, lo, hi); return; }
        int mid = lo + (size >>> 1);                 // PARTITIONING: halves
        invokeAll(left, right);                      // both halves in parallel
        merge(a, lo, mid, hi);                       // COMMUNICATION: after both finish
    }
}
```

| Foster step | In the code |
| --- | --- |
| Partitioning | recursively split `[lo, hi)` into halves (domain decomposition) |
| Communication | the **merge**: a parent needs both sorted halves; uses a local buffer, so no sharing between tasks |
| Agglomeration | below `SEQ_THRESHOLD` (16,384), sort sequentially with `Arrays.sort` instead of splitting further |
| Mapping | Fork/Join's work-stealing pool assigns tasks to threads |

- `1 << 14` = 2¹⁴ = 16,384. `size >>> 1` is size / 2 (unsigned shift). `lo + (hi − lo)/2` avoids the overflow that `(lo + hi)/2` can hit on huge arrays.
- n = 1,000,000: 1,000,000 / 2⁶ = 15,625 ≤ 16,384 → depth 6 → **64 leaves**.
- The final merge of the two big halves is done by **one** thread in O(n): a serial step that limits speedup.
- `RecursiveTask<V>` returns a value (Lab 1's sum); `RecursiveAction` does not (sorting works in place).
- `invokeAll(left, right)` forks both and waits for both.

## Lab 4 · Common faults

[Handout](../Lab%2004/Handout/Lab%204.pdf)

### Race condition (write it yourself)

Two threads each run `counter++` 1000 times. Without synchronisation the result is **less than 2000**: `counter++` is read, add, write, so two threads can read the same old value and one update is lost. Fix: `synchronized` method or block, or `AtomicInteger.incrementAndGet()`.

### DeadlockDemo

```java
Thread 1: synchronized (lock1) { sleep(50); synchronized (lock2) { … } }
Thread 2: synchronized (lock2) { sleep(50); synchronized (lock1) { … } }
```

Prints `Thread 1: Holding lock 1...` and `Thread 2: Holding lock 2...`, then **hangs forever**: each holds one lock and waits for the other's (circular wait). The `sleep(50)` makes sure both grab their first lock first.

Fix: **both threads take the locks in the same order** (lock1, then lock2). That breaks the circular-wait condition. Alternative: `ReentrantLock.tryLock(timeout)` and back off.

### LivelockDemo

```java
Thread 1: while (r1.available || r2.available) {
              if (r1.available) { print("Offering resource 1"); r1 = false; r2 = true; } sleep(100); }
Thread 2: while (r1.available || r2.available) {
              if (r2.available) { print("Offering resource 2"); r2 = false; r1 = true; } sleep(100); }
```

Each thread keeps "politely" giving its resource back and making the other one available. One of the two flags is always `true`, so neither loop ever ends: the threads stay **busy and keep printing, but make no progress**. That is livelock, not deadlock (in deadlock the threads are blocked and print nothing).

Fix: break the symmetry: random back-off before retrying, a priority or order (one thread always goes first), or a real lock so one thread takes both resources. (The flags are not `volatile` either, so one thread may not even see the other's update.)

### StarvationDemo

```java
greedy: synchronized (lock) { print("High-priority task running..."); Thread.sleep(10000); }
normal: for 10 times: synchronized (lock) { print("Low-priority task running..."); }
```

The greedy thread **sleeps for 10 s while holding the lock**: `Thread.sleep` does **not** release a monitor (`wait()` does). The normal thread is blocked the whole time. If the greedy thread kept re-acquiring the lock, the normal one could wait forever: starvation.

Fix (hint in the handout): **`new ReentrantLock(true)`**, a **fair** lock that grants the lock to the longest-waiting thread; also keep the critical section short (no sleeping while holding the lock). `synchronized` gives no fairness guarantee.

## Lab 5 · Static vs dynamic scheduling

[Handout](../Lab%2005/Handout/Lab%205.pdf) · Convert a serial grayscale filter to parallel, two ways.

```java
int rgb = image.getRGB(x, y);
int gray = (int)(0.2989 * ((rgb >> 16) & 0xFF)     // red
               + 0.5870 * ((rgb >> 8) & 0xFF)      // green
               + 0.1140 * (rgb & 0xFF));           // blue
outputImage.setRGB(x, y, (gray << 16) | (gray << 8) | gray);
```

| | Static | Dynamic |
| --- | --- | --- |
| How | 4 threads, image split into **4 equal row chunks**, fixed before running | `ForkJoinPool` with 4 threads, chunks of **≤ 100 rows**, handed out as threads become free (work stealing) |
| Overhead | lowest | more tasks to create and steal |
| Best when | every chunk costs the same | chunk costs vary, or cores are shared/uneven |

- Here every pixel costs the same, so static is already well balanced; dynamic mainly adds overhead unless chunks are tuned.
- Each pixel is written by exactly one thread, so no lock is needed.
- `(rgb >> 16) & 0xFF` extracts red, `>> 8` green, no shift blue.
- Timed with `System.currentTimeMillis()`.

## Lab 6 · Complexity and performance measurement

[Handout](../Lab%2006/Handout/Lab%206.pdf) · n × n matrix multiplication, n = 500, 1000, 2000; `ForkJoinPool(P)` with P = 2, 4, 8.

```java
static final int THRESHOLD = 100;                       // rows per leaf task
ForkJoinPool pool = new ForkJoinPool(2);                // P = 2, 4, 8

protected void compute() {                              // RecursiveAction over rows [start, end)
    if (end - start <= THRESHOLD) { for i in [start,end): for j: for k: result[i][j] += A[i][k] * B[k][j]; }
    else { invokeAll(new Task(start, mid), new Task(mid, end)); }
}
```

- Sequential complexity: three nested loops of n → **O(n³)**.
- Parallel version: the **work is still O(n³)**; the run time is roughly **O(n³ / P)** plus overhead. Parallelism divides by a constant, so the Big-O class does not change.
- Splitting by **rows**: each task writes only its own rows of `result`, so no race and no lock.
- n = 500, THRESHOLD 100: 500 → 250 → 125 → 62/63 → **8 leaf tasks**.
- Measured speedup = T_sequential / T_parallel.

With f = 0.95 (s = 0.05):

| P | Amdahl 1/(s + f/P) | Gustafson s + f·P |
| --- | --- | --- |
| 2 | 1/(0.05 + 0.475) = **1.90** | 0.05 + 1.90 = **1.95** |
| 4 | 1/(0.05 + 0.2375) = **3.48** | 0.05 + 3.80 = **3.85** |
| 8 | 1/(0.05 + 0.11875) = **5.93** | 0.05 + 7.60 = **7.65** |
| ∞ | 1/0.05 = **20** | grows without limit |

- Gustafson is **more optimistic**: it assumes the problem grows with P, so the serial part shrinks in proportion.
- Karp–Flatt e = (1/S − 1/P) / (1 − 1/P) from the **measured** S. If e stays about the same as P grows → the **serial part** is the limit. If e **rises** with P → **parallel overhead** (task creation, synchronisation, memory bandwidth) is the limit.

## Lab 7 · Thread, task and data parallelism

[Handout](../Lab%2007/Handout/Lab%207.pdf) · Parallelise Sobel edge detection three ways, 4 threads each.

| Paradigm | Java | Shape |
| --- | --- | --- |
| **Thread** | `new Thread(…)`, `start()`, then `join()` each | you create the threads; height / 4 rows each |
| **Task** | `Executors.newFixedThreadPool(4)`, `submit(…)` → `Future<?>`, `future.get()` | you create tasks; the pool reuses its threads |
| **Data** | `ForkJoinPool`, `RecursiveAction` splitting the image region, `pool.invoke(task)` | the data is split recursively; work stealing balances it |

```java
int[][] sobelX = {{-1,0,1},{-2,0,2},{-1,0,1}};
int[][] sobelY = {{1,2,1},{0,0,0},{-1,-2,-1}};
for (int y = 1; y < height - 1; y++)                    // skips the 1-pixel border
  for (int x = 1; x < width - 1; x++) {
    // 3 × 3 neighbourhood: pixelX += gray * sobelX[..], pixelY += gray * sobelY[..]
    int magnitude = (int) Math.sqrt(pixelX * pixelX + pixelY * pixelY);
    magnitude = Math.min(255, Math.max(0, magnitude));  // clamp 0–255
  }
```

- Each output pixel reads its 3 × 3 neighbours from `grayImage` (read-only) and writes one pixel of `result`. Chunks read across their borders, but no two threads write the same pixel, so no lock is needed. Writing **in place** into the input image would be a race.
- This grayscale step uses the plain average `(r + g + b) / 3`; Lab 5 used weighted luminance.
- Thread parallelism costs the most code; ExecutorService manages a reusable pool; Fork/Join adapts the split to the data.

## Lab 8 · SIMD and MIMD

[Handout](../Lab%2008/Handout/Lab%208.pdf) · Sensor readings array. SIMD = **S**ingle **I**nstruction, **M**ultiple **D**ata; MIMD = **M**ultiple **I**nstruction, **M**ultiple **D**ata.

### Task 1: SIMD with the Vector API (multiply every value by 3)

```java
import jdk.incubator.vector.*;
static void vectorMultiply(int[] a) {
    VectorSpecies<Integer> species = IntVector.SPECIES_PREFERRED;   // widest vector the CPU supports
    int i = 0;
    int upper = species.loopBound(a.length);                       // largest multiple of the lane count ≤ length
    for (; i < upper; i += species.length()) {
        IntVector v = IntVector.fromArray(species, a, i);          // load a block of lanes
        v.mul(3).intoArray(a, i);                                  // the two TODOs: multiply every lane, store back
    }
    for (; i < a.length; i++) a[i] *= 3;                           // scalar tail for the leftovers
}
```

- `[2, 4, 6, 8, 10, 12, 14, 16]` → `[6, 12, 18, 24, 30, 36, 42, 48]`.
- 256-bit vectors hold 8 ints, so length 17 → 2 vector steps (16 elements) + 1 tail element. Lengths 8, 17 and 1,000,003 test that the tail loop is right.
- The Vector API is **incubating**: compile and run with `--add-modules jdk.incubator.vector`.
- One instruction (multiply) applied to many lanes at once = SIMD.

### Task 2: MIMD with ExecutorService

```java
ExecutorService pool = Executors.newFixedThreadPool(3);
Future<Long>    sum   = pool.submit(() -> /* sum of all values */);
Future<Integer> max   = pool.submit(() -> /* maximum */);
Future<Long>    evens = pool.submit(() -> /* count of even values */);
// sum.get(), max.get(), evens.get(); then pool.shutdown()
```

- Three **different** instruction streams (`Callable` tasks) on the same data at the same time = MIMD (task parallelism).
- The array is only **read**, so no synchronisation is needed.
- The tasks may **finish in a different order** each run (the scheduler decides), but each result is always the same.
- Pool size 1 → the tasks run one after another; 2 → two at a time. On a small input, thread overhead can make "concurrent" no faster: concurrency doesn't guarantee speedup.

## Lab 10 · OpenMP

[Handout](../Lab%2010/Handout/Lab%2010.pdf) · C with OpenMP pragmas. Compile with **`gcc test.c -o test -fopenmp`**.

### Task 1: parallel loop

```c
#include <omp.h>
#pragma omp parallel for
for (int i = 0; i < 10; i++)
    printf("Iteration %d, executed by thread %d\n", i, omp_get_thread_num());
```

The iterations are split across the threads; the **print order changes between runs**. `i` is private to each thread automatically.

### Task 2: reduction

```c
long sum = 0;
#pragma omp parallel for reduction(+:sum)
for (int i = 0; i < n; i++) sum += a[i];
```

Each thread keeps a private `sum`; OpenMP adds them at the end. Without `reduction` the threads race on `sum`.

### Task 3: matrix-vector y = A·x

```c
#pragma omp parallel for                 // split the rows (i) across threads
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)          // j declared inside: private per thread
        y[i] += A[i][j] * x[j];
```

Each `y[i]` is written by only one thread, so no race. With the given A (4 × 3) and x = (1, 2, 3): **y = (14, 32, 50, 68)**.

### Task 4: histogram (the race)

```c
#pragma omp parallel for
for (int i = 0; i < n; i++) {
    #pragma omp atomic
    histogram[data[i]]++;
}
```

Two threads can hit the **same bin** at once, so `histogram[data[i]]++` races. Fixes, fastest first:
1. a private histogram per thread, merged at the end (or `reduction(+:histogram[:6])`, an array reduction);
2. **`#pragma omp atomic`** on the increment (one memory update made indivisible);
3. **`#pragma omp critical`** (a whole block, one thread at a time: correct but slowest).

Expected output for the given data: value 0: 0, 1: 5, 2: 4, 3: 4, 4: 4, 5: 3 (20 values).
