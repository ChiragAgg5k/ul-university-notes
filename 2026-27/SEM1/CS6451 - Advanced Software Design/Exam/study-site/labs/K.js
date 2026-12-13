const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

const sensor = { readFahrenheit: () => 68 };
const adapter = {
  readCelsius() {
    trace(1, "readFahrenheit()", "Delegate to the legacy interface.");
    const f = sensor.readFahrenheit();
    trace(2, f + " °F", "The sensor returns its native unit.");
    const c = ((f - 32) * 5) / 9;
    trace(1, c + " °C", "Convert the reading before returning.");
    return c;
  },
};
trace(0, "readCelsius()", "The client calls its expected interface.");
trace(0, adapter.readCelsius() + " °C", "The client receives Celsius.");
