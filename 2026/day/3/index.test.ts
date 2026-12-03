import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import { fileSystemTestLayerFrom } from "../../utils.ts";
import { part1, part2 } from "./index.ts";

describe("Day 3", function () {
  describe("Part 1", function () {
    describe("Contains one square", function () {
      it.effect(
        "Example 1",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom("#...#\n.....\n.....\n.....\n#...#")),
        ),
      );

      it.effect(
        "Example 2",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom(".#..#\n.....\n.....\n.#..#\n.....")),
        ),
      );

      it.effect(
        "Example 3",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom(".....\n.....\n.##..\n.##..\n.....")),
        ),
      );

      it.effect(
        "Example 4",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom("#.###\n.##.#\n##.##\n.#.#.\n.##.#")),
        ),
      );
    });

    describe("Contains two squares", function () {
      it.effect(
        "Example 5",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(2);
          },
          Effect.provide(fileSystemTestLayerFrom("#..#\n.##.\n.##.\n#..#")),
        ),
      );

      it.effect(
        "Example 6",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(2);
          },
          Effect.provide(fileSystemTestLayerFrom("#...#\n.....\n..#.#\n.....\n#.#.#")),
        ),
      );

      it.effect(
        "Example 7",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(2);
          },
          Effect.provide(
            fileSystemTestLayerFrom(
              "#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#",
            ),
          ),
        ),
      );

      it.effect(
        "Example 8",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(2);
          },
          Effect.provide(fileSystemTestLayerFrom(".##..\n.##.#\n.....\n#.##.\n..##.")),
        ),
      );
    });

    describe("Contains 5 squares", function () {
      it.effect(
        "Example 10",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(5);
          },
          Effect.provide(fileSystemTestLayerFrom("#.#.#\n.....\n#.#.#\n.....\n#.#.#")),
        ),
      );
    });

    describe("Contains 30 squares", function () {
      it.effect(
        "Example 11",
        Effect.fn(
          function* () {
            expect(yield* part1).toBe(30);
          },
          Effect.provide(fileSystemTestLayerFrom("#####\n#####\n#####\n#####\n#####")),
        ),
      );
    });
  });

  describe("Part 2", function () {
    describe("Contains one square", function () {
      it.effect(
        "Example 1",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom("#...#\n.....\n.....\n.....\n#...#")),
        ),
      );

      it.effect(
        "Example 2",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom(".#...\n....#\n.....\n#....\n...#.")),
        ),
      );

      it.effect(
        "Example 3",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(1);
          },
          Effect.provide(fileSystemTestLayerFrom("..#..\n.....\n#...#\n.....\n..#..")),
        ),
      );

      it.effect(
        "Example 4",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(1);
          },
          Effect.provide(
            fileSystemTestLayerFrom(
              "....#..\n.......\n#......\n.......\n......#\n.......\n..#....",
            ),
          ),
        ),
      );
    });

    describe("Contains 6 squares", function () {
      it.effect(
        "Example 5",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(6);
          },
          Effect.provide(
            fileSystemTestLayerFrom(
              "#..#..#\n.......\n.......\n#..#..#\n.......\n.......\n#..#..#",
            ),
          ),
        ),
      );

      it.effect(
        "Example 6",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(6);
          },
          Effect.provide(
            fileSystemTestLayerFrom(
              "..#....\n....#..\n.#....#\n...#...\n#....#.\n..#....\n....#..",
            ),
          ),
        ),
      );
    });

    describe("Contains 5 squares", function () {
      it.effect(
        "Example 7",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(5);
          },
          Effect.provide(fileSystemTestLayerFrom("#.###\n.##.#\n##.##\n.#.#.\n.##.#")),
        ),
      );
    });

    describe("Contains 196 squares", function () {
      it.effect(
        "Example 8",
        Effect.fn(
          function* () {
            expect(yield* part2).toBe(196);
          },
          Effect.provide(
            fileSystemTestLayerFrom(
              "#######\n#######\n#######\n#######\n#######\n#######\n#######",
            ),
          ),
        ),
      );
    });
  });
});
