import java.util.concurrent.RecursiveAction;
import java.util.concurrent.ForkJoinPool;

public class ParallelMatrixMultiplication {
    
    // Size threshold for parallelisation
    static final int THRESHOLD = 100;  
    public static void main(String[] args) {
        // Adjust for larger input sizes
        int size = 500;  
        int[][] matrixA = new int[size][size];
        int[][] matrixB = new int[size][size];
        int[][] result = new int[size][size];

        // Initialise matrices A and B
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                matrixA[i][j] = i + j;
                matrixB[i][j] = i - j;
            }
        }

        // ForkJoinPool for parallel computation
        // adjust for various levels of parallelism, P = 2, 4, 8
        ForkJoinPool pool = new ForkJoinPool(2);

        // Start time measurement
        long startTime = System.currentTimeMillis();
        pool.invoke(new MatrixMultiplyTask(matrixA, matrixB, result, 0, size));
        long endTime = System.currentTimeMillis();

        System.out.println("Parallel Fork/Join Time: " + (endTime - startTime) + "ms");

        pool.shutdown();
    }

    // RecursiveAction class for Fork/Join matrix multiplication
    static class MatrixMultiplyTask extends RecursiveAction {
        private final int[][] matrixA;
        private final int[][] matrixB;
        private final int[][] result;
        private final int start;
        private final int end;

        MatrixMultiplyTask(int[][] matrixA, int[][] matrixB, int[][] result, int start, int end) {
            this.matrixA = matrixA;
            this.matrixB = matrixB;
            this.result = result;
            this.start = start;
            this.end = end;
        }

        @Override
        protected void compute() {
            int size = matrixA.length;

            // If task is small enough, perform sequentially
            if (end - start <= THRESHOLD) {
                for (int i = start; i < end; i++) {
                    for (int j = 0; j < size; j++) {
                        for (int k = 0; k < size; k++) {
                            result[i][j] += matrixA[i][k] * matrixB[k][j];
                        }
                    }
                }
            } else {
                // Otherwise, split task into smaller chunks
                int mid = (start + end) / 2;
                MatrixMultiplyTask leftTask = new MatrixMultiplyTask(matrixA, matrixB, result, start, mid);
                MatrixMultiplyTask rightTask = new MatrixMultiplyTask(matrixA, matrixB, result, mid, end);
                
                // Fork the subtasks
                invokeAll(leftTask, rightTask);
            }
        }
    }
}
