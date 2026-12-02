import { recommended } from "@effect/tsgo/oxlint-presets";
import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    deps: {
      // tsdown <0.23 compatibility: resolve external dependency subpaths.
      // Remove to preserve subpath imports as written (the new default).
      // https://tsdown.dev/options/dependencies#deps-resolvedepsubpath
      resolveDepSubpath: true,
    },
    dts: {
      generator: "tsgo",
    },
    exports: true,
  },
  lint: {
    extends: [recommended],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "effecttsgo/unstable-api-usage": "off",
    },
  },
  fmt: {
    sortImports: {
      newlinesBetween: false,
      groups: [
        "value-builtin",
        { newlinesBetween: true },
        "value-external",
        { newlinesBetween: true },
        ["value-parent", "value-sibling", "value-index"],
        { newlinesBetween: true },
        "type-builtin",
        "type-external",
        "type-parent",
        "type-sibling",
        "type-index",
      ],
    },
  },
});
