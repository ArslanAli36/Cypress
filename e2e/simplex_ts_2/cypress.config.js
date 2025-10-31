const { defineConfig } = require("cypress");

module.exports = defineConfig({

  reporter: 'cypress-mochawesome-reporter',


  e2e: {

    // chromeWebSecurity: false,

    setupNodeEvents(on, config) {

      screenshotOnRunFailure = true;

      require('cypress-mochawesome-reporter/plugin')(on);

    },

    experimentalSessionAndOrigin: true, // Enable cross-spec session caching
  },

  reporter: 'mochawesome',
  
  reporterOptions: {
  
    reportDir: 'cypress/reports',
  
    overwrite: false,
  
    html: true,
  
    json: true,


    // implement node event listeners here

    // code copied from Qwen
    //  const brand = config.env.BRAND || 'common';
    //  const commonConfig = require(`./cypress/brands/common/config.js`);
    //  const brandConfig = require(`./cypress/brands/${brand}/config.js`);

    //  return {
    //    ...commonConfig,
    //    ...brandConfig,
    //  };
  },
});


