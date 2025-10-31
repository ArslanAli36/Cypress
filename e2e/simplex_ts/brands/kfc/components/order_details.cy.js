require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class order_details {

  special_instr(special_instr_text){

    cy.xpath(config.locators.cart.special_instr_input).type(special_instr_text);

  }

  alternate_number(num){

    cy.xpath(config.locators.cart.alt_number).type(num);
  }

  total_bill(){
  
    cy.xpath(config.locators.cart.total_bill_value).should('have.text','');

  }

  checkout_function(){
    cy.wait(7000);
    cy.xpath(config.locators.cart.checkout_link).click();
    cy.log('uptil here');
  }

  }


export default order_details;
