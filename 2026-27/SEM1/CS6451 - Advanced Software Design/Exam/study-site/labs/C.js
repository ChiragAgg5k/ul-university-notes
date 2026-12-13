const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

let state = "Commissioned";
const signed = true;
trace(0, state, "The campaign receives the authorised event.");
const allowed = state === "Commissioned" && signed;
trace(1, allowed, "Test the source state and the signed-contract guard.");
if (allowed) state = "Active";
trace(
  2,
  state,
  allowed
    ? "The campaign entered Active."
    : "The event caused no transition.",
);
