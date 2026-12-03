-- Fibonacci two ways: naive recursion vs tail recursion
-- Run:  runghc Fib.hs        (or: ghci Fib.hs, then call fib 10)
--
-- Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...
--   F0 = 0, F1 = 1, Fn = F(n-1) + F(n-2)


-- 1. Naive (tree) recursion
--
-- Write one equation per case, like the maths definition:
--   * a base case for 0
--   * a base case for 1
--   * a general case for n that calls fib twice
-- Remember: equations are tried top to bottom, so the catch-all `n` goes last.

fib :: Integer -> Integer
fib 0 = 0
fib 1 = 1
fib n = fib(n-1) + fib(n-2)


-- 2. Tail recursion
--
-- fibtr starts a helper with the first two numbers of the sequence as a pair.
-- The helper carries (current, next) forward and counts n down to 0.
--   * base case: when n is 0, the answer is the first item of the pair
--   * general case: call the helper again with n-1 and the pair shifted along
-- The recursive call must be the LAST thing the helper does (nothing left to add after it).

fibtr :: Integer -> Integer
fibtr n = fib' n (0,1)

fib' :: Integer -> (Integer, Integer) -> Integer
fib' 0 (a, _) = a
fib' n (a, b) = fib' (n-1) (b, a+ b)


-- Checks: prints True for each line once both versions are right.
main :: IO ()
main = do
  let expected = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
  putStrLn ("naive matches:   " ++ show (map fib   [0 .. 10] == expected))
  putStrLn ("tail matches:    " ++ show (map fibtr [0 .. 10] == expected))
  putStrLn ("fibtr 90:        " ++ show (fibtr 90))  -- instant
  -- Uncomment to feel the difference: naive fib 32 takes seconds, fib 40 much longer.
  -- putStrLn ("fib 32:          " ++ show (fib 32))
