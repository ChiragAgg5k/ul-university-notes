Practice questions in the style of Quiz 2, which "mimics the final exam": four options, one correct, one point each. 41 questions across all ten lectures, then 23 on the labs (Q42–Q64). Pick an option for each question, then press **Submit** at the end to see your score and the answers to the ones you missed.

## L1 · Overview and terminology

### Q1
Which statement best describes concurrency?

- a) Executing several tasks at the same instant on several cores
- b) Making progress on several tasks in overlapping time periods, possibly interleaved on one core
- c) Splitting one array across many GPU threads
- d) Running tasks strictly one after another

**Answer.** b. Concurrency is about progress in the same time frame; the tasks may only be interleaved. Option a is parallelism, d is sequential.

### Q2
A single-core machine time-slices between three threads. The program is:

- a) Parallel but not concurrent
- b) Concurrent but not parallel
- c) Both concurrent and parallel
- d) Neither concurrent nor parallel

**Answer.** b. Each thread makes progress, so it is concurrent. Only one instruction stream runs at any instant, so it is not parallel: parallelism needs more than one core.

### Q3
Which pair are the two sub-issues of the **communication** challenge in parallel design?

- a) Granularity and load balancing
- b) Race conditions and deadlocks
- c) Latency and overhead
- d) Throughput and fairness

**Answer.** c. Partitioning: granularity and load balancing. Communication: latency and overhead. Synchronisation: race conditions and deadlocks.

## L2 · Parallelisable problems

### Q4
Which of the lecture's examples is **not** parallelisable?

- a) Sum of the integers in an array
- b) Merge sort
- c) The Fibonacci sequence
- d) Matrix addition

**Answer.** c. Every Fibonacci value needs the two before it (a chain of RAW dependencies). Array sum is greatly parallelisable; merge sort is partially parallelisable (the merges wait).

### Q5
Adding two 1000 × 1000 matrices with one task per result element (1,000,000 tasks) is an example of:

- a) Coarse-grained parallelism
- b) Fine-grained parallelism
- c) Pipeline parallelism
- d) Task parallelism

**Answer.** b. Many small tasks with minimal work each. The risk is that the overhead of creating and scheduling a million tasks outweighs the gain.

### Q6
Running add, search and multiply on the same array at the same time, one operation per worker, is:

- a) Data parallelism
- b) Task parallelism
- c) SIMD
- d) Divide and conquer

**Answer.** b. Different operations on (possibly) the same data. Data parallelism is the same operation on different chunks.

### Q7
What is the order of the three steps of decomposition analysis?

- a) Dependency, component, communication
- b) Component, dependency, communication
- c) Communication, component, dependency
- d) Partitioning, communication, agglomeration

**Answer.** b. Find the tasks, then which task needs which, then what data moves between them. Option d is the start of Foster's PCAM, a different method.

## L3 · Parallel algorithms and Foster

### Q8
A program over N records has four blocks: A (read from one file, one thread) costs 2N; B (parse each record independently) 15N; C (running total, `running[i] = running[i-1] + score[i]`) 1N; D (count high scores, a reduction) 2N. What is the maximum speedup with unlimited processors?

- a) 20
- b) 6.67
- c) 3.90
- d) 1.18

**Answer.** b. Serial blocks are A and C: (2 + 1) / 20 = 0.15. Amdahl's ceiling is 1 / 0.15 = 6.67. Option c is the speedup on 8 processors.

### Q9
```text
A: y = x + 1;
B: x = 7;
```
B must not run before A. Which dependency is this?

- a) RAW (true dependency)
- b) WAR (anti-dependency)
- c) WAW (output dependency)
- d) Control dependency

**Answer.** b. B writes x after A reads it. If B ran first, A would read 7. It can be removed by giving B its own copy of x (renaming).

### Q10
Which kind of data dependency **cannot** be removed by renaming (giving each task its own copy)?

- a) RAW
- b) WAR
- c) WAW
- d) All three can be removed

**Answer.** a. RAW is a real flow of data: the value must be produced before it is read. WAR and WAW only come from reusing the same storage.

### Q11
In Foster's methodology, which step combines small primitive tasks into larger ones to cut communication overhead?

- a) Partitioning
- b) Communication
- c) Agglomeration
- d) Mapping

**Answer.** c. Partitioning splits as finely as possible, communication identifies the channels, agglomeration groups tasks, mapping places them on processors.

### Q12
A pipeline has 3 stages of 1 time unit each. How long does it take to process 4 items?

- a) 12
- b) 6
- c) 7
- d) 4

**Answer.** b. Stages + (items − 1) = 3 + 3 = 6. Running them serially would take 4 × 3 = 12.

### Q13
```java
left.fork();
long rightResult = right.compute();
return left.join() + rightResult;
```
What does `left.fork()` do?

- a) Runs left on the current thread and waits for it
- b) Schedules left to run asynchronously, so another worker can take it
- c) Starts a new operating system process for left
- d) Combines the left and right results

**Answer.** b. fork() returns immediately; an idle worker can steal the task (work stealing). The current thread then computes the right half itself, and join() waits for the left result.

### Q14
4 processors, 8 tasks with times 9, 1, 1, 1, 1, 1, 1, 1 (in that order). With static block scheduling (2 consecutive tasks per processor), when does the job finish?

- a) 9
- b) 10
- c) 4
- d) 2

**Answer.** b. P1 gets 9 + 1 = 10; the others finish at 2 and sit idle. Dynamic load balancing would finish at 9, the length of the longest task.

## L4 · Common faults

### Q15
Thread 1 holds lock A and waits for lock B. Thread 2 holds lock B and waits for lock A. This is:

- a) Livelock
- b) Starvation
- c) Deadlock
- d) A race condition

**Answer.** c. Each waits for a resource the other holds, forever.

### Q16
Two threads repeatedly see that the other is active, step aside with `Thread.yield()` and retry. Both stay busy but neither ever does its work. This is:

- a) Deadlock
- b) Livelock
- c) Starvation
- d) Thread divergence

**Answer.** b. The threads keep changing state in response to each other but make no progress. Fix: randomised backoff, a timeout, or giving one thread priority.

### Q17
Every thread acquires locks in the same global order (lowest account ID first). Which deadlock condition does this break?

- a) Mutual exclusion
- b) Hold and wait
- c) No preemption
- d) Circular wait

**Answer.** d. With one global order, no cycle of threads each waiting for the next can form.

### Q18
`Semaphore s = new Semaphore(3);` Thread A calls `acquire()` twice and thread B calls `acquire()` once. B now calls `acquire()` again. What happens?

- a) B gets a fourth permit
- b) B blocks until another thread calls `release()`
- c) An exception is thrown
- d) A loses one of its permits

**Answer.** b. All 3 permits are taken, so the counter is 0 and acquire() blocks. When A releases one, B gets it.

### Q19
What is the key difference between a mutex and a binary semaphore?

- a) A mutex allows two threads in; a binary semaphore allows one
- b) A mutex has an owner, and only that thread can unlock it; any thread can release a semaphore
- c) A binary semaphore can only be used in C
- d) There is no difference

**Answer.** b. Ownership. Because a semaphore has no owner, it can also be used for signalling between threads.

### Q20
```java
public void withdraw(int amount) {
    if (amount > balance) System.out.println("insufficient funds");
    else synchronized (this) { balance = balance - amount; }
}
```
Balance is 1000; thread A withdraws 600 and thread B withdraws 500 at the same time. What can go wrong?

- a) Deadlock, because both threads lock `this`
- b) The balance can end at −100, because the check is outside the critical section
- c) Nothing: the update is synchronised
- d) Starvation of thread B

**Answer.** b. Both can pass the check while the balance is still 1000, then subtract in turn. The check and the act must be in the same critical section: make the whole method synchronized.

### Q21
A greedy thread keeps reacquiring an unfair `ReentrantLock` straight after releasing it, so another thread almost never gets in. What is this fault, and what fixes it?

- a) Deadlock; lock ordering
- b) Livelock; random backoff
- c) Starvation; a fair lock, `new ReentrantLock(true)`
- d) Race condition; `volatile`

**Answer.** c. The system makes progress, but one thread is always denied the resource. A fair lock hands it to the longest-waiting thread (FIFO).

## L5 · Scheduling and Reflection

### Q22
How does Rate-Monotonic Scheduling assign priorities?

- a) The earliest deadline gets the highest priority
- b) The shortest period (highest frequency) gets the highest priority
- c) The least laxity gets the highest priority
- d) Tasks take turns in a cycle

**Answer.** b. RMS is for periodic tasks; priorities are fixed from the periods. Option a is EDF, c is LLF, d is round-robin.

### Q23
At time 0, task X has deadline 10 and 7 units of work left; task Y has deadline 6 and 2 units left. Which task does **Least Laxity First** run first?

- a) X
- b) Y
- c) Whichever arrived first
- d) Both at once

**Answer.** a. Laxity = (deadline − now) − remaining work. X: 10 − 7 = 3; Y: 6 − 2 = 4. X has less slack. EDF would run Y first (earlier deadline).

### Q24
Which static scheduling technique tries to keep a task on the same processor each time, so the data in that core's cache can be reused?

- a) Round-robin
- b) Block scheduling
- c) Affinity scheduling
- d) Work stealing

**Answer.** c. Affinity scheduling. Work stealing is dynamic, not static.

### Q25
Video streaming, where an occasional dropped frame is acceptable, is an example of:

- a) Hard real-time
- b) Soft real-time
- c) Static scheduling
- d) Batch processing

**Answer.** b. Soft real-time: deadlines should be met as often as possible. A car's braking system is hard real-time.

## L6 · Complexity and performance

### Q26
A program is 90% parallelisable. What speedup does Amdahl's law predict on 8 processors?

- a) 7.3
- b) 4.71
- c) 10
- d) 8

**Answer.** b. 1 / (0.1 + 0.9/8) = 1 / 0.2125 = 4.71. Option a is Gustafson's prediction, c is Amdahl's ceiling.

### Q27
A program is 80% parallel. What speedup does Gustafson–Barsis's law predict on 4 processors?

- a) 2.5
- b) 3.2
- c) 3.4
- d) 4

**Answer.** c. (1 − 0.8) + 0.8 × 4 = 0.2 + 3.2 = 3.4. Option a is Amdahl's prediction for the same numbers.

### Q28
A job takes 120 s on one processor and 20 s on 8 processors. What is the efficiency?

- a) 6
- b) 0.75
- c) 0.167
- d) 1.33

**Answer.** b. Speedup S = 120 / 20 = 6; efficiency E = S / N = 6 / 8 = 0.75.

### Q29
The Karp–Flatt metric *e* rises as more processors are added. This indicates that performance is limited mainly by:

- a) Inherently sequential code
- b) Growing parallel overhead
- c) Super-linear speedup
- d) Perfect scaling

**Answer.** b. Overhead (communication, synchronisation) grows with N, so e climbs. A constant e points to inherently sequential code.

### Q30
Amdahl's law corresponds to which kind of scaling?

- a) Weak scaling: the problem grows with the processors
- b) Strong scaling: the problem size is fixed
- c) Linear scaling
- d) Super-linear scaling

**Answer.** b. Amdahl fixes the problem size. Gustafson–Barsis assumes the problem grows (weak scaling).

## L7 · Multi-core architectures

### Q31
All cores are identical, share memory and are scheduled by one operating system. This is:

- a) AMP
- b) SMP
- c) Heterogeneous computing
- d) ARM big.LITTLE

**Answer.** b. Symmetric multiprocessing, as in a desktop Intel or AMD CPU. AMP has cores with different roles (master–slave).

### Q32
How do processors communicate in a distributed-memory system?

- a) Implicitly, by reading and writing shared variables
- b) Through explicit messages, for example with MPI
- c) Through the GPU's global memory
- d) They cannot communicate

**Answer.** b. Each node has private memory, so data has to be sent in messages.

## L8 · SIMD and MIMD

### Q33
In Flynn's taxonomy, a vector processor that applies one instruction to many data elements at once is:

- a) SISD
- b) SIMD
- c) MISD
- d) MIMD

**Answer.** b. Single instruction, multiple data. A multi-core CPU running different threads is MIMD.

### Q34
Which Flynn class is rare in practice (the slides say it "may be" pipelined computers)?

- a) SISD
- b) SIMD
- c) MISD
- d) MIMD

**Answer.** c. Multiple instruction, single data.

## L9 · Vectors and GPUs

### Q35
A 9 × 9 matrix is processed with 3 × 3 thread blocks. What is the global index of thread (2, 1) in block (2, 0)? Use i = blockDim.x × blockIdx.x + threadIdx.x, j = blockDim.y × blockIdx.y + threadIdx.y, global = i + j × N.

- a) 11
- b) 17
- c) 19
- d) 8

**Answer.** b. i = 3 × 2 + 2 = 8; j = 3 × 0 + 1 = 1; global = 8 + 1 × 9 = 17.

### Q36
A CUDA thread block maps onto which piece of hardware?

- a) A CUDA core
- b) A Streaming Multiprocessor (SM)
- c) The whole GPU
- d) The CPU

**Answer.** b. Thread → CUDA core, block → SM, kernel grid → the GPU.

### Q37
In a GPU warp, half the threads take the `if` branch and half the `else` branch. What happens?

- a) Both branches run fully in parallel with no cost
- b) The branches run one after the other, so the warp runs at about half throughput
- c) The kernel crashes
- d) The `else` threads are skipped

**Answer.** b. Threads in a warp execute together, so the two paths are serialised while the other half waits. GPUs are poor at branch-heavy code.

## L10 · Shared-memory techniques

### Q38
```c
int sum = 0;
#pragma omp parallel for reduction(+:sum)
for (int i = 1; i <= 10; i++) sum += i;
printf("%d\n", sum);
```
What does the program print?

- a) 55
- b) It depends on the number of threads
- c) Undefined, because of a race condition
- d) 10

**Answer.** a. Each thread adds into a private copy starting at 0, and the copies are combined with + at the end, so the result always equals the sequential sum.

### Q39
A read-write lock allows:

- a) One thread at a time, whether reading or writing
- b) Many readers at once, or one writer
- c) Many writers at once
- d) Waiting threads to spin instead of sleeping

**Answer.** b. It suits data that is read far more often than it is written. Option d describes a spinlock.

### Q40
In distributed shared memory, which distribution strategy keeps a single copy of each piece of data and moves it to the node that is using it?

- a) Fixed location
- b) Migration
- c) Read replication
- d) Full replication

**Answer.** b. Accesses become local once the data has moved, but the system must track where it is, and data can ping-pong between two nodes that both use it.

### Q41
What do two threads of the same process share?

- a) Nothing; each has its own memory
- b) The heap and global variables, but each has its own stack
- c) Only their stacks
- d) Everything, including registers

**Answer.** b. That is why a shared global like `i` can race, while local variables (on each thread's stack) cannot.

## Labs

The Review lecture says the exam covers **all labs**. These questions use the code handed out in each lab. Full walkthrough: the Labs tab.

### Q42
Lab 1: a program sums an array with two threads. Each thread calls `addRange` on its own half, and `addRange` adds every element of that half to a shared `static long sum`. The method is declared `private static synchronized void addRange(int[] array, int start, int end)`. What happens?

- a) The sum is wrong because the threads race on `sum`
- b) The sum is correct, and it runs about twice as fast as the sequential loop
- c) The sum is correct, but the threads run one after the other, so there is no speedup
- d) The program deadlocks, because both threads need the same lock

**Answer.** c. `static synchronized` locks the class for the whole loop, so only one thread is inside `addRange` at a time. That is concurrent but not parallel. The lock does prevent the race, so the total is right.

### Q43
Lab 1: two threads each add their half of an array into a shared `static long sum` with `sum += array[i]`. The method doing the adding is **not** `synchronized` and uses no lock. What is the most likely result?

- a) Correct sum, faster run
- b) A wrong sum that can change from run to run
- c) A compile error, because a static field needs a lock
- d) A deadlock

**Answer.** b. `sum += array[i]` is read, add, write. Two threads can read the same old value, and one update is lost: a race condition. The right fix is a local sum per thread, added to the total once.

### Q44
Lab 1: a Fork/Join sum over an array of 100,000,000 elements keeps splitting each task into two halves until a piece has at most `THRESHOLD = 100_000` elements; that piece is summed directly with a loop (a leaf task). How many leaf tasks are created?

- a) 1000
- b) 1024
- c) 512
- d) 2048

**Answer.** b. 100,000,000 / 2⁹ = 195,312 > 100,000, and / 2¹⁰ = 97,656 ≤ 100,000. Depth 10, so 2¹⁰ = 1024 leaves. Not 1000: halving always gives a power of 2.

### Q45
Lab 1: in a Fork/Join sum, each task splits its range into `leftTask` and `rightTask`, then runs `leftTask.fork(); long rightResult = rightTask.compute(); long leftResult = leftTask.join();`. Why call `compute()` on the right task instead of forking it too?

- a) `compute()` is required before `join()` can be called
- b) The current thread does useful work on the right half instead of idling while it waits
- c) Forking both halves would cause a race condition
- d) `RecursiveTask` can only fork one subtask

**Answer.** b. The left half goes to the pool (another worker can steal it), and the current thread computes the right half itself, then joins. Forking both and joining also works, but wastes the current thread.

### Q46
Lab 2: a program holds a matrix of temperature readings and must compute (1) the average of all readings and (2) the matrix multiplied by itself. Neither computation needs the other's result. Running the two on separate threads at the same time is an example of:

- a) Data parallelism
- b) Task parallelism
- c) Pipelining
- d) SIMD

**Answer.** b. Two different computations at the same time is task (functional) parallelism. Splitting each computation's rows across threads would be data parallelism.

### Q47
Lab 3: a parallel merge sort keeps splitting the array in half into Fork/Join tasks, but once a piece is shorter than `SEQ_THRESHOLD = 1 << 14` (16,384 elements) it sorts that piece with `Arrays.sort` instead of splitting further. In Foster's four-step method (PCAM), which step is this?

- a) Partitioning
- b) Communication
- c) Agglomeration
- d) Mapping

**Answer.** c. Grouping small tasks into bigger ones to cut overhead is agglomeration. Splitting into halves is partitioning, the merge is communication, and the Fork/Join pool assigning tasks to threads is mapping.

### Q48
Lab 3 vs Lab 1: a Fork/Join merge-sort task, which sorts the array in place, extends `RecursiveAction`. A Fork/Join array-sum task extends `RecursiveTask<Long>`. Why the difference?

- a) `RecursiveAction` is faster for arrays
- b) Sorting works in place and returns nothing; the sum must return a value
- c) `RecursiveAction` can use `invokeAll`, `RecursiveTask` cannot
- d) `RecursiveTask` only works with `ForkJoinPool.commonPool()`

**Answer.** b. `RecursiveAction.compute()` returns `void`; `RecursiveTask<V>.compute()` returns a `V`. Both can use `fork`, `join` and `invokeAll`.

### Q49
Lab 3: a parallel merge sort splits the array in half recursively, sorts the halves in parallel, then merges each pair of sorted halves on the way back up. Which part limits the speedup most, however many threads you have?

- a) Sorting the leaves with `Arrays.sort`
- b) Creating the tasks
- c) The final merge of the two largest halves, done by one thread in O(n)
- d) Choosing `mid`

**Answer.** c. The top-level merge runs on a single thread over the whole array: a serial step, so by Amdahl it caps the speedup.

### Q50
Lab 4: two threads share two locks. Thread 1 locks `lock1`, sleeps 50 ms, then locks `lock2`. Thread 2 locks `lock2`, sleeps 50 ms, then locks `lock1`. The program hangs. Which change removes the deadlock?

- a) Increase the sleep to 500 ms
- b) Make both threads acquire `lock1` first, then `lock2`
- c) Make both locks `volatile`
- d) Start thread 2 before thread 1

**Answer.** b. A fixed lock order removes the circular wait, one of the four conditions deadlock needs. Changing the sleep or start order only changes the timing; the deadlock can still happen.

### Q51
Lab 4: two threads each have a flag. In a loop that runs while either flag is `true`, each thread politely "offers" its resource: it sets its own flag to `false`, sets the other thread's flag to `true`, prints a message and sleeps 100 ms. What do you observe?

- a) Both threads block forever and nothing more is printed
- b) The threads keep running and printing, but neither ever finishes
- c) One thread finishes and the other starves
- d) The program ends after one exchange

**Answer.** b. One of the flags is always `true`, so the loops never end. The threads are active (printing every 100 ms) but make no progress: livelock. In a deadlock they would be blocked and silent.

### Q52
Lab 4: a "greedy" thread runs `synchronized (lock) { Thread.sleep(10000); }` in a loop, and a "normal" thread also needs `synchronized (lock)`. Why can't the normal thread get the lock during those 10 s?

- a) `Thread.sleep` keeps the monitor; only `wait()` releases it
- b) `sleep` raises the greedy thread's priority
- c) The normal thread was never started
- d) `synchronized` blocks are fair, so the first thread keeps the lock

**Answer.** a. A sleeping thread still holds every lock it owns. The handout's hint for the fix is `new ReentrantLock(true)`, a fair lock that serves the longest-waiting thread; keeping critical sections short also helps. `synchronized` gives no fairness guarantee.

### Q53
Lab 5: a program converts a colour image to grayscale, pixel by pixel. Version 1 starts 4 threads and gives each a fixed quarter of the rows before the run. Version 2 uses a `ForkJoinPool(4)` that hands out chunks of up to 100 rows to whichever thread is free. These are:

- a) Dynamic, then static scheduling
- b) Static, then dynamic scheduling
- c) Both static scheduling
- d) Real-time, then static scheduling

**Answer.** b. Fixing the assignment before execution is static (block) scheduling. Assigning chunks at run time to whichever thread is free (work stealing) is dynamic.

### Q54
Lab 5: a grayscale conversion is parallelised two ways: (1) 4 threads, each given one fixed quarter of the rows before the run (static scheduling); (2) a `ForkJoinPool(4)` handing out chunks of up to 100 rows to whichever thread is free (dynamic scheduling). Every pixel costs the same to convert. What do you expect when you compare their run times?

- a) Dynamic scheduling is always much faster
- b) Static is already balanced, so dynamic gains little and adds task overhead
- c) Static fails because threads write the same pixels
- d) Dynamic needs a lock on every pixel

**Answer.** b. Dynamic scheduling pays off when chunk costs vary. With uniform work, 4 equal chunks are already balanced, and extra tasks only add overhead. Each pixel is written by one thread, so no lock is needed in either version.

### Q55
Lab 6: multiplying two n × n matrices sequentially uses three nested loops over n. A Fork/Join version splits the rows of the result across P threads. What is the time complexity of the parallel version?

- a) Still O(n³) work; the run time is about O(n³ / P) plus overhead
- b) O(n²), because the threads remove one loop
- c) O(n³ · P)
- d) O(n log n)

**Answer.** a. Parallelism shares the same O(n³) work across P threads; dividing by a constant doesn't change the Big-O class.

### Q56
Lab 6: you measure that 95% of a matrix multiplication's run time can be parallelised (parallel fraction f = 0.95). What is Amdahl's speedup on 4 processors?

- a) 3.85
- b) 3.48
- c) 3.80
- d) 4.00

**Answer.** b. S = 1 / (0.05 + 0.95/4) = 1 / 0.2875 = 3.48. 3.85 is Gustafson (0.05 + 0.95 × 4).

### Q57
Lab 6: you time a parallel matrix multiplication on P = 2, 4 and 8 processors and compute the Karp–Flatt metric e (the serial fraction measured from each speedup). e **rises** as P grows. The bottleneck is mainly:

- a) The serial portion of the algorithm
- b) Parallel overhead such as task creation and synchronisation
- c) Too few processors
- d) The matrix size

**Answer.** b. A roughly constant e points to the serial fraction. An e that grows with P means the cost of running in parallel is growing: overhead.

### Q58
Lab 7: an edge-detection program is parallelised three ways, labelled thread, task and data parallelism. One version creates `Executors.newFixedThreadPool(4)`, submits one job per band of image rows, and keeps the returned `Future<?>` objects. Which of the three is it?

- a) Thread parallelism
- b) Task parallelism
- c) Data parallelism
- d) SIMD

**Answer.** b. In the lab, thread parallelism means creating `Thread` objects and joining them; task parallelism means `ExecutorService` with submitted tasks; data parallelism means Fork/Join splitting the image.

### Q59
Lab 7: edge detection uses a 3 × 3 Sobel filter, so each output pixel is computed from the 3 × 3 block of input pixels around it. The image is split into bands of rows, one per thread. Each thread reads the shared input `grayImage` (including neighbours just across its band's edges) and writes only its own rows of a separate `result` image. Is a lock needed?

- a) Yes, because bands read each other's pixels
- b) No: the input is only read, and no two threads write the same output pixel
- c) Yes, because `Math.sqrt` is not thread-safe
- d) No, because Java images are automatically synchronised

**Answer.** b. Shared reads are safe. A race needs at least one write to shared data. Writing back into the input image in place would be a race, because a neighbour could read an already-changed pixel.

### Q60
Lab 8: Java's Vector API runs one instruction on several array elements at once (SIMD). A loop walks an `int[] a` one vector at a time, and `IntVector v = IntVector.fromArray(species, a, i);` loads the elements from index `i` into the lanes of `v`. Which line completes "multiply every lane by 3 and write it back to `a`"?

- a) `v.mul(3).intoArray(a, i);`
- b) `a[i] = v * 3;`
- c) `v.add(3).intoArray(a, i);`
- d) `IntVector.intoArray(a, v.mul(3));`

**Answer.** a. `mul(3)` multiplies every lane in one SIMD operation, and `intoArray(a, i)` stores the lanes back from index `i`. A scalar loop after it handles the elements past `species.loopBound(a.length)`.

### Q61
Lab 8: three different `Callable` tasks (sum, maximum, count of even values) are submitted to a 3-thread `ExecutorService`. All three read the same array and none of them writes to it. Which statement is true?

- a) They always finish in the same order
- b) They need a lock because they share the array
- c) They may finish in a different order each run, but each result is always the same
- d) With a pool of 1 they give different results

**Answer.** c. The scheduler decides the order, so completion order varies. The array is only read, so there is no race, and the results never change. A pool of 1 just runs them one after another.

### Q62
Lab 10: a C program adds every element of an array into `sum` with a `for` loop. Using OpenMP, which directive placed above the loop makes it run in parallel and still give the correct sum?

- a) `#pragma omp parallel for reduction(+:sum)`
- b) `#pragma omp single`
- c) `#pragma omp parallel for` with nothing else
- d) `#pragma omp master`

**Answer.** a. `reduction(+:sum)` gives each thread a private `sum` and adds them at the end. A plain `parallel for` races on `sum`; `single` and `master` run the block on one thread only.

### Q63
Lab 10: a C program builds a histogram, counting how often each value appears in `data`; the loop body is `histogram[data[i]]++`. With `#pragma omp parallel for` (OpenMP) above the loop, the counts come out wrong. Which directive, placed right before the increment, protects just that one update?

- a) `#pragma omp single`
- b) `#pragma omp atomic`
- c) `#pragma omp sections`
- d) `#pragma omp master`

**Answer.** b. `atomic` makes that single memory update indivisible. `critical` also works but locks a whole block and is slower. A private histogram per thread, merged at the end, is fastest.

### Q64
Lab 10: the programs are written in C and use OpenMP (`#pragma omp ...` directives). Compiling them with GCC needs which flag?

- a) `-pthread`
- b) `-O3`
- c) `-fopenmp`
- d) `-lomp_only`

**Answer.** c. `gcc test.c -o test -fopenmp`. Without it, GCC ignores the pragmas and the program runs on one thread.
