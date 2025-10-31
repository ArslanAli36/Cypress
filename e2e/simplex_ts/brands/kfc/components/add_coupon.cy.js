require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class add_coupon {

  add_coupon_code(code_value){

  cy.xpath(config.cart.voucher_code_input).type(code_value);
  cy.xpath(cart.cart.voucher_code_apply).click();


  }

  }


export default add_coupon;
