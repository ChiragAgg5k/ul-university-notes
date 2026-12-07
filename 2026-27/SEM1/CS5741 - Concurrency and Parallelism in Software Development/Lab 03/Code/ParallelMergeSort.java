import java.util.*;
import java.util.concurrent.*;

// Parallel Merge Sort using Foster's methodology
public class ParallelMergeSort {

    // AGGLOMERATION: below this size, sort sequentially to reduce overhead.
    private static final int SEQ_THRESHOLD = 1 << 14; // ~16K; tune per machine

    public static void sort(int[] a) {
        // MAPPING: use a shared pool (or create your own with a chosen parallelism)
        ForkJoinPool.commonPool().invoke(new SortTask(a, 0, a.length));
    }

    // PARTITIONING: recursively split [lo, hi) into halves
    static class SortTask extends RecursiveAction {
        final int[] a;
        final int lo, hi;
        SortTask(int[] a, int lo, int hi) { this.a = a; this.lo = lo; this.hi = hi; }

        @Override protected void compute() {
            int size = hi - lo;

            // AGGLOMERATION: switch to sequential when subproblem is small
            if (size <= SEQ_THRESHOLD) {
                Arrays.sort(a, lo, hi);
                return;
            }

            int mid = lo + (size >>> 1);

            // MAPPING: create two tasks; Fork/Join will schedule them across threads
            SortTask left  = new SortTask(a, lo,  mid);
            SortTask right = new SortTask(a, mid, hi);

            // Run both halves in parallel
            invokeAll(left, right);

            // COMMUNICATION: after both halves are sorted, merge them
            merge(a, lo, mid, hi);
        }
    }

    // COMMUNICATION MINIMISED: merge uses a local buffer (no cross-task sharing)
    private static void merge(int[] a, int lo, int mid, int hi) {
        int[] buf = Arrays.copyOfRange(a, lo, hi); // temp buffer only for this segment
        int i = 0;            // pointer into left half (buf[0 .. mid-lo))
        int j = mid - lo;     // pointer into right half (buf[mid-lo .. hi-lo))
        int endL = mid - lo;
        int endR = hi - lo;
        int k = lo;           // write cursor back into original array

        while (i < endL && j < endR) {
            if (buf[i] <= buf[j]) a[k++] = buf[i++];
            else                  a[k++] = buf[j++];
        }
        while (i < endL) a[k++] = buf[i++];
        while (j < endR) a[k++] = buf[j++];
    }

    // Demo + sanity check
    public static void main(String[] args) {
        int n = 1_000_000;
        int[] data = new Random(42).ints(n, 1, 1_000_000).toArray();

        // Baseline (optional): Arrays.parallelSort for comparison
        int[] copy = Arrays.copyOf(data, data.length);

        long t0 = System.nanoTime();
        sort(data);
        long t1 = System.nanoTime();
        System.out.printf("ParallelMergeSort:  %,d items in %.3f s%n", n, (t1 - t0) / 1e9);

        long t2 = System.nanoTime();
        Arrays.parallelSort(copy);
        long t3 = System.nanoTime();
        System.out.printf("Arrays.parallelSort: %,d items in %.3f s%n", n, (t3 - t2) / 1e9);

        // Verify sorted
        for (int i = 1; i < data.length; i++) {
            if (data[i - 1] > data[i]) throw new AssertionError("Not sorted");
        }
        System.out.println("OK");
    }
}
