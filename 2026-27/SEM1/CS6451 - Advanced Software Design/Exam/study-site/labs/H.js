const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const pending = { name: "Pending", price: (amount) => amount };
const active = { name: "Active", price: (amount) => amount * 0.8 };
const membership = {
  state: pending,
  charge(amount) {
    trace(0, amount, "The client requests a charge.");
    trace(1, this.state.name, "Delegate pricing to the current state.");
    trace(
      2,
      this.state.price(amount),
      "The current state determines the price.",
    );
  },
};
membership.charge(50);
membership.state = active;
membership.charge(50);
