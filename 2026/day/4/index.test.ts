import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1, part2 } from "./index.ts";

describe("Day 4", function () {
  describe("Part 1", function () {
    it.effect(
      "Example",
      Effect.fn(
        function* () {
          expect(yield* part1).toBe(16);
        },
        Effect.provide(
          fileSystemTestLayerFrom("rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???"),
        ),
      ),
    );
  });

  describe("Part 2", function () {
    it.effect(
      "Example",
      Effect.fn(
        function* () {
          expect(yield* part2).toBe(16);
        },
        Effect.provide(
          fileSystemTestLayerFrom(
            "rro??\n?g\n?g???\n??r?????\n??g?\n??\nyy?v?o\n???v\nb?g??\n?y??v?or\n????r?o\n??\n?????\n?r??v?r",
          ),
        ),
      ),
    );
  });
});
