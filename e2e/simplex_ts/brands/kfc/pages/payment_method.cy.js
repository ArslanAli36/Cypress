require('cypress-xpath');

const config = require('../config.js');

class payment_method{


  verify_user(name_value, contact, address) {

    cy.xpath(config.locators.payment_method.complete_name).should('have.text', name_value);
    cy.xpath(config.locators.payment_method.contact_num_value).should('have.text', contact);
    cy.xpath(config.locators.payment_method.address_value).should('have.text', address);

  }

  verify_bill_amount(bill_value) {

    cy.xpath(config.locators.payment_method.total_bill_amount).should('have.text', bill_value);

  }


  select_payment_mode(method_value) {


    if (method_value == 'Cash') {
      
      cy.xpath(config.locators.payment_method.cash_payment).click();
      cy.xpath(config.locators.payment_method.are_you_sure_yes).click();
      cy.wait(4000);
      cy.xpath(config.locators.payment_method.make_payment).click();
      cy.wait(6000);
    }

    else if (method_value == 'Online') {

      cy.xpath(config.locators.payment_method.online_payment).click();

      cy.wait(4000);

      cy.xpath(config.locators.payment_method.card_number).type('4242424242424242');
      cy.xpath(config.locators.payment_method.expiry_month).type('12');
      cy.xpath(config.locators.payment_method.expiry_year).type('2028');
      cy.xpath(config.locators.payment_method.card_cvc).type('123');
      cy.wait(4000);
      cy.xpath(config.locators.payment_method.make_payment).click();
      cy.wait(6000);

    }

    else if (method_value == 'Jazz Cash') {


      cy.xpath(config.locators.payment_method.jazz_cash).click();
      cy.xpath(config.locators.payment_method.another_phone).click();
      cy.xpath(config.locators.payment_method.phone_input).clear();
      cy.xpath(config.locators.payment_method.phone_input).type('3123456789');
   
      cy.xpath(config.locators.payment_method.make_payment).click();
      cy.wait(8000);  // use dynamic wait here

   //   cy.xpath(config.locators.payment_method.success_message).contains('Your Order has been placed, Thank you for choosing KFC.');


    }

    else if (method_value == 'Card') {

      cy.xpath(config.locators.payment_method.card_on_delivery).click();
      cy.xpath(config.locators.payment_method.are_you_sure_yes).click();

      cy.wait(4000);
      cy.xpath(config.locators.payment_method.make_payment).click();
       cy.wait(4000);
    }

  }


   select_payment_mode_pickup(method_value) {

    if (method_value == 'Online') {

      cy.xpath(config.locators.payment_method.online_payment_pickup).click();

      cy.wait(4000);

      cy.xpath(config.locators.payment_method.card_number).type('4242424242424242');
      cy.xpath(config.locators.payment_method.expiry_month).type('12');
      cy.xpath(config.locators.payment_method.expiry_year).type('2028');
      cy.xpath(config.locators.payment_method.card_cvc).type('123');
      cy.wait(4000);
      cy.xpath(config.locators.payment_method.make_payment).click();
      cy.wait(6000);

    }

    else if (method_value == 'Jazz Cash') {

      cy.xpath(config.locators.payment_method.jazz_cash_pickup).click();

      cy.xpath(config.locators.payment_method.another_phone_pickup).click();
       cy.xpath(config.locators.payment_method.phone_input_pickup).clear();
      cy.xpath(config.locators.payment_method.phone_input_pickup).type('3123456789');
      cy.xpath(config.locators.payment_method.make_payment).click();
      cy.wait(8000);  // use dynamic wait here
      
    //  cy.xpath(config.locators.payment_method.success_message).contains('Your Order has been placed, Thank you for choosing KFC.');

    }

  }


  verify_payment_success() {

  //  cy.wait('.modal-content').should('be.visible');

  //  cy.get('.modal-content').should('be.visible');

    cy.xpath(config.locators.payment_method.success_message).contains('Your Order has been placed, Thank you for choosing KFC.');

    cy.xpath(config.locators.payment_method.ok_button).click();

  }

  verify_jazz_cash_success() {

    cy.xpath(config.locators.payment_method.jazz_success_message).contains('Your Order has been placed, Thank you for choosing KFC.');

    cy.xpath(config.locators.payment_method.jazz_ok_button).click();

  }


   verify_payment_success_pickup() {

    cy.xpath(config.locators.payment_method.success_message_pickup).contains('Your Order has been placed, Thank you for choosing KFC.');

    cy.xpath(config.locators.payment_method.ok_button_pickup).click({multiple: true});

  }


  get_order_id_and_reorder() {


    cy.xpath(config.locators.payment_method.tracking_no).then(($el) => {

      const tracking_id = $el.text();

      cy.log(tracking_id);

      cy.xpath(config.locators.payment_method.ok_button).click();

      cy.xpath(config.locators.header.user_name_prod).click();
         
      cy.xpath(config.locators.account_popup.order_history).click();
      cy.wait(5000);

      cy.xpath(config.locators.order_history.order_no).should('have.text', 'Order # ' + tracking_id);
     
      // cy.xpath(config.locators.order_history.order_no_value).should('have.text', tracking_id);

      //  cy.xpath(config.locators.order_history.date).should('have.text', '29 04 2025');  // date needs to be updated

      cy.xpath(config.locators.order_history.price).should('have.text', 'Rs  825'); ////////////////////// error

      cy.xpath(config.locators.order_history.reorder).click();

    });
  }

  get_order_id_and_reorder_mobile() {


    cy.xpath(config.locators.payment_method.tracking_no).then(($el) => {

      const tracking_id = $el.text();

      cy.log(tracking_id);

      cy.xpath(config.locators.payment_method.ok_button).click({force:true});

      cy.xpath(config.locators.header.menu_icon_mobile).click({force:true});
      
      cy.xpath(config.locators.header.user_name_prod).click({force:true});
         
      cy.xpath(config.locators.account_popup.order_history_mobile).click({force:true});
      cy.wait(5000);

      cy.xpath(config.locators.order_history.order_no).should('have.text', 'Order # ' + tracking_id);
     
      // cy.xpath(config.locators.order_history.order_no_value).should('have.text', tracking_id);

      //  cy.xpath(config.locators.order_history.date).should('have.text', '29 04 2025');  // date needs to be updated

      cy.xpath(config.locators.order_history.price).should('have.text', 'Rs  825'); ////////////////////// error

      cy.xpath(config.locators.order_history.reorder).click({force:true});

    });
  }

}

export default payment_method;
