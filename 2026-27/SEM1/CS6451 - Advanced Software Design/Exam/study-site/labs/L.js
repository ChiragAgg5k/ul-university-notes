const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const incoming = 3,
  outgoing = 1;
const abstractTypes = 1,
  totalTypes = 2;
trace(
  0,
  `Ca=${incoming}, Ce=${outgoing}`,
  "Count the package dependencies.",
);
if (incoming + outgoing === 0 || totalTypes === 0)
  throw new Error("Provide at least one dependency and one type.");
const i = outgoing / (incoming + outgoing);
trace(1, i.toFixed(2), "I = Ce / (Ca + Ce).");
const a = abstractTypes / totalTypes;
trace(
  1,
  a.toFixed(2),
  "A is the fraction of types that are abstract.",
  "abstractness",
);
const d = Math.abs(a + i - 1);
trace(2, d.toFixed(2), `A = ${a}. Distance = |A + I − 1|.`);
