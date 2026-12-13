const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const subscribers = new Map();
subscribers.set("dial", (value) => trace(1, value, "The dial redraws."));
subscribers.set("table", (value) =>
  trace(2, value, "The table appends a row."),
);
// Try: subscribers.delete("table");
function publish(value) {
  trace(
    0,
    subscribers.size,
    "The subject takes a snapshot of its subscribers.",
  );
  for (const update of [...subscribers.values()]) update(value);
}
publish(21);
