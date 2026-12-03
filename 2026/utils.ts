import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";

export const fileSystemTestLayerFrom = (content: string) =>
  FileSystem.layerNoop({
    readFileString: () => Effect.succeed(content),
  });
