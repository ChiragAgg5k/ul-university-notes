public class LivelockDemo {

    static class Resource {
        private boolean available = true;

        public boolean isAvailable() {
            return available;
        }

        public void setAvailable(boolean available) {
            this.available = available;
        }
    }

    public static void main(String[] args) {
        final Resource resource1 = new Resource();
        final Resource resource2 = new Resource();

        Thread thread1 = new Thread(() -> {
            while (resource1.isAvailable() || resource2.isAvailable()) {
                if (resource1.isAvailable()) {
                    System.out.println("Thread 1: Offering resource 1");
                    resource1.setAvailable(false);
                    resource2.setAvailable(true);
                }
                // simulating some work
                try {
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });

        Thread thread2 = new Thread(() -> {
            while (resource1.isAvailable() || resource2.isAvailable()) {
                if (resource2.isAvailable()) {
                    System.out.println("Thread 2: Offering resource 2");
                    resource2.setAvailable(false);
                    resource1.setAvailable(true);
                }
                // simulating some work
                try {
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });

        thread1.start();
        thread2.start();
    }
}
