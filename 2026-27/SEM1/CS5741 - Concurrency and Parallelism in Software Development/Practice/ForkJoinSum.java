// ForkJoin practice: divide and conquer sum (L3 p.6–9), the same pattern for max, and the threshold
// Run:  java ForkJoinSum.java        (no compile step needed)
//
// How to use: each exercise has a method that throws UnsupportedOperationException("TODO").
// Replace the throw with your code. main prints "ok", "wrong answer" or "TODO" for each,
// then times the serial loop against your parallel sum.
//
// Cheat sheet
//   class T extends RecursiveTask<Long>     a task that returns a value (RecursiveAction returns nothing)
//   protected Long compute()                the work: either solve directly, or split in two
//   left.fork();                            start left asynchronously (another worker can steal it)
//   right.compute();                        do right yourself, on this thread
//   left.join();                            wait for left's result
//   new ForkJoinPool().invoke(task)         run the root task, return its result
//   Order matters: fork, then compute, then join. join() before compute() makes it serial.

import java.util.Random;
import java.util.concurrent.ForkJoinPool;
import java.util.concurrent.RecursiveTask;

public class ForkJoinSum {

    static final int SIZE = 20_000_000;


    // 1. The lecture's parallel sum.
    //    If the range is small (end - start <= threshold), sum it with a plain loop and return.
    //    Otherwise split at mid into two SumTasks, fork the left, compute the right,
    //    then return left.join() + rightResult.
    static class SumTask extends RecursiveTask<Long> {
        final int[] array;
        final int start, end, threshold;

        SumTask(int[] array, int start, int end, int threshold) {
            this.array = array; this.start = start; this.end = end; this.threshold = threshold;
        }

        @Override
        protected Long compute() {
            throw new UnsupportedOperationException("TODO");
        }
    }


    // 2. Same pattern, different combine: the largest value in the array.
    //    Leaf: loop and keep the max. Split: fork left, compute right, combine with Math.max.
    static class MaxTask extends RecursiveTask<Integer> {
        final int[] array;
        final int start, end, threshold;

        MaxTask(int[] array, int start, int end, int threshold) {
            this.array = array; this.start = start; this.end = end; this.threshold = threshold;
        }

        @Override
        protected Integer compute() {
            throw new UnsupportedOperationException("TODO");
        }
    }


    // 3. Count the leaves. How many tasks end up doing a serial loop for a given size and threshold?
    //    Work it out on paper first: each split halves the range until it is <= threshold.
    //    Return the number for n = 1_000_000, threshold = 100_000.
    //    Hint: 1,000,000 -> 500,000 -> 250,000 -> 125,000 -> 62,500 (now <= 100,000). How many halvings? 2 to that power.
    static int leavesFor1MillionAnd100k() {
        throw new UnsupportedOperationException("TODO");
    }


    // 4. Questions to answer in your head once 1 works (the timing table below helps):
    //    a) Why does a tiny threshold (e.g. 10) get slower, not faster?            (task overhead)
    //    b) Why does threshold = SIZE give no speedup?                             (one leaf: serial)
    //    c) Which part of this program is serial, whatever the threshold?          (filling the array, the top-level combine)
    //    d) What happens if you write left.join() before right.compute()?          (try it and time it)


    // Checker
    public static void main(String[] args) {
        int[] array = new int[SIZE];
        Random random = new Random(42);
        for (int i = 0; i < SIZE; i++) array[i] = random.nextInt(1000);
        array[SIZE / 3] = 5000;                 // a single maximum for exercise 2

        long serialSum = 0;
        for (int value : array) serialSum += value;
        final long expectedSum = serialSum;

        ForkJoinPool pool = new ForkJoinPool();

        check("1 sum     ", () -> pool.invoke(new SumTask(array, 0, SIZE, 100_000)) == expectedSum
                && pool.invoke(new SumTask(array, 0, 7, 2)) == array[0] + array[1] + array[2] + array[3] + array[4] + array[5] + array[6]);
        check("2 max     ", () -> pool.invoke(new MaxTask(array, 0, SIZE, 100_000)) == 5000);
        check("3 leaves  ", () -> leavesFor1MillionAnd100k() == 16);

        try {
            pool.invoke(new SumTask(array, 0, 2, 1));
        } catch (UnsupportedOperationException e) {
            System.out.println("\n(timing runs once exercise 1 works)");
            return;
        }

        System.out.println("\nThreshold   time (ms)   speedup vs serial loop    (" + pool.getParallelism() + " workers)");
        double serialMs = time(() -> { long s = 0; for (int value : array) s += value; return s; });
        System.out.printf("serial      %8.2f%n", serialMs);
        for (int threshold : new int[] { 10, 1_000, 100_000, 1_000_000, SIZE }) {
            double ms = time(() -> pool.invoke(new SumTask(array, 0, SIZE, threshold)));
            System.out.printf("%-10d  %8.2f   %6.2f%n", threshold, ms, serialMs / ms);
        }
    }

    interface Test { boolean run() throws Exception; }

    interface Work { long run(); }

    static void check(String name, Test test) {
        String result;
        try {
            result = test.run() ? "ok" : "wrong answer";
        } catch (UnsupportedOperationException e) {
            result = "TODO";
        } catch (Exception e) {
            result = "error: " + e;
        }
        System.out.println(name + ": " + result);
    }

    // Best of 5 runs, after a warm-up, so the JIT compiler doesn't distort the first number.
    static double time(Work work) {
        work.run();
        long best = Long.MAX_VALUE;
        for (int run = 0; run < 5; run++) {
            long start = System.nanoTime();
            work.run();
            best = Math.min(best, System.nanoTime() - start);
        }
        return best / 1_000_000.0;
    }
}
