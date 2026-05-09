import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
  entry: "./consumer.mjs",
  output: {
    filename: "webpack-bundle.cjs",
    path: resolve(__dirname, "dist"),
    library: { type: "commonjs2" },
  },
  target: "node",
  mode: "development",
  // Force CJS resolution (main field) so we see the __esModule interop path,
  // not the native ESM build (which would make this a non-question).
  resolve: { mainFields: ["main"] },
};
