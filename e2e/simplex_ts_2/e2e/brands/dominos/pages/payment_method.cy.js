require('cypress-xpath');
require("soft-assert");

import common_payment_method from '../../common/pages/common_payment_method.cy';
import 'cypress-iframe';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class payment_method extends common_payment_method {


  select_payment_method(option) {


    if (option == "Cash") {

      cy.xpath(config.locators.payment_method.cash_place_order).click();

      cy.xpath('//*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[1]').children().eq(2).children().children().eq(1).click();


    }


    if (option == "Credit") {

      cy.xpath(config.locators.payment_method.credit_card_label).click();

      cy.iframe('#iframe12345').then(($iframe) => {

        cy.wrap($iframe).find('#creditCard').type('424242424242');
        cy.wrap($iframe).find('#exp').type('10/26');
        cy.wrap($iframe).find('#cvc').type('123');

      });

    }



    if (option == "Jazz Cash") {

      cy.xpath(config.locators.payment_method.jazz_cash_label).click();
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.another_no).click();
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.mobile_no).type('{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}');
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.mobile_no).type('3123456789');

      cy.xpath(config.locators.payment_method.jazz_place_order).click();

    }

  }


  jazz_as_fouth_option() {

    cy.xpath(config.locators.payment_method.jazz_as_fourth_option).click();
    cy.wait(3000);
    cy.xpath(config.locators.payment_method.another_no).click();
    cy.wait(3000);
    cy.xpath(config.locators.payment_method.jazz_mobile_no).type('{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}');
    cy.wait(3000);
    cy.xpath(config.locators.payment_method.jazz_mobile_no).type('3123456789');

    cy.xpath(config.locators.payment_method.jazz_order_fourth_option).click();


  }


  verify_tracking_id() {

    cy.wait(8000);
    cy.xpath(config.locators.payment_method.order_placed_text).contains('Order Placed');
    cy.xpath(config.locators.payment_method.track_order_button).click();

  }

}

export default payment_method;
