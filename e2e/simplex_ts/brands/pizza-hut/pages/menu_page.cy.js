require('cypress-xpath');
import common_menu_page from "../../common/pages/common_menu_page.cy";
const common_config = require('../../common/config.js');
const config = require('../config.js');
class menu_page extends common_menu_page {


  popups() {



  }


  login(num) {


  }


  open_menu() {



  }

  first_item_add() { cy.xpath(config.locators.menu_page.add_1).click(); } // click on "Add to Bucket" button


  item_popup() {


    cy.xpath(config.locators.item_popup.drink_1).click();

    cy.xpath(config.locators.item_popup.drink_2).click();

    cy.xpath(config.locators.item_popup.drink_3).click();

    cy.xpath(config.locators.item_popup.drink_4).click();

    //  cy.xpath(config.locators.item_popup.drink_1).click();

    //  cy.xpath(config.locators.item_popup.increase_quantity).click();

    cy.xpath(config.locators.item_popup.add_to_cart).click();

  }


  cart_addition_success() {


    cy.xpath(config.locators.item_popup.cart_addition_success).should('have.text', '');

  }

  select_food_by_name(food_name) {  // https://stackoverflow.com/questions/66132293/how-can-i-use-soft-assertion-in-cypress

    cy.xpath("//h5[contains(text(), '" + food_name + "')]").then(($el) => {
      cy.xpath("//h5[contains(text(), '" + food_name + "')]").parent().next().next().next().children().children().eq(0).click({ multiple: true, force: true });

    })
  }


  select_order_channel(channel_value) {

    if (channel_value == 'delivery') {

      cy.xpath(config.locators.channel_popup.delivery_link).click();
      cy.wait(6000);
      cy.xpath(config.locators.channel_popup.first_address).click();

      cy.xpath(config.locators.channel_popup.start_order).click();
      cy.wait(2000);


      //   cy.get('body').then(($body) => {

      //     if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').length > 0) {

      //       cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');
      //       cy.xpath(config.locators.channel_popup.second_location).click();
      //       cy.xpath(config.locators.channel_popup.start_order).click();
      //     }

      //     else {

      //       cy.log('No popup error found.');

      //     }
      //   });


    }

    else if (channel_value == 'pickup') {

      cy.xpath(config.locators.channel_popup.pickup_link).click();
 
      cy.xpath(config.locators.channel_popup.search_store).type('test');

      cy.xpath(config.locators.channel_popup.first_store).click();

      cy.xpath(config.locators.channel_popup.start_order).click();

    }

  }

  // delivery_tab() {

  //   cy.wait(4000);
  //   cy.xpath(config.locators.menu_page.delivery_link).click();
  //   cy.wait(6000);
  //   cy.xpath(config.locators.menu_page.first_location).click();

  //   cy.xpath(config.locators.menu_page.start_your_order).click();
  //   cy.wait(2000);
  //   cy.get('body').then(($body) => {

  //     if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').length > 0) {

  //       cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');
  //       cy.xpath(config.locators.channel_popup.second_location).click();
  //       cy.xpath(config.locators.channel_popup.start_order).click();
  //     }

  //     else {

  //       cy.log('No popup error found.');

  //     }
  //   });


view_bucket() { cy.xpath(config.locators.menu_page.view_bucket).click(); }



add_to_favorites(food_name) {


  cy.xpath(config.locators.menu_page.explore_menu).click();
  cy.xpath(config.locators.menu_page.add_to_favorities).click();

}



select_food_by_category_and_name(food_category, food_name) {

}
  


}

export default menu_page;
