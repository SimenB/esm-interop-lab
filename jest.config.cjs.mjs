// No --experimental-vm-modules. babel-jest transforms the test file to CJS,
// so `import` becomes `require()` + `_interopRequireDefault`.
export default {
  testMatch: ["**/consumer.test.js"],
  transform: { "\\.js$": "babel-jest" },
};
