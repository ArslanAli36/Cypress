require('cypress-xpath');

const config = require('../config.js');
class store_locator{

  
  open_store_locator_page(address_value, city_value){

    cy.xpath(config.locators.store_locator.menu_icon).click();
    cy.xpath(config.locators.store_locator.store_locator_link).click();
    cy.xpath(config.locators.store_locator.search_input).type(address_value);
    cy.xpath(config.locators.store_locator.select_city).click(city_value);
  //  cy.xpath(config.locators.store_locator.all_tab).click();
    cy.xpath(config.locators.store_locator.first_result).click();


  }

}

export default store_locator;
