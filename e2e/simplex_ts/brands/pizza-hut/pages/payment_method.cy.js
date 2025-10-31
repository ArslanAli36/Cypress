require('cypress-xpath');
import common_payment_method from '../../common/pages/common_payment_method.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class payment_method extends common_payment_method {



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


  verify_user(name_value, contact, address) {



  }

  verify_bill_amount(bill_value) {


  }


  verify_tracking_id() {

  }

  verify_tracking_no() {


  }

}


export default payment_method;
