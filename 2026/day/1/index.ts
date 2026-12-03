import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Brand from "effect/Brand";
import * as Chunk from "effect/Chunk";
import * as Console from "effect/Console";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as HashMap from "effect/HashMap";
import * as Number from "effect/Number";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Result from "effect/Result";
import * as Stream from "effect/Stream";
import * as String from "effect/String";
import * as Struct from "effect/Struct";

const capacity = 3;

type Id = Brand.Branded<number, "Id">;
const makeId = Brand.nominal<Id>();

type Count = Brand.Branded<number, "Count">;
const makeCount = Brand.nominal<Count>();

class Item extends Data.Class<{ readonly id: Id; readonly count: Count }> {}

const solution = Effect.fn((order: Order.Order<Item>) =>
  FileSystem.FileSystem.use((fs) => fs.readFileString("./day/1/input.txt")).pipe(
    Effect.map(String.linesIterator),
    Stream.fromIterableEffect,
    Stream.map(Number.parse),
    Stream.map(Option.map(makeId)),
    Stream.filterMap(Result.fromOption(() => undefined)),
    Stream.runFold(HashMap.empty<Id, Count>, (map, id) =>
      map.pipe(
        HashMap.modifyAt(id, (maybeCount) =>
          maybeCount.pipe(
            Option.map(Number.increment),
            Option.orElseSome(() => 1),
            Option.map(makeCount),
          ),
        ),
      ),
    ),
    Stream.fromIterableEffect,
    Stream.runFold(Chunk.empty<Item>, (chunk, [id, count]) =>
      chunk.pipe(Chunk.append(new Item({ id, count })), Chunk.sort(order), (chunk) =>
        chunk.pipe(Chunk.drop(Number.subtract(Chunk.size(chunk), capacity))),
      ),
    ),
    Effect.map(Chunk.map(Struct.get("id"))),
    Effect.map(Number.multiplyAll),
  ),
);

export const part1 = solution(Order.mapInput(Order.Number, Struct.get("count")));
export const part2 = solution(Order.mapInput(Order.flip(Order.Number), Struct.get("count")));

Effect.all({ part1, part2 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
