const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const invoices = new Map();
function issue(id) {
  trace(1, id, "Billing checks the request ID.", "lookup");
  const existing = invoices.has(id);
  if (!existing) invoices.set(id, "invoice-" + (invoices.size + 1));
  trace(
    2,
    invoices.size,
    existing
      ? "The store reuses the invoice for this ID."
      : "The store writes a new invoice for this ID.",
    existing ? "reuse" : "insert",
  );
  const invoice = invoices.get(id);
  trace(1, invoice, "Billing receives the stored invoice reference.");
  return invoice;
}
trace(0, "Pending", "Membership requests an invoice.");
issue("signup-7");
trace(0, "Retry", "The first reply was lost. Retry the request.", "retry");
const result = issue("signup-7");
trace(0, result, "Membership receives the invoice reference.");
