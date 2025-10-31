require('cypress-xpath');
require("soft-assert");
import common_menu_page from '../../common/pages/common_menu_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class menu_page extends common_menu_page {


  open_menu() {

    cy.xpath(config.locators.header.menu).click();

  }

  menu_popup() {

    cy.xpath(config.locators.menu_page.menu_popup).click();

  }


  open_cart() {

    cy.xpath(config.locators.cart.cart_link).click();

  }

  add_to_cart() {

    cy.xpath(config.locators.menu_page.add_to_cart).click(); // click on "Add to Cart" button


  }

  // select_first_item_popup() {

  //   cy.xpath(config.locators.menu_page.first_item_popup).click(); // click on picture

  //   cy.xpath(config.locators.menu_page.second_dropdown).click();

  //   cy.xpath(config.locators.menu_page.addons_option).click();

  //   cy.xpath(config.locators.menu_page.popup_add_to_bucket).click();


  // }

  order_delivery() {

  }


  select_food_by_name(food_name) {

    cy.xpath("//h3[contains(text(), '" + food_name + "')]").then(($el) => {

      cy.xpath("//h3[contains(text(), '" + food_name + "')]").next().next().children().eq(2).click({ multiple: true, force: true });

    })
  }


  order_popup() {

    cy.xpath(config.locators.order_popup.large_size).click();
    cy.wait(2000);
    cy.xpath(config.locators.order_popup.select_crust).click();
    cy.wait(2000);
    cy.xpath(config.locators.order_popup.select_flavour_1).click();
    cy.wait(2000);
    cy.xpath(config.locators.order_popup.select_flavour_2).click();
    cy.wait(2000);
    cy.xpath(config.locators.order_popup.select_extra).click();

  //  //  cy.xpath(config.locators.order_popup.kitchen_dropdown).click();
  //  //  cy.xpath(config.locators.order_popup.kitchen_instr).type();
  //  //  cy.xpath(config.locators.order_popup.nutrition_dropdown).click();
  //  //  cy.xpath(config.locators.order_popup.nutrition_link).click();

    cy.xpath(config.locators.order_popup.add_to_order).click();

  }


  order_popup_without_login() {

    cy.xpath(config.locators.order_popup_without_login.large_size).click();
    cy.wait(4000);
    cy.xpath(config.locators.order_popup_without_login.select_crust).click();
    cy.wait(3000);
    cy.xpath(config.locators.order_popup_without_login.select_flavour_1).click();
    cy.wait(3000);
    cy.xpath(config.locators.order_popup_without_login.select_flavour_2).click({ multiple: true });
    cy.wait(3000);
    cy.xpath(config.locators.order_popup_without_login.select_extra).click({ multiple: true });

    //  cy.xpath(config.locators.order_popup.kitchen_dropdown).click();
    //  cy.xpath(config.locators.order_popup.kitchen_instr).type();
    //  cy.xpath(config.locators.order_popup.nutrition_dropdown).click();
    //  cy.xpath(config.locators.order_popup.nutrition_link).click();

    cy.xpath(config.locators.order_popup_without_login.add_to_order).click();

  }

  // order_popup(size_value, crust_value, flavour_1, flavour_2, more_option, kitchen_instr)

  // order_popup(size_value, crust_value, flavour_1_value, flavour_2_value, more_value, kitchen_instr)

  // {
  // cy.wait(6000);

  //  cy.xpath('//p[contains(text(), "' + size_value + '")]').parent().click({ multiple: true, force: true });
  //  cy.wait(4000);
  //                // cy.xpath(config.locators.order_popup.select_crust).scrollIntoView();
  //  cy.wait(4000);


  //                  // cy.xpath('//p[contains(text(), "' + crust_value + '")]').parent().click({ multiple: true, force: true}); // error
  //  cy.wait(4000);
  //                    // cy.xpath(config.locators.order_popup.select_flavour_1).scrollIntoView();

  //  cy.xpath("//p[contains(text(), '" + flavour_1_value + "')]").parent().click();

  //  cy.wait(4000);

  //  cy.xpath("//p[contains(text(), '" + flavour_2_value + "')]").parent().click();
  //  cy.wait(3000);

  //  cy.xpath("//p[contains(text(), '" + more_value + "')]").parent().click({ multiple: true, force: true});

  //  cy.xpath(config.locators.order_popup.kitchen_instr).type(kitchen_instr);
  //                 // cy.xpath(config.locators.order_popup.nutrition).click();

  //  cy.wait(3000);
  //  cy.xpath(config.locators.order_popup.add_to_order).click();


  // }


  pickup_tab(city, store) {

    cy.wait(3000);
    cy.xpath(config.locators.menu_page.select_city).focus();
    cy.wait(3000);
    cy.xpath(config.locators.menu_page.select_city).type(city + '{enter}');
    cy.wait(3000);
    cy.xpath(config.locators.menu_page.pickup_store).focus();
    cy.wait(3000);
    cy.xpath(config.locators.menu_page.pickup_store).type(store + '{enter}');
    cy.wait(3000);
    cy.xpath(config.locators.menu_page.pickup_now).click();
    cy.xpath(config.locators.menu_page.start_order).click();
    //  cy.xpath(config.locators.menu_page.sorry_error).should('have.text', 'Sorry! Store is closed at this moment');

  }


  delivery_tab(search_text, home, street, sector) {

    cy.xpath(config.locators.menu_page.delivery_tab).click();
    cy.wait(8000);

    // if(){
    // cy.xpath(config.locators.menu_page.delivery_search_input).type(search_text);
    // cy.wait(6000);
    // cy.xpath(config.locators.menu_page.delivery_first_recommendation).click();
    // cy.wait(4000);
    // cy.xpath(config.locators.menu_page.confirm_location).click();
    // cy.wait(4000);
    // cy.xpath(config.locators.menu_page.delivery_home).type(home);
    // cy.xpath(config.locators.menu_page.delivery_street).type(street);
    // cy.xpath(config.locators.menu_page.delivery_sector).type(sector);
    // }

    // else {
    cy.xpath(config.locators.menu_page.deliver_now).click();
    cy.wait(6000);
    cy.xpath(config.locators.menu_page.start_delivery_order).click({force: true}); //{force: true}
 //   }
  }


  delivery_tab_new_address(search_text, home, street, sector){


    cy.xpath(config.locators.menu_page.delivery_tab).click();
    cy.wait(3000);
 
    cy.xpath(config.locators.menu_page.add_new_address_link).click();

    cy.wait(8000);
    cy.xpath(config.locators.menu_page.delivery_search_input).type(search_text);
    cy.wait(6000);
   // cy.xpath(config.locators.menu_page.delivery_first_recommendation).click();
   // cy.wait(4000);
    cy.xpath(config.locators.menu_page.confirm_location).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.delivery_home).type(home);
    cy.xpath(config.locators.menu_page.delivery_street).type(street);
    cy.xpath(config.locators.menu_page.delivery_sector).type(sector);

    cy.xpath(config.locators.menu_page.deliver_now).click();
    cy.wait(2000);
    cy.xpath(config.locators.menu_page.start_delivery_order).click({force: true}); //{force: true}

  }


  delivery_tab_popup_new_address(search_text, home, street, sector){

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.delivery_search_input).type(search_text);

  //  cy.xpath(config.locators.menu_page.delivery_first_recommendation).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.confirm_location).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.delivery_home).type(home);
    cy.xpath(config.locators.menu_page.delivery_street).type(street);
    cy.xpath(config.locators.menu_page.delivery_sector).type(sector);
    cy.wait(2000);
    cy.xpath(config.locators.menu_page.deliver_now).click();
    cy.xpath(config.locators.menu_page.start_delivery_order).click();


  }


  add_to_favorites(food_name) {

    let i = 1;
    const food_title = "";
    const heart_link = "";

    if (cy.xpath(config.locators.menu_page.food_title).contains(food_name)) {

      cy.xpath(config.locators.menu_page.heart_link).click();

    }
    else { i++; }

  }


  select_food_name(food_name) {

    cy.xpath(config.locators.menu_page.item_name).should('have.text', food_name);
    cy.xpath(config.locators.menu_page.item_name).parent().siblings().eq(1).click();

  }


  select_food_by_category_and_name(food_category, food_name) {

  }


}


export default menu_page;
