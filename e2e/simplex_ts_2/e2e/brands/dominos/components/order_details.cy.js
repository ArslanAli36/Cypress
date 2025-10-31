require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class order_details {

 confirm_order(instruction_value){
  
  cy.xpath(config.cart.delivery_instr).type(instruction_value);
  cy.xpath(config.cart.confirm_order).click();

}

 restart_order(){

  cy.xpath(config.cart.restart_order).click();
  cy.wait(3000);
  cy.xpath(config.cart.start_your_order).click();

   }

}


export default order_details;
