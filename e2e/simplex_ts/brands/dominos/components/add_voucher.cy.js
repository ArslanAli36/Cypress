require('cypress-xpath');
require("soft-assert");

const config = require('../config.js');


class add_voucher {


  apply_voucher_code(code_value){

     cy.xpath(config.locators.cart.voucher_code_input).type(code_value);
     cy.xpath(config.locators.cart.apply_voucher).click();

  }

  }


export default add_voucher;
