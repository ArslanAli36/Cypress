require('cypress-xpath');

const config = require('../config.js');

class cart_page {


  open_cart_page() {

    cy.xpath(config.locators.cart.cart_header_link).click();

  }

   open_cart_page_prod() {

    cy.xpath(config.locators.cart.cart_header_link_prod).click({force:true}); // Force true done for mobile view

  }




  confirm_order_function() {

    //  cy.xpath(config.locators.cart.confirm_order).click();

  }


  apply_voucher(voucher_code) {


    cy.xpath(config.locators.cart.voucher_input).clear();
    cy.xpath(config.locators.cart.voucher_input).type(voucher_code);
    cy.xpath(config.locators.cart.voucher_apply).click();

  }

  verify_invalid_voucher() {

    cy.xpath(config.locators.cart.voucher_error).should('have.text', 'Coupon is not available');

  }

  verify_valid_voucher() {

     cy.xpath(config.locators.cart.voucher_success).should('have.text', 'Coupon Applied Successfully');

     cy.wait(6000);

    cy.xpath(config.locators.cart.discount_amount).should('have.text', 'Rs  50');

  }


  also_like(){

     cy.xpath(config.locators.cart.add_to_bucket).click();

  }

  edit_cart(num) {

    cy.xpath(config.locators.cart.increase_quantity).click();

    cy.xpath(config.locators.cart.decrease_delete_item).click();

  }

  special_instr(special_instr_text) {

    cy.xpath(config.locators.cart.special_instr_input).type(special_instr_text);

  }

  alternate_number(num) {

    cy.xpath(config.locators.cart.alt_number).type(num);
  }

  total_bill() {

    cy.xpath(config.locators.cart.total_bill_value).should('have.text', '');

  }

  total_bill_calculation() {

    cy.xpath(config.locators.cart.total_bill_value).should('have.text', ''); // sub-total
    cy.xpath(config.locators.cart.total_bill_value).should('have.text', ''); // delivery fee
    cy.xpath(config.locators.cart.total_bill_value).should('have.text', ''); //pos fee
    cy.xpath(config.locators.cart.total_bill_value).should('have.text', ''); //gst
    cy.xpath(config.locators.cart.total_bill_value).should('have.text', ''); //total


  }

  checkout_function() {

    cy.xpath(config.locators.cart.checkout_link).click({force:true}); // Force true added for Mobile View

  }

    checkout_function_prod() {

    cy.xpath(config.locators.cart.checkout_link_prod).click({force:true}); // Force true added for Mobile View

  }


  order_history() {

    cy.xpath(config.locators.header.profile_link).click();
    cy.xpath(config.locators.account_popup.order_history).click();


  }

  reorder(item_name) {

    cy.xpath().should('have.text', item_name).then(() => {

      cy.xpath().click();

    });

  }





}

export default cart_page;
