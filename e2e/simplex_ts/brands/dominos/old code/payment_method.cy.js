require('cypress-xpath');

const config = require('./config.js');

class payment_method {

  select_payment_method(option) {

      
      if (option == "Cash") {

        cy.wait(5000);

        cy.xpath(config.locators.payment_method.cash_place_order).click();

      
    }
      
      
      if (option == "Credit") {

      // cy.xpath(config.locators.payment_method.credit_card_label).click();
      // cy.wait(6000);

      //   cy.iframe('#iframe12345').then(($iframe) => {

      //     cy.wrap($iframe).find('#creditCard').type('424242424242');
      //     cy.wrap($iframe).find('#exp').type('10/26');
      //     cy.wrap($iframe).find('#cvc').type('123');

      // });

    }

  

    if (option == "Jazz Cash") {

      cy.xpath(config.locators.payment_method.jazz_cash_label).click();
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.another_no).click();
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.mobile_no).type('{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}');
      cy.wait(3000);
      cy.xpath(config.locators.payment_method.mobile_no).type('3123456789');
      
      cy.wait(30000);
      cy.xpath(config.locators.payment_method.jazz_place_order).click();  
      cy.wait(60000);
    }

  }

  verify_tracking_id() {

    cy.wait(8000);
    cy.xpath(config.locators.payment_method.order_placed_text).contains('Order Placed');
    cy.xpath(config.locators.payment_method.track_order_button).click();

  }

}

export default payment_method;
