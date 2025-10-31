require('cypress-xpath');

const config = require('../config.js');
class kfc_address {


    delivery_tab_3() {

    cy.xpath(config.locators.menu_page.delivery_link).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.start_your_order).click();
    cy.wait(1000);

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').length > 0) {  // edit locator and length

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');
        cy.wait(4000);
        cy.xpath(config.locators.channel_popup.second_location).click();
        cy.wait(2000);
        cy.xpath(config.locators.channel_popup.start_order).click();
      }

      else { cy.log('No popup error found.'); }
    });

  }


  delivery_tab_1() { 


    cy.xpath(config.locators.menu_page.delivery_link).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.start_your_order).click();
    cy.wait(1000);
    // for (i =2; i<=5;i++){

    cy.xpath('/html/body/div[1]/div[1]/div/div/div[1]/div[2]').then(($el) => {

      if ($el.length) {

        cy.wait(6000);
        cy.xpath("/html/body/div[5]/div/div/div[3]/div/div/div[1]/div/div[2]/label/span[1]/input").click();  // we can apply var i in xpath if we want to select 3rd or 4th options too
        cy.wait(2000);
        cy.xpath(config.locators.channel_popup.start_order).click();
      }

      else { cy.log('Popup did not appear'); }

    });

    //  cy.xpath(config.locators.menu_page.enable_current_location).should('have.text', 'Kindly enable your current location from the browser&nbsp;');
    //  cy.xpath(config.locators.menu_page.store_closed_popup_message).should('have.text', 'Sorry! Store is closed at this moment');
    //  cy.xpath(config.locators.menu_page.success_popup_message).should('have.text', '');

  }


  delivery_tab_2() {

    cy.xpath(config.locators.menu_page.delivery_link).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.start_your_order).click();
    cy.wait(1000);

    if (cy.xpath('/html/body/div[1]/div[1]/div/div/div[1]/div[2]').contains('We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.')) {

      cy.wait(6000);
      cy.xpath("/html/body/div[5]/div/div/div[3]/div/div/div[1]/div/div[2]/label/span[1]/input").click();  // we can apply var i in xpath if we want to select 3rd or 4th options too
      cy.wait(2000);
      cy.xpath(config.locators.channel_popup.start_order).click();

    }

    else { cy.log('Popup did not appear');}

  }







  pickup_tab() {

    cy.wait(7000);
    cy.xpath(config.locators.channel_popup.pickup_link).click();
    cy.wait(3000);
    //  cy.xpath(config.locators.menu_page.store_input).type('');
    cy.xpath(config.locators.channel_popup.first_store).click();
    cy.xpath(config.locators.channel_popup.start_order).click();
    //  cy.xpath(config.locators.menu_page.store_closed_popup_message_2).should('not.have.text', 'Sorry! Store is closed at this moment');
    cy.wait(7000);
    //  cy.xpath(config.locators.menu_page.close_channel_popup).click();
    // cy.xpath(config.locators.menu_page.).should('have.text', '');

  }



}

export default kfc_address;
