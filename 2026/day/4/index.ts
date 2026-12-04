import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Array from "effect/Array";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Option from "effect/Option";
import * as Predicate from "effect/Predicate";
import * as Schema from "effect/Schema";
import * as String from "effect/String";

const Instruction = Schema.Literals(["r", "o", "y", "g", "b", "v"]);
type Instruction = typeof Instruction.Type;

const DamagedBarcode = Schema.Union([Instruction, Schema.Literal("?")]).pipe(Schema.NonEmptyArray);
type DamagedBarcode = typeof DamagedBarcode.Type;

const barcodes = FileSystem.FileSystem.use((fs) => fs.readFileString("./day/4/input.txt")).pipe(
  Effect.map(String.linesIterator),
  Effect.map(Array.fromIterable),
  Effect.map(Array.map(String.split(""))),
  Effect.flatMap(Schema.decodeUnknownEffect(Schema.NonEmptyArray(DamagedBarcode))),
);

function hasRepeatableInstructions(barcode: DamagedBarcode, length: number) {
  const instructions = globalThis.Array.from<Instruction>({ length });

  for (const barcodeIndex of Array.range(0, barcode.length - 1)) {
    const barcodeInstruction = Array.get(barcode, barcodeIndex).pipe(Option.getOrThrow);

    if (barcodeInstruction === "?") continue;

    const instructionIndex = barcodeIndex % length;
    const instruction = Array.get(instructions, instructionIndex).pipe(
      Option.filter(Predicate.isNotUndefined),
    );

    if (Option.isNone(instruction)) instructions[instructionIndex] = barcodeInstruction;
    else if (instruction.value !== barcodeInstruction) return false;
  }

  return true;
}

function countFewestInstructions(barcode: DamagedBarcode) {
  for (const counter of Array.range(1, barcode.length))
    if (hasRepeatableInstructions(barcode, counter)) return counter;

  return barcode.length;
}

export const part1 = barcodes.pipe(
  Effect.map(Array.reduce(0, (count, barcode) => countFewestInstructions(barcode) + count)),
);
export const part2 = barcodes.pipe(Effect.map(Array.flatten), Effect.map(countFewestInstructions));

Effect.all({ part1, part2 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
