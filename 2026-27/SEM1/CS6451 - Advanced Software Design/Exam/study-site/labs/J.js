const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const context = { payload: "member" };
const tag = (ctx) => {
  ctx.payload += "-v1";
  trace(2, ctx.payload, "The writer adds a version tag.", "write");
};
const log = (ctx) =>
  trace(2, ctx.payload, "Record the payload visible here.", "log");
const hooks = [tag, log];
trace(0, context.payload, "Prepare an outgoing context.");
for (const hook of hooks) {
  trace(1, hook.name, "Select the next interceptor in registration order.");
  hook(context);
  trace(
    1,
    hook.name,
    "The interceptor returns control to the dispatcher.",
    "returned",
  );
}
trace(0, context.payload, "Continue with the final payload.");
