import thunk from "redux-thunk";
import * as ns from "redux-thunk";

console.log("=== default import ===");
console.log("value:", thunk);
console.log("typeof:", typeof thunk);
console.log("is function?", typeof (thunk as any) === "function");

console.log("=== namespace import ===");
console.log("ns.default:", (ns as any).default);
console.log("typeof ns.default:", typeof (ns as any).default);
console.log("ns.__esModule:", (ns as any)["__esModule"]);
console.log("namespace keys:", Object.keys(ns as any));
