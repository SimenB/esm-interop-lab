// Custom Jest resolver that prefers the `module` field over `main`.
module.exports = (moduleName, options) =>
  options.defaultResolver(moduleName, {
    ...options,
    mainFields: ["module", "main"],
  });
