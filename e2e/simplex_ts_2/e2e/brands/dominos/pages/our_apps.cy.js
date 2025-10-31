require('cypress-xpath');
require("soft-assert");
const common_config = require('../../common/config.js');
const config = require('../config.js');


class our_apps{

  

  google_play(){
   
    cy.xpath(config.locators.our_apps.google_play_link).click();

  }

  app_store(){
   
    cy.xpath(config.locators.our_apps.app_store_link).click();

  }

}

export default our_apps;
