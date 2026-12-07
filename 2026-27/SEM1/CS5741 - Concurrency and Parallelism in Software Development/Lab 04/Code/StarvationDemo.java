public class StarvationDemo {

    private static final Object lock = new Object();

    public static void main(String[] args) {

        Thread greedyThread = new Thread(() -> {
            synchronized (lock) {
                try {
                    System.out.println("High-priority task running...");
                    // Simulating long-running high-priority task
                    Thread.sleep(10000); 
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });

        Thread normalThread = new Thread(() -> {
            // thread needs to run 10 times
            int count = 10;
            while (count>0) {
                synchronized (lock) {
                    System.out.println("Low-priority task running...");
                    count--;
                }
            }
        });

        greedyThread.start();
        normalThread.start();
    }
}
