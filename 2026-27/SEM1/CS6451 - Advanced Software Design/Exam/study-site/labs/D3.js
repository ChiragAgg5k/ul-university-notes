const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const output = { value: 250, unit: "milliseconds" };
const requiredUnit = "milliseconds";
trace(
  0,
  output.value + " " + output.unit,
  "Read the exported value and its unit.",
);
trace(1, requiredUnit, "The timer states its required unit explicitly.");
const compatible = output.unit === requiredUnit;
trace(
  2,
  compatible ? "Connected" : "Rejected",
  compatible
    ? "The timer can consume this duration."
    : "A unit conversion is required.",
);
