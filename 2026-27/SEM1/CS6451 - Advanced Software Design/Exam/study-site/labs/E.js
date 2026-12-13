const trace =
  globalThis.trace ??
  ((node, value, message) => {
    console.log(message, value);
  });

class MazeGame {
  makeRoom() {
    return "Room";
  }
  build() {
    trace(0, this.constructor.name, "The shared build algorithm starts.");
    const room = this.makeRoom();
    trace(
      1,
      "makeRoom()",
      "Dynamic dispatch selects the object's implementation.",
    );
    trace(
      2,
      room,
      "The maze receives the product returned by the factory method.",
    );
  }
}
class BombedMazeGame extends MazeGame {
  makeRoom() {
    return "BombedRoom";
  }
}
new BombedMazeGame().build();
