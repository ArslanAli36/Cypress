require('cypress-xpath');
require("soft-assert");

const config = require('../config.js');


class add_coupon {

  add_coupon_code(code_value){

  cy.xpath(config.cart.voucher_code_input).type(code_value);
  cy.xpath(cart.cart.voucher_code_apply).click();


  }

  }


export default add_coupon;
