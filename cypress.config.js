const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'oz8n84',
  allowCypressEnv: false,

  e2e: {
   // baseUrl: "http://qamid.tmweb.ru",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
