require('cypress-xpath');
require("soft-assert");
const common_config = require('../../common/config.js');
const config = require('../config.js');


class stores_page{


  store_finder(city_name){
   
    cy.xpath(config.locators.stores.city_dropdown).click();
    cy.xpath(config.locators.stores.city_input_text).type(city_name);
    cy.xpath(config.locators.stores.first_result).click();

  }


}

export default stores_page;
