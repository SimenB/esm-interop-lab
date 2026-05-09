// Run with: NODE_OPTIONS='--experimental-vm-modules' npx jest --config jest.config.esm.mjs
// Default resolver: prefers `main` field (CJS build of redux-thunk).
// No transform on the test file - it runs as native ESM.
export default {
  testMatch: ["**/consumer.test.mjs"],
};
