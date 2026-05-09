import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
  entry: "./consumer.mjs",
  output: {
    filename: "webpack-main.cjs",
    path: resolve(__dirname, "dist"),
    library: { type: "commonjs2" },
  },
  target: "node",
  mode: "development",
  // Force `main` field so webpack hits the CJS build and has to handle __esModule
  resolve: { mainFields: ["main"] },
};
