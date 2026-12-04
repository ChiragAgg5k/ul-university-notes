% Prolog practice: facts, rules, queries, and Fibonacci (L6)
%
% Check your answers:   swipl -g check -t halt Family.pl
% Play interactively:   swipl Family.pl        then type queries at ?-   (quit with  halt.)
%
% How to use: each exercise has a stub line ending in  :- fail.
% REPLACE the stub with your clause(s). Remember the full stop at the end of every clause.
%
% Cheat sheet
%   lowercase  = constant (socrates)        Uppercase = variable (X, Who)
%   :-         = "if"                       ,  = "and"
%   two clauses with the same head          = "or"
%   N1 is N-1  = do the arithmetic          (N1 = N-1 would NOT compute, just bind the term)
%   \+ Goal    = "Goal cannot be proved"    (closed world: unknown means false)
%   _          = "any value, I don't care"


% Facts (given, from the lecture)

man(socrates).
man(sophroniscus).          % father of Socrates
woman(phaenarete).          % mother of Socrates
god(uranus).                % father of Aphrodite, but no fact about Aphrodite herself

parent(sophroniscus, socrates).
parent(phaenarete, socrates).


% 1. X is human if X is a man, or if X is a woman.  (Two clauses.)
human(_) :- fail.


% 2. X is mortal if X is human.
mortal(_) :- fail.


% 3. X is immortal if X is a god, or if X is a goddess.
%    Note: there is no goddess/1 fact yet, so add this line at the top of the facts
%    to stop "unknown procedure" errors:   :- dynamic goddess/1.
immortal(_) :- fail.


% 4. F is the father of C if F is a parent of C and F is a man.
father(_, _) :- fail.


% 5. M is the mother of C.
mother(_, _) :- fail.


% 6. Naive Fibonacci as a relation: fib(N, F) means "F is the Nth Fibonacci number".
%    Base cases for 0 and 1, then a rule that calls fib twice.
%    Add the guard  N > 1  as the first goal of the rule, so Prolog never counts below 0.
fib(_, _) :- fail.


% 7. Tail-recursive Fibonacci, like fibtr in Fib.hs.
%    fibtr(N, F) starts a helper fib1(N, 0, 1, F) that carries (counter, current, next, Answer).
%    Base case: when the counter is 0, Answer is the current value.
%    Rule: count down, shift the pair along, recurse as the LAST goal. Guard with N > 0.
fibtr(_, _) :- fail.


% Queries to try at ?-  (press ; for the next answer, Enter to stop)
%   ?- man(X).
%   ?- human(phaenarete).
%   ?- mortal(Who).
%   ?- mortal(aphrodite).          false: nothing is known about her (closed world)
%   ?- father(F, socrates).
%   ?- parent(P, socrates).
%   ?- fib(10, F).
%   ?- fibtr(90, F).               instant
%   ?- fib(25, F).                 slow: exponential, like the naive Haskell version


% Checker: run with  swipl -g check -t halt Family.pl
check :-
    test('1 human   ', (human(socrates), human(phaenarete), \+ human(uranus))),
    test('2 mortal  ', (findall(X, mortal(X), L), msort(L, [phaenarete, socrates, sophroniscus]))),
    test('3 immortal', (immortal(uranus), \+ immortal(socrates))),
    test('4 father  ', (findall(F, father(F, socrates), [sophroniscus]))),
    test('5 mother  ', (findall(M, mother(M, socrates), [phaenarete]))),
    test('6 fib     ', (fib(0, 0), fib(1, 1), fib(10, 55), findall(A, fib(10, A), [55]))),
    test('7 fibtr   ', (fibtr(0, 0), fibtr(10, 55), fibtr(90, 2880067194370816120))).

test(Name, Goal) :-
    (   catch(once(Goal), E, (print_message(error, E), fail))
    ->  Result = ok
    ;   Result = 'not yet'
    ),
    format("~w: ~w~n", [Name, Result]).
