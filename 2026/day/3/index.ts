import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Array from "effect/Array";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Function from "effect/Function";
import * as Match from "effect/Match";
import * as Number from "effect/Number";
import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as String from "effect/String";
import * as Struct from "effect/Struct";

const inputFile = "./day/3/input.txt";

const Ground = Schema.Literal(".");
const Tree = Schema.Literal("#");

interface Coordinates {
  x: number;
  y: number;
}

class Grid extends Schema.Class<Grid, { readonly brand: unique symbol }>("Grid")({
  rows: Schema.Union([Ground, Tree]).pipe(
    Schema.NonEmptyArray,
    Schema.NonEmptyArray,
    Schema.check(
      Schema.makeFilter((rows) =>
        Array.every(rows, (row) => Array.length(row) === Array.length(Array.headNonEmpty(rows))),
      ),
    ),
  ),
}) {
  public static fromFile(path: string) {
    return FileSystem.FileSystem.use((fs) => fs.readFileString(path)).pipe(
      Effect.map(String.linesIterator),
      Effect.map(Array.fromIterable),
      Effect.map(Array.map(String.split(""))),
      Effect.map((rows) => ({ rows })),
      Effect.flatMap(Schema.decodeUnknownEffect(this)),
    );
  }

  public get height() {
    return Array.length(this.rows);
  }

  public get width() {
    return Array.length(Array.headNonEmpty(this.rows));
  }

  public at(coordinates: Coordinates) {
    return Array.get(this.rows, coordinates.y).pipe(Option.flatMap(Array.get(coordinates.x)));
  }

  public isTreeAt(coordinates: Coordinates) {
    return this.at(coordinates).pipe(
      Option.filterMap((position) => (position === Tree.literal ? Result.void : Result.failVoid)),
    );
  }

  public get alignedTreeSquaresCount() {
    return Array.reduce(this.rows, 0, (count, row, y) =>
      Array.reduce(row, count, (count, position, x) =>
        Match.value(position).pipe(
          Match.when(Match.is(Ground.literal), () => count),
          // top left
          Match.when(Match.is(Tree.literal), () =>
            Function.pipe(
              Array.range(1, Number.min(this.height - y, this.width - x) - 1),
              Array.filter((offset) =>
                // top right
                this.isTreeAt({ x: x + offset, y }).pipe(
                  // bottom left
                  Option.tap(() => this.isTreeAt({ x, y: y + offset })),
                  // bottom right
                  Option.tap(() => this.isTreeAt({ x: x + offset, y: y + offset })),
                  Option.match({ onSome: () => true, onNone: () => false }),
                ),
              ),
              Array.length,
              Number.sum(count),
            ),
          ),
          Match.exhaustive,
        ),
      ),
    );
  }

  public get treeSquaresCount() {
    return Array.reduce(this.rows, 0, (count, row, y) =>
      Array.reduce(row, count, (count, position, x) =>
        Match.value(position).pipe(
          Match.when(Match.is(Ground.literal), () => count),
          // top
          Match.when(Match.is(Tree.literal), () =>
            Function.pipe(
              Array.range(1, this.width - 1 - x),
              Array.flatMap((xOffset) =>
                Function.pipe(
                  Array.range(0, Number.min(x, this.height - 1 - y)),
                  Array.map((yOffset) => ({ xOffset, yOffset })),
                ),
              ),
              Array.filter(({ xOffset, yOffset }) =>
                // left
                this.isTreeAt({ x: x - yOffset, y: y + xOffset }).pipe(
                  // right
                  Option.tap(() => this.isTreeAt({ x: x + xOffset, y: y + yOffset })),
                  // bottom
                  Option.tap(() =>
                    this.isTreeAt({ x: x + xOffset - yOffset, y: y + yOffset + xOffset }),
                  ),
                  Option.match({ onSome: () => true, onNone: () => false }),
                ),
              ),
              Array.length,
              Number.sum(count),
            ),
          ),
          Match.exhaustive,
        ),
      ),
    );
  }
}

const grid = Grid.fromFile(inputFile);

export const part1 = grid.pipe(Effect.map(Struct.get("alignedTreeSquaresCount")));
export const part2 = grid.pipe(Effect.map(Struct.get("treeSquaresCount")));

Effect.all({ part1, part2 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
