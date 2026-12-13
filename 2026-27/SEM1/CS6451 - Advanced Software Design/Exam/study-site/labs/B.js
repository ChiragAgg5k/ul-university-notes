const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const loans = 5;
const limit = 6;
trace(0, "Borrow copy", "The borrower asks for one more copy.");
const eligible = loans < limit;
trace(
  1,
  eligible,
  `Compare ${loans} existing loans with the limit of ${limit}.`,
);
trace(
  2,
  eligible ? "Loan issued" : "Loan refused",
  eligible
    ? "The normal borrowing flow continues."
    : "The limit triggers the refusal.",
);
