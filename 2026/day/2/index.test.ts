import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1, part2 } from "./index.ts";

describe("Day 2", function () {
  describe("Part 1", function () {
    it.effect(
      "Example 1",
      Effect.fn(
        function* () {
          expect(yield* part1).toBe(11);
        },
        Effect.provide(fileSystemTestLayerFrom("roygbv")),
      ),
    );

    it.effect(
      "Example 2",
      Effect.fn(
        function* () {
          expect(yield* part1).toBe(30);
        },
        Effect.provide(fileSystemTestLayerFrom("vbgyor")),
      ),
    );

    it.effect(
      "Example 3",
      Effect.fn(
        function* () {
          expect(yield* part1).toBe(35);
        },
        Effect.provide(fileSystemTestLayerFrom("vvvvvv")),
      ),
    );
  });

  describe("Part 2", function () {
    it.effect(
      "Example 1",
      Effect.fn(
        function* () {
          expect(yield* part2).toBe(33);
        },
        Effect.provide(fileSystemTestLayerFrom("vrvbvg")),
      ),
    );

    it.effect(
      "Example 2",
      Effect.fn(
        function* () {
          expect(yield* part2).toBe(55);
        },
        Effect.provide(fileSystemTestLayerFrom("groovyyoyo")),
      ),
    );

    it.effect(
      "Example 3",
      Effect.fn(
        function* () {
          expect(yield* part2).toBe(103);
        },
        Effect.provide(fileSystemTestLayerFrom("roygbvroygbvroygbv")),
      ),
    );
  });
});
