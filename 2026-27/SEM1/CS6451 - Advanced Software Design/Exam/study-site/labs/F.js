const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const ticket = () => {
  trace(0, "Ticket", "The innermost component produces its text.");
  return "Ticket";
};
const footer = (inner) => () => {
  const text = inner() + " | Footer";
  trace(1, text, "The footer appends to the delegated result.");
  return text;
};
const header = (inner) => () => {
  const text = "Header | " + inner();
  trace(2, text, "The header prepends to the delegated result.");
  return text;
};
header(footer(ticket))();
