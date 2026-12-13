const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

class Circle {
  draw() {
    trace(1, "○", "Circle.draw() runs and adds a circle to the drawing.");
  }
}
class Square {
  draw() {
    trace(2, "□", "Square.draw() runs and adds a square to the drawing.");
  }
}
const shapes = [new Circle(), new Square()];
for (const shape of shapes) {
  trace(
    0,
    shape.constructor.name,
    `shape now refers to a ${shape.constructor.name}. The loop calls shape.draw().`,
  );
  shape.draw();
}
