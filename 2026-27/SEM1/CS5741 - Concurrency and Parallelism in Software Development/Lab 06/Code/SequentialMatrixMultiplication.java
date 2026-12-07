public class SequentialMatrixMultiplication {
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

        // Sequential Matrix Multiplication
        long startTime = System.currentTimeMillis();
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                for (int k = 0; k < size; k++) {
                    result[i][j] += matrixA[i][k] * matrixB[k][j];
                }
            }
        }
        long endTime = System.currentTimeMillis();
        System.out.println("Sequential Time: " + (endTime - startTime) + "ms");
    }
}
