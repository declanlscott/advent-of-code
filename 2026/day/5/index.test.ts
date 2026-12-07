import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1, part2 } from "./index.ts";

describe("Day 5", function () {
  const fileSystemTestLayer = fileSystemTestLayerFrom("[9] [*9] [/2] [1->9] [oct] [bksp]");

  describe("Part 1", function () {
    it.effect(
      "Example",
      Effect.fn(function* () {
        expect(yield* part1).toBe(4268);
      }, Effect.provide(fileSystemTestLayer)),
    );
  });

  describe("Part 2", function () {
    it.effect(
      "Example",
      Effect.fn(function* () {
        expect(yield* part2).toBe(35332647);
      }, Effect.provide(fileSystemTestLayer)),
    );
  });
});
