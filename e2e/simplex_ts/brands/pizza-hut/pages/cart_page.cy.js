require('cypress-xpath');
import common_cart_page from '../../common/pages/common_cart_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class cart_page extends common_cart_page {


  open_cart_page() {

    cy.xpath(config.locators.header.cart_link).click();

  }


  apply_voucher(voucher_code) {

    cy.xpath(config.locators.cart.voucher_input).type(voucher_code);
    cy.xpath(config.locators.cart.voucher_apply).click();

  }

  verify_invalid_voucher() {

    cy.xpath(config.locators.cart.voucher_error).should('have.text', 'Invalid voucher code. Please enter the correct code to avail the discount');

  }

  verify_valid_voucher(){

   cy.xpath(config.locators.cart.discount).should('have.text', 'ZAR');

  }

  edit_cart(num) {



  }

  special_instr(special_instr_text) {

    cy.xpath(config.locators.cart.special_instr).type(special_instr_text);

  }


  increase_item_quantity() {

    cy.xpath(config.locators.cart.increase_quantity).click();
  }

  decrease_delete_item() {

    cy.xpath(config.locators.cart.delete_item).click();

  }


  also_like(){  // edit code

    cy.xpath(config.locators.cart.add_also_link_item_1).click();

  }

  verify_total_bill() {

   cy.xpath(config.locators.cart.total_bill).should('have.text','');

  }




  verify_GST_value() {




  }

  checkout_function() {


  }


  reorder(item_name) {



  }

  donate_money(donation_amount) {

    cy.xpath(config.locators.cart.donation_input).type(donation_amount);

    // cy.xpath(config.locators.cart.donate_5).click();

    // cy.xpath(config.locators.cart.donate_10).click();

    // cy.xpath(config.locators.cart.donate_15).click();


    cy.xpath(config.locators.cart.donation_add).click();

  }

  verify_donation_amount(donation_amount) {

    cy.xpath(config.locators.cart.donation_amount).should('have.text', 'ZAR'+donation_amount);

  }


  select_payment_button() {

    cy.xpath(config.locators.cart.select_payment_method).click();

  }

  select_payment_method(method_value) {

    if (method_value == 'cash') {

      cy.xpath(config.locators.cart.cash_payment).click();

    }

    else if (method_value == 'online') {

      cy.xpath(config.locators.cart.online_payment).click();

    }

    else if (method_value == 'card') {

      cy.xpath(config.locators.cart.card_on_arrival).click();

    }

    cy.xpath(config.locators.cart.place_order).click();


  }


  verify_order_success() {

    cy.xpath(config.locators.cart.order_success_text).contains('Congratulations! Your order has been successfully placed. Your order tracking ID is:');

  }


  order_info() {

    cy.xpath(config.locators.cart.order_success_text).contains('Congratulations! Your order has been successfully placed. Your order tracking ID is:');

    cy.xpath(config.locators.cart.order_price).should('have.text', '');

    cy.xpath(config.locators.cart.order_date).should('have.text', '');

    cy.xpath(config.locators.cart.payment_method).should('have.text', '');

  }


  track_order() {

    cy.xpath(config.locators.cart.track_order).click();

  }




}

export default cart_page;
