const { defineConfig } = require("vitest/config");

module.exports = defineConfig({
    test: {
        environment: "jsdom",
        env: {
            TZ: "America/Los_Angeles"
        }
    }
});
