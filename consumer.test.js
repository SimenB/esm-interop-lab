// CJS mode: babel-jest transforms this file, import becomes require() + interopRequireDefault
import thunk from "redux-thunk";
import * as ns from "redux-thunk";

test("interop", () => {
  console.log("thunk:", thunk);
  console.log("typeof:", typeof thunk);
  console.log("is function?", typeof thunk === "function");
  console.log("ns.default:", ns.default);
  console.log("ns.__esModule:", ns["__esModule"]);
  console.log("namespace keys:", Object.keys(ns));
});
