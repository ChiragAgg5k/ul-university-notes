public class Main {
    public static void main(String[] args) {
        MazeGame[] games = { new MazeGame(), new MinedMazeGame() };
        for (MazeGame game : games) {
            Maze maze = game.createMaze();
            System.out.println(game.getClass().getSimpleName());
            System.out.println(maze.first.getClass().getSimpleName());
            System.out.println(maze.link.getClass().getSimpleName());
        }
    }
}

class MazeGame {
    Maze createMaze() {
        Room first = makeRoom(111);
        Room second = makeRoom(222);
        Door link = makeDoor(first, second);
        return new Maze(first, second, link);
    }

    Room makeRoom(int number) {
        return new Room(number);
    }

    Door makeDoor(Room a, Room b) {
        return new Door(a, b);
    }
}

class MinedMazeGame extends MazeGame {
    @Override
    Room makeRoom(int number) {
        return new MinedRoom(number);
    }

    @Override
    Door makeDoor(Room a, Room b) {
        return new BoobyTrappedDoor(a, b);
    }
}

class MinedRoom extends Room {
    MinedRoom(int number) {
        super(number);
    }
}

class BoobyTrappedDoor extends Door {
    BoobyTrappedDoor(Room a, Room b) {
        super(a, b);
    }
}

class Room {
    final int number;
    Room(int number) {
        this.number = number;
    }
}

class Door {
    final Room a, b;
    Door(Room a, Room b) {
        this.a = a;
        this.b = b;
    }
}

class Maze {
    final Room first, second;
    final Door link;
    Maze(Room first, Room second, Door link) {
        this.first = first;
        this.second = second;
        this.link = link;
    }
}
