const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const lamp = { on: false };
const command = {
  execute() {
    this.before = lamp.on;
    trace(1, this.before, "Remember the receiver's previous state.");
    lamp.on = true;
    trace(2, lamp.on, "The receiver is now on.");
  },
  undo() {
    trace(1, this.before, "The command retrieves the saved state.");
    lamp.on = this.before;
    trace(2, lamp.on, "Restore the captured state.");
  },
};
trace(0, "execute()", "The invoker sends the command.");
command.execute();
trace(0, "undo()", "The invoker calls the stored command again.");
command.undo();
