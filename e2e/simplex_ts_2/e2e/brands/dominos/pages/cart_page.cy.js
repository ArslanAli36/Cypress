require('cypress-xpath');
require("soft-assert");

import common_cart_page from '../../common/pages/common_cart_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class cart_page extends common_cart_page {


  open_cart_page() {

    cy.xpath(config.locators.cart.cart_header_link).click();

  }

  increase_quantity(){

    cy.xpath(config.locators.cart.increase_quantity).click();

  }

  view_details(){

    cy.xpath(config.locators.cart.order_details).click();

  }

  also_like(){

    cy.xpath(config.locators.cart.add).click();

  }

 voucher_code(code_value){

  cy.xpath(config.locators.cart.voucher_code_input).type(code_value);

  cy.xpath(config.locators.cart.apply_voucher).click();

 }

 delivery_instr(){

  cy.xpath(config.locators.cart.delivery_instr).type();


 }

verify_total_price(){

  cy.xpath(config.locators.cart.grand_total).should('have.text','Rs. 2730');

}

confirm_order() {

  cy.xpath(config.locators.cart.confirm_order).click();
//  cy.xpath('/html/body/div[4]/div/div/div[2]/div/button').click();

}

}

export default cart_page;
