// Locks practice: race conditions, ReentrantLock, reentrancy, tryLock (L4, L10)
// Run:  java Locks.java        (no compile step needed)
//
// How to use: each exercise has a method that throws UnsupportedOperationException("TODO").
// Replace the throw with your code. main prints "ok", "wrong answer" or "TODO" for each.
//
// Cheat sheet
//   Lock lock = new ReentrantLock();      create once, share between threads
//   lock.lock();                          acquire just BEFORE the critical section
//   try { ... } finally { lock.unlock(); }   always release in finally
//   lock.tryLock()                        take it if free, return false instead of waiting
//   lock.tryLock(100, TimeUnit.MILLISECONDS)  wait up to 100 ms, then give up (throws InterruptedException)
//   lock.getHoldCount()                   how many times THIS thread holds it (reentrant: can be > 1)
//   lock.isHeldByCurrentThread()          does this thread hold it?
//   thread.start(); thread.join();        run, then wait for it to finish

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class Locks {

    static final int THREADS = 8;
    static final int INCREMENTS = 100_000;


    // 0. Given: the race. count++ is read, add, write, so two threads can both read 5 and both write 6.
    //    Run the file and watch "0 race" print a total below 800000, different every run.
    static class UnsafeCounter {
        int count = 0;
        void increment() { count++; }
    }


    // 1. Make this counter thread-safe with the ReentrantLock.
    //    Pattern: lock.lock(); try { count++; } finally { lock.unlock(); }
    static class LockedCounter {
        private final Lock lock = new ReentrantLock();
        private int count = 0;

        void increment() {
            throw new UnsupportedOperationException("TODO");
        }

        int get() { return count; }
    }


    // 2. The lecture's SharedValueExample (L10 p.11–14).
    //    Thread A: lock, read i, sleep 100 ms, set i = 20, unlock.
    //    Thread B: lock, read i into seenByB, unlock.
    //    Start A, sleep 20 ms so A takes the lock first, then start B. Join both.
    //    Return what B read. With the lock it must be 20, because B waits for A to finish.
    static int i = 10;
    static int seenByB = -1;

    static int sharedValue() throws InterruptedException {
        Lock lock = new ReentrantLock();
        i = 10;
        throw new UnsupportedOperationException("TODO");
    }


    // 3. Reentrancy: "reentrant" means the thread that holds the lock can lock it again.
    //    deposit() locks and calls addInterest(), which locks the SAME lock again.
    //    A non-reentrant lock would deadlock here; ReentrantLock just counts up.
    //    Fill in both methods with lock/try/finally, and inside addInterest record
    //    lock.getHoldCount() into holdCountInside. The check expects 2.
    static class Account {
        private final ReentrantLock lock = new ReentrantLock();
        int balance = 0;
        int holdCountInside = -1;

        void deposit(int amount) {
            // lock, then: balance += amount; addInterest();   then unlock in finally
            throw new UnsupportedOperationException("TODO");
        }

        void addInterest() {
            // lock, then: holdCountInside = lock.getHoldCount(); balance += 1;   then unlock in finally
            throw new UnsupportedOperationException("TODO");
        }
    }


    // 4. tryLock: don't wait forever.
    //    Another thread is already holding `busy` (the check does that for you).
    //    Use busy.tryLock(100, TimeUnit.MILLISECONDS). If you get it, unlock in finally and return true.
    //    If you don't, return false. The check expects false, and it must return in about 100 ms.
    static boolean tryForAWhile(Lock busy) throws InterruptedException {
        throw new UnsupportedOperationException("TODO");
    }


    // 5. Deadlock (L4) and the fix: lock ordering.
    //    transfer(a, b) and transfer(b, a) running at the same time can deadlock if each
    //    thread locks its "from" account first: T1 holds a and waits for b, T2 holds b and waits for a.
    //    Fix: always lock the account with the SMALLER id first, whichever direction the money goes.
    //    Then move `amount` from `from` to `to`, and unlock both in finally (reverse order).
    static class BankAccount {
        final int id;
        final ReentrantLock lock = new ReentrantLock();
        int balance;
        BankAccount(int id, int balance) { this.id = id; this.balance = balance; }
    }

    static void transfer(BankAccount from, BankAccount to, int amount) {
        throw new UnsupportedOperationException("TODO");
    }


    // Checker
    public static void main(String[] args) throws Exception {
        UnsafeCounter unsafe = new UnsafeCounter();
        runInThreads(unsafe::increment);
        System.out.println("0 race        : total " + unsafe.count + " of " + THREADS * INCREMENTS + " (lost updates)");

        check("1 counter     ", () -> {
            LockedCounter c = new LockedCounter();
            c.increment();                       // throws TODO here, not inside the threads
            runInThreads(c::increment);
            return c.get() == THREADS * INCREMENTS + 1;
        });

        check("2 sharedValue ", () -> sharedValue() == 20);

        check("3 reentrant   ", () -> {
            Account a = new Account();
            a.deposit(100);
            return a.balance == 101 && a.holdCountInside == 2 && !a.lock.isLocked();
        });

        check("4 tryLock     ", () -> {
            ReentrantLock busy = new ReentrantLock();
            Thread holder = new Thread(() -> {
                busy.lock();
                try { Thread.sleep(1000); } catch (InterruptedException e) { }
                finally { busy.unlock(); }
            });
            holder.start();
            Thread.sleep(50);
            long start = System.nanoTime();
            boolean got = tryForAWhile(busy);
            long ms = (System.nanoTime() - start) / 1_000_000;
            holder.join();
            return !got && ms >= 90 && ms < 500;
        });

        check("5 no deadlock ", () -> {
            BankAccount a = new BankAccount(1, 1_000_000);
            BankAccount b = new BankAccount(2, 1_000_000);
            transfer(a, b, 1);                   // throws TODO here, not inside the threads
            Thread t1 = new Thread(() -> { for (int k = 0; k < 100_000; k++) transfer(a, b, 1); });
            Thread t2 = new Thread(() -> { for (int k = 0; k < 100_000; k++) transfer(b, a, 1); });
            t1.start(); t2.start();
            t1.join(3000); t2.join(3000);
            if (t1.isAlive() || t2.isAlive()) {
                System.out.println("  (threads stuck: deadlock)");
                t1.interrupt(); t2.interrupt();
                return false;
            }
            return a.balance + b.balance == 2_000_000 && a.balance == 999_999;
        });

        System.exit(0);
    }

    interface Test { boolean run() throws Exception; }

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

    static void runInThreads(Runnable increment) throws InterruptedException {
        List<Thread> threads = new ArrayList<>();
        for (int t = 0; t < THREADS; t++) {
            Thread thread = new Thread(() -> {
                for (int k = 0; k < INCREMENTS; k++) increment.run();
            });
            threads.add(thread);
            thread.start();
        }
        for (Thread thread : threads) thread.join();
    }
}
