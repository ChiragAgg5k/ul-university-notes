import java.util.Random;

public class TemperatureAnalysisSerial {
    
    public static void main(String[] args) {

        //*** Make sure the two numbers are equal to be able to multiply it by itself */
        int numOfCities = 50;
        int numOfReadings = numOfCities;
        

        long [][] temperatures = generateArray(numOfCities, numOfReadings);

        double averageTemp = calculateAverageTemperature(temperatures);

        System.out.println("Average Temperature: " + averageTemp);
        
        multiplyReadings(temperatures, temperatures);

        System.out.println("Matrix multiplication is done!");

    }

    private static long[][] generateArray(int numOfCitites, int numOfReadings) {

        Random random = new Random();
        long [][] array = new long[numOfCitites][numOfReadings];

        for (int i = 0; i < numOfCitites; i++) {
            for(int j = 0;j<numOfReadings; j++) {
                array[i][j] = random.nextInt(30);
            }
            
        }
        return array;

    }

    
    public static double calculateAverageTemperature(long[][] temperatures) {
        
        int total = 0;
        int totalReadings = 0;

        for (int i = 0; i < temperatures.length; i++) {
            for(int j = 0;j<temperatures[i].length; j++) {
            total += temperatures[i][j];
            totalReadings++;
        }
    }
        return (double) total / totalReadings;
    }

    public static long[][] multiplyReadings(long[][] matrixA, long[][] matrixB) {
        int rowsA = matrixA.length;
        int colsA = matrixA[0].length;
        int colsB = matrixB[0].length;
        long[][] result = new long[rowsA][colsB];

        for (int i = 0; i < rowsA; i++) {
            for (int j = 0; j < colsB; j++) {
                for (int k = 0; k < colsA; k++) {
                    result[i][j] += matrixA[i][k] * matrixB[k][j];
                }
            }
        }

        return result;
    }


}
