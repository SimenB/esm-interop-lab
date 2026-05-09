import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
  entry: "./consumer.mjs",
  output: {
    filename: "webpack-module.cjs",
    path: resolve(__dirname, "dist"),
    library: { type: "commonjs2" },
  },
  target: "node",
  mode: "development",
  // Default: prefers `module` field (ESM build) over `main` (CJS build)
  resolve: { mainFields: ["module", "main"] },
};
