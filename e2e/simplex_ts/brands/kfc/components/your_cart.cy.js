require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class your_cart {
  

  verify_cart_item_info(item_name, item_price){

  cy.xpath(config.locators.cart.item_name).should('have.text', item_name);
  cy.xpath(config.locators.cart.item_price).should('have.text', item_price);

  }

  delete_item(){

    cy.xpath(config.locators.cart.delete_item).click();
  }

  increase_item_quantity(){

    cy.xpath(config.locators.cart.increase_quantity).click();
  }

  item_detail(){
  
    cy.xpath(config.locators.cart.order_details).click();

  }
  

}

export default your_cart;
