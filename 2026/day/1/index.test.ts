import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1, part2 } from "./index.ts";

describe("Day 1", function () {
  const fileSystemTestLayer = fileSystemTestLayerFrom(
    "57\n57\n55\n57\n76\n78\n57\n45\n43\n78\n43\n76\n43\n78\n57\n45\n57\n76\n43\n43\n76",
  );

  describe("Part 1", function () {
    it.effect(
      "Example",
      Effect.fn(function* () {
        expect(yield* part1).toBe(186276);
      }, Effect.provide(fileSystemTestLayer)),
    );
  });

  describe("Part 2", function () {
    it.effect(
      "Example",
      Effect.fn(function* () {
        expect(yield* part2).toBe(193050);
      }, Effect.provide(fileSystemTestLayer)),
    );
  });
});
