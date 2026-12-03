import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Array from "effect/Array";
import * as Brand from "effect/Brand";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Equal from "effect/Equal";
import * as FileSystem from "effect/FileSystem";
import * as Graph from "effect/Graph";
import * as Iterable from "effect/Iterable";
import * as Match from "effect/Match";
import * as Number from "effect/Number";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Schema from "effect/Schema";
import * as String from "effect/String";
import * as Struct from "effect/Struct";
import * as Tuple from "effect/Tuple";

const waypointPattern = Tuple.make("r", "o", "y", "g", "b", "v");
const maxWaypointDistancePattern = Tuple.make("r", "v", "b", "g", "y", "o");

const Waypoint = Schema.Literals(waypointPattern).pipe(Schema.brand("Waypoint"));
type Waypoint = typeof Waypoint.Type;

type Distance = Brand.Branded<number, "Distance">;
const makeDistance = Brand.nominal<Distance>();

interface Position {
  readonly waypoint: Waypoint;
  readonly totalDistance: Distance;
}

const program = FileSystem.FileSystem.use((fs) => fs.readFileString("./day/2/input.txt")).pipe(
  Effect.map(String.split("")),
  Effect.flatMap(Schema.decodeUnknownEffect(Waypoint.pipe(Schema.Array))),
);

const graph = Graph.directed<Waypoint, Distance>(function (mutable) {
  const r = Graph.addNode(mutable, Waypoint.make("r")); // 0
  const o = Graph.addNode(mutable, Waypoint.make("o")); // 1
  const y = Graph.addNode(mutable, Waypoint.make("y")); // 2
  const g = Graph.addNode(mutable, Waypoint.make("g")); // 3
  const b = Graph.addNode(mutable, Waypoint.make("b")); // 4
  const v = Graph.addNode(mutable, Waypoint.make("v")); // 5

  const distance = makeDistance(1);

  Graph.addEdge(mutable, r, o, distance);
  Graph.addEdge(mutable, o, y, distance);
  Graph.addEdge(mutable, y, g, distance);
  Graph.addEdge(mutable, g, b, distance);
  Graph.addEdge(mutable, b, v, distance);
  Graph.addEdge(mutable, v, r, distance);
});

const matchNodeIndex = Match.type<Waypoint>().pipe(
  Match.when(Match.is("r"), () => 0),
  Match.when(Match.is("o"), () => 1),
  Match.when(Match.is("y"), () => 2),
  Match.when(Match.is("g"), () => 3),
  Match.when(Match.is("b"), () => 4),
  Match.when(Match.is("v"), () => 5),
  Match.exhaustive,
);

const travel = Iterable.reduce<Position, Waypoint>(
  { waypoint: Waypoint.make("r"), totalDistance: makeDistance(0) },
  (position, waypoint) => ({
    waypoint,
    totalDistance: graph.pipe(
      Graph.dijkstra({
        source: matchNodeIndex(position.waypoint),
        target: matchNodeIndex(waypoint),
        cost: (distance) => distance,
      }),
      Option.map(Struct.get("costs")),
      Option.filter(Array.isArrayNonEmpty),
      Option.map(Number.sumAll),
      Option.getOrElse(() => graph.pipe(Graph.edgeCount)),
      Number.sum(position.totalDistance),
      makeDistance,
    ),
  }),
);

export const part1 = program.pipe(Effect.map(travel), Effect.map(Struct.get("totalDistance")));
export const part2 = program.pipe(
  Effect.map(
    Array.sortWith(
      (waypoint) =>
        Option.getOrThrow(Array.findFirstIndex(maxWaypointDistancePattern, Equal.equals(waypoint))),
      Order.Number,
    ),
  ),
  Effect.map(travel),
  Effect.map(Struct.get("totalDistance")),
);

Effect.all({ part1, part2 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
