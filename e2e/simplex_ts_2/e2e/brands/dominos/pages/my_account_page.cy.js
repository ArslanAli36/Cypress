require('cypress-xpath');
require("soft-assert");
import common_menu_page from '../../common/pages/common_menu_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class my_account_page extends common_menu_page {


  my_details() {

    cy.xpath(config.locators.my_details.my_details).click();

  }


  my_favorites() {

    cy.xpath(config.locators.my_details.my_favorites).click();

  }


  my_address() {

    cy.xpath(config.locators.my_details.my_address).click();

  }


  add_new_address(search_text, street_name, street_no, details, address_type) {


    cy.xpath(config.locators.my_address.search_text).type(search_text);
    //  cy.xpath(config.locators.my_address.first_option).click();
    cy.wait(4000);
    cy.xpath(config.locators.my_address.add_street_name).type(street_name);
    cy.xpath(config.locators.my_address.add_street_no).type(street_no);
    cy.xpath(config.locators.my_address.add_your_details).type(details);
    cy.xpath(config.locators.my_address.add_address_type).select(address_type);
    cy.xpath(config.locators.my_address.add_address).click();

  }

  edit_address(search_text, street_name, street_no, details, address_type) {


    cy.xpath(config.locators.my_address.search_text).type(search_text);
    //  cy.xpath(config.locators.my_address.first_option).click();
    cy.wait(4000);
    cy.xpath(config.locators.my_address.street_name).clear();
    cy.xpath(config.locators.my_address.street_name).type(street_name);
    cy.xpath(config.locators.my_address.street_no).clear();
    cy.xpath(config.locators.my_address.street_no).type(street_no);
    cy.xpath(config.locators.my_address.your_details).clear();
    cy.xpath(config.locators.my_address.your_details).type(details);
    cy.xpath(config.locators.my_address.address_type).select(address_type);
    cy.xpath(config.locators.my_address.update_address).click();

  }


  my_order() {

    cy.xpath(config.locators.my_details.my_order).click();

  }

  verify_current_order(date, price) {

    cy.xpath(config.locators.my_order.my_order_tab).click();
    // cy.xpath(config.locators.my_order.past_order_1_no).should('have.text', '');
    cy.xpath(config.locators.my_order.past_order_1_time).contains(date);
    cy.xpath(config.locators.my_order.past_order_1_price).should('have.text', price );

  }

}


export default my_account_page;
