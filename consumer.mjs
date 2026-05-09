import thunk from "redux-thunk";
import * as ns from "redux-thunk";

console.log("=== default import ===");
console.log("value:", thunk);
console.log("typeof:", typeof thunk);
console.log("is function?", typeof thunk === "function");

console.log("=== namespace import ===");
console.log("ns.default:", ns.default);
console.log("typeof ns.default:", typeof ns.default);
console.log("ns.__esModule:", ns["__esModule"]);
console.log("namespace keys:", Object.keys(ns));
