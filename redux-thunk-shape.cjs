// What does redux-thunk@2 actually export via require()?
const m = require("redux-thunk");

console.log("=== raw require() shape ===");
console.log("typeof:", typeof m);
console.log("value:", m);
console.log("__esModule:", m.__esModule);
console.log("own keys:", Object.keys(m));
console.log("own property names:", Object.getOwnPropertyNames(m));
