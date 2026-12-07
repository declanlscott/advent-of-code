import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Array from "effect/Array";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Csv from "effect/encoding/Csv";
import * as FileSystem from "effect/FileSystem";
import * as Graph from "effect/Graph";
import * as MutableHashMap from "effect/MutableHashMap";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import * as SchemaGetter from "effect/SchemaGetter";
import * as Stream from "effect/Stream";
import * as String from "effect/String";

const inputFile = "./day/6/input.txt";

const LightId = Schema.FiniteFromString.pipe(
  Schema.check(Schema.isGreaterThan(0)),
  Schema.brand("LightId"),
);
type LightId = typeof LightId.Type;

class Instruction extends Schema.Class<Instruction, { readonly brand: unique symbol }>(
  "Instruction",
)({ from: LightId, to: LightId.pipe(Schema.NonEmptyArray) }) {
  public static readonly FromString = Schema.TemplateLiteralParser([
    LightId,
    "-",
    Schema.NonEmptyString,
  ]).pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transformEffect(([from, , to]) =>
        Stream.make(to).pipe(
          Stream.pipeThroughChannel(
            Csv.decodeSchemaString(LightId.schema.from.pipe(Schema.NonEmptyArray))(),
          ),
          Stream.runHead,
          Effect.map(Option.getOrThrow),
          Effect.map((to) => ({ from: from.toString(), to })),
          Effect.orDie,
        ),
      ),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );
}

class InstructionManual extends Schema.Class<InstructionManual, { readonly brand: unique symbol }>(
  "InstructionManual",
)({ instructions: Instruction.FromString.pipe(Schema.NonEmptyArray) }) {
  public static fromFile(path: string) {
    return FileSystem.FileSystem.use((fs) => fs.readFileString(path)).pipe(
      Effect.map(String.linesIterator),
      Effect.map(Array.fromIterable),
      Effect.map((instructions) => ({ instructions })),
      Effect.flatMap(Schema.decodeUnknownEffect(this)),
    );
  }

  public get graph() {
    const graph = Graph.undirected<LightId, 1>();
    const indexes = MutableHashMap.empty<LightId, Graph.NodeIndex>();

    const mutable = Graph.beginMutation(graph);

    for (const instruction of this.instructions) {
      for (const lightId of Array.make(instruction.from, ...instruction.to)) {
        if (MutableHashMap.has(indexes, lightId)) continue;
        MutableHashMap.set(indexes, lightId, Graph.addNode(mutable, lightId));
      }

      Option.productMany(
        MutableHashMap.get(indexes, instruction.from),
        Array.map(instruction.to, (lightId) => MutableHashMap.get(indexes, lightId)),
      ).pipe(
        Option.map(([from, ...to]) =>
          Array.forEach(to, (to) => Graph.addEdge(mutable, from, to, 1)),
        ),
      );
    }

    return { value: Graph.endMutation(mutable), indexes };
  }
}

const instructionManual = InstructionManual.fromFile(inputFile);

export const part1 = Effect.gen(function* () {
  const { graph } = yield* instructionManual;

  let current = graph.value;
  while (Graph.nodeCount(current) > 1)
    current = Graph.mutate(current, function (mutable) {
      Graph.filterNodes(mutable, (lightId) =>
        MutableHashMap.get(graph.indexes, lightId).pipe(
          Option.map((index) => Graph.degree(mutable, index) === 4),
          Option.getOrElse(() => false),
        ),
      );
    });

  return current.pipe(Graph.nodes, Graph.values, Array.fromIterable, Array.head, Option.getOrThrow);
});

Effect.all({ part1 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
