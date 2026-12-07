import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as Array from "effect/Array";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as FileSystem from "effect/FileSystem";
import * as MutableHashSet from "effect/MutableHashSet";
import * as Number from "effect/Number";
import * as Option from "effect/Option";
import * as Queue from "effect/Queue";
import * as Schema from "effect/Schema";
import * as SchemaGetter from "effect/SchemaGetter";
import * as String from "effect/String";

const Digit = Schema.Int.pipe(Schema.check(Schema.isBetween({ minimum: 0, maximum: 9 })));
type Digit = typeof Digit.Type;

interface PressableButton {
  press(value: number): number;
}

class DigitButton
  extends Schema.TaggedClass<DigitButton, { readonly brand: unique symbol }>()("DigitButton", {
    digit: Digit,
  })
  implements PressableButton
{
  public static readonly FromString = Schema.TemplateLiteralParser(["[", Digit, "]"]).pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(([, digit]) => this.make({ digit })),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(value: number) {
    return value * 10 + this.digit;
  }
}

class MultiplyButton
  extends Schema.TaggedClass<MultiplyButton, { readonly brand: unique symbol }>()(
    "MultiplyButton",
    { multiplier: Digit },
  )
  implements PressableButton
{
  public static readonly FromString = Schema.TemplateLiteralParser(["[*", Digit, "]"]).pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(([, multiplier]) => this.make({ multiplier })),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(multiplicand: number) {
    return multiplicand * this.multiplier;
  }
}

class DivideButton
  extends Schema.TaggedClass<DivideButton, { readonly brand: unique symbol }>()("DivideButton", {
    divisor: Digit,
  })
  implements PressableButton
{
  public static readonly FromString = Schema.TemplateLiteralParser(["[/", Digit, "]"]).pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(([, divisor]) => this.make({ divisor })),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(dividend: number) {
    return Math.floor(dividend / this.divisor);
  }
}

class ReplaceButton
  extends Schema.TaggedClass<ReplaceButton, { readonly brand: unique symbol }>()("ReplaceButton", {
    old: Digit,
    new: Digit,
  })
  implements PressableButton
{
  public static readonly FromString = Schema.TemplateLiteralParser([
    "[",
    Digit,
    "->",
    Digit,
    "]",
  ]).pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(([, old, , _new]) => this.make({ old, new: _new })),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(value: number) {
    return globalThis.Number(value.toString().replaceAll(this.old.toString(), this.new.toString()));
  }
}

class OctalButton
  extends Schema.TaggedClass<OctalButton, { readonly brand: unique symbol }>()("OctalButton", {})
  implements PressableButton
{
  public static readonly FromString = Schema.Literal("[oct]").pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(() => this.make()),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(decimal: number) {
    return globalThis.Number(decimal.toString(8));
  }
}

class BackspaceButton
  extends Schema.TaggedClass<BackspaceButton, { readonly brand: unique symbol }>()(
    "BackspaceButton",
    {},
  )
  implements PressableButton
{
  public static readonly FromString = Schema.Literal("[bksp]").pipe(
    Schema.decodeTo(this, {
      decode: SchemaGetter.transform(() => this.make()),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  public press(value: number) {
    return Math.floor(value / 10);
  }
}

const Button = Schema.Union([
  DigitButton.FromString,
  MultiplyButton.FromString,
  DivideButton.FromString,
  ReplaceButton.FromString,
  OctalButton.FromString,
  BackspaceButton.FromString,
]);
type Button = typeof Button.Type;

interface State {
  value: number;
  presses: number;
}

const solution = Effect.fn(function* ({
  maxPresses = Infinity,
  maxValue = Infinity,
}: {
  maxPresses?: number;
  maxValue?: number;
}) {
  const buttons = yield* FileSystem.FileSystem.use((fs) =>
    fs.readFileString("./day/5/input.txt"),
  ).pipe(
    Effect.map(String.split(" ")),
    Effect.flatMap(Schema.decodeUnknownEffect(Button.pipe(Schema.Array))),
  );

  const initialValue = 0;

  const visited = MutableHashSet.make(initialValue);

  const queue = yield* Queue.unbounded<State>();
  yield* Queue.offer(queue, { value: initialValue, presses: 0 });

  while (Queue.sizeUnsafe(queue) > 0) {
    const state = Queue.takeUnsafe(queue)!.pipe(Exit.getSuccess, Option.getOrThrow);
    if (state.presses === maxPresses) continue;

    for (const button of buttons) {
      const value = button.press(state.value);
      if (value > maxValue) continue;

      if (!MutableHashSet.has(visited, value)) {
        MutableHashSet.add(visited, value);
        Queue.offerUnsafe(queue, { value, presses: state.presses + 1 });
      }
    }
  }

  return visited.pipe(Array.fromIterable, Number.sumAll);
});

export const part1 = solution({ maxPresses: 3 });
export const part2 = solution({ maxValue: 9999 });

Effect.all({ part1, part2 }).pipe(
  Effect.flatMap(Console.table),
  Effect.provide(NodeFileSystem.layer),
  NodeRuntime.runMain,
);
