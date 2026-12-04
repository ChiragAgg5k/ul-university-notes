-- Lists: words, zip, [1..], take, map, filter, foldr, and $
-- Run:  runghc Lists.hs        (or: ghci Lists.hs, then try things like  words "a b c")
--
-- How to use: each exercise has one line ending in  = undefined.
-- REPLACE that whole line with your answer (don't add a second line under it,
-- or GHC reports "Multiple declarations").
-- main prints "ok" for each finished exercise and "TODO" for the rest.

import Control.Exception (SomeException, evaluate, try)


-- Cheat sheet
--   words "a b c"         = ["a","b","c"]         split a string at spaces
--   unwords ["a","b"]     = "a b"                 join with spaces
--   [1..]                 = [1,2,3,...]           infinite, fine because Haskell is lazy
--   [2,4..]               = [2,4,6,...]           infinite, step 2
--   take 3 [1..]          = [1,2,3]               first n items
--   zip [1,2] "ab"        = [(1,'a'),(2,'b')]     pair up; stops at the shorter list
--   map (*2) [1,2,3]      = [2,4,6]               apply to every item
--   filter even [1..6]    = [2,4,6]               keep items where the test is True
--   foldr (+) 0 [1,2,3]   = 1 + (2 + (3 + 0))     combine from the right
--   length [1,2,3]        = 3
--   f $ g $ h x           = f (g (h x))           $ saves brackets; read right to left


-- 1. Number the words of a sentence, starting at 1.
--    numberWords "Haskell uses lazy" == [(1,"Haskell"),(2,"uses"),(3,"lazy")]
--    Hint: words, zip and [1..]
numberWords :: String -> [(Integer, String)]
numberWords s = zip [1..] $ words s


-- 2. The first n positive whole numbers, taken from an infinite list.
--    firstN 4 == [1,2,3,4]
firstN :: Int -> [Integer]
firstN n = undefined


-- 3. The first n even numbers, from an infinite list with a step.
--    evens 4 == [2,4,6,8]
evens :: Int -> [Integer]
evens n = undefined


-- 4. How many words are in a sentence?
--    countWords "an infinite sequence of numbers" == 5
countWords :: String -> Int
countWords s = undefined


-- 5. Squares of 1 to n, using map.
--    squares 4 == [1,4,9,16]
--    Hint: a function can be a section like (^2)
squares :: Integer -> [Integer]
squares n = undefined


-- 6. Keep only the words longer than 4 letters, using filter.
--    longWords "so an infinite sequence is evaluated" == ["infinite","sequence","evaluated"]
--    Hint: a lambda looks like  \w -> length w > 4
longWords :: String -> [String]
longWords s = undefined


-- 7. Sum of 1 to n, using foldr (not the built-in sum).
--    sumTo 10 == 55
sumTo :: Integer -> Integer
sumTo n = undefined


-- 8. Reverse the order of the words, written with $ instead of brackets.
--    backwards "lazy uses Haskell" == "Haskell uses lazy"
--    Hint: unwords, reverse, words
backwards :: String -> String
backwards s = undefined


check :: String -> Bool -> IO ()
check name test = do
  result <- try (evaluate test) :: IO (Either SomeException Bool)
  putStrLn $ name ++ ": " ++ case result of
    Left _      -> "TODO"
    Right True  -> "ok"
    Right False -> "wrong answer"

main :: IO ()
main = do
  let sentence = "Haskell uses lazy evaluation, so an infinite sequence of numbers is only evaluated as needed"
  check "1 numberWords" (numberWords "Haskell uses lazy" == [(1, "Haskell"), (2, "uses"), (3, "lazy")])
  check "2 firstN     " (firstN 4 == [1, 2, 3, 4])
  check "3 evens      " (evens 4 == [2, 4, 6, 8])
  check "4 countWords " (countWords "an infinite sequence of numbers" == 5)
  check "5 squares    " (squares 4 == [1, 4, 9, 16])
  check "6 longWords  " (longWords "so an infinite sequence is evaluated" == ["infinite", "sequence", "evaluated"])
  check "7 sumTo      " (sumTo 10 == 55)
  check "8 backwards  " (backwards "lazy uses Haskell" == "Haskell uses lazy")
  -- Once 1 works, uncomment to see the lecture example (16 numbered words):
  -- print $ numberWords sentence
