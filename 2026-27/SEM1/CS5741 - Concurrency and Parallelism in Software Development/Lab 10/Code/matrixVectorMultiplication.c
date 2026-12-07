#include <stdio.h>

int main() {
    // Number of rows
    int m = 4; 
    // Number of columns
    int n = 3; 
    double A[4][3] = {
        {1.0, 2.0, 3.0},
        {4.0, 5.0, 6.0},
        {7.0, 8.0, 9.0},
        {10.0, 11.0, 12.0}
    };
    double x[3] = {1.0, 2.0, 3.0};
    double y[4] = {0.0};

    // Matrix multiplication
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            y[i] += A[i][j] * x[j];
        }
    }

    // Print the result 
    printf("Result vector y:\n");
    for (int i = 0; i < m; i++) {
        printf("%.2f\n", y[i]);
    }

    return 0;
}
