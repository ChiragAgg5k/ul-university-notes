const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const hooks = [];

function register(hook) {
  hooks.push(hook);
  trace(
    1,
    hook.name,
    `The dispatcher registers ${hook.name}.`,
    "register",
    hooks.length - 1,
  );
}

function audit(ctx) {
  return ctx.route;
}
function readMethod(ctx) {
  return ctx.method;
}
register(audit);
// register(readMethod);

const context = { route: "/members", method: "GET" };
trace(
  0,
  context.route,
  "The framework reaches the request hook.",
  "request",
);
trace(
  1,
  context.route,
  "The framework hands the request context to the dispatcher.",
  "dispatch",
);

for (const [index, hook] of hooks.entries()) {
  trace(
    2,
    hook.name,
    `The dispatcher calls ${hook.name}(context).`,
    "invoke",
    index,
  );
  const result = hook(context);
  trace(
    1,
    result,
    `${hook.name} returns ${result} to the dispatcher.`,
    "return",
    index,
  );
}

trace(
  0,
  "Continue",
  "The dispatcher finishes. The framework resumes the request.",
  "resume",
);
