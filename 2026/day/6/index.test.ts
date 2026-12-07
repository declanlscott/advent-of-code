import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1 } from "./index.ts";

describe("Day 6", function () {
  const fileSystemTestLayer = fileSystemTestLayerFrom(
    "7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3",
  );

  describe("Part 1", function () {
    it.effect(
      "Example",
      Effect.fn(function* () {
        expect(yield* part1).toBe(6);
      }, Effect.provide(fileSystemTestLayer)),
    );
  });
});
