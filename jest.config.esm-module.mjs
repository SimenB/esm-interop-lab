// Run with: NODE_OPTIONS='--experimental-vm-modules' npx jest --config jest.config.esm-module.mjs
// Custom resolver: prefers `module` field so Jest loads the native ESM build.
export default {
  testMatch: ["**/consumer.test.mjs"],
  resolver: "./resolver-module-field.cjs",
};
