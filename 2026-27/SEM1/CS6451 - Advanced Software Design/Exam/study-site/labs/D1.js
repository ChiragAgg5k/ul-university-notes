const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const view = {
  update(model) {
    trace(
      2,
      model.threshold,
      "The notified view reads the model and redraws.",
    );
  },
};
const model = {
  threshold: 10,
  set(value) {
    this.threshold = value;
    trace(1, this.threshold, "The model stores the changed threshold.");
    view.update(this);
  },
};
function handleInput(value) {
  trace(0, value, "The controller receives input and invokes the model.");
  model.set(value);
}
handleInput(24);
