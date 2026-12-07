#include <stdio.h>
#include <stdlib.h>

int main() {
    // Size of the data array
    int n = 20; 
    int data[] = {1, 2, 3, 4, 5, 1, 2, 1, 3, 4, 5, 1, 3, 2, 4, 5, 1, 2, 3, 4};
    // Range of values in the data array (0 to 5)
    int num_bins = 6; 
    // Initialise histogram to zero
    int histogram[6] = {0}; 

    // Compute histogram 
    for (int i = 0; i < n; i++) {
        histogram[data[i]]++;
    }

    // Print the histogram
    printf("Histogram:\n");
    for (int i = 0; i < num_bins; i++) {
        printf("Value %d: %d occurrences\n", i, histogram[i]);
    }

    return 0;
}
